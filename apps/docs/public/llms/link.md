# Composant Link

> Lien hypertexte DSFR (<a> ou lien du routeur) pour aller vers une autre page, une ancre ou un site externe.

## Import
```tsx
import { Link, linkVariants } from '@dsfrkit/react'
import type { LinkProps } from '@dsfrkit/react'
```

## Usage recommandé
Lien hypertexte DSFR (`<a>` ou lien du routeur) pour aller vers une autre page, une ancre ou un site externe.

**Aussi appelé :** lien, hyperlien, anchor, `fr-link`, `Link` (MUI, Next.js, React Router).

**Quand l'utiliser ?** Pour naviguer : vers une page ou une ancre, dans un texte ou une liste de liens, ou vers un site externe (`external`).

**Ne pas l'utiliser pour :**
- une action (envoyer, enregistrer, supprimer, ouvrir une superposition) → `Button` ;
- un lien qui doit ressembler à un bouton → `Button asChild` autour du lien ;
- une entrée du menu principal ou latéral → `NavigationItem` dans `Navigation` ;
- un fil d'Ariane → `Breadcrumb` ; une pagination → `Pagination` ;
- une carte ou une tuile entièrement cliquable → `Card`, `Tile`.

**Bonnes pratiques :**
- Liens internes par `href="/…"` : avec `RouterProvider`, `Link` passe par le routeur sans `asChild`. `asChild` ne sert qu'à styliser un composant de lien tiers.
- `external` ouvre un nouvel onglet avec `rel="noopener noreferrer"` et annonce « (nouvelle fenêtre) » aux lecteurs d'écran ; `showExternalIcon` le signale visuellement.
- Un intitulé compréhensible hors contexte : pas de « cliquez ici » ni de « en savoir plus » seul.
- `underline="always"` (défaut) est recommandé dans un texte (WCAG 1.4.1) ; `hover` pour une liste de liens hors texte. `variant` : `default`, `muted`, `inverted` (sur fond foncé), `destructive` ; `size` : `sm`, `md`, `lg`.

## Documentation et exemples
Variants du lien DSFR
Conforme au design system : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/lien

## Props et types
```ts
export interface LinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof linkVariants> {
  /**
   * Si true, rend le composant enfant au lieu d'un <a>
   * Utile pour l'intégration avec les routeurs (Next.js, React Router, TanStack Router)
   *
   * @example
   * ```tsx
   * // Avec Next.js Link
   * <Link asChild>
   *   <NextLink href="/about">À propos</NextLink>
   * </Link>
   *
   * // Avec React Router
   * <Link asChild>
   *   <RouterLink to="/about">À propos</RouterLink>
   * </Link>
   *
   * // Avec TanStack Router
   * <Link asChild>
   *   <TanStackLink to="/about">À propos</TanStackLink>
   * </Link>
   * ```
   */
  asChild?: boolean
  /**
   * Si true, ouvre le lien dans un nouvel onglet avec rel="noopener noreferrer"
   */
  external?: boolean
  /**
   * Affiche une icône externe à côté du lien
   */
  showExternalIcon?: boolean
  /**
   * Contrôle le soulignement du lien
   * - `always` : toujours souligné (défaut, recommandé a11y WCAG 1.4.1)
   * - `hover` : souligné au hover uniquement (style DSFR natif)
   * - `none` : jamais souligné
   */
  underline?: 'always' | 'hover' | 'none'
}
```

## Storybook
Rubrique : `Typography/Link`
