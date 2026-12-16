# Composant Highlight

> Mise en exergue DSFR (fr-highlight) : phrase courte mise en valeur dans le fil d'un texte par une bordure gauche colorée.

## Import
```tsx
import { Highlight } from '@dsfrkit/react'
import type { HighlightProps } from '@dsfrkit/react'
```

## Usage recommandé
Mise en exergue DSFR (`fr-highlight`) : phrase courte mise en valeur dans le fil d'un texte par une bordure gauche colorée.

**Aussi appelé :** mise en exergue, texte mis en avant, encadré léger, `fr-highlight`, `Highlight` (react-dsfr).

**Quand l'utiliser ?** Pour une phrase ou un court paragraphe à retenir dans un contenu éditorial : rappel d'une règle, point clé d'une page.

**Ne pas l'utiliser pour :**
- un encadré avec titre et bouton → `Callout` ;
- une citation avec son auteur → `Quote` ;
- un message d'état (erreur, succès, avertissement) → `Alert` ;
- une information temporaire qui concerne tout le site → `Notice` ;
- mettre en valeur un mot dans une phrase → `<strong>`.

**Bonnes pratiques :**
- Le contenu est rendu dans un `<p>` : n'y mettre que du texte et des éléments en ligne (lien, `<strong>`), jamais de paragraphe, de liste ni de titre.
- `accent` change la couleur de la bordure (bleu France par défaut), `size` la taille du texte (`sm`, `md`, `lg`).
- Une ou deux mises en exergue par page au plus : au-delà, plus rien ne ressort.

## Props et types
```ts
export interface HighlightProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof highlightVariants> {}
```

## Storybook
Rubrique : `Typography/Highlight`
