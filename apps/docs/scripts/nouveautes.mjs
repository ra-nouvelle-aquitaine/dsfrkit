import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

/**
 * Lecture des notes de la page « Nouveautés » (`apps/docs/nouveautes/*.md`).
 *
 * Le format, décrit dans CONTRIBUTING.md, est volontairement réduit : un
 * en-tête, des paragraphes, des listes, des blocs de code et une section
 * « ## À faire ». Une note mal formée lève une erreur, qui arrête le build.
 */

const docsDir = path.resolve(import.meta.dirname, '..')
export const NOTES_DIR = path.join(docsDir, 'nouveautes')
const STORIES_DIR = path.join(docsDir, 'src/stories')
const PACKAGES_DIR = path.resolve(docsDir, '../../packages')

/** Types de note, dans l'ordre d'affichage au sein d'une version. */
export const TYPES = ['nouveau', 'ameliore', 'a-adapter']
/** Paquets publiés : une note porte la version de l'un d'eux, `react` par défaut. */
export const PACKAGES = ['react', 'cli', 'config', 'icons', 'tokens']
const KEYS = ['titre', 'type', 'composants', 'paquet', 'version']
const TODO_HEADING = '## À faire'

/** Découpe le corps d'une note en paragraphes, listes et blocs de code. */
function parseBlocks(text, fail) {
  const blocks = []
  let paragraph = []
  let list = null
  const flush = () => {
    if (paragraph.length) blocks.push({ kind: 'text', text: paragraph.join(' ') })
    if (list) blocks.push({ kind: 'list', items: list })
    paragraph = []
    list = null
  }

  const lines = text.split('\n')
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const fence = line.match(/^```(\w*)$/)
    if (fence) {
      flush()
      const end = lines.indexOf('```', i + 1)
      if (end === -1) fail('bloc de code jamais refermé')
      blocks.push({
        kind: 'code',
        language: fence[1] || 'tsx',
        code: lines.slice(i + 1, end).join('\n'),
      })
      i = end
    } else if (!line.trim()) {
      flush()
    } else if (/^#{1,6} /.test(line)) {
      fail(`titre « ${line} » non prévu : seul « ${TODO_HEADING} » est permis, une fois`)
    } else if (line.startsWith('- ')) {
      if (paragraph.length) flush()
      list = [...(list ?? []), line.slice(2).trim()]
    } else if (list) {
      // Suite d'un élément de liste sur plusieurs lignes.
      list[list.length - 1] += ` ${line.trim()}`
    } else {
      paragraph.push(line.trim())
    }
  }
  flush()
  return blocks
}

/** Analyse une note. `source` est le contenu du fichier, `file` son nom. */
export function parseNote(source, file) {
  const fail = (message) => {
    throw new Error(`nouveautes/${file} : ${message}`)
  }

  const parts = source.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!parts) fail('en-tête « --- » manquant')
  const [, header, body] = parts

  const meta = {}
  for (const line of header.split('\n')) {
    const entry = line.match(/^(\w+):\s*(.+)$/)
    if (!entry || !KEYS.includes(entry[1])) {
      fail(`ligne d'en-tête « ${line} » inconnue (attendu : ${KEYS.join(', ')})`)
    }
    meta[entry[1]] = entry[2].trim()
  }

  if (!meta.titre) fail('« titre » manquant')
  if (!TYPES.includes(meta.type)) fail(`« type » doit valoir ${TYPES.join(', ')}`)
  if (meta.paquet && !PACKAGES.includes(meta.paquet)) {
    fail(`« paquet » doit valoir ${PACKAGES.join(', ')}`)
  }
  if (meta.version && !/^\d+\.\d+\.\d+$/.test(meta.version)) fail('« version » attendue : 1.2.3')

  const sections = body.split(`\n${TODO_HEADING}\n`)
  const content = parseBlocks(sections[0], fail)
  const todo = parseBlocks(sections.slice(1).join(`\n${TODO_HEADING}\n`), fail)
  if (!content.length) fail('la note est vide')
  if (meta.type === 'a-adapter' && !todo.length) {
    fail(`une note « a-adapter » dit quoi faire dans une section « ${TODO_HEADING} »`)
  }

  return {
    id: file.replace(/\.md$/, ''),
    title: meta.titre,
    type: meta.type,
    components: meta.composants?.split(',').map((name) => name.trim()) ?? [],
    package: meta.paquet ?? 'react',
    version: meta.version ?? null,
    content,
    todo,
  }
}

