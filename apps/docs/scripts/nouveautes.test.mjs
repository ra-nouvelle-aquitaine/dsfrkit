import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { missingNotes } from './check-nouveautes.mjs'
import {
  firstVersion,
  groupByVersion,
  parseNote,
  parseReleaseDates,
  readNouveautes,
} from './nouveautes.mjs'

const note = (header, body) => `---\n${header}\n---\n\n${body}\n`

describe('parseNote', () => {
  it('lit l’en-tête, le texte, la liste, le code et la section « À faire »', () => {
    const parsed = parseNote(
      note(
        'titre: Un titre : avec deux points\ntype: a-adapter\ncomposants: Modal, Sheet\nversion: 1.2.3',
        'Une phrase\nsur deux lignes.\n\n- un\n- deux\n  suite\n\n```tsx\n<A />\n\n# pas un titre\n```\n\n## À faire\n\nVérifier.'
      ),
      'exemple.md'
    )
    assert.deepEqual(parsed, {
      id: 'exemple',
      title: 'Un titre : avec deux points',
      type: 'a-adapter',
      components: ['Modal', 'Sheet'],
      package: 'react',
      version: '1.2.3',
      content: [
        { kind: 'text', text: 'Une phrase sur deux lignes.' },
        { kind: 'list', items: ['un', 'deux suite'] },
        { kind: 'code', language: 'tsx', code: '<A />\n\n# pas un titre' },
      ],
      todo: [{ kind: 'text', text: 'Vérifier.' }],
    })
  })

  it('refuse une note mal formée en nommant le fichier', () => {
    const cases = [
      ['Sans en-tête', /en-tête/],
      [note('type: nouveau', 'Texte'), /titre/],
      [note('titre: A\ntype: super', 'Texte'), /type/],
      [note('titre: A\ntype: nouveau\nauteur: moi', 'Texte'), /auteur/],
      [note('titre: A\ntype: nouveau\nversion: v2', 'Texte'), /version/],
      [note('titre: A\ntype: nouveau\npaquet: docs', 'Texte'), /paquet/],
      [note('titre: A\ntype: nouveau', ''), /vide/],
      [note('titre: A\ntype: nouveau', '### Autre titre'), /titre/],
      [note('titre: A\ntype: nouveau', '```tsx\n<A />'), /refermé/],
      [note('titre: A\ntype: a-adapter', 'Texte'), /À faire/],
    ]
    for (const [source, message] of cases) {
      assert.throws(() => parseNote(source, 'x.md'), message)
      assert.throws(() => parseNote(source, 'x.md'), /nouveautes\/x\.md/)
    }
  })
})

describe('versions', () => {
  it('retient la première version stable, puis la première préversion', () => {
    const tags = ['1.10.0', '1.9.0', '1.9.0-beta.2'].map((v) => `@dsfrkit/react@${v}`)
    assert.equal(firstVersion(tags), '1.9.0')
    assert.equal(
      firstVersion(['@dsfrkit/react@2.0.0-beta.10', '@dsfrkit/react@2.0.0-beta.2']),
      '2.0.0-beta.2'
    )
    assert.equal(firstVersion([]), null)
  })

  it('range la prochaine version d’abord, puis les plus récentes', () => {
    const notes = [
      { id: 'b', type: 'ameliore', version: '1.9.0' },
      { id: 'a', type: 'a-adapter', version: '1.9.0' },
      { id: 'c', type: 'nouveau', version: '1.9.0' },
      { id: 'd', type: 'nouveau', version: null },
      { id: 'e', type: 'nouveau', version: '1.10.0' },
    ].map((n) => ({ ...n, package: 'react' }))
    const groups = groupByVersion(notes, { react: { '1.9.0': '2026-12-16' } })
    assert.deepEqual(
      groups.map((group) => [group.version, group.date, group.notes.map((n) => n.id).join('')]),
      [
        [null, null, 'd'],
        ['1.10.0', null, 'e'],
        ['1.9.0', '2026-12-16', 'cba'],
      ]
    )
  })

  it('sépare les paquets et les range par date', () => {
    const notes = [
      { id: 'a', type: 'nouveau', package: 'react', version: '1.13.0' },
      { id: 'b', type: 'nouveau', package: 'cli', version: '1.5.0' },
      { id: 'c', type: 'nouveau', package: 'react', version: '1.12.0' },
      { id: 'd', type: 'nouveau', package: 'cli', version: null },
      { id: 'e', type: 'nouveau', package: 'react', version: null },
    ]
    const dates = {
      react: { '1.13.0': '2027-01-20', '1.12.0': '2026-12-26' },
      cli: { '1.5.0': '2027-01-10' },
    }
    assert.deepEqual(
      groupByVersion(notes, dates).map((g) => `${g.package}@${g.version}:${g.notes.length}`),
      ['react@null:2', 'react@1.13.0:1', 'cli@1.5.0:1', 'react@1.12.0:1']
    )
  })

  it('lit les dates dans les titres du CHANGELOG', () => {
    const changelog = '# [v1.2.0](https://x/compare/a...b) (2026-01-02)\n\n# v1.0.0 (2025-12-31)\n'
    assert.deepEqual(parseReleaseDates(changelog), { '1.2.0': '2026-01-02', '1.0.0': '2025-12-31' })
  })
})

describe('contrôle des demandes de fusion', () => {
  const commits = ['✨ tiroir : nouvelle taille', '🐛 onglets : ombre']

  it('signale une nouveauté sans note', () => {
    assert.deepEqual(missingNotes(commits, []), ['✨ tiroir : nouvelle taille'])
    assert.deepEqual(missingNotes(commits, ['apps/docs/nouveautes/index.html']), [
      '✨ tiroir : nouvelle taille',
    ])
  })

  it('se tait avec une note, ou sans nouveauté', () => {
    assert.deepEqual(missingNotes(commits, ['apps/docs/nouveautes/tiroir.md']), [])
    assert.deepEqual(missingNotes(['🐛 onglets : ombre'], []), [])
  })
})

it('toutes les notes du dépôt sont valides', () => {
  assert.ok(readNouveautes().length > 0)
})
