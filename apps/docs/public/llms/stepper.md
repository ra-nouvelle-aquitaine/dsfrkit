# Composant Stepper

> Indicateur d'étapes indiquant la progression au travers d'un formulaire fractionné (wizard).

## Import
```tsx
import { Stepper } from '@dsfrkit/react'
import type { StepperProps, StepperStep } from '@dsfrkit/react'
```

## Usage recommandé
Indicateur d'étapes indiquant la progression au travers d'un formulaire fractionné (wizard).

**Bonnes pratiques :**
- `titleAs` pour respecter la hiérarchie : le titre de l'étape courante est un `h2` par défaut ; passez `h3` (ou plus bas) quand l'indicateur se trouve sous un titre de section de niveau 2, ou `p` s'il ne doit pas créer de titre. Le style visuel ne change pas.
- Une couleur d'étape (`variant`, `currentStepVariant`) ne porte jamais l'information à elle seule : dites aussi l'état dans le texte.

## Documentation et exemples
Composant Stepper (Indicateur d'étapes) DSFR — fr-stepper
Conforme : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/indicateur-d-etapes

Chaque étape peut avoir sa propre couleur via la prop `variant` dans l'objet step.
La prop `animated` signale une étape en cours de traitement par un reflet qui traverse
le segment de l'étape courante.

@example
```tsx
const steps = [
  { title: 'Informations personnelles', variant: 'success' },
  { title: 'Documents justificatifs', variant: 'error' },
  { title: 'Confirmation' },
]
<Stepper steps={steps} currentStep={3} />
<Stepper steps={steps} currentStep={1} titleAs="h3" />
<Stepper steps={steps} currentStep={2} animated />
<Stepper steps={steps} currentStep={2} currentStepVariant="error" />
```

## Props et types
```ts
export interface StepperProps extends React.HTMLAttributes<HTMLDivElement> {
  steps: StepperStep[]
  /** Index de l'étape courante (1-indexed comme dans le DSFR officiel) */
  currentStep: number
  /** Titre optionnel de l'étape courante */
  stepLabel?: string
  /**
   * Niveau du titre de l'étape courante, à adapter à la hiérarchie de la page (par exemple
   * `h3` sous un `h2` de section). Le style visuel reste le même quel que soit le niveau.
   * @default 'h2'
   */
  titleAs?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'
  /** Orientation de la barre de progression (par défaut: horizontal) */
  orientation?: 'horizontal' | 'vertical'
  /**
   * Anime le segment de l'étape courante pour signaler une étape en train de se faire :
   * un reflet clair le traverse en boucle (de gauche à droite, ou de haut en bas en vertical).
   * Purement décoratif : la barre de progression et son libellé ne changent pas, et aucune
   * animation n'est jouée lorsque l'usager a demandé à réduire les animations
   * (`prefers-reduced-motion: reduce`). L'animation est fournie par le preset
   * `@dsfrkit/config` : sans lui, le segment reste fixe. Par défaut: false.
   */
  animated?: boolean
  /**
   * Couleur du segment de l'étape courante (par défaut: 'primary'). Par exemple 'error'
   * quand l'étape en cours a échoué. La couleur ne porte pas l'information à elle seule :
   * dites aussi l'état de l'étape dans le texte (titre, `stepLabel` ou contenu voisin).
   */
  currentStepVariant?: NonNullable<StepperStep['variant']>
}

export interface StepperStep {
  /** Identifiant stable, recommandé lorsque plusieurs étapes portent le même titre. */
  id?: React.Key
  title: string
  description?: string
  /** Couleur de l'étape une fois complétée (par défaut: 'primary') */
  variant?: 'success' | 'error' | 'warning' | 'info' | 'primary'
}
```

## Storybook
Rubrique : `Navigation/Stepper`
