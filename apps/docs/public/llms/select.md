# Composant Select

> Liste déroulante DSFR pour choisir une seule valeur dans une liste fermée et courte, de cinq à une quinzaine d'options.

## Import
```tsx
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger, SelectValue } from '@dsfrkit/react'
import type { SelectProps, SelectTriggerProps } from '@dsfrkit/react'
```

## Usage recommandé
Liste déroulante DSFR pour choisir une seule valeur dans une liste fermée et courte, de cinq à une quinzaine d'options.

**Aussi appelé :** liste déroulante, select, dropdown de formulaire (shadcn `Select`, MUI `Select`, react-dsfr `Select`, DSFR `fr-select`).

**Quand l'utiliser ?** Une option parmi cinq à une quinzaine, aux libellés courts et distincts : mois, type de demande, statut, niveau, catégorie.

**Ne pas l'utiliser pour :**
- deux à quatre options à voir d'un coup d'œil : `RadioGroup` ;
- une liste longue (départements, communes, établissements, personnes), chargée depuis une API, ou des options qui se ressemblent : `Autocomplete` ;
- plusieurs valeurs : `Autocomplete` avec `multiple`, ou une `Checkbox` par option dans un `fieldset` ;
- déclencher des actions (Dupliquer, Supprimer) : `DropdownMenu` ;
- une date : `DatePicker`.

**Composition :** `Select` > `SelectTrigger` (qui contient `SelectValue placeholder="…"`) et `SelectContent` > `SelectItem value="…"`. `SelectGroup`, `SelectLabel` et `SelectSeparator` regroupent les options.

**Bonnes pratiques :**
- Libellé, aide et validation sur `SelectTrigger` avec `label`, `hint`, `error` et `success`, comme sur `Input` : le libellé est relié au déclencheur, l'aide et le message par `aria-describedby`, et `error` passe le champ en `aria-invalid`. Pas de `<label>` ni de `<p>` d'erreur écrits à la main.
- Sans ces props, `SelectTrigger` reste un simple déclencheur, à nommer soi-même (`<label htmlFor>` et le même `id` sur `SelectTrigger`).
- `name` et `required` sur `Select` pour un envoi de formulaire natif (`required` ajoute aussi `aria-required` et l'astérisque du libellé) ; `value` / `onValueChange` pour un état contrôlé, `defaultValue` pour une valeur préremplie.
- Le `value` d'un `SelectItem` ne peut pas être une chaîne vide (contrainte Radix) : l'absence de choix passe par le `placeholder` de `SelectValue`.

## Documentation et exemples
Racine du Select (Radix `Select.Root`). `required` active la validation
native, `aria-required` sur le déclencheur et l'astérisque du libellé de
`SelectTrigger`.

Déclencheur de la liste déroulante.

Avec `label` ou `hint`, il rend le champ DSFR complet (`fr-select-group`) :
libellé relié, aide et message d'état, comme `Input`. Sans eux, un message
`error` ou `success` s'affiche juste après le déclencheur, sans conteneur :
ajouter ou retirer un message ne remonte jamais le déclencheur. La `ref` et
`className` visent toujours le bouton déclencheur.

## Props et types
```ts
export type SelectProps = React.ComponentProps<typeof SelectPrimitive.Root>

export interface SelectTriggerProps
  extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>,
    VariantProps<typeof selectTriggerVariants> {
  /**
   * Libellé du champ, rendu en `<label>` relié au déclencheur (nom accessible
   * de la liste). L'astérisque s'affiche quand `Select` reçoit `required`.
   */
  label?: React.ReactNode
  /** Texte d'aide sous le libellé, relié par `aria-describedby`. */
  hint?: React.ReactNode
  /**
   * Message d'erreur : affiché sous la liste avec l'icône DSFR, annoncé
   * (`role="alert"`), relié par `aria-describedby`. Passe le déclencheur en
   * `aria-invalid` et en variante `error`.
   */
  error?: React.ReactNode
  /** Message de succès (ignoré si `error` est renseigné). Passe le déclencheur en variante `success`. */
  success?: React.ReactNode
}
```

## Storybook
Rubrique : `Inputs/Select`
