# Composant SkipLinks

> Liens d'évitement placés tout en haut de la page, visibles seulement au focus clavier, pour aller directement au contenu, à la navigation ou au pied de page.

## Import
```tsx
import { SkipLinks } from '@dsfrkit/react'
import type { SkipLink, SkipLinksProps } from '@dsfrkit/react'
```

## Usage recommandé
Liens d'évitement placés tout en haut de la page, visibles seulement au focus clavier, pour aller directement au contenu, à la navigation ou au pied de page.

**Aussi appelé :** skip links, skip to content, liens d'accès rapide (react-dsfr `SkipLinks`, DSFR `fr-skiplinks`).

**Quand l'utiliser ?** Sur toutes les pages d'un site ou d'une application (exigence RGAA) : un seul `SkipLinks`, premier élément de la page, avant le `Header`. `Header` ne l'inclut pas.

**Cibles par défaut :**
- `#main-content` — à poser sur `<main id="main-content" tabIndex={-1}>` ;
- `#main-navigation` — posé automatiquement sur la navigation principale de l'en-tête (`Navigation` ou `HeaderNav` dans un `Header`) ;
- `#footer` — posé automatiquement par `Footer`.

Si une cible n'existe pas dans la page, passez vos propres liens avec `links` : un tableau de `{ targetId, label }`, `targetId` sans `#`.

**Bonnes pratiques :** chaque cible existe une seule fois dans la page. Ajouter un lien vers la recherche (l'`id` du formulaire `role="search"`) quand elle est centrale.

## Documentation et exemples
Composant SkipLinks (Liens d'évitement) DSFR

Permet aux utilisateurs de clavier de naviguer rapidement vers les zones principales.
Les liens sont visibles uniquement au focus.

@example
```tsx
// Avec les liens par défaut
<SkipLinks />

// Avec des liens personnalisés
<SkipLinks
  links={[
    { targetId: 'main', label: 'Aller au contenu principal' },
    { targetId: 'search', label: 'Aller à la recherche' },
  ]}
/>
```

## Props et types
```ts
export interface SkipLink {
  /**
   * ID de l'élément cible (sans le #)
   */
  targetId: string
  /**
   * Libellé du lien
   */
  label: string
}

export interface SkipLinksProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Liste des liens d'évitement
   */
  links?: SkipLink[]
}
```

## Storybook
Rubrique : `Navigation/SkipLinks`
