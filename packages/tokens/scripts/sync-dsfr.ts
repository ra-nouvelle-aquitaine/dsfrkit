#!/usr/bin/env npx ts-node

/**
 * Script de synchronisation des tokens DSFR
 * Récupère les variables CSS et les polices depuis le DSFR officiel.
 *
 * Usage :
 *   pnpm sync:dsfr                     # dernière version stable publiée (dist-tag « latest »)
 *   pnpm sync:dsfr --version 1.15.4    # version épinglée
 *   DSFR_VERSION=1.15.4 pnpm sync:dsfr # idem, par variable d'environnement
 *
 * La version synchronisée est inscrite en tête de src/dsfr-variables.css et
 * exportée par src/dsfr-version.ts (constante DSFR_VERSION).
 */

import fs from 'node:fs/promises'
import https from 'node:https'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { extractScopedVariables } from '../src/css-scope'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/** Version demandée par `--version X`, `--version=X` ou la variable DSFR_VERSION. */
export function getRequestedVersion(argv: string[] = process.argv.slice(2)): string | undefined {
  const index = argv.findIndex((arg) => arg === '--version' || arg.startsWith('--version='))
  const fromArgs =
    index === -1
      ? undefined
      : argv[index].includes('=')
        ? argv[index].split('=')[1]
        : argv[index + 1]
  const version = (fromArgs ?? process.env.DSFR_VERSION)?.trim().replace(/^v/, '')
  if (version && !/^\d+\.\d+\.\d+(-[\w.]+)?$/.test(version)) {
    throw new Error(`Version DSFR invalide : « ${version} » (attendu : 1.15.4)`)
  }
  return version || undefined
}

/**
 * Télécharge un fichier, suit les redirections et échoue sur un statut HTTP
 * d'erreur : sans ce contrôle, une page 404 serait écrite à la place d'une police.
 */
export async function fetchFile(
  url: string,
  asText = false,
  redirects = 5
): Promise<string | Buffer> {
  return new Promise((resolve, reject) => {
    https
      .get(url, (res) => {
        const status = res.statusCode ?? 0
        if (status >= 300 && status < 400 && res.headers.location && redirects > 0) {
          res.resume()
          resolve(fetchFile(new URL(res.headers.location, url).toString(), asText, redirects - 1))
          return
        }
        if (status !== 200) {
          res.resume()
          reject(new Error(`HTTP ${status} pour ${url}`))
          return
        }
        const chunks: Buffer[] = []
        res.on('data', (chunk: Buffer) => chunks.push(chunk))
        res.on('end', () => {
          const data = Buffer.concat(chunks)
          resolve(asText ? data.toString('utf8') : data)
        })
      })
      .on('error', reject)
  })
}

function extractColors(variables: Record<string, string>): Record<string, string> {
  const colors: Record<string, string> = {}
  Object.entries(variables).forEach(([name, value]) => {
    if (
      name.startsWith('blue-france') ||
      name.startsWith('red-marianne') ||
      name.startsWith('grey') ||
      name.startsWith('info') ||
      name.startsWith('success') ||
      name.startsWith('warning') ||
      name.startsWith('error')
    ) {
      colors[name] = value
    }
  })
  return colors
}

const FONT_FILES = [
  'Marianne-Regular.woff2',
  'Marianne-Regular.woff',
  'Marianne-Regular_Italic.woff2',
  'Marianne-Regular_Italic.woff',
  'Marianne-Medium.woff2',
  'Marianne-Medium.woff',
  'Marianne-Medium_Italic.woff2',
  'Marianne-Medium_Italic.woff',
  'Marianne-Bold.woff2',
  'Marianne-Bold.woff',
  'Marianne-Bold_Italic.woff2',
  'Marianne-Bold_Italic.woff',
  'Spectral-Regular.woff2',
  'Spectral-Regular.woff',
  'Spectral-ExtraBold.woff2',
  'Spectral-ExtraBold.woff',
]

/** Télécharge en mémoire : rien n'est écrit tant que tout n'est pas récupéré. */
export type Fetcher = (url: string, asText?: boolean) => Promise<string | Buffer>

