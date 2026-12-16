# Composant Badge

> Badge : étiquette non cliquable qui indique le statut ou une caractéristique d'un élément.

## Import
```tsx
import { Badge, badgeVariants } from '@dsfrkit/react'
import type { BadgeProps } from '@dsfrkit/react'
```

## Usage recommandé
Badge : étiquette non cliquable qui indique le statut ou une caractéristique d'un élément.

**Aussi appelé :** status badge, pastille, label de statut, chip de statut (MUI), `fr-badge`.

**Quand l'utiliser ?**
- Le statut d'un dossier ou d'une ligne de tableau : Brouillon, Validé, En retard.
- La mention « Nouveau » sur un contenu.
- Une caractéristique dans une carte ou un en-tête de page.

**Ne pas l'utiliser pour :**
- Une catégorie, un mot-clé, un filtre activable ou supprimable : `Tag`.
- Un nombre de notifications, un élément non lu : `Indicator`.
- Un message : `Alert`.

**Bonnes pratiques :**
- `variant` selon le sens : `success`, `error`, `warning`, `info` (icône ajoutée automatiquement, `noIcon` pour la retirer, `icon` pour la remplacer), `new`, `default`.
- `primary`, `secondary` et les couleurs d'accentuation (`green-emeraude`, `purple-glycine`…) servent à catégoriser sans porter de sens d'état.
- Libellé court : le badge tient sur une ligne et le texte trop long est tronqué.
- La couleur ne suffit jamais : c'est le texte qui porte le statut.
- `size="sm"` dans un tableau dense.

## Documentation et exemples
Composant Badge DSFR
Conforme au design system : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/badge

Badge pour afficher des statuts, des labels ou des compteurs

@example
```tsx
<Badge>Par défaut</Badge>
<Badge variant="success">Validé</Badge>
<Badge variant="error" noIcon>Erreur sans icône</Badge>
<Badge variant="new">Nouveau</Badge>
```

## Props et types
```ts
export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  /**
   * Icône optionnelle personnalisée à afficher avant le texte. Remplace l'icône par défaut du statut.
   * Le DSFR (1.15.4) la réserve aux badges système (succès, erreur, information, attention,
   * nouveau) : pas d'icône sur les badges d'accent.
   */
  icon?: React.ReactNode
  /** Permet de masquer l'icône associée par défaut au statut (Succès, Erreur, Info, Attention, Nouveau) */
  noIcon?: boolean
}
```

## Storybook
Rubrique : `Data Display/Badge`
