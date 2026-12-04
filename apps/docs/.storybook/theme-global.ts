export const THEME_STORAGE_KEY = 'dsfrkit-storybook-theme'

/** Thème de départ : le dernier choisi, sinon celui du système. */
export function initialTheme(): 'light' | 'dark' {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    // Stockage indisponible : on retombe sur la préférence du système.
  }
  return typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}