async function downloadFonts(dsfrVersion: string, fetch: Fetcher): Promise<Map<string, Buffer>> {
  console.log('📥 Téléchargement des polices DSFR...')
  const fonts = new Map<string, Buffer>()
  const failures: string[] = []
  for (const fontFile of FONT_FILES) {
    const url = `https://raw.githubusercontent.com/GouvernementFR/dsfr/v${dsfrVersion}/src/dsfr/core/asset/fonts/${fontFile}`
    try {
      const data = await fetch(url, false)
      if (!Buffer.isBuffer(data) || data.length === 0) {
        throw new Error('fichier vide')
      }
      fonts.set(fontFile, data)
      console.log(`   ✅ ${fontFile}`)
    } catch (error) {
      failures.push(fontFile)
      console.error(`   ❌ Erreur pour ${fontFile}:`, error)
    }
  }
  console.log(`   ${fonts.size}/${FONT_FILES.length} polices téléchargées\n`)
  if (failures.length > 0) {
    throw new Error(
      `Polices non téléchargées (${failures.join(', ')}) : aucun fichier n'a été modifié`
    )
  }
  return fonts
}

function buildCSSVariablesFile(
  dsfrVersion: string,
  lightVariables: Record<string, string>,
  darkVariables: Record<string, string>
): string {
  // Light mode (default :root)
  const lightBlock = `:root {\n${Object.entries(lightVariables)
    .map(([key, value]) => `  --${key}: ${value};`)
    .join('\n')}\n}\n`

  // Dark mode — under multiple selectors for compatibility
  const darkVarsStr = Object.entries(darkVariables)
    .map(([key, value]) => `  --${key}: ${value};`)
    .join('\n')

  const darkBlock = `\n/* Dark mode — DSFR scheme.css */\n.dark,\n[data-theme="dark"],\n[data-fr-theme="dark"] {\n${darkVarsStr}\n}\n\n@media (prefers-color-scheme: dark) {\n  :root:not(.light):not([data-theme="light"]):not([data-fr-theme="light"]) {\n${darkVarsStr}\n  }\n}\n`

  const header = `/* Généré par packages/tokens/scripts/sync-dsfr.ts depuis @gouvfr/dsfr@${dsfrVersion}.\n   Ne pas modifier à la main : relancer \`pnpm --filter @dsfrkit/tokens sync:dsfr\`. */\n`
  return `${header}${lightBlock}${darkBlock}`
}

function buildVersionFile(dsfrVersion: string): string {
  return `/** Version de @gouvfr/dsfr dont proviennent les jetons et les polices (générée par sync-dsfr). */\nexport const DSFR_VERSION = '${dsfrVersion}'\n`
}

