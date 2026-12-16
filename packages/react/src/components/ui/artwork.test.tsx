import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Artwork, type ArtworkData, allPictograms, artworkByName } from './artwork'
import { PICTOGRAMS_DSFR_VERSION, pictogramHealthDoctor } from './pictograms'

const layers = ['decorative', 'minor', 'major'] as const

// Même version que les jetons (packages/tokens/src/dsfr-version.ts)
const DSFR_VERSION = '1.15.4'

describe('Pictogrammes DSFR', () => {
  it('reprend les 102 pictogrammes de la version des jetons', () => {
    expect(PICTOGRAMS_DSFR_VERSION).toBe(DSFR_VERSION)
    expect(allPictograms).toHaveLength(102)
    expect(Object.keys(artworkByName)).toHaveLength(102)
    // Pictogrammes à remplissage evenodd, absents de l'ancienne extraction
    for (const name of ['buildings/base', 'document/driving-license-new', 'map/backpack']) {
      expect(artworkByName[name]).toBeDefined()
    }
  })

  it('garde tous les chemins de chaque couche (échantillon : health/doctor)', () => {
    const major = pictogramHealthDoctor.paths?.major ?? []
    expect(major.map((p) => p.d.slice(0, 12))).toEqual([
      'M8 20.4c0-3.',
      'M15 14a1 1 0',
      'M25 15.94c0-',
      'M32.404 38.9',
      'M50.65 36.55',
      'M55 70a1 1 0',
      'M58.973 27C5',
      'M60.5 24.018',
    ])
    expect(major.map((p) => p.fillRule)).toEqual([
      undefined,
      undefined,
      undefined,
      'evenodd',
      undefined,
      undefined,
      undefined,
      undefined,
    ])
    expect(pictogramHealthDoctor.paths?.minor).toBeUndefined()
  })

  it('aligne la chaîne de chaque couche sur le détail de ses chemins', () => {
    for (const picto of allPictograms) {
      for (const layer of layers) {
        expect(picto[layer], `${picto.category}/${picto.name} ${layer}`).toMatch(/^M/i)
        const paths = picto.paths?.[layer]
        if (paths) {
          expect(paths.length > 1 || paths.some((p) => p.fillRule)).toBe(true)
          expect(picto[layer]).toBe(paths.map((p) => p.d).join(' '))
        }
      }
    }
  })
})

describe('Component: Artwork', () => {
  it('rend chaque chemin d’une couche détaillée avec sa règle de remplissage', () => {
    const { container } = render(<Artwork name="health/doctor" />)

    const major = container.querySelector('g.fr-artwork-major')
    expect(major?.querySelectorAll('path')).toHaveLength(8)
    expect(major?.querySelectorAll('path[fill-rule="evenodd"]')).toHaveLength(1)
    expect(container.querySelector('path.fr-artwork-decorative')).toBeInTheDocument()
  })

  it('reste compatible avec des données sans détail de chemins', () => {
    const custom: ArtworkData = {
      name: 'custom',
      category: 'custom',
      decorative: 'M0 0h1v1H0Z',
      minor: 'M1 1h1v1H1Z',
      major: 'M2 2h1v1H2Z',
    }
    const { container } = render(<Artwork artwork={custom} />)

    expect(container.querySelectorAll('path')).toHaveLength(3)
    expect(container.querySelector('path.fr-artwork-major')).toHaveAttribute('d', 'M2 2h1v1H2Z')
  })
})
