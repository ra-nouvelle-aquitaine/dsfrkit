# Composant NavLink

> Lien de navigation stylé (fr-nav__link) avec état actif et variantes pour l'en-tête, le menu latéral et le pied de page.

## Import
```tsx
import { NavLink, navLinkVariants } from '@dsfrkit/react'
import type { NavLinkProps } from '@dsfrkit/react'
```

## Usage recommandé
Lien de navigation stylé (`fr-nav__link`) avec état actif et variantes pour l'en-tête, le menu latéral et le pied de page.

**Aussi appelé :** lien de menu, nav item, `NavLink` (React Router).

**Quand l'utiliser ?** Pour une liste simple de liens dans `HeaderNav` (la variante `header` y est posée automatiquement), ou un lien de navigation isolé composé à la main. Pour un menu principal ou latéral avec sous-menus, préférer `Navigation` + `NavigationItem`, qui gèrent menus, clavier et mobile.

**Ne pas l'utiliser pour :**
- une entrée d'une `Navigation` → `NavigationItem` ;
- un lien dans un texte → `Link` ;
- une action → `Button` ;
- les liens du pied de page → `FooterLinks`, `FooterLegalLinks`.

**Bonnes pratiques :**
- `isActive` (calculé depuis la route) pose `aria-current="page"` et le style de page courante.
- `variant` : `default`, `header`, `side`, `footer` ; `size` : `sm`, `md`, `lg`.
- `icon` (décorative, masquée aux lecteurs d'écran) et `iconPosition` (`start` par défaut).
- Liens internes par `href="/…"` : avec `RouterProvider`, ils passent par le routeur ; `asChild` pour envelopper un composant de lien tiers.

## Documentation et exemples
Composant NavLink DSFR polymorphique

Lien de navigation adaptable à différents contextes (header, sidebar, footer).

## Props et types
```ts
export interface NavLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof navLinkVariants> {
  /**
   * Si true, rend le composant enfant au lieu d'un <a>
   */
  asChild?: boolean
  /**
   * Indique si le lien est actif (page courante)
   */
  isActive?: boolean
  /**
   * L'icône à afficher dans l'élément (ex: `<RemixIcon />`)
   */
  icon?: React.ReactNode
  /**
   * La position de l'icône ('start' ou 'end'). Par défaut: 'start'
   */
  iconPosition?: 'start' | 'end'
}
```

## Storybook
Rubrique : `Navigation/NavLink`
