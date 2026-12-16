# Composant Pagination

> Pagination DSFR (fr-pagination) : liens vers les pages d'une liste ou de résultats découpés, avec page courante, page précédente et suivante, première et dernière page, et ellipses.

## Import
```tsx
import { Pagination, PaginationContent, PaginationEllipsis, PaginationFirst, PaginationItem, PaginationLast, PaginationLink, PaginationNext, PaginationPrevious } from '@dsfrkit/react'
import type { PaginationLinkProps, PaginationProps } from '@dsfrkit/react'
```

## Usage recommandé
Pagination DSFR (`fr-pagination`) : liens vers les pages d'une liste ou de résultats découpés, avec page courante, page précédente et suivante, première et dernière page, et ellipses.

**Aussi appelé :** pager, paginateur, `Pagination` (MUI, shadcn), `fr-pagination`.

**Quand l'utiliser ?** Sous un `Table` ou une liste de résultats ou de cartes trop longue pour une seule page.

**Ne pas l'utiliser pour :**
- les étapes d'un formulaire → `Stepper` ;
- la navigation entre rubriques → `Navigation` ;
- une liste qui tient sur une page → aucune pagination.

**Composition :** `Pagination` (`nav`, `aria-label="Pagination"` par défaut) > `PaginationContent` > un `PaginationItem` par entrée, contenant `PaginationLink`, `PaginationPrevious`, `PaginationNext`, `PaginationFirst`, `PaginationLast` ou `PaginationEllipsis`.

**Bonnes pratiques :**
- Des liens réels : `href` avec la page dans l'adresse (`?page=3`), pour qu'une page de résultats se partage et que « Précédent » du navigateur fonctionne. Avec `RouterProvider`, les liens internes passent par le routeur.
- `isActive` sur la page courante (`aria-current="page"`) ; `disabled` sur « Page précédente » et « Première page » à la page 1, sur « Page suivante » et « Dernière page » à la dernière (le lien n'est alors plus atteignable au clavier).
- Afficher la première et la dernière page, les pages voisines de la page courante, et `PaginationEllipsis` pour les autres.
- `label` change l'intitulé de `PaginationFirst`, `PaginationPrevious`, `PaginationNext` et `PaginationLast` ; `iconOnly` n'affiche que la flèche (l'intitulé reste le nom accessible). Sous `sm`, l'intitulé est masqué.
- Plusieurs paginations sur la même page : leur donner des `aria-label` distincts.

## Documentation et exemples
Conteneur de la pagination DSFR

Liste des éléments de pagination

Élément de pagination individuel

Lien de pagination

Bouton première page

Bouton page précédente

Bouton page suivante

Bouton dernière page

Ellipsis pour indiquer des pages masquées

## Props et types
```ts
export interface PaginationLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /**
   * Si true, rend le composant enfant au lieu d'un <a>
   */
  asChild?: boolean
  /**
   * Si true, indique que c'est la page actuelle
   */
  isActive?: boolean
  /**
   * Si true, désactive le lien
   */
  disabled?: boolean
}

export interface PaginationProps extends React.ComponentPropsWithoutRef<'nav'> {
  /**
   * Libellé d'accessibilité pour la navigation
   */
  'aria-label'?: string
}
```

## Storybook
Rubrique : `Navigation/Pagination`
