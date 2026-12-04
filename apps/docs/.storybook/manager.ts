import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events'
import { addons } from 'storybook/manager-api'
import { dsfrTheme } from './dsfr-theme'
import { THEME_STORAGE_KEY } from './theme-global'
import '@dsfrkit/tokens/theme.css'

const managerThemes = {
  light: { ...dsfrTheme.light, brandImage: './logo-light.svg' },
  dark: { ...dsfrTheme.dark, brandImage: './logo-dark.svg' },
}

addons.setConfig({ theme: managerThemes.light })

// L'interface de Storybook suit le global `theme` choisi dans la barre d'outils de l'aperçu,
// et le choix est mémorisé pour la visite suivante.
addons.register('dsfrkit/theme', (api) => {
  const apply = ({ globals }: { globals?: Record<string, unknown> }) => {
    const theme = globals?.theme === 'dark' ? 'dark' : 'light'
    api.setOptions({ theme: managerThemes[theme] })
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Stockage indisponible (navigation privée) : le choix vaut pour la session seulement.
    }
  }
  api.on(SET_GLOBALS, apply)
  api.on(GLOBALS_UPDATED, apply)
})