function buildThemeCssFile(): string {
  return `@import './dsfr-variables.css';\n\n/* Jetons de focus DSFR.\n  Le DSFR fixe la couleur de focus à #0a76f6 directement dans les règles\n  outline-color de core.css, sans l'exposer comme variable CSS. On la\n  déclare donc ici comme jeton unique du design system, afin qu'aucun\n  composant ne porte de couleur codée en dur et que la valeur reste\n  surchargeable. Elle est volontairement identique en thème clair et sombre.\n*/\n:root {\n  --dsfr-focus-default: #0a76f6;\n  --dsfr-focus-offset: var(--background-default-grey);\n\n  /* Voile des surfaces modales (.fr-modal), également codé en dur par le\n     DSFR et identique dans les deux thèmes. */\n  --dsfr-overlay: rgba(22, 22, 22, 0.64);\n\n  /* Fait suivre le thème aux contrôles natifs du navigateur : bouton de\n     sélection de fichier, ascenseurs, sélecteurs de date. Sans cette\n     déclaration ils restent clairs en thème sombre, car ils suivent le\n     réglage du système et non l'attribut de thème de la page. */\n  color-scheme: light;\n}\n\n.dark,\n[data-theme="dark"],\n[data-fr-theme="dark"] {\n  color-scheme: dark;\n}\n\n@media (prefers-color-scheme: dark) {\n  :root:not(.light):not([data-theme="light"]):not([data-fr-theme="light"]) {\n    color-scheme: dark;\n  }\n}\n\n/* Polices DSFR (générées par sync-dsfr) */\n\n/* Marianne - Regular */\n@font-face {\n  font-family: 'Marianne';\n  src: url('./fonts/Marianne-Regular.woff2') format('woff2'),\n    url('./fonts/Marianne-Regular.woff') format('woff');\n  font-weight: 400;\n  font-style: normal;\n  font-display: swap;\n}\n\n/* Marianne - Regular Italic */\n@font-face {\n  font-family: 'Marianne';\n  src: url('./fonts/Marianne-Regular_Italic.woff2') format('woff2'),\n    url('./fonts/Marianne-Regular_Italic.woff') format('woff');\n  font-weight: 400;\n  font-style: italic;\n  font-display: swap;\n}\n\n/* Marianne - Medium */\n@font-face {\n  font-family: 'Marianne';\n  src: url('./fonts/Marianne-Medium.woff2') format('woff2'),\n    url('./fonts/Marianne-Medium.woff') format('woff');\n  font-weight: 500;\n  font-style: normal;\n  font-display: swap;\n}\n\n/* Marianne - Medium Italic */\n@font-face {\n  font-family: 'Marianne';\n  src: url('./fonts/Marianne-Medium_Italic.woff2') format('woff2'),\n    url('./fonts/Marianne-Medium_Italic.woff') format('woff');\n  font-weight: 500;\n  font-style: italic;\n  font-display: swap;\n}\n\n/* Marianne - Bold */\n@font-face {\n  font-family: 'Marianne';\n  src: url('./fonts/Marianne-Bold.woff2') format('woff2'),\n    url('./fonts/Marianne-Bold.woff') format('woff');\n  font-weight: 700;\n  font-style: normal;\n  font-display: swap;\n}\n\n/* Marianne - Bold Italic */\n@font-face {\n  font-family: 'Marianne';\n  src: url('./fonts/Marianne-Bold_Italic.woff2') format('woff2'),\n    url('./fonts/Marianne-Bold_Italic.woff') format('woff');\n  font-weight: 700;\n  font-style: italic;\n  font-display: swap;\n}\n\n/* Spectral - Regular (pour les titres) */\n@font-face {\n  font-family: 'Spectral';\n  src: url('./fonts/Spectral-Regular.woff2') format('woff2'),\n    url('./fonts/Spectral-Regular.woff') format('woff');\n  font-weight: 400;\n  font-style: normal;\n  font-display: swap;\n}\n\n/* Spectral - ExtraBold */\n@font-face {\n  font-family: 'Spectral';\n  src: url('./fonts/Spectral-ExtraBold.woff2') format('woff2'),\n    url('./fonts/Spectral-ExtraBold.woff') format('woff');\n  font-weight: 800;\n  font-style: normal;\n  font-display: swap;\n}\n\n/*\n  Support des artworks DSFR.\n  Ces classes sont utilisées dans les SVG DSFR via <use className="...">\n  pour adapter automatiquement les couleurs aux thèmes clair et sombre.\n  Elles ne proviennent pas du CSS officiel : elles doivent être conservées\n  à chaque régénération.\n*/\n.fr-artwork-decorative {\n  fill: var(--artwork-decorative-blue-france);\n}\n\n.fr-artwork-minor {\n  fill: var(--artwork-minor-red-marianne);\n}\n\n.fr-artwork-major {\n  fill: var(--artwork-major-blue-france);\n}\n`
}

/** Fichier à écrire, chemin relatif à la racine du paquet tokens. */
export interface SyncFile {
  path: string
  content: string | Buffer
}

export interface SyncOptions {
  /** Version épinglée ; sans elle, la dernière version publiée. */
  requestedVersion?: string
  /** Téléchargement (remplaçable dans les tests). */
  fetch?: Fetcher
}

/**
 * Télécharge le CSS et les polices du DSFR, valide le tout et prépare en
 * mémoire tous les fichiers à écrire. Ne touche jamais au disque : une erreur
 * à n'importe quelle étape laisse les fichiers existants intacts.
 */
