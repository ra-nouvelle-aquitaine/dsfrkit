// @vitest-environment node
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { isAbsolute, join, resolve } from 'node:path'
import { build } from 'vite'
import { afterAll, describe, expect, it } from 'vitest'

const packageRoot = resolve(__dirname, '..')
const packageJson = JSON.parse(readFileSync(join(packageRoot, 'package.json'), 'utf8'))

// Chaînes propres à des modules lourds qu'un import de Button seul ne doit pas embarquer.
const markers = {
  // Premier tracé du catalogue de pictogrammes (~500 Ko).
  pictograms: 'M61 73a1.001 1.001 0 0 1 0-2',
  autocomplete: '--autocomplete-list-max-height',
}

describe('tree-shaking de @dsfrkit/react', () => {
  const workDir = mkdtempSync(join(tmpdir(), 'dsfrkit-treeshake-'))

  afterAll(() => {
    rmSync(workDir, { recursive: true, force: true })
  })

  it('déclare le paquet sans effet de bord', () => {
    // Sans ce champ, webpack et Next.js gardent tous les modules réexportés par l'index.
    expect(packageJson.sideEffects).toBe(false)
  })

  it("donne une entrée tsup à chaque composant réexporté par l'index", () => {
    // Un composant sans entrée est copié dans dist/index.mjs : esbuild le garde alors même inutilisé.
    const index = readFileSync(join(packageRoot, 'src/index.ts'), 'utf8')
    const tsupConfig = readFileSync(join(packageRoot, 'tsup.config.ts'), 'utf8')
    const modules = new Set(
      [...index.matchAll(/from '\.\/(components\/ui\/[a-z0-9-]+)'/g)].map((match) => match[1])
    )
    const missing = [...modules].filter(
      (module) =>
        !tsupConfig.includes(`'src/${module}.tsx'`) && !tsupConfig.includes(`'src/${module}.ts'`)
    )
    expect(modules.size).toBeGreaterThan(50)
    expect(missing).toEqual([])
  })

  it("n'embarque que Button quand on importe Button depuis l'index", async () => {
    const entry = join(workDir, 'entry.js')
    writeFileSync(
      entry,
      `import { Button } from ${JSON.stringify(join(packageRoot, 'src/index.ts'))}\nexport default Button\n`
    )

    const result = await build({
      configFile: false,
      logLevel: 'silent',
      root: workDir,
      build: {
        write: false,
        minify: false,
        rollupOptions: {
          input: entry,
          // En mode application, Vite retire les exports de l'entrée : on les garde pour mesurer Button.
          preserveEntrySignatures: 'strict',
          // Les dépendances (React, Radix…) restent externes : seul le code du paquet est mesuré.
          external: (id) => !id.startsWith('.') && !isAbsolute(id) && !id.startsWith('\0'),
          output: { format: 'es' },
        },
      },
    })

    const outputs = Array.isArray(result) ? result : [result]
    const code = outputs
      .flatMap((output) => ('output' in output ? output.output : []))
      .map((chunk) => (chunk.type === 'chunk' ? chunk.code : ''))
      .join('\n')

    expect(code).toContain('Button')
    expect(code).not.toContain(markers.pictograms)
    expect(code).not.toContain(markers.autocomplete)
    // Garde-fou grossier : Button et ses utilitaires tiennent largement sous 50 Ko non minifiés.
    expect(code.length).toBeLessThan(50_000)
  }, 60_000)
})
