# Composant ButtonGroup

> Contrôle segmenté : groupe de boutons à bascule pour choisir une option, ou plusieurs, parmi quelques-unes, par exemple un mode d'affichage.

## Import
```tsx
import { ButtonGroup, ButtonGroupItem, buttonGroupItemVariants, buttonGroupVariants } from '@dsfrkit/react'
import type { ButtonGroupItemProps, ButtonGroupMultipleProps, ButtonGroupProps, ButtonGroupSingleProps } from '@dsfrkit/react'
```

## Usage recommandé
Contrôle segmenté : groupe de boutons à bascule pour choisir une option, ou plusieurs, parmi quelques-unes, par exemple un mode d'affichage.

**Aussi appelé :** segmented control, toggle group (Radix, shadcn), ToggleButtonGroup (MUI), sélecteur de vue, `fr-segmented`.

**Quand l'utiliser ?** Changer immédiatement la présentation d'un contenu : Carte / Liste / Tableau, période d'un graphique (Jour / Semaine / Mois). Deux à cinq options courtes.

**Ne pas l'utiliser pour :**
- Aligner plusieurs boutons d'action (Enregistrer, Annuler) : des `Button` côte à côte dans un `Flex` (`className="gap-4"`), ou `ModalFooter` / `SheetFooter` dans une superposition.
- Une valeur enregistrée avec un formulaire : `RadioGroup` (deux à quatre options) ou `Select`.
- Un réglage activé / désactivé : `Toggle`.
- Des vues avec leurs propres panneaux de contenu : `Tabs`.

**Comportement :**
- `type` obligatoire : `single` (rôle `radiogroup`, les flèches déplacent et sélectionnent) ou `multiple`.
- `value` / `defaultValue` / `onValueChange` : chaîne en `single`, tableau en `multiple`.
- En `single`, un nouveau clic sur le segment actif le désélectionne et `onValueChange` reçoit `''`. Avec `required`, une option reste toujours choisie : c'est ce qu'il faut pour un mode d'affichage.

**Bonnes pratiques :**
- Un nom accessible toujours : `legend` (affiche une légende et crée un `fieldset`) ou `aria-label`.
- Une `value` par `ButtonGroupItem` ; un segment à icône seule reçoit un `aria-label`.

## Documentation et exemples
Contrôle segmenté DSFR — fr-segmented
Conforme : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/controle-segmente

Structure DSFR : le groupe a un fond neutre, l'élément actif a une bordure inset primary.

Composant ButtonGroup / Contrôle segmenté DSFR

@example
```tsx
<ButtonGroup type="single" required defaultValue="carte" aria-label="Affichage">
  <ButtonGroupItem value="carte">Carte</ButtonGroupItem>
  <ButtonGroupItem value="liste">Liste</ButtonGroupItem>
  <ButtonGroupItem value="tableau">Tableau</ButtonGroupItem>
</ButtonGroup>
```

## Props et types
```ts
export interface ButtonGroupItemProps
  extends React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Item> {}

export interface ButtonGroupMultipleProps extends ButtonGroupBaseProps {
  type: 'multiple'
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  required?: never
}

export type ButtonGroupProps = ButtonGroupSingleProps | ButtonGroupMultipleProps

export interface ButtonGroupSingleProps extends ButtonGroupBaseProps {
  type: 'single'
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /**
   * Garde toujours une option choisie : un clic sur le segment actif ne le désélectionne plus.
   * Donner aussi `value` ou `defaultValue`, pour partir d'une option choisie.
   * @default false
   */
  required?: boolean
}
```

## Storybook
Rubrique : `Inputs/ButtonGroup`