/** Identifiant Storybook de la page d'un composant, lu dans le titre de sa story. */
function storyId(component, file) {
  const story = path.join(STORIES_DIR, `${component}.stories.tsx`)
  if (!existsSync(story)) {
    throw new Error(
      `nouveautes/${file} : aucune story « ${component}.stories.tsx » pour « composants »`
    )
  }
  const title = readFileSync(story, 'utf8').match(/^ {2}title: '([^']+)'/m)?.[1]
  if (!title) throw new Error(`${component}.stories.tsx : titre de la story introuvable`)
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

/**
 * Parmi les tags qui contiennent une note, celui où elle est parue : la plus
 * petite version stable ou, à défaut, la plus petite préversion.
 */
export function firstVersion(tags) {
  const versions = tags
    .map((tag) => tag.slice(tag.lastIndexOf('@') + 1))
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
  return versions.find((version) => !version.includes('-')) ?? versions[0] ?? null
}

const git = (...args) =>
  execFileSync('git', args, { cwd: docsDir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
    .split('\n')
    .filter(Boolean)

/**
 * Version du paquet parue avec la note, d'après le commit qui l'a ajoutée.
 * `null` tant qu'elle n'est pas publiée, ou sans historique git complet
 * (checkout superficiel).
 *
 * Les renommages ne sont pas suivis : `--follow` cherche aussi les copies et
 * rattacherait une note neuve à une ancienne qui lui ressemble. Une note publiée
 * que l'on renomme doit donc recevoir `version`.
 */
function publishedVersion(file, name) {
  try {
    const [commit] = git('log', '-1', '--diff-filter=A', '--format=%H', '--', `nouveautes/${file}`)
    if (!commit) return null
    return firstVersion(git('tag', '--contains', commit, '--list', `@dsfrkit/${name}@*`))
  } catch {
    return null
  }
}

/** Dates de publication (AAAA-MM-JJ) par version, lues dans le CHANGELOG. */
export function parseReleaseDates(changelog) {
  const titles = changelog.matchAll(
    /^#{1,3} \[?v?(\d+\.\d+\.\d+[-\w.]*)\]?.*\((\d{4}-\d{2}-\d{2})\)/gm
  )
  return Object.fromEntries(Array.from(titles, ([, version, date]) => [version, date]))
}

/**
 * Regroupe les notes par version publiée, de la prochaine à la plus ancienne.
 * `dates` donne, par paquet, la date de chaque version.
 */
export function groupByVersion(notes, dates = {}) {
  const groups = Map.groupBy(notes, (note) => note.version && `${note.package}@${note.version}`)
  return Array.from(groups.values(), (list) => ({
    package: list[0].version ? list[0].package : 'react',
    version: list[0].version,
    date: dates[list[0].package]?.[list[0].version] ?? null,
    notes: list.toSorted(
      (a, b) => TYPES.indexOf(a.type) - TYPES.indexOf(b.type) || a.id.localeCompare(b.id)
    ),
  })).sort((a, b) => {
    if (a.version === null) return -1
    if (b.version === null) return 1
    if (a.package === b.package) {
      return b.version.localeCompare(a.version, 'en', { numeric: true })
    }
    // Les numéros de deux paquets ne se comparent pas : la date les départage.
    return (
      (b.date ?? '').localeCompare(a.date ?? '') ||
      PACKAGES.indexOf(a.package) - PACKAGES.indexOf(b.package)
    )
  })
}

export function listNoteFiles() {
  return readdirSync(NOTES_DIR).filter((file) => file.endsWith('.md'))
}

/** Toutes les versions et leurs notes, prêtes à afficher. */
export function readNouveautes() {
  const notes = listNoteFiles().map((file) => {
    const note = parseNote(readFileSync(path.join(NOTES_DIR, file), 'utf8'), file)
    return {
      ...note,
      version: note.version ?? publishedVersion(file, note.package),
      components: note.components.map((name) => ({ name, story: storyId(name, file) })),
    }
  })
  const dates = Object.fromEntries(
    PACKAGES.map((name) => {
      const changelog = path.join(PACKAGES_DIR, name, 'CHANGELOG.md')
      return [name, existsSync(changelog) ? parseReleaseDates(readFileSync(changelog, 'utf8')) : {}]
    })
  )
  return groupByVersion(notes, dates)
}
