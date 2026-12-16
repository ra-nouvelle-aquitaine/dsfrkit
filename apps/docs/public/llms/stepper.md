# Composant Stepper

> Indicateur d'étapes DSFR qui affiche, au-dessus d'un formulaire découpé, le titre de l'étape en cours, « Étape 2 sur 4 » et une barre segmentée.

## Import
```tsx
import { Stepper } from '@dsfrkit/react'
import type { StepperProps, StepperStep } from '@dsfrkit/react'
```

## Usage recommandé
Indicateur d'étapes DSFR qui affiche, au-dessus d'un formulaire découpé, le titre de l'étape en cours, « Étape 2 sur 4 » et une barre segmentée.

**Aussi appelé :** stepper, wizard, assistant, formulaire multi-étapes, indicateur d'étapes (react-dsfr `Stepper`, MUI `Stepper`, DSFR `fr-stepper`).

**Quand l'utiliser ?** Une démarche découpée en étapes successives : dépôt de dossier, inscription, demande en ligne.

**Ne pas l'utiliser pour :**
- l'avancement chiffré d'un traitement (téléversement, import) : `Progress` ;
- des vues parallèles qu'on consulte dans n'importe quel ordre : `Tabs` ;
- naviguer entre les étapes : le `Stepper` n'est pas cliquable, on passe d'une étape à l'autre avec les boutons « Précédent » et « Suivant ».

**Composition :** `Stepper` (indicateur seul) + un formulaire par étape, une étape par écran, un bouton « Précédent » et un récapitulatif final avant l'envoi.

**Bonnes pratiques :**
- `steps` : tableau de `{ title, description?, variant?, id? }` ; `currentStep` commence à 1. Le titre et la `description` de l'étape en cours s'affichent.
- `titleAs` règle le niveau du titre de l'étape en cours : `h2` par défaut, `h3` (ou plus bas) sous un titre de section de niveau 2, `p` s'il ne doit pas créer de titre. Le style visuel ne change pas. Ne pas répéter ce titre au-dessus du formulaire ; le `h1` de la page porte le nom de la démarche.
- `stepLabel` remplace « Étape n sur N » ; `orientation="vertical"` pour une barre verticale ; le `variant` d'une étape (`success`, `error`, `warning`, `info`) colore son segment une fois l'étape passée.
- `currentStepVariant` colore le segment de l'étape en cours (par exemple `error` quand elle a échoué) ; `animated` y fait passer un reflet pour signaler un traitement en cours (désactivé avec `prefers-reduced-motion`, fourni par le preset `@dsfrkit/config`).
- Une couleur d'étape (`variant`, `currentStepVariant`) ne porte jamais l'information à elle seule : dire aussi l'état dans le texte.
- Au changement d'étape, ramener le défilement et le focus en haut du formulaire.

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
