// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const packageRoot = resolve(__dirname, '..')
const { main, module, types, exports } = JSON.parse(
  readFileSync(join(packageRoot, 'package.json'), 'utf8')
)
const tsupConfig = readFileSync(join(packageRoot, 'tsup.config.ts'), 'utf8')
const entries = [...tsupConfig.matchAll(/'(src\/[^']+\.tsx?)'/g)].map((match) => match[1])

/** Source dont tsup tire un fichier livré : dist/hooks/index.mjs vient de src/hooks/index. */
const sourceOf = (file: string) => file.replace('./dist/', 'src/').replace(/\.(d\.ts|mjs|js)$/, '')

const hasEntry = (file: string) =>
  entries.some((entry) => entry.replace(/\.tsx?$/, '') === sourceOf(file))

describe('entrées du paquet @dsfrkit/react', () => {
  it('compile un fichier pour chaque entrée annoncée', () => {
    const announced = [
      main,
      module,
      types,
      ...Object.values<Record<string, string>>(exports).flatMap((entry) => Object.values(entry)),
    ].filter((file) => !file.includes('*'))

    expect(announced.length).toBeGreaterThan(10)
    expect(announced.filter((file) => !hasEntry(file))).toEqual([])
  })

  it('part de sources qui existent', () => {
    expect(entries.filter((entry) => !existsSync(join(packageRoot, entry)))).toEqual([])
  })
})
