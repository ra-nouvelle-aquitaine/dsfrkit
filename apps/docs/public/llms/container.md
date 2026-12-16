# Composant Container

> Conteneur centré qui limite la largeur du contenu et applique les marges latérales de la page.

## Import
```tsx
import { Container } from '@dsfrkit/react'
import type { ContainerProps } from '@dsfrkit/react'
```

## Usage recommandé
Conteneur centré qui limite la largeur du contenu et applique les marges latérales de la page.

**Quand l'utiliser ?** Pour envelopper le contenu principal d'une page ou d'une section. `size` : `sm`, `md`, `lg`, `xl` (par défaut), `2xl`, `full` ; `asChild` pour l'appliquer à `main` ou à une autre balise.

**Ne pas l'utiliser pour :** une bande verticale avec ses espacements (`Section`, avec un `Container` à l'intérieur) ni des colonnes (`Grid`).

## Props et types
```ts
export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  asChild?: boolean
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'
}
```

## Storybook
Rubrique : `Layout/Container`
