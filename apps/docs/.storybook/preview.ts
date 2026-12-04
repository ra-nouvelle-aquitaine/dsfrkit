import type { Preview } from '@storybook/react-vite'
import React from 'react'
import { dsfrTheme } from './dsfr-theme'
import '../src/index.css'
import { ThemeProvider, useTheme } from '@dsfrkit/react'

import {
  DocsContainer as BaseDocsContainer,
  Controls,
  Description,
  Primary,
  Stories,
  Subtitle,
  Title,
} from '@storybook/addon-docs/blocks'
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events'
import { addons } from 'storybook/preview-api'
import { CliInstallation } from '../src/components/CliInstallation'
import { initialTheme } from './theme-global'

const CustomDocsContainer = (props: React.ComponentProps<typeof BaseDocsContainer>) => {
  const [isDark, setDark] = React.useState(() => initialTheme() === 'dark')

  // Le conteneur des docs est hors des décorateurs : il suit le global `theme` par le canal.
  React.useEffect(() => {
    const channel = addons.getChannel()
    const onGlobals = ({ globals }: { globals?: Record<string, unknown> }) =>
      setDark(globals?.theme === 'dark')
    channel.on(SET_GLOBALS, onGlobals)
    channel.on(GLOBALS_UPDATED, onGlobals)
    return () => {
      channel.removeListener(SET_GLOBALS, onGlobals)
      channel.removeListener(GLOBALS_UPDATED, onGlobals)
    }
  }, [])

  const currentTheme = isDark ? dsfrTheme.dark : dsfrTheme.light
  return React.createElement(BaseDocsContainer, { ...props, theme: currentTheme })
}

const ThemeSync = ({
  children,
  isDark,
  viewMode,
  layout,
}: {
  children: React.ReactNode
  isDark: boolean
  viewMode: string
  layout?: string
}) => {
  const { resolvedTheme, setTheme } = useTheme()

  // `undefined` au montage : le thème du fournisseur s'aligne d'emblée sur celui de la barre d'outils.
  const lastIsDark = React.useRef<boolean | undefined>(undefined)

  React.useEffect(() => {
    // Si isDark n'a pas vraiment changé depuis la dernière fois qu'on l'a observé,
    // c'est que le re-rendu vient d'ailleurs (ex: clic local) et on ne doit pas écraser le state local.
    if (lastIsDark.current === isDark) return

    // Quand Storybook bascule en mode sombre via l'interface globale, on synchronise
    lastIsDark.current = isDark
    const currentAppTheme = resolvedTheme === 'dark'
    if (isDark !== currentAppTheme) {
      setTheme(isDark ? 'dark' : 'light')
    }
  }, [isDark, resolvedTheme, setTheme])

  const isThemeDark = resolvedTheme === 'dark'

  React.useEffect(() => {
    // En mode "Canvas" (story isolée), on met à jour le body
    if (viewMode === 'story') {
      document.body.style.backgroundColor = isThemeDark ? '#161616' : '#ffffff'
    }
  }, [isThemeDark, viewMode])

  // En mode Docs, le body est la page entière, donc on l'isole localement dans un cadre
  if (viewMode === 'docs') {
    const colors = {
      backgroundColor: isThemeDark ? '#161616' : '#ffffff',
      color: isThemeDark ? '#cecece' : '#161616',
    }

    // Les stories `fullscreen` (en-tête, pied de page, bandeaux, navigation) occupent
    // toute la largeur de l'aperçu : pas de centrage flex, qui les rétrécirait à la
    // largeur de leur contenu, ni de marge négative, qui déborderait de l'aperçu
    // (Storybook ne lui ajoute aucun retrait dans ce layout) et ferait apparaître
    // des barres de défilement.
    if (layout === 'fullscreen') {
      return React.createElement(
        'div',
        { 'data-fr-theme': isThemeDark ? 'dark' : 'light', style: colors },
        children
      )
    }

    return React.createElement(
      'div',
      {
        'data-fr-theme': isThemeDark ? 'dark' : 'light',
        style: {
          ...colors,
          padding: '2rem',
          margin: '-1rem',
          borderRadius: '4px',
          minHeight: '200px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        },
      },
      children
    )
  }

  return React.createElement('main', { id: 'storybook-preview-main' }, children)
}

const RealThemeWrapper = ({ children, context }: { children: React.ReactNode; context: any }) => {
  const isDark = context.globals?.theme === 'dark'

  // Classe light/dark sur <html> pour les styles qui s'y réfèrent.
  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    document.documentElement.classList.toggle('light', !isDark)
  }, [isDark])

  return React.createElement(
    ThemeProvider,
    {
      defaultTheme: 'system',
      disableTransitionOnChange: true,
    } as any, // Bypass strict type checking for children in createElement
    React.createElement(
      ThemeSync,
      { isDark, viewMode: context.viewMode, layout: context.parameters?.layout } as any,
      children
    )
  )
}

const ThemeWrapper = ({ children, context }: { children: React.ReactNode; context: any }) => {
  // En test (Vitest), thème clair fixe : les rendus restent identiques quel que soit le poste.
  const isTest = typeof process !== 'undefined' && process.env.NODE_ENV === 'test'

  if (isTest) {
    return React.createElement(
      ThemeProvider,
      {
        defaultTheme: 'light',
        disableTransitionOnChange: true,
      } as any,
      children
    )
  }

  return React.createElement(RealThemeWrapper, { context }, children)
}

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Thème clair ou sombre',
      toolbar: {
        title: 'Thème',
        icon: 'mirror',
        items: [
          { value: 'light', icon: 'sun', title: 'Clair' },
          { value: 'dark', icon: 'moon', title: 'Sombre' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: initialTheme() },
  argTypes: {
    // Masquer globalement les props Radix internes non pertinentes pour la doc
    asChild: { table: { disable: true } },
    dir: { table: { disable: true } },
    forceMount: { table: { disable: true } },
  },
  parameters: {
    backgrounds: {
      disabled: true,
    },
    options: {
      storySort: {
        order: [
          'Introduction',
          'Installation',
          'Guides',
          'Layout',
          'Typography',
          'Components',
          'Data Display',
          'Navigation',
          'Branding',
        ],
      },
    },
    // ...omitted standard parameters ...
    docs: {
      container: CustomDocsContainer,
      page: () => {
        return React.createElement(
          React.Fragment,
          null,
          React.createElement(Title),
          React.createElement(Subtitle),
          React.createElement(Description),
          React.createElement(CliInstallation),
          React.createElement(Primary),
          React.createElement(Controls),
          React.createElement(Stories)
        )
      },
      source: {
        type: 'dynamic',
        language: 'tsx',
      },
    },
    // ... viewport and controls ...
    viewport: {
      options: {
        xs: { name: 'Téléphone étroit', styles: { width: '320px', height: '667px' } },
        sm: { name: 'Phablet - Breakpoint SM', styles: { width: '576px', height: '1024px' } },
        md: { name: 'Tablette - Breakpoint MD', styles: { width: '768px', height: '1024px' } },
        lg: {
          name: 'Tablette horizontale - Breakpoint LG',
          styles: { width: '992px', height: '768px' },
        },
        xl: { name: 'Desktop - Breakpoint XL', styles: { width: '1248px', height: '900px' } },
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  decorators: [
    (Story, context) => React.createElement(ThemeWrapper, { context }, React.createElement(Story)),
  ],
}
export default preview
