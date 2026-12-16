# Composant Section

> Bande verticale de page (élément section) avec des espacements haut et bas cohérents.

## Import
```tsx
import { Section } from '@dsfrkit/react'
import type { SectionProps } from '@dsfrkit/react'
```

## Usage recommandé
Bande verticale de page (élément `section`) avec des espacements haut et bas cohérents.

**Quand l'utiliser ?** Découper une page en grandes bandes (présentation, chiffres clés, actualités), en général avec un `Container` à l'intérieur pour limiter la largeur.

**Ne pas l'utiliser pour :** limiter la largeur (`Container`), placer des colonnes (`Grid`) ou aligner des éléments (`Flex`).

**Bonnes pratiques :** `size` règle les marges internes verticales (`sm`, `md` par défaut, `lg`, `none`). Une section commence par un titre (`Heading`). `asChild` applique les espacements à l'élément enfant (`article`, `aside`…).

## Props et types
```ts
export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  asChild?: boolean
  size?: 'sm' | 'md' | 'lg' | 'none'
}
```

## Storybook
Rubrique : `Layout/Section`
