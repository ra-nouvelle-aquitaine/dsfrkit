# Composant Select

> Menu déroulant pour la sélection d'une option parmi une liste fermée.

## Import
```tsx
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger, SelectValue } from '@dsfrkit/react'
import type { SelectProps, SelectTriggerProps } from '@dsfrkit/react'
```

## Usage recommandé
Menu déroulant pour la sélection d'une option parmi une liste fermée.

**Quand l'utiliser ?** Typiquement au sein des formulaires HTML ou applicatifs standards où une valeur précise doit être sélectionnée par l'utilisateur parmi une liste d'états (ex: Civilite, Département).

**Alternatives :** Pour déclencher des *actions* applicatives (Dupliquer, Supprimer, Mettre en veille) depuis un bouton menu, utilisez plutôt `DropdownMenu`.

**Bonnes pratiques :**
- Passez le libellé, l'aide et la validation à `SelectTrigger` avec `label`, `hint`, `error` et `success`, comme sur `Input` : le libellé est relié au déclencheur, l'aide et le message par `aria-describedby`, et `error` passe le champ en `aria-invalid`. N'écrivez pas de `<label>` ni de `<p>` d'erreur à la main.
- `required` se pose sur `Select` : validation native, `aria-required` et astérisque du libellé.
- Sans ces props, `SelectTrigger` reste un simple déclencheur, à nommer vous-même (`<label htmlFor>` + `id`).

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
