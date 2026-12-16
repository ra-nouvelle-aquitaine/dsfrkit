# Composant Callout

> Mise en avant : encadré qui fait ressortir un point clé dans un contenu, avec un titre et éventuellement un bouton.

## Import
```tsx
import { Callout, calloutVariants } from '@dsfrkit/react'
import type { CalloutProps } from '@dsfrkit/react'
```

## Usage recommandé
Mise en avant : encadré qui fait ressortir un point clé dans un contenu, avec un titre et éventuellement un bouton.

**Aussi appelé :** callout, mise en avant, encadré, admonition, note, `fr-callout`.

**Quand l'utiliser ?**
- Le point clé d'un article ou d'une page de démarche.
- Un rappel : pièces à fournir, date limite.
- Un renvoi vers une action, avec un bouton (`action`).

**Ne pas l'utiliser pour :**
- Le résultat d'une action ou un état de l'application : `Alert`.
- Une phrase courte mise en valeur dans un texte : `Highlight`.
- Une information temporaire qui concerne tout le site : `Notice`.
- Une citation : `Quote`.

**Bonnes pratiques :**
- `title` court ; son niveau se règle avec `titleMarkup` (`h3` par défaut, `h2` à `h6`, ou `p`, `div`, `span`) selon la hiérarchie de la page.
- `action` reçoit un `Button` (ou `Button asChild` avec un lien).
- `accent` : `default` (bleu France), `info`, `success`, `warning`, `error`, ou une couleur d'accentuation (`green-emeraude`, `purple-glycine`…).
- `icon` est décoratif ; `size` (`sm`, `md`, `lg`) règle la taille du texte et les marges.

## Documentation et exemples
Composant Callout DSFR ("Mise en avant")
Conforme au design system : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/mise-en-avant

Bloc de mise en avant avec bordure gauche épaisse colorée et fond adaptatif.
Utilisé pour mettre en valeur une information clé.

## Props et types
```ts
export interface CalloutProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'>,
    VariantProps<typeof calloutVariants> {
  /** Titre optionnel affiché en gras au-dessus du contenu */
  title?: React.ReactNode
  /**
   * Niveau sémantique du titre.
   * Modifie la balise générée (h2-h6, p, div, span) tout en gardant l'apparence visuelle.
   * @default "h3"
   */
  titleMarkup?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'div' | 'span'
  /** Icône optionnelle à afficher avant le titre */
  icon?: React.ReactNode
  /** Composant optionnel de bouton d'action affiché en bas de la mise en avant */
  action?: React.ReactNode
}
```

## Storybook
Rubrique : `Data Display/Callout`
