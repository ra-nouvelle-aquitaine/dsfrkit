# Composant AspectRatio

> Conteneur qui impose un rapport largeur / hauteur (16/9, 4/3, 1/1) à son contenu.

## Import
```tsx
import { AspectRatio } from '@dsfrkit/react'
```

## Usage recommandé
Conteneur qui impose un rapport largeur / hauteur (16/9, 4/3, 1/1) à son contenu.

**Quand l'utiliser ?** Pour une image, une vidéo (`iframe`) ou une carte géographique dont la hauteur doit être réservée avant le chargement, afin d'éviter les décalages de mise en page (Cumulative Layout Shift). Le rapport se donne en nombre : `ratio={16 / 9}`.

**Ne pas l'utiliser pour :** l'image d'une carte, que `CardImage` affiche déjà en 16/9.

## Documentation et exemples
Composant AspectRatio
Affiche du contenu dans un ratio d'aspect spécifique (ex: 16/9, 4/3, 1/1).

@example
```tsx
<AspectRatio ratio={16 / 9} className="bg-muted">
  <img src="..." alt="Décoratif" className="object-cover w-full h-full" />
</AspectRatio>
```

## Storybook
Rubrique : `Layout/AspectRatio`
