# Composant Kbd

> Touche ou combinaison de touches du clavier, rendue dans un élément <kbd>.

## Import
```tsx
import { Kbd } from '@dsfrkit/react'
import type { KbdProps } from '@dsfrkit/react'
```

## Usage recommandé
Touche ou combinaison de touches du clavier, rendue dans un élément `<kbd>`.

**Aussi appelé :** keyboard key, raccourci clavier, `Kbd` (Chakra, shadcn).

**Quand l'utiliser ?** Pour citer une touche dans un texte d'aide (« Appuyez sur Échap ») ou rappeler un raccourci près d'une commande (Ctrl+K).

**Ne pas l'utiliser pour :**
- un raccourci dans un menu d'actions → `DropdownMenuShortcut` ; dans une palette de commandes → `CommandShortcut` ;
- du code → `Code`.

**Bonnes pratiques :** une touche par `Kbd` (`<Kbd>Ctrl</Kbd> + <Kbd>K</Kbd>`). L'affichage ne crée pas le raccourci, qui reste à programmer.

## Props et types
```ts
export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  asChild?: boolean
}
```

## Storybook
Rubrique : `Typography/Kbd`
