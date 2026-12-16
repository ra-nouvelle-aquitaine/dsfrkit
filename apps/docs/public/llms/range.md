# Composant Range

> Curseur DSFR pour choisir une valeur approximative, ou un intervalle avec deux poignées, dans une plage numérique.

## Import
```tsx
import { Range } from '@dsfrkit/react'
import type { RangeProps } from '@dsfrkit/react'
```

## Usage recommandé
Curseur DSFR pour choisir une valeur approximative, ou un intervalle avec deux poignées, dans une plage numérique.

**Aussi appelé :** slider, curseur, range, double curseur, range slider (shadcn `Slider`, MUI `Slider`, DSFR `fr-range`).

**Quand l'utiliser ?** Valeur dont l'ordre de grandeur suffit et qu'on ajuste en voyant l'effet : fourchette de prix ou de distance dans des filtres, niveau, pourcentage.

**Ne pas l'utiliser pour :**
- une valeur exacte à saisir (montant, âge, quantité) : `Input type="number"` (ou `inputMode="numeric"`) ;
- une date ou une plage de dates : `DatePicker` ;
- afficher un avancement : `Progress`.

**Bonnes pratiques :**
- Les valeurs sont des tableaux : `defaultValue={[50]}` pour un curseur, `defaultValue={[200, 800]}` pour un intervalle ; `onValueChange` reçoit un `number[]`.
- Toujours un `label` : il nomme aussi les poignées (« minimum » et « maximum » en intervalle). `hint` pour l'aide, `error` pour le message d'erreur.
- `min` et `max` (0 et 100 par défaut), `step` ; `showValue` affiche la valeur courante et `formatValue` la met en forme (unité), bornes comprises.

## Documentation et exemples
Composant Range (Curseur) DSFR — fr-range
Conforme : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/curseur

@example
```tsx
<Range label="Budget" min={0} max={100} showValue formatValue={(v) => \`\${v} €\`} />
```

## Props et types
```ts
export interface RangeProps extends React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> {
  /** Label affiché au-dessus */
  label?: string
  /** Texte d'aide sous le label */
  hint?: string
  /** Affiche la valeur courante */
  showValue?: boolean
  /** Formateur pour l'affichage de la valeur */
  formatValue?: (value: number) => string
  /** Message d'erreur */
  error?: string
}
```

## Storybook
Rubrique : `Inputs/Range`
