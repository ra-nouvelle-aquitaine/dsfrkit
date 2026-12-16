# Composant Breadcrumb

> Fil d'Ariane : liens vers les pages parentes de la page courante, pour se situer dans l'arborescence du site.

## Import
```tsx
import { Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@dsfrkit/react'
```

## Usage recommandé
Fil d'Ariane : liens vers les pages parentes de la page courante, pour se situer dans l'arborescence du site.

**Aussi appelé :** breadcrumb, chemin de navigation, `fr-breadcrumb`.

**Quand l'utiliser ?** Sur un site ou une application à plusieurs niveaux, sur toutes les pages sauf l'accueil, sous l'en-tête et avant le titre `h1`.

**Ne pas l'utiliser pour :**
- Les étapes d'une démarche : `Stepper`.
- La navigation entre les sections d'une page : `Summary`.
- Le menu d'une rubrique : `Navigation orientation="vertical"`.

**Composition :** `Breadcrumb` > `BreadcrumbList` > `BreadcrumbItem` contenant un `BreadcrumbLink href="…"`, un `BreadcrumbSeparator` entre deux éléments, et un dernier `BreadcrumbItem` contenant `BreadcrumbPage` (page courante). `BreadcrumbEllipsis` remplace les niveaux intermédiaires d'un chemin long.

**Bonnes pratiques :**
- `Breadcrumb` rend un `nav` déjà nommé « Fil d'Ariane » ; `BreadcrumbPage` porte `aria-current="page"` et n'est pas un lien.
- Les libellés reprennent les titres des pages.
- `BreadcrumbLink` passe par le routeur déclaré avec `RouterProvider` ; sinon `asChild` avec le lien du routeur.

## Documentation et exemples
Composant Breadcrumb (Fil d'Ariane) DSFR
Conforme au design system : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/fil-d-ariane

## Storybook
Rubrique : `Navigation/Breadcrumb`
