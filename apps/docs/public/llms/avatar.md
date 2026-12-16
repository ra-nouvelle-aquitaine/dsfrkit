# Composant Avatar

> Avatar : image de profil d'une personne ou d'une entité, avec des initiales en repli.

## Import
```tsx
import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarImage, avatarVariants } from '@dsfrkit/react'
import type { AvatarBadgeProps, AvatarFallbackProps, AvatarProps } from '@dsfrkit/react'
```

## Usage recommandé
Avatar : image de profil d'une personne ou d'une entité, avec des initiales en repli.

**Aussi appelé :** avatar (shadcn, MUI), photo de profil, vignette utilisateur.

**Quand l'utiliser ?**
- Identifier l'auteur d'un commentaire, le titulaire d'un compte, la personne affectée à un dossier.
- Montrer les membres d'une équipe : `AvatarGroup` avec `max` (le surplus s'affiche en « +N »).

**Ne pas l'utiliser pour :**
- Une illustration : `Artwork`.
- Un compteur de notifications seul : `Indicator`.
- Un statut textuel : `Badge`.

**Composition :** `Avatar` (`size` : `sm`, `md`, `lg`, `xl` ; `shape` : `circle`, `square`, `rounded`) > `AvatarImage` + `AvatarFallback` (affiché si l'image manque ou ne se charge pas) ; `AvatarBadge` ajoute une pastille d'état (`Indicator`).

**Bonnes pratiques :**
- `alt` de `AvatarImage` : vide (`alt=""`) si le nom est écrit à côté, sinon le nom de la personne.
- Toujours un `AvatarFallback` (initiales) ; `autoColor` lui donne une couleur d'accentuation stable, calculée à partir du texte.
- La pastille d'`AvatarBadge` est purement visuelle : dire aussi le statut en texte (« En ligne »).

## Documentation et exemples
Utilisé pour ajouter un statut (en ligne, notifications) sur l'avatar.
C'est un simple wrapper autour du composant Indicator.

## Props et types
```ts
export interface AvatarBadgeProps
  extends Omit<React.ComponentPropsWithoutRef<typeof Indicator>, 'children'> {}

export interface AvatarFallbackProps
  extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback> {
  /** Si true, applique une couleur d'accentuation aléatoire basée sur le text children */
  autoColor?: boolean
}

export interface AvatarProps
  extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>,
    VariantProps<typeof avatarVariants> {}
```

## Storybook
Rubrique : `Data Display/Avatar`
