# Composant Progress

> Barre de progression qui montre l'avancement chiffré d'un traitement, de 0 à 100 %.

## Import
```tsx
import { Progress } from '@dsfrkit/react'
import type { ProgressProps } from '@dsfrkit/react'
```

## Usage recommandé
Barre de progression qui montre l'avancement chiffré d'un traitement, de 0 à 100 %.

**Aussi appelé :** progress bar, barre d'avancement, jauge (shadcn `Progress`, MUI `LinearProgress`).

**Quand l'utiliser ?** Avancement mesurable d'un traitement en cours (téléversement, import, export, génération d'un document) ou taux de remplissage (quota, part réalisée).

**Ne pas l'utiliser pour :**
- les étapes d'une démarche ou d'un formulaire découpé : `Stepper` ;
- un chargement dont on ne connaît pas l'avancement : `Skeleton` à la forme du contenu attendu (sans `value`, la barre reste vide) ;
- un statut (Validé, En retard) : `Badge`.

**Bonnes pratiques :**
- `value` est un pourcentage, ramené entre 0 et 100.
- Donner un nom accessible (`aria-label`, ou `aria-labelledby` vers le libellé visible) et afficher aussi la valeur en texte (« 45 % ») : la barre seule ne suffit pas.
- `variant` : `primary` par défaut, `success`, `error`, `warning`, `info` et les accents DSFR ; `size` : `sm`, `default`, `lg`, `xl`. `animationDuration` règle la transition en millisecondes, coupée quand l'utilisateur réduit les animations.

## Props et types
```ts
export interface ProgressProps
  extends React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>,
    VariantProps<typeof progressVariants> {
  /** Durée de la transition d'animation en millisecondes */
  animationDuration?: number
}
```

## Storybook
Rubrique : `Feedback/Progress`
