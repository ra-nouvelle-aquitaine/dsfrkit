import postcss from 'postcss'
import type { Config } from 'tailwindcss'
import tailwindcss from 'tailwindcss'
import { describe, expect, it } from 'vitest'
import dsfrPreset, { colors, spacing, typography } from './index'

describe('DSFR Tailwind Preset', () => {
  it('should export preset configuration object', () => {
    expect(dsfrPreset).toBeDefined()
    expect(dsfrPreset.theme).toBeDefined()
    expect(dsfrPreset.plugins).toBeDefined()
  })

  it('should map core DSFR colors to the Tailwind extend theme', () => {
    const extendColors = dsfrPreset.theme?.extend?.colors as any
    expect(extendColors).toBeDefined()

    // Check direct static assignments
    expect(extendColors['blue-france']).toEqual(colors['blue-france'])
    expect(extendColors['red-marianne']).toEqual(colors['red-marianne'])

    // Check semantic variables assignments
    expect(extendColors.primary).toBeDefined()
    expect(extendColors.background).toBeDefined()
    expect(extendColors.foreground).toBeDefined()
    expect(extendColors.foreground.mention).toBeDefined()
    expect(extendColors.destructive.foreground).toBeDefined()
    expect(extendColors.destructive.hover).toBeDefined()
    expect(extendColors.destructive.active).toBeDefined()
    expect(extendColors.destructive['background-hover']).toBeDefined()
  })

  it('should support Tailwind alpha modifiers on semantic colors', async () => {
    const config: Config = {
      presets: [dsfrPreset as Config],
      content: [
        {
          raw: [
            'focus:bg-destructive/12',
            'focus:bg-destructive/[12%]',
            'hover:bg-destructive/[12%]',
            'shadow-[inset_0_-2px_0_0_theme(colors.destructive.DEFAULT)]',
            'fr-link',
            'focus-dsfr',
          ].join(' '),
        },
      ],
      corePlugins: {
        preflight: false,
      },
    }

    const result = await postcss([tailwindcss(config)]).process(
      '@tailwind base; @tailwind components; @tailwind utilities;',
      { from: undefined }
    )

    expect(result.css).toContain('rgb(from var(--error-425-625) r g b / 0.12)')
    expect(result.css).toContain('rgb(from var(--error-425-625) r g b / 12%)')
    expect(result.css).toContain('rgb(from var(--error-425-625) r g b / 1)')
    expect(result.css).not.toContain('<alpha-value>')
  })

  it('should map typography and spacing', () => {
    const extendTheme = dsfrPreset.theme?.extend as any
    expect(extendTheme.fontFamily.marianne).toBeDefined()
    expect(extendTheme.spacing).toEqual(spacing)
    expect(extendTheme.fontWeight).toEqual(typography.fontWeight)
  })

  it('should contain the DSFR container configuration', () => {
    const container = dsfrPreset.theme?.extend?.container as any
    expect(container).toBeDefined()
    expect(container.center).toBe(true)
    expect(container.screens).toEqual({ xl: '78rem' })
    expect(container.padding).toEqual({ DEFAULT: '1rem', lg: '1.5rem', xl: '1.5rem' })
  })

  it('should generate the official 12-column grid and responsive gutters', async () => {
    const config: Config = {
      presets: [dsfrPreset as Config],
      content: [{ raw: 'fr-container fr-grid-row fr-grid-row--gutters fr-col-12 fr-col-md-8' }],
      corePlugins: { preflight: false },
    }

    const result = await postcss([tailwindcss(config)]).process('@tailwind components;', {
      from: undefined,
    })

    expect(result.css).toContain('.fr-container')
    expect(result.css).toContain('max-width: 78rem')
    expect(result.css).toContain('.fr-grid-row--gutters')
    expect(result.css).toContain('.fr-col-12')
    expect(result.css).toContain('.fr-col-md-8')
    expect(result.css).toContain('@media (min-width: 48em)')
  })

  it('should generate the Stepper shine animations, guarded by reduced motion', async () => {
    const config: Config = {
      presets: [dsfrPreset as Config],
      content: [
        {
          raw: 'motion-safe:after:animate-stepper-shine motion-safe:after:animate-stepper-shine-vertical after:via-grey-1000/55',
        },
      ],
      corePlugins: { preflight: false },
    }

    const result = await postcss([tailwindcss(config)]).process('@tailwind utilities;', {
      from: undefined,
    })

    expect(result.css).toContain('@keyframes stepper-shine')
    expect(result.css).toContain('@keyframes stepper-shine-vertical')
    expect(result.css).toContain('translateX(250%)')
    expect(result.css).toContain('translateY(250%)')
    expect(result.css).toContain('animation: stepper-shine 1.6s ease-in-out infinite')
    expect(result.css).toContain('@media (prefers-reduced-motion: no-preference)')
    expect(result.css).toContain('rgb(255 255 255 / 0.55)')
  })

  it('should inject plugins', () => {
    expect(Array.isArray(dsfrPreset.plugins)).toBe(true)
    expect(dsfrPreset.plugins?.length).toBeGreaterThan(0)
  })
})

describe('Mode sombre', () => {
  it('applique les variantes dark: aux descendants de l’élément qui porte le thème', async () => {
    const result = await postcss([
      tailwindcss({
        presets: [dsfrPreset as Config],
        content: [{ raw: '<div class="dark:hidden"></div>', extension: 'html' }],
        corePlugins: { preflight: false },
      }),
    ]).process('@tailwind utilities;', { from: undefined })

    // Le sélecteur doit couvrir `.dark *` (thème posé sur <html>), pas seulement `.dark` lui-même.
    expect(result.css).toMatch(
      /:where\(:is\(\.dark, \[data-theme="dark"\], \[data-fr-theme="dark"\]\), :is\(\.dark, \[data-theme="dark"\], \[data-fr-theme="dark"\]\) \*\)/
    )
    expect(result.css).not.toMatch(/\.dark\\:hidden:is\(\.dark/)
  })
})
