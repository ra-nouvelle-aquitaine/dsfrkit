# Composant Flex

> Conteneur Flexbox qui aligne ses enfants sur une ligne ou une colonne (direction, justify, align, wrap).

## Import
```tsx
import { Flex } from '@dsfrkit/react'
import type { FlexProps } from '@dsfrkit/react'
```

## Usage recommandé
Conteneur Flexbox qui aligne ses enfants sur une ligne ou une colonne (`direction`, `justify`, `align`, `wrap`).

**Aussi appelé :** Stack, HStack / VStack, `Stack` (MUI), `Flex` (Chakra, Radix Themes).

**Quand l'utiliser ?** Alignements à une dimension : barre d'actions, en-tête de carte (titre et badge), icône et texte, éléments empilés verticalement.

**Ne pas l'utiliser pour :**
- des colonnes de cartes ou un formulaire à deux colonnes → `Grid` ;
- une grille de tuiles → `TileGrid` ;
- limiter la largeur de la page → `Container` ; une bande verticale de page → `Section` ;
- un groupe de boutons liés → `ButtonGroup`.

**Bonnes pratiques :**
- Pas de prop `gap` : l'espacement passe par `className` (`className="gap-4"`).
- Valeurs de `direction` : `row` (défaut), `col`, `row-reverse`, `col-reverse` (et non `column`).
- Colonne sur mobile, ligne à partir de `md` : `direction="col"` + `className="md:flex-row"`.
- `asChild` applique les classes à l'unique enfant (une `ul`, un `form`…) au lieu d'ajouter une `div`.

## Props et types
```ts
export interface FlexProps extends React.HTMLAttributes<HTMLDivElement> {
  asChild?: boolean
  direction?: 'row' | 'row-reverse' | 'col' | 'col-reverse'
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline'
  wrap?: 'nowrap' | 'wrap' | 'wrap-reverse'
}
```

## Storybook
Rubrique : `Layout/Flex`
