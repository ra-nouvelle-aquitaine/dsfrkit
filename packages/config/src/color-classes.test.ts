import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import type { Config } from 'tailwindcss'
import resolveConfig from 'tailwindcss/resolveConfig'
import { describe, expect, it } from 'vitest'
import dsfrPreset from './index'

/**
 * Vérifie que chaque classe de couleur écrite dans les sources du kit vise une
 * couleur que le preset définit. Une nuance absente (`bg-grey-600` alors que la
 * palette s'arrête à 625) ne lève aucune erreur : Tailwind ne génère simplement
 * pas la classe, et le style manque sans bruit.
 */

const racineDepot = join(__dirname, '..', '..', '..')

type Palette = { [cle: string]: string | Palette }

// Aplatit la palette comme Tailwind : `grey.625` donne `grey-625`, `DEFAULT` donne le nom parent.
const aplatir = (palette: Palette, parent = ''): string[] =>
  Object.entries(palette).flatMap(([cle, valeur]) => {
    const nom = cle === 'DEFAULT' ? parent : parent ? `${parent}-${cle}` : cle
    return typeof valeur === 'string' ? [nom] : aplatir(valeur, nom)
  })

const resoudreChemin = (palette: Palette, chemin: string[]) =>
  chemin.reduce<string | Palette | undefined>(
    (noeud, cle) => (typeof noeud === 'object' ? noeud[cle] : undefined),
    palette
  )

const palette: Palette = {
  ...resolveConfig({ presets: [dsfrPreset as Config], content: [] }).theme.colors,
}
const couleursDefinies = new Set(aplatir(palette))
const familles = Object.keys(palette)

const fichiersSources = (dossier: string): string[] =>
  readdirSync(dossier, { withFileTypes: true }).flatMap((entree) => {
    const chemin = join(dossier, entree.name)
    if (entree.isDirectory()) return fichiersSources(chemin)
    return /\.(ts|tsx)$/.test(entree.name) && !/\.(test|stories)\.tsx?$/.test(entree.name)
      ? [chemin]
      : []
  })

const sources = readdirSync(join(racineDepot, 'packages')).flatMap((paquet) => {
  try {
    return fichiersSources(join(racineDepot, 'packages', paquet, 'src'))
  } catch {
    return []
  }
})

// Utilitaires Tailwind qui prennent une couleur.
const utilitaireCouleur =
  /^(?:bg|text|border(?:-[xytrblse])?|ring(?:-offset)?|outline|fill|stroke|from|via|to|divide|placeholder|decoration|shadow|accent|caret)-([a-z][\w-]*)(?:\/[\w.[\]%]+)?$/

// La valeur vise une famille de la palette (`grey-…`, `background-…`, `error`…) : c'est une couleur.
const viseUneCouleur = (valeur: string) =>
  familles.some((famille) => valeur === famille || valeur.startsWith(`${famille}-`))

const classesInconnues = (contenu: string) => {
  const inconnues = new Set<string>()

  for (const jeton of contenu.split(/[\s'"`]+/)) {
    // Retire les variantes (`hover:`, `dark:`, `[&>*]:`) et la ponctuation qui suit la classe.
    const classe = (jeton.split(/:(?![^[]*\])/).pop() ?? '')
      .replace(/^!/, '')
      .replace(/[;,).]+$/, '')
    const valeur = classe.match(utilitaireCouleur)?.[1]
    if (valeur && viseUneCouleur(valeur) && !couleursDefinies.has(valeur)) {
      inconnues.add(classe)
    }
  }

  for (const [, chemin] of contenu.matchAll(/theme\(colors\.([\w.-]+)\)/g)) {
    if (typeof resoudreChemin(palette, chemin.split('.')) !== 'string') {
      inconnues.add(`theme(colors.${chemin})`)
    }
  }

  return [...inconnues]
}

describe('Classes de couleur du kit', () => {
  it('repère une nuance ou un jeton absents du preset', () => {
    expect(
      classesInconnues(
        "'bg-border hover:bg-grey-600 hover:bg-grey-625 dark:text-foreground-muted ring-error/20'"
      )
    ).toEqual(['bg-grey-600'])
    expect(classesInconnues('shadow-[0_0_0_1px_theme(colors.border.contrast)]')).toEqual([
      'theme(colors.border.contrast)',
    ])
    expect(classesInconnues('text-sm border-l-4 ring-offset-2 bg-[var(--grey-600)]')).toEqual([])
  })

  it('ne visent que des couleurs définies par le preset', () => {
    expect(sources.some((fichier) => fichier.endsWith('scroll-area.tsx'))).toBe(true)

    const inconnues = sources.flatMap((fichier) =>
      classesInconnues(readFileSync(fichier, 'utf8')).map(
        (classe) => `${relative(racineDepot, fichier)} : ${classe}`
      )
    )
    expect(inconnues).toEqual([])
  })
})
