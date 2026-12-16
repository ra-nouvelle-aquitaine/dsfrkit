# Composant Grid

> Conteneur CSS Grid à colonnes égales (columns de 1 à 12) et gouttières réglables (gap, gapX, gapY).

## Import
```tsx
import { Grid } from '@dsfrkit/react'
import type { GridProps } from '@dsfrkit/react'
```

## Usage recommandé
Conteneur CSS Grid à colonnes égales (`columns` de 1 à 12) et gouttières réglables (`gap`, `gapX`, `gapY`).

**Aussi appelé :** grille, `Grid` (MUI), `SimpleGrid` (Chakra), grille DSFR `fr-grid-row` / `fr-col-*`.

**Quand l'utiliser ?** Mises en page à deux dimensions : listes de `Card` (par exemple trois colonnes), formulaire à deux colonnes, blocs d'un tableau de bord alignés sur une même grille quel que soit leur contenu.

**Ne pas l'utiliser pour :**
- aligner des éléments sur une seule ligne ou colonne → `Flex` ;
- une grille de tuiles → `TileGrid` (déjà adaptative) ;
- limiter la largeur de la page → `Container`.

**Bonnes pratiques :**
- Les valeurs sont des chaînes : `columns="3"`, `gap="6"`.
- `columns` ne change pas selon l'écran : pour une colonne sur mobile et trois sur grand écran, `columns="1"` + `className="md:grid-cols-2 lg:grid-cols-3"`.
- Pour suivre la grille DSFR à la lettre (12 colonnes, gouttières officielles), les classes `fr-grid-row` et `fr-col-*` restent possibles.
- `asChild` applique la grille à l'unique enfant (une `ul` de cartes, par exemple) au lieu d'ajouter une `div`.

## Props et types
```ts
export interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  asChild?: boolean
  columns?: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12'
  gap?: '0' | '1' | '2' | '3' | '4' | '5' | '6' | '8' | '10'
  gapX?: '0' | '1' | '2' | '3' | '4' | '5' | '6' | '8' | '10'
  gapY?: '0' | '1' | '2' | '3' | '4' | '5' | '6' | '8' | '10'
}
```

## Storybook
Rubrique : `Layout/Grid`
