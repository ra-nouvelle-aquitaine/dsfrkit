# Composant Quote

> Citation mise en forme selon le DSFR, avec auteur, sources et portrait facultatifs.

## Import
```tsx
import { Quote } from '@dsfrkit/react'
import type { QuoteProps } from '@dsfrkit/react'
```

## Usage recommandé
Citation mise en forme selon le DSFR, avec auteur, sources et portrait facultatifs.

**Aussi appelé :** blockquote, citation, témoignage (react-dsfr `Quote`, DSFR « Citation »).

**Quand l'utiliser ?** Rapporter les propos exacts d'une personne : témoignage d'usager, parole d'un élu ou d'un expert, extrait d'un texte.

**Ne pas l'utiliser pour :**
- mettre en valeur une phrase courte de la page : `Highlight` ;
- un encadré éditorial avec titre ou bouton : `Callout`.

**Bonnes pratiques :**
- Passer le texte seul en `children` : les guillemets « » sont ajoutés par le composant.
- `author` pour l'auteur ; `sourceItems` pour la source, chaque élément ayant un `label`, éventuellement un `href`, et `cite: true` pour le titre de l'œuvre (rendu dans `cite`). La prop `cite` donne l'adresse de la source au `blockquote`.
- `imageUrl` affiche un portrait ; `imageAlt` est vide par défaut (image décorative), à renseigner seulement si le portrait apporte une information.

## Props et types
```ts
export interface QuoteProps extends React.HTMLAttributes<HTMLElement> {
  /** Texte de la citation */
  children: React.ReactNode
  /** Auteur de la citation */
  author?: string
  /** URL de référence pour l'attribut cite de blockquote */
  cite?: string
  /** Liste d'éléments de source (titre, date, etc.) */
  sourceItems?: QuoteSourceItem[]
  /** URL optionnelle d'une image (portrait de l'auteur) */
  imageUrl?: string
  /** Texte alternatif de l'image */
  imageAlt?: string
}
```

## Storybook
Rubrique : `Typography/Quote`
