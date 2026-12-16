# Composant Separator

> Filet horizontal ou vertical qui sépare visuellement deux groupes de contenu.

## Import
```tsx
import { Separator } from '@dsfrkit/react'
```

## Usage recommandé
Filet horizontal ou vertical qui sépare visuellement deux groupes de contenu.

**Quand l'utiliser ?** Séparer des blocs dans un panneau, une carte ou une barre d'outils (`orientation="vertical"`).

**Ne pas l'utiliser pour :** espacer des sections de page (marges, `Section`) ni séparer les options d'un menu (`DropdownMenuSeparator`, `SelectSeparator`, `CommandSeparator`).

**Bonnes pratiques :** décoratif par défaut, donc ignoré des lecteurs d'écran ; passer `decorative={false}` seulement si la séparation porte un sens. En vertical, le parent doit avoir une hauteur.

## Storybook
Rubrique : `Layout/Separator`
