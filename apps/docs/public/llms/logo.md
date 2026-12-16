# Composant Logo

> Bloc-marque officiel de l'État (Marianne, intitulé « République Française » et devise), à placer dans l'en-tête et le pied de page.

## Import
```tsx
import { Logo, logoVariants, ServiceLogo } from '@dsfrkit/react'
import type { LogoProps, ServiceLogoProps } from '@dsfrkit/react'
```

## Usage recommandé
Bloc-marque officiel de l'État (Marianne, intitulé « République Française » et devise), à placer dans l'en-tête et le pied de page.

**Aussi appelé :** bloc-marque, logo République française, Marianne, `fr-logo`.

**Quand l'utiliser ?** Dans `HeaderBrand logo={<Logo />}` et `FooterBrand logo={<Logo size="lg" />}`.

**Ne pas l'utiliser pour :**
- le nom du service → `serviceTitle` de `HeaderBrand` ;
- le logo d'un opérateur → `operatorLogo` de `FooterBrand`.

**Bonnes pratiques :**
- Ne jamais redessiner le bloc-marque en image ou en SVG : les couleurs et les proportions officielles sont gérées, en thème clair comme sombre.
- `serviceTitle` remplace l'intitulé « République Française » par celui d'une entité (ministère, préfecture), avec des sauts de ligne dans la chaîne ; adapter alors `alt`, qui donne le nom accessible (« République Française » par défaut).
- `size` : `sm`, `md` (défaut), `lg` ; `showMotto={false}` retire la devise.

## Documentation et exemples
Composant Logo DSFR
Affiche le logo officiel de la République Française
Conforme au design system : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/logo

Utilise les SVG officiels du DSFR (Marianne + devise)
Source : https://github.com/GouvernementFR/dsfr/blob/main/src/dsfr/component/logo/style/_setting.scss

Logo de la République Française

@example
```tsx
<Logo />
<Logo size="lg" />
<Logo size="sm" />
```

## Props et types
```ts
export interface LogoProps
  extends React.HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof logoVariants> {
  /** Texte alternatif pour l'accessibilité */
  alt?: string
  /** Affiche la devise "Liberté Égalité Fraternité" (défaut : true) */
  showMotto?: boolean
  /** Texte institutionnel à afficher */
  serviceTitle?: React.ReactNode
}

/**
 * Logo de service (à côté du logo République Française)
 */
export interface ServiceLogoProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Nom du service
   */
  serviceName: string
  /**
   * Description ou tagline du service
   */
  serviceTagline?: string
  /**
   * URL du logo du service (optionnel)
   */
  logoUrl?: string
  /**
   * Texte alternatif pour le logo
   */
  logoAlt?: string
}
```

## Storybook
Rubrique : `Branding/Logo`
