# Composant Box

> Conteneur générique (une div) sans style propre, à mettre en forme avec des classes utilitaires.

## Import
```tsx
import { Box } from '@dsfrkit/react'
import type { BoxProps } from '@dsfrkit/react'
```

## Usage recommandé
Conteneur générique (une `div`) sans style propre, à mettre en forme avec des classes utilitaires.

**Quand l'utiliser ?** Comme enveloppe neutre pour appliquer des classes (espacements, couleurs de fond) ; `asChild` applique ces classes à l'élément enfant au lieu d'ajouter une `div`.

**Ne pas l'utiliser pour :** limiter la largeur (`Container`), créer des colonnes (`Grid`), aligner des éléments (`Flex`), créer une bande de page (`Section`) ni recréer un encadré qui existe (`Callout`, `Alert`, `Card`).

## Props et types
```ts
export interface BoxProps extends React.HTMLAttributes<HTMLDivElement> {
  asChild?: boolean
}
```

## Storybook
Rubrique : `Layout/Box`
