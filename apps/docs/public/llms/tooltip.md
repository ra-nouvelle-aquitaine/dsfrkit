# Composant Tooltip

> Infobulle DSFR : courte précision affichée au survol ou au focus d'un élément, sans contenu interactif.

## Import
```tsx
import { Tooltip, TooltipArrow, TooltipContent, TooltipPortal, TooltipProvider, TooltipTrigger } from '@dsfrkit/react'
import type { TooltipContentProps } from '@dsfrkit/react'
```

## Usage recommandé
Infobulle DSFR : courte précision affichée au survol ou au focus d'un élément, sans contenu interactif.

**Aussi appelé :** tooltip, infobulle, bulle d'aide (shadcn `Tooltip`, MUI `Tooltip`, DSFR `fr-tooltip`).

**Quand l'utiliser ?** Libellé d'un bouton à icône seule, précision courte sur un terme ou une abréviation.

**Ne pas l'utiliser pour :**
- un lien, un bouton ou tout contenu interactif : `Popover` ;
- un aperçu au survol d'un lien ou d'un avatar : `HoverCard` ;
- une information indispensable, puisque rien ne s'affiche au tactile : un texte visible, la prop `hint` du champ ou un `Alert`.

**Mise en place :** un `TooltipProvider` doit englober les infobulles ; un seul à la racine de l'application suffit. Il règle le délai d'apparition (`delayDuration`, 300 ms par défaut).

**Composition :** `Tooltip` > `TooltipTrigger asChild` (autour d'un `Button`) et `TooltipContent`.

**Bonnes pratiques :**
- Le texte de l'infobulle figure aussi dans l'`aria-label` du bouton à icône seule.
- La flèche est incluse (`showArrow`, vrai par défaut) : ne pas ajouter de `TooltipArrow` dans `TooltipContent`, elle serait doublée.
- `size` (`sm`, `md`, `lg`) et `side` (`top` par défaut) ajustent la bulle.

## Documentation et exemples
Contenu du Tooltip DSFR — fr-tooltip
Conforme : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/infobulle

Fond: background-elevated avec ombre (shadow-lg), texte standard

## Props et types
```ts
export interface TooltipContentProps
  extends React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content> {
  size?: 'sm' | 'md' | 'lg'
  /**
   * Affiche la flèche du tooltip.
   * @default true
   */
  showArrow?: boolean
}
```

## Storybook
Rubrique : `Utils/Tooltip`
