import { execFileSync } from 'node:child_process'
import path from 'node:path'
import { readNouveautes } from './nouveautes.mjs'

/**
 * Contrôle d'une demande de fusion : `node check-nouveautes.mjs <base>`.
 *
 * Avertit, sans bloquer, quand un commit ✨ ou 💥 touche un paquet publié et
 * qu'aucune note n'accompagne la branche. Une note mal formée, elle, échoue.
 */

const root = path.resolve(import.meta.dirname, '../../..')
const NOTE = /^apps\/docs\/nouveautes\/[^/]+\.md$/

/** Titres des commits qui méritent une note, ou aucun si la branche en apporte une. */
export function missingNotes(commits, changedNotes) {
  if (changedNotes.some((file) => NOTE.test(file))) return []
  return commits.filter((subject) => /^(✨|💥)/u.test(subject))
}

if (process.argv[1] === import.meta.filename) {
  readNouveautes()

  const base = process.argv[2]
  if (!base) throw new Error('Branche de base attendue : node check-nouveautes.mjs origin/main')
  const git = (...args) =>
    execFileSync('git', args, { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean)

  const commits = git('log', '--no-merges', '--format=%s', `${base}..HEAD`, '--', 'packages')
  const notes = git(
    '-c',
    'core.quotePath=false',
    'diff',
    '--name-only',
    '--diff-filter=AMR',
    `${base}...HEAD`,
    '--',
    'apps/docs/nouveautes'
  )
  const missing = missingNotes(commits, notes)

  if (missing.length) {
    const list = missing.map((subject) => `« ${subject} »`).join(', ')
    console.log(
      `::warning title=Note de nouveauté manquante::${list} : ajoutez une note dans apps/docs/nouveautes si ce changement se voit dans un projet qui utilise DSFRKit (voir CONTRIBUTING.md, « Annoncer une nouveauté »).`
    )
  } else {
    console.log('Nouveautés : rien à signaler.')
  }
}
