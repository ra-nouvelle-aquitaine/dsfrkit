import * as React from 'react'
import { cn } from '../../lib/utils'

/**
 * Grille de formulaire : les champs d'une même ligne partagent leurs rangées.
 *
 * Chaque champ occupe quatre rangées (libellé, aide, saisie, message). Les zones de saisie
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

const FormGrid = React.forwardRef<HTMLDivElement, FormGridProps>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'grid grid-cols-1 items-start gap-x-6',
      // L'écart entre deux lignes vient des champs ; la grille retire celui de la dernière,
      // même dans un parent `space-y-*`, qui remet sinon cette marge à zéro.
      '!-mb-6 [&>*]:row-span-4 [&>*]:mb-6 [&>*]:min-w-0',
      // Champ direct ou conteneur d'un seul champ : ses rangées sont celles de la grille.
      '[&>[data-field]]:grid [&>[data-field]]:grid-rows-subgrid [&>[data-field]]:items-start',
      '[&_[data-field=wrapper]>[data-field]]:row-span-4 [&_[data-field=wrapper]>[data-field]]:grid [&_[data-field=wrapper]>[data-field]]:min-w-0 [&_[data-field=wrapper]>[data-field]]:grid-rows-subgrid [&_[data-field=wrapper]>[data-field]]:items-start',
      '[&_[data-field=root]>*]:row-start-3 [&_[data-field=root]>*]:min-w-0',
      '[&_[data-field=root]>[data-field-part=label]]:row-start-1',
      '[&_[data-field=root]>[data-field-part=hint]]:row-start-2',
      '[&_[data-field=root]>[data-field-part=message]]:row-start-4',
      '[&_[data-field=root]>[data-field-part=options]]:pt-2',
      className
    )}
    {...props}
  />
))
FormGrid.displayName = 'FormGrid'

export type FormGridItemProps = React.HTMLAttributes<HTMLDivElement>

/** Conteneur d'un champ dans `FormGrid`, pour l'étendre sur plusieurs colonnes (`sm:col-span-2`). */
const FormGridItem = React.forwardRef<HTMLDivElement, FormGridItemProps>((props, ref) => (
  <div ref={ref} data-field="wrapper" {...props} />
))
FormGridItem.displayName = 'FormGridItem'

export { FormGrid, FormGridItem }
