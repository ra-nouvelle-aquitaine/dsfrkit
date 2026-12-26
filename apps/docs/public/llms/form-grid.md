# Composant FormGrid

> Grille de formulaire : les champs d'une même ligne partagent leurs rangées (libellé, aide, saisie, message).

## Import
```tsx
import { FormGrid, FormGridItem } from '@dsfrkit/react'
import type { FormGridItemProps, FormGridProps } from '@dsfrkit/react'
```

## Usage recommandé
Grille de formulaire : les champs d'une même ligne partagent leurs rangées (libellé, aide, saisie, message). Les zones de saisie restent alignées quand une seule aide passe sur deux lignes, ou quand un seul champ affiche une erreur.

**Aussi appelé :** formulaire à plusieurs colonnes, `fr-fieldset__element--inline` (DSFR), `Form.Row` (Bootstrap).

**Quand l'utiliser ?** Dès que deux champs se suivent sur une même ligne : adresse, dates de début et de fin, port et protocole.

**Ne pas l'utiliser pour :**
- un formulaire sur une seule colonne : un conteneur `space-y-6` suffit ;
- une grille de cartes ou de tuiles : `Grid` ou `TileGrid`.

**Bonnes pratiques :**
- Le nombre de colonnes se donne par `className` (`sm:grid-cols-2`) ; une seule colonne par défaut.
- S'y placent sans réglage : `Input`, `Textarea`, `PasswordInput`, `Autocomplete`, `DatePicker`, `Select` avec un `label` sur `SelectTrigger` et `RadioGroup` avec une `legend`.
- Pour étendre un champ sur plusieurs colonnes : `FormGridItem className="sm:col-span-2"` autour de lui.
- L'écart entre deux lignes est de 24 px ; ne pas ajouter de `gap-y-*`.

## Documentation et exemples
 Conteneur d'un champ dans `FormGrid`, pour l'étendre sur plusieurs colonnes (`sm:col-span-2`).

## Props et types
```ts
export type FormGridItemProps = React.HTMLAttributes<HTMLDivElement>

/**
 * Grille de formulaire : les champs d'une même ligne partagent leurs rangées.
 *
 * Chaque champ occupe cinq rangées (libellé, aide, saisie, message, écart). Les zones de saisie
 * restent donc alignées quand une seule aide passe sur deux lignes, ou quand un seul champ
 * affiche une erreur. `Input`, `Textarea`, `PasswordInput`, `Select` (avec `label`),
 * `Autocomplete`, `DatePicker` et `RadioGroup` (avec `legend`) s'y placent sans réglage.
 *
 * Le nombre de colonnes se donne par `className` ; un élément qui n'est pas un champ garde
 * sa mise en page.
 *
 * @example
 * ```tsx
 * <FormGrid className="sm:grid-cols-2">
 *   <Input label="Nom" hint="Tel qu'il figure sur la pièce d'identité" />
 *   <Input label="Prénom" />
 *   <FormGridItem className="sm:col-span-2">
 *     <Textarea label="Message" />
 *   </FormGridItem>
 * </FormGrid>
 * ```
 */
export type FormGridProps = React.HTMLAttributes<HTMLDivElement>
```

## Storybook
Rubrique : `Inputs/FormGrid`
