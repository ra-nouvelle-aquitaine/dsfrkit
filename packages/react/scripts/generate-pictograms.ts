/**
 * Génère src/components/ui/pictograms.ts depuis les pictogrammes officiels du DSFR
 * (`@gouvfr/dsfr/dist/artwork/pictograms`).
 *
 * Usage :
 *   pnpm --filter @dsfrkit/react generate:pictograms                  # version des jetons (DSFR_VERSION)
 *   DSFR_VERSION=1.15.4 pnpm --filter @dsfrkit/react generate:pictograms
 *
 * Par défaut, la version est celle des jetons (@dsfrkit/tokens, src/dsfr-version.ts),
 * pour que pictogrammes, variables et polices proviennent de la même version du DSFR.
 */

import { execFileSync } from 'node:child_process'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { fetchFile, getRequestedVersion } from '../../tokens/scripts/sync-dsfr'
import { DSFR_VERSION as TOKENS_DSFR_VERSION } from '../../tokens/src/dsfr-version'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const OUTPUT = path.join(__dirname, '../src/components/ui/pictograms.ts')
const LAYERS = ['decorative', 'minor', 'major'] as const

type Layer = (typeof LAYERS)[number]

interface ParsedPath {
  d: string
  fillRule?: 'evenodd'
}

interface ParsedPictogram {
  name: string
  category: string
  layers: Record<Layer, ParsedPath[]>
}

const pascal = (value: string) =>
  value
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join('')

const normalizeD = (d: string) => d.replace(/\s+/g, ' ').trim()

/** Extrait les chemins de chaque couche (`<symbol id="artwork-…">`) d'un SVG DSFR. */
export function parsePictogramSvg(svg: string): Record<Layer, ParsedPath[]> {
  const layers = {} as Record<Layer, ParsedPath[]>
  for (const layer of LAYERS) {
    const symbol = svg.match(new RegExp(`<symbol id="artwork-${layer}">([\\s\\S]*?)</symbol>`))
    if (!symbol) throw new Error(`Couche ${layer} introuvable`)
    layers[layer] = [...symbol[1].matchAll(/<path\b([^>]*)>/g)].map(([, attrs]) => {
      const d = attrs.match(/\bd="([^"]*)"/)
      if (!d) throw new Error(`Chemin sans attribut d dans la couche ${layer}`)
      const fillRule = attrs.match(/\bfill-rule="([^"]*)"/)?.[1]
      return fillRule === 'evenodd' ? { d: normalizeD(d[1]), fillRule } : { d: normalizeD(d[1]) }
    })
    if (layers[layer].length === 0) throw new Error(`Couche ${layer} vide`)
  }
  return layers
}

const quote = (value: string) => `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`

function renderPictogram({ name, category, layers }: ParsedPictogram): string {
  const lines = [
    `export const pictogram${pascal(category)}${pascal(name)}: ArtworkData = {`,
    `  name: ${quote(name)},`,
    `  category: ${quote(category)},`,
  ]
  for (const layer of LAYERS) {
    lines.push(`  ${layer}: ${quote(layers[layer].map((p) => p.d).join(' '))},`)
  }
  // Le détail des chemins n'est utile que si une couche en compte plusieurs ou
  // utilise la règle evenodd : sinon la chaîne seule suffit à un rendu exact.
  const detailed = LAYERS.filter(
    (layer) => layers[layer].length > 1 || layers[layer].some((p) => p.fillRule)
  )
  if (detailed.length > 0) {
    lines.push('  paths: {')
    for (const layer of detailed) {
      lines.push(`    ${layer}: [`)
      for (const p of layers[layer]) {
        lines.push(
          p.fillRule
            ? `      { d: ${quote(p.d)}, fillRule: '${p.fillRule}' },`
            : `      { d: ${quote(p.d)} },`
        )
      }
      lines.push('    ],')
    }
    lines.push('  },')
  }
  lines.push('}')
  return lines.join('\n')
}

async function mapLimit<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>) {
  const results: R[] = new Array(items.length)
  let next = 0
  await Promise.all(
    Array.from({ length: limit }, async () => {
      while (next < items.length) {
        const index = next++
        results[index] = await fn(items[index])
      }
    })
  )
  return results
}

async function main(): Promise<void> {
  const version = getRequestedVersion() ?? TOKENS_DSFR_VERSION
  const base = `https://unpkg.com/@gouvfr/dsfr@${version}/dist/artwork/pictograms/`
  console.log(`📦 Pictogrammes DSFR ${version}`)

  const meta = JSON.parse((await fetchFile(`${base}?meta`, true)) as string) as {
    files: { path: string }[]
  }
  const entries = meta.files
    .map((file) => file.path.match(/\/pictograms\/([^/]+)\/([^/]+)\.svg$/))
    .filter((match): match is RegExpMatchArray => match !== null)
    .map(([, category, name]) => ({ category, name }))
    .sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name))

  const pictograms = await mapLimit(entries, 8, async ({ category, name }) => {
    const svg = (await fetchFile(`${base}${category}/${name}.svg`, true)) as string
    try {
      return { category, name, layers: parsePictogramSvg(svg) }
    } catch (error) {
      throw new Error(`${category}/${name} : ${(error as Error).message}`)
    }
  })
  console.log(`   ${pictograms.length} pictogrammes lus`)

  const byCategory = new Map<string, string[]>()
  for (const p of pictograms) {
    const list = byCategory.get(p.category) ?? []
    list.push(`pictogram${pascal(p.category)}${pascal(p.name)}`)
    byCategory.set(p.category, list)
  }

  const content = `/**
 * Pictogrammes officiels du DSFR
 * ${pictograms.length} pictogrammes extraits de @gouvfr/dsfr@${version} (dist/artwork/pictograms)
 * Généré par packages/react/scripts/generate-pictograms.ts — ne pas modifier manuellement
 */

import type { ArtworkData } from './artwork'

/** Version du DSFR dont proviennent les pictogrammes */
export const PICTOGRAMS_DSFR_VERSION = '${version}'

${pictograms.map(renderPictogram).join('\n\n')}

/** Tous les pictogrammes par catégorie */
export const pictogramsByCategory: Record<string, ArtworkData[]> = {
${[...byCategory]
  .map(
    ([category, names]) =>
      `  ${quote(category)}: [\n${names.map((n) => `    ${n},`).join('\n')}\n  ],`
  )
  .join('\n')}
}

/** Liste de tous les pictogrammes */
export const allPictograms: ArtworkData[] = [
${[...byCategory.values()]
  .flat()
  .map((n) => `  ${n},`)
  .join('\n')}
]

/** Lookup par nom "catégorie/nom" (ex: "environment/sun") */
export const artworkByName: Record<string, ArtworkData> = Object.fromEntries(
  allPictograms.map((p) => [\`\${p.category}/\${p.name}\`, p])
)
`

  await fs.writeFile(OUTPUT, content)
  try {
    execFileSync('pnpm', ['exec', 'biome', 'format', '--write', OUTPUT], { stdio: 'ignore' })
  } catch {
    console.warn('   ⚠️ biome indisponible : fichier généré sans mise en forme')
  }
  console.log(`📝 ${path.relative(process.cwd(), OUTPUT)}`)
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : ''
if (invokedPath === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error('❌', error)
    process.exit(1)
  })
}
