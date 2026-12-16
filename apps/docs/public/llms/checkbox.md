# Composant Checkbox

> Case à cocher : coche une option indépendante, ou plusieurs options d'une liste courte, dans un formulaire.

## Import
```tsx
import { Checkbox, checkboxVariants } from '@dsfrkit/react'
import type { CheckboxProps } from '@dsfrkit/react'
```

## Usage recommandé
Case à cocher : coche une option indépendante, ou plusieurs options d'une liste courte, dans un formulaire.

**Aussi appelé :** checkbox, case à cocher, `fr-checkbox-group`.

**Quand l'utiliser ?**
- Un oui / non enregistré avec le formulaire, un consentement (« J'accepte les conditions »).
- Plusieurs options parmi une liste courte : une `Checkbox` par option dans un `fieldset` avec sa `legend`.
- La sélection de lignes d'un `Table`.

**Ne pas l'utiliser pour :**
- Un réglage qui prend effet immédiatement, sans bouton « Enregistrer » : `Toggle`.
- Une seule option parmi plusieurs : `RadioGroup` (deux à quatre options) ou `Select`.
- Plusieurs options dans une liste longue : `Autocomplete multiple`.

**Bonnes pratiques :**
- Toujours un `label` (ou un `aria-label` pour une case seule, en tableau) ; `hint` pour une précision, `error` pour le message d'erreur (bordure et message rouges, reliés à la case).
- Valeur contrôlée : `checked` / `onCheckedChange` (et non `onChange`), qui reçoit `true`, `false` ou `'indeterminate'`.
- `name` et `value` pour l'envoi d'un formulaire natif.
- `size="sm"` pour une liste dense.

## Documentation et exemples
Checkbox accessible avec label et états

@example
```tsx
<Checkbox label="J'accepte les conditions" />
<Checkbox label="Newsletter" hint="Recevez nos actualités" />
<Checkbox label="Obligatoire" error="Ce champ est requis" variant="error" />
```

## Props et types
```ts
export interface CheckboxProps
  extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>,
    VariantProps<typeof checkboxVariants> {
  /** Label du checkbox */
  label?: string
  /** Texte d'aide */
  hint?: string
  /** Message d'erreur */
  error?: string
}
```

## Storybook
Rubrique : `Inputs/Checkbox`
