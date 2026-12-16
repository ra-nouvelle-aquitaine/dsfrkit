# Composant Heading

> Titre de page ou de section (h1 à h6) aux tailles typographiques DSFR, dont le niveau sémantique (as) et la taille visuelle (size) se règlent séparément.

## Import
```tsx
import { Heading } from '@dsfrkit/react'
import type { HeadingProps } from '@dsfrkit/react'
```

## Usage recommandé
Titre de page ou de section (`h1` à `h6`) aux tailles typographiques DSFR, dont le niveau sémantique (`as`) et la taille visuelle (`size`) se règlent séparément.

**Aussi appelé :** titre, title, `Typography variant="h2"` (MUI), classes DSFR `fr-h1` à `fr-h6`.

**Quand l'utiliser ?** Pour tout texte qui introduit une page ou une section de contenu. Les lecteurs d'écran naviguent par titres (RGAA, thème 9) : la structure de la page repose sur eux.

**Ne pas l'utiliser pour :**
- un texte simplement mis en gras ou en grand, sans valeur de titre → `Text` ;
- le titre d'une superposition → `ModalTitle`, `SheetTitle` (ils donnent son nom accessible à la fenêtre) ;
- le titre d'une carte → `CardTitle`.

**Bonnes pratiques :**
- Un seul `h1` par page, en général le titre de la page.
- Les niveaux se suivent sans saut : un `h3` vient après un `h2`, jamais directement après le `h1`.
- `as` vaut `h1` par défaut : toujours le préciser.
- `size` suit le niveau par défaut (`h1` → `6`, `h2` → `5`, … `h6` → `1`). Pour un titre plus discret sans toucher à la hiérarchie : `<Heading as="h2" size="4">`. Ne jamais choisir le niveau pour sa taille.
- `weight` vaut `bold` par défaut ; le composant inclut une marge basse (`mb-6`).

## Props et types
```ts
export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  size?: '1' | '2' | '3' | '4' | '5' | '6'
  weight?: 'light' | 'regular' | 'medium' | 'bold'
  asChild?: boolean
}
```

## Storybook
Rubrique : `Typography/Heading`
