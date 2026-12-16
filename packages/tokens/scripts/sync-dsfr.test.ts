import fs from 'node:fs/promises'
import { afterEach, beforeEach, describe, expect, it, type MockInstance, vi } from 'vitest'
import { type Fetcher, prepareSync } from './sync-dsfr'

const CORE_CSS =
  ':root { --blue-france-sun-113-625: #000091; } :root[data-fr-theme=dark] { --shadow-color: #000; }'
const SCHEME_CSS = ':root[data-fr-theme=dark] { --blue-france-sun-113-625: #8585f6; }'

/** Faux téléchargement : CSS et polices disponibles, sauf `missing`. */
function fakeFetch(missing?: string): Fetcher {
  return async (url) => {
    if (url.includes('registry.npmjs.org')) return JSON.stringify({ version: '1.15.4' })
    if (url.endsWith('core.css')) return CORE_CSS
    if (url.endsWith('scheme.css')) return SCHEME_CSS
    if (missing && url.endsWith(`/${missing}`)) throw new Error(`HTTP 404 pour ${url}`)
    return Buffer.from('police')
  }
}

describe('sync-dsfr', () => {
  let spies: MockInstance[]

  beforeEach(() => {
    spies = (['log', 'warn', 'error'] as const).map((method) =>
      vi.spyOn(console, method).mockImplementation(() => {})
    )
  })

  afterEach(() => {
    for (const spy of spies) spy.mockRestore()
  })

  it('prépare en mémoire tous les fichiers quand tout est téléchargé', async () => {
    const { dsfrVersion, files } = await prepareSync({
      requestedVersion: '1.15.4',
      fetch: fakeFetch(),
    })

    expect(dsfrVersion).toBe('1.15.4')
    const paths = files.map((file) => file.path)
    expect(paths).toEqual(
      expect.arrayContaining([
        'src/dsfr-variables.css',
        'src/dsfr-version.ts',
        'src/theme.css',
        'src/fonts/Marianne-Regular.woff2',
        'src/fonts/Spectral-ExtraBold.woff',
        '.sync-report.json',
      ])
    )
    const css = files.find((file) => file.path === 'src/dsfr-variables.css')?.content
    expect(css).toContain('--blue-france-sun-113-625: #000091;')
    expect(css).toContain('--blue-france-sun-113-625: #8585f6;')
  })

  it("échoue sans rien préparer quand une police manque : aucun fichier n'est écrit", async () => {
    const writeFile = vi.spyOn(fs, 'writeFile')
    const mkdir = vi.spyOn(fs, 'mkdir')
    await expect(
      prepareSync({ requestedVersion: '1.15.4', fetch: fakeFetch('Marianne-Bold.woff2') })
    ).rejects.toThrow(/Marianne-Bold\.woff2.*aucun fichier n'a été modifié/)
    expect(writeFile).not.toHaveBeenCalled()
    expect(mkdir).not.toHaveBeenCalled()
    writeFile.mockRestore()
    mkdir.mockRestore()
  })

  it('échoue quand le CSS ne contient aucune variable', async () => {
    const fetch: Fetcher = async (url) =>
      url.endsWith('.css') ? '<html>maintenance</html>' : fakeFetch()(url)
    await expect(prepareSync({ requestedVersion: '1.15.4', fetch })).rejects.toThrow(
      /Aucune variable DSFR/
    )
  })
})
