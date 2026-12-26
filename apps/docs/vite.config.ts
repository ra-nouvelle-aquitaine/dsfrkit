import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { listNoteFiles, NOTES_DIR, readNouveautes } from './scripts/nouveautes.mjs'

/**
 * Version publiée de @dsfrkit/react, affichée par le site.
 *
 * Le `package.json` du paquet n'est pas incrémenté par la release : seuls le
 * CHANGELOG et les tags git (`@dsfrkit/react@x.y.z`) le sont. Les tags ne sont
 * pas récupérés par le checkout superficiel du déploiement ; le CHANGELOG, lui,
 * est commité par chaque release sur la branche publiée. Son premier titre de
 * version fait donc foi, et le `package.json` ne sert que de repli.
 */
function readDsfrkitVersion(): string {
  const reactDir = path.resolve(import.meta.dirname, '../../packages/react')
  try {
    const changelog = readFileSync(path.join(reactDir, 'CHANGELOG.md'), 'utf8')
    const match = changelog.match(/^#{1,3} \[?v?(\d+\.\d+\.\d+(?:-[\w.]+)?)\]?/m)
    if (match?.[1]) return match[1]
  } catch {
    // CHANGELOG absent : repli sur le package.json.
  }
  const pkg = JSON.parse(readFileSync(path.join(reactDir, 'package.json'), 'utf8')) as {
    version: string
  }
  return pkg.version
}

/**
 * Version du DSFR suivie, lue dans la description de @dsfrkit/react (source
 * unique tenue à jour avec la bibliothèque) ; 1.15.4 à défaut.
 */
function readDsfrVersion(): string {
  try {
    const pkg = JSON.parse(
      readFileSync(path.resolve(import.meta.dirname, '../../packages/react/package.json'), 'utf8')
    ) as { description?: string }
    return pkg.description?.match(/DSFR (\d+\.\d+(?:\.\d+)?)/)?.[1] ?? '1.15.4'
  } catch {
    return '1.15.4'
  }
}

/** Nombre de modules documentés (une fiche `public/llms/<module>.md` par module). */
function countDocumentedModules(): number {
  try {
    return readdirSync(path.resolve(import.meta.dirname, 'public/llms')).filter((f) =>
      f.endsWith('.md')
    ).length
  } catch {
    return 0
  }
}

/** Nombre d'icônes exportées par @dsfrkit/icons (lu dans ses types construits). */
function countIcons(): number {
  try {
    const types = readFileSync(
      path.resolve(import.meta.dirname, '../../packages/icons/dist/index.d.ts'),
      'utf8'
    )
    return new Set(types.match(/ as \w+Icon\b/g) ?? []).size
  } catch {
    return 0
  }
}

/** Notes de la page « Nouveautés », lues à la compilation dans `nouveautes/*.md`. */
function nouveautes(): Plugin {
  const id = 'virtual:nouveautes'
  return {
    name: 'dsfrkit-nouveautes',
    resolveId: (source) => (source === id ? `\0${id}` : undefined),
    load(source) {
      if (source !== `\0${id}`) return
      for (const file of listNoteFiles()) this.addWatchFile(path.join(NOTES_DIR, file))
      return `export default ${JSON.stringify(readNouveautes())}`
    },
  }
}

export default defineConfig(() => {
  // If we're building for GitHub Pages, VITE_BASE_URL will be set
  const baseUrl = process.env.VITE_BASE_URL || '/'

  return {
    base: baseUrl,
    define: {
      __APP_BUILD_DATE__: JSON.stringify(new Date().toISOString()),
      __DSFRKIT_VERSION__: JSON.stringify(readDsfrkitVersion()),
      __DSFR_VERSION__: JSON.stringify(readDsfrVersion()),
      __DSFRKIT_MODULES__: JSON.stringify(countDocumentedModules()),
      __DSFRKIT_ICONS__: JSON.stringify(countIcons()),
    },
    build: {
      rolldownOptions: {
        input: {
          accueil: path.resolve(import.meta.dirname, 'index.html'),
          nouveautes: path.resolve(import.meta.dirname, 'nouveautes/index.html'),
        },
      },
    },
    plugins: [
      react(),
      nouveautes(),
      {
        // Même version du DSFR dans les métadonnées de index.html que dans la page.
        name: 'dsfr-version-html',
        transformIndexHtml: (html: string) => html.replaceAll('%DSFR_VERSION%', readDsfrVersion()),
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, './src'),
      },
    },
  }
})
