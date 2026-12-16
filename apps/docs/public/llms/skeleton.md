# Composant Skeleton

> Forme grise et animée qui occupe la place d'un contenu en cours de chargement, pour éviter que la page ne saute à son arrivée.

## Import
```tsx
import { Skeleton } from '@dsfrkit/react'
```

## Usage recommandé
Forme grise et animée qui occupe la place d'un contenu en cours de chargement, pour éviter que la page ne saute à son arrivée.

**Aussi appelé :** skeleton, squelette, placeholder de chargement, shimmer (shadcn `Skeleton`, MUI `Skeleton`).

**Quand l'utiliser ?** Chargement d'une liste, d'une carte, d'un tableau ou d'une fiche dont on connaît la forme : reproduire cette forme (lignes de texte, avatar, image).

**Ne pas l'utiliser pour :**
- un traitement dont on connaît l'avancement (téléversement, import) : `Progress` ;
- une liste vide une fois chargée : un texte explicatif et l'action utile (`Button`).

**Bonnes pratiques :**
- Donner les dimensions par `className` (`h-4 w-3/4` pour une ligne de texte, `size-12 rounded-full` pour un avatar).
- `animation` : `pulse` par défaut, `wave` ou `none` ; l'animation est coupée quand l'utilisateur réduit les animations.
- Les formes n'ont pas de sens pour un lecteur d'écran : `aria-hidden="true"` sur elles et `aria-busy="true"` sur la zone qui charge, ou un texte « Chargement… » masqué visuellement (`sr-only`).

## Storybook
Rubrique : `Data Display/Skeleton`
