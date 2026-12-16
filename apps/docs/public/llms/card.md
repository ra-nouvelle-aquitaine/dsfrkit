# Composant Card

> Carte : bloc qui présente un élément d'une liste (actualité, ressource, démarche) avec un titre, une description et, au besoin, une image et des actions.

## Import
```tsx
import { Card, CardBody, CardContent, CardDescription, CardFooter, CardHeader, CardImage, CardTitle, cardVariants } from '@dsfrkit/react'
import type { CardProps } from '@dsfrkit/react'
```

## Usage recommandé
Carte : bloc qui présente un élément d'une liste (actualité, ressource, démarche) avec un titre, une description et, au besoin, une image et des actions.

**Aussi appelé :** card (shadcn, MUI), vignette, teaser, `fr-card`.

**Quand l'utiliser ?**
- Une liste d'éléments hétérogènes avec image, résumé et lien (actualités, ressources), dans une `Grid`.
- Un bloc de synthèse dans un tableau de bord.

**Ne pas l'utiliser pour :**
- L'accès à une rubrique ou une démarche, avec une surface entièrement cliquable et un pictogramme : `Tile`.
- Des éléments à comparer selon les mêmes colonnes : `Table`.
- Le détail d'un élément en paires libellé / valeur : `DataList`.
- Mettre en avant un message : `Callout` ou `Alert`.

**Comportement :** la carte n'est pas cliquable par elle-même, c'est un conteneur. Pour mener vers une page, placer un `Link` dans `CardTitle`, ou des boutons dans `CardFooter`.

**Composition :** `Card` (`variant` : `default`, `bordered`, `shadow`, `ghost`, `outlined` ; `size` : `sm`, `md`, `lg`) > `CardImage` (une `img` en 16/9, recadrée, toujours affichée en tête) + `CardHeader` (`CardTitle`, `CardDescription`) + `CardContent` (ou `CardBody`) + `CardFooter` (actions).

**Bonnes pratiques :**
- `CardTitle` est un `h3` par défaut : `as="h2"`… selon la hiérarchie de la page.
- `alt=""` sur l'image si elle est décorative.
- Un seul lien principal par carte, et la même structure pour toutes les cartes d'une grille.

## Documentation et exemples
Variants de la carte DSFR
Conforme au design system : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/carte

Les cartes DSFR n'ont pas de border-radius et utilisent des bordures fines

Composant Card DSFR

@example
```tsx
<Card>
  <CardHeader>
    <CardTitle>Titre de la carte</CardTitle>
    <CardDescription>Description de la carte</CardDescription>
  </CardHeader>
  <CardContent>
    Contenu de la carte
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

En-tête de carte DSFR (pour l'image ou les badges, et très souvent les titres/descriptions)

Zone d'image de carte DSFR (`.fr-card__img`).

C'est le composant prévu par le DSFR pour porter une photographie : l'image
occupe toute la largeur de la carte dans un rapport 16/9 et est recadrée en
`cover`. La Tuile, elle, ne prévoit qu'une vignette carrée de 80 px destinée
aux pictogrammes.

Corps de carte DSFR
Conforme DSFR : padding latéral 16px, vertical 16px haut / 32px bas

Description de carte DSFR

Contenu de carte DSFR (alias de CardBody pour compatibilité)

Pied de carte DSFR — aligné sur le bas du body avec le bon padding

## Props et types
```ts
export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}
```

## Storybook
Rubrique : `Data Display/Card`