export async function prepareSync({
  requestedVersion,
  fetch = fetchFile,
}: SyncOptions = {}): Promise<{ dsfrVersion: string; files: SyncFile[] }> {
  console.log('📦 Vérification de la dernière version DSFR...')
  const latestVersion = await fetch('https://registry.npmjs.org/@gouvfr/dsfr/latest', true)
    .then((data) => (JSON.parse(String(data)) as { version: string }).version)
    .catch((error) => {
      // Sans accès au registre, une version épinglée suffit à synchroniser.
      if (!requestedVersion) throw error
      console.warn(`   ⚠️ Registre npm injoignable (${error}), version épinglée utilisée`)
      return requestedVersion
    })
  console.log(`   Latest version: ${latestVersion}`)

  const dsfrVersion = requestedVersion ?? latestVersion
  if (dsfrVersion.includes('-')) {
    console.warn(`   ⚠️ ${dsfrVersion} est une pré-version : à ne pas publier telle quelle`)
  }
  console.log(`Version cible : ${dsfrVersion}\n`)

  console.log('📥 Téléchargement du CSS DSFR (core + scheme)...')
  const coreCss = String(
    await fetch(`https://unpkg.com/@gouvfr/dsfr@${dsfrVersion}/dist/core/core.css`, true)
  )
  console.log(`   core.css: ${coreCss.length} caractères`)
  const schemeCss = String(
    await fetch(`https://unpkg.com/@gouvfr/dsfr@${dsfrVersion}/dist/scheme/scheme.css`, true)
  )
  console.log(`   scheme.css: ${schemeCss.length} caractères\n`)

  console.log('🔍 Analyse des variables CSS (light mode)...')
  const lightVariables = extractScopedVariables(coreCss, ':root')
  console.log(`   ${Object.keys(lightVariables).length} variables trouvées\n`)

  console.log('🌙 Analyse des variables CSS (dark mode)...')
  // Le thème sombre est décrit par scheme.css, mais core.css porte aussi
  // quelques surcharges sombres (dont --shadow-color) sous le même sélecteur.
  const darkVariables = {
    ...extractScopedVariables(schemeCss, ':root[data-fr-theme=dark]'),
    ...extractScopedVariables(coreCss, ':root[data-fr-theme=dark]'),
  }
  console.log(`   ${Object.keys(darkVariables).length} variables dark trouvées\n`)

  if (Object.keys(lightVariables).length === 0 || Object.keys(darkVariables).length === 0) {
    throw new Error('Aucune variable DSFR trouvée dans core.css ou scheme.css')
  }

  console.log('🎨 Extraction des couleurs...')
  const colors = extractColors(lightVariables)
  console.log(`   ${Object.keys(colors).length} couleurs extraites\n`)

  console.log('Échantillon:')
  Object.entries(colors)
    .slice(0, 10)
    .forEach(([name, value]) => {
      console.log(`   --${name}: ${value}`)
    })

  const fonts = await downloadFonts(dsfrVersion, fetch)

  const report = {
    timestamp: new Date().toISOString(),
    dsfrVersion,
    latestVersion,
    variablesCount: Object.keys(lightVariables).length,
    darkVariablesCount: Object.keys(darkVariables).length,
    colorsCount: Object.keys(colors).length,
    fontsCount: fonts.size,
    needsUpdate: latestVersion !== dsfrVersion,
  }

  return {
    dsfrVersion,
    files: [
      {
        path: 'src/dsfr-variables.css',
        content: buildCSSVariablesFile(dsfrVersion, lightVariables, darkVariables),
      },
      { path: 'src/dsfr-version.ts', content: buildVersionFile(dsfrVersion) },
      // theme.css importe les variables et déclare les @font-face.
      { path: 'src/theme.css', content: buildThemeCssFile() },
      ...[...fonts].map(([name, data]) => ({ path: `src/fonts/${name}`, content: data })),
      { path: '.sync-report.json', content: `${JSON.stringify(report, null, 2)}\n` },
    ],
  }
}

/** Écrit les fichiers préparés par `prepareSync`, une fois tout téléchargé et validé. */
export async function writeSyncFiles(
  files: SyncFile[],
  rootDir = path.join(__dirname, '..')
): Promise<void> {
  for (const file of files) {
    const target = path.join(rootDir, file.path)
    await fs.mkdir(path.dirname(target), { recursive: true })
    await fs.writeFile(target, file.content)
    console.log(`📝 packages/tokens/${file.path}`)
  }
}

async function main(): Promise<void> {
  console.log('🔄 Synchronisation avec le DSFR officiel...')
  try {
    const { files } = await prepareSync({ requestedVersion: getRequestedVersion() })
    await writeSyncFiles(files)
    console.log('\n✅ Synchronisation terminée, rapport : .sync-report.json')
  } catch (error) {
    console.error('\n❌ Erreur:', error)
    process.exit(1)
  }
}

// N'exécute la synchronisation que lorsque le script est lancé directement.
const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : ''
if (invokedPath === fileURLToPath(import.meta.url)) {
  main()
}
