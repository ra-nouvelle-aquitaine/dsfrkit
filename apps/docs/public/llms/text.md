# Composant Text

> Texte courant (paragraphe ou texte en ligne) aux tailles et graisses du DSFR.

## Import
```tsx
import { Text } from '@dsfrkit/react'
import type { TextProps } from '@dsfrkit/react'
```

## Usage recommandé
Texte courant (paragraphe ou texte en ligne) aux tailles et graisses du DSFR.

**Quand l'utiliser ?** Tout texte qui n'est pas un titre : paragraphe (`p`, par défaut), texte en ligne (`span`), mention, légende.

**Ne pas l'utiliser pour :**
- un titre, même petit : `Heading` (jamais un texte gros et gras à la place d'un titre) ;
- un lien : `Link` ;
- le libellé d'un champ qui a une prop `label` (`Input`, `Checkbox`, `Upload`…) : cette prop ;
- une phrase mise en valeur : `Highlight` ; une citation : `Quote`.

**Bonnes pratiques :** `as` choisit l'élément (`p`, `span`, `div`, `label`, `strong`, `em`, `b`, `i`) selon le sens, pas l'apparence ; avec `as="label"`, toujours un `htmlFor`. `size` de `1` à `9` (`3` par défaut, 16 px) et `weight` (`regular`, `medium`, `bold`).

## Props et types
```ts
export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'p' | 'span' | 'div' | 'label' | 'strong' | 'em' | 'b' | 'i'
  size?: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'
  weight?: 'light' | 'regular' | 'medium' | 'bold'
  asChild?: boolean
}
```

## Storybook
Rubrique : `Typography/Text`
