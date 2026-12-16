# Composant ThemeToggle

> Bouton « Paramètres d'affichage » du DSFR, qui ouvre une modale pour choisir le thème clair, le thème sombre ou celui du système.

## Import
```tsx
import { ThemeToggle } from '@dsfrkit/react'
import type { ThemeToggleProps } from '@dsfrkit/react'
```

## Usage recommandé
Bouton « Paramètres d'affichage » du DSFR, qui ouvre une modale pour choisir le thème clair, le thème sombre ou celui du système.

**Aussi appelé :** dark mode toggle, sélecteur de thème, mode sombre, paramètres d'affichage (react-dsfr `Display`, DSFR `fr-display`).

**Quand l'utiliser ?** Une fois par site, dans les accès rapides de l'en-tête (`HeaderActions`) ou dans le pied de page.

**Ne pas l'utiliser pour :**
- un réglage de l'application qui s'active ou se désactive : `Toggle` ;
- changer de langue : `Translate`.

**Mise en place :** un `ThemeProvider` à la racine est obligatoire (sans lui, le composant lève une erreur) ; `ThemeScript` dans le `head` évite le flash du mauvais thème au chargement.

**Bonnes pratiques :** ne pas recréer de bouton clair / sombre à la main. `iconOnly` garde le nom accessible « Paramètres d'affichage » ; `variant` (`ghost` par défaut), `size` et `withBorder` ajustent le bouton.

## Documentation et exemples
Composant de sélection du thème (Paramètres d'affichage)
Conforme au DSFR : Bouton ouvrant une modale avec choix du thème (Clair, Sombre, Système)

## Props et types
```ts
export interface ThemeToggleProps extends Omit<ButtonProps, 'icon' | 'iconPosition'> {
  /**
   * Si true, le bouton n'affiche que l'icône, sans le texte.
   */
  iconOnly?: boolean
  /**
   * Affiche une bordure autour du bouton
   */
  withBorder?: boolean
}
```

## Storybook
Rubrique : `Branding/ThemeToggle`
