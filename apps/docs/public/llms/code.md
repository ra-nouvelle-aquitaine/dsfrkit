# Composant Code

> Fragment de code ou de commande affiché dans le fil du texte (balise code).

## Import
```tsx
import { Code } from '@dsfrkit/react'
import type { CodeProps } from '@dsfrkit/react'
```

## Usage recommandé
Fragment de code ou de commande affiché dans le fil du texte (balise `code`).

**Quand l'utiliser ?** Pour un nom de fichier, une commande, une valeur technique dans une phrase. `variant` : `soft` (par défaut), `solid`, `outline`, `ghost` ; `asChild` pour styler un autre élément.

**Ne pas l'utiliser pour :** du code sur plusieurs lignes ou une commande à copier (`CodeBlock`) ; une touche ou un raccourci clavier (`Kbd`).

## Props et types
```ts
export interface CodeProps extends React.HTMLAttributes<HTMLElement> {
  asChild?: boolean
  variant?: 'solid' | 'soft' | 'outline' | 'ghost'
}
```

## Storybook
Rubrique : `Typography/Code`
