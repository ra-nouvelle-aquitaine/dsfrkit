# Composant ScrollArea

> Zone de taille fixée dont le contenu défile, avec des barres de défilement discrètes et identiques sur tous les systèmes.

## Import
```tsx
import { ScrollArea, ScrollBar } from '@dsfrkit/react'
```

## Usage recommandé
Zone de taille fixée dont le contenu défile, avec des barres de défilement discrètes et identiques sur tous les systèmes.

**Aussi appelé :** scroll area, zone de défilement (shadcn `ScrollArea`).

**Quand l'utiliser ?** Contenu long dans un espace contraint : liste de notifications dans un menu, journal dans un panneau, rangée horizontale d'éléments.

**Ne pas l'utiliser pour :** la page entière (laisser le défilement natif) ni un tableau large (`Table` défile déjà horizontalement).

**Bonnes pratiques :** donner une hauteur (ou une largeur) par `className`, sinon rien ne défile. La barre verticale est incluse ; pour un défilement horizontal, ajouter `<ScrollBar orientation="horizontal" />` dans la `ScrollArea`.

## Documentation et exemples
Composant ScrollArea
Un conteneur défilant qui personnalise l'apparence des barres de défilement pour s'intégrer parfaitement au DSFR.

@example
```tsx
<ScrollArea className="h-72 w-48 border">
  <div className="p-4">
    Contenu très long...
  </div>
</ScrollArea>
```

## Storybook
Rubrique : `Layout/ScrollArea`
