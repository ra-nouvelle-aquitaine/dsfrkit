# Composant Button

> Bouton : déclenche une action (envoyer un formulaire, enregistrer, ouvrir une superposition).

## Import
```tsx
import { Button, buttonVariants } from '@dsfrkit/react'
import type { ButtonProps } from '@dsfrkit/react'
```

## Usage recommandé
Bouton : déclenche une action (envoyer un formulaire, enregistrer, ouvrir une superposition).

**Aussi appelé :** button, CTA, bouton d'action, `fr-btn`.

**Quand l'utiliser ?** Pour toute action sur la page : envoyer, enregistrer, supprimer, ouvrir une `Modal` ou un `Sheet`, charger la suite d'une liste.

**Ne pas l'utiliser pour :**
- Aller vers une autre page ou une ancre : `Link` (`href`). Si le lien doit ressembler à un bouton : `Button asChild` avec le lien en enfant.
- Choisir une valeur parmi plusieurs : `RadioGroup`, `Select` ou `ButtonGroup` (mode d'affichage).
- Activer un réglage immédiatement : `Toggle`.
- Proposer une liste d'actions sur un élément : `DropdownMenu`.

**Bonnes pratiques :**
- Un seul bouton `variant="primary"` (par défaut) par écran ; les autres en `secondary` ou `tertiary` ; `ghost` est le tertiaire sans contour.
- `destructive` (alias `danger`), `success`, `warning` et `link` existent mais sortent des boutons du DSFR : les réserver aux cas qui l'exigent.
- `type` toujours explicite : `type="submit"` pour envoyer un formulaire, `type="button"` sinon (un bouton sans `type` dans un `form` l'envoie).
- Icône : `icon` et `iconPosition` (`start` par défaut, `end`). Bouton à icône seule : `icon` sans texte, avec un `aria-label` (et un `Tooltip` qui reprend ce texte).
- `loading` pendant un envoi : affiche un indicateur, désactive le bouton et pose `aria-busy`.
- `size` (`sm`, `md`, `lg`) et `fullWidth` (pleine largeur, utile sur mobile).
- Plusieurs boutons côte à côte : un `Flex` avec `className="gap-4"`, ou `ModalFooter` / `SheetFooter` dans une superposition.

## Documentation et exemples
Variants du bouton DSFR
Conforme au design system : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/bouton

Composant Button DSFR

## Props et types
```ts
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /**
   * Si true, rend le composant enfant au lieu d'un bouton
   * Utile pour l'intégration avec les routeurs (Next.js, React Router, etc.)
   */
  asChild?: boolean
  /**
   * L'icône à afficher dans le bouton (ex: `<RemixIcon />`)
   */
  icon?: React.ReactNode
  /**
   * La position de l'icône ('start' ou 'end'). Par défaut: 'start'
   */
  iconPosition?: 'start' | 'end'
  /**
   * Si true, affiche un spinner de chargement et désactive le bouton
   */
  loading?: boolean
}
```

## Storybook
Rubrique : `Inputs/Button`
