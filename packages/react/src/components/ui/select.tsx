import * as SelectPrimitive from '@radix-ui/react-select'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'
import { cn } from '../../lib/utils'
import { FieldStateMessage, fieldStateBarClassName } from './field-message'

/**
 * Composant Select DSFR
 * Utilise Radix UI Select pour l'accessibilité
 * Conforme au design system : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/liste-deroulante
 */

/** Transmet `required` du `Select` au `SelectTrigger`, qui affiche l'astérisque du libellé. */
const SelectRequiredContext = React.createContext(false)

export type SelectProps = React.ComponentProps<typeof SelectPrimitive.Root>

/**
 * Racine du Select (Radix `Select.Root`). `required` active la validation
 * native, `aria-required` sur le déclencheur et l'astérisque du libellé de
 * `SelectTrigger`.
 */
function Select(props: SelectProps) {
  return (
    <SelectRequiredContext.Provider value={Boolean(props.required)}>
      <SelectPrimitive.Root {...props} />
    </SelectRequiredContext.Provider>
  )
}
Select.displayName = 'Select'

const SelectGroup = SelectPrimitive.Group

const SelectValue = SelectPrimitive.Value

const selectTriggerVariants = cva(
  // Base DSFR : même style que l'input (fond adaptatif, bordure inférieure)
  'flex h-10 w-full items-center justify-between rounded-t border-0 bg-muted px-4 py-2 text-base leading-6 text-foreground ring-offset-background placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        // Default : bordure inférieure grise
        default:
          'shadow-[inset_0_-2px_0_0_theme(colors.border-contrast)] focus:shadow-[inset_0_-2px_0_0_theme(colors.primary.DEFAULT)]',
        // Error : bordure inférieure rouge
        error:
          'shadow-[inset_0_-2px_0_0_theme(colors.destructive.DEFAULT)] focus:shadow-[inset_0_-2px_0_0_theme(colors.destructive.DEFAULT)]',
        // Success : bordure inférieure verte
        success:
          'shadow-[inset_0_-2px_0_0_theme(colors.success.DEFAULT)] focus:shadow-[inset_0_-2px_0_0_theme(colors.success.DEFAULT)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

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

function SelectChevronIcon() {
  return (
    <SelectPrimitive.Icon asChild>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 opacity-50"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </SelectPrimitive.Icon>
  )
}

/**
 * Déclencheur de la liste déroulante.
 *
 * Avec `label` ou `hint`, il rend le champ DSFR complet (`fr-select-group`) :
 * libellé relié, aide et message d'état, comme `Input`. Sans eux, un message
 * `error` ou `success` s'affiche juste après le déclencheur, sans conteneur :
 * ajouter ou retirer un message ne remonte jamais le déclencheur. La `ref` et
 * `className` visent toujours le bouton déclencheur.
 */
const SelectTrigger = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Trigger>,
  SelectTriggerProps
>(
  (
    {
      className,
      children,
      variant,
      label,
      hint,
      error,
      success,
      id,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const required = React.useContext(SelectRequiredContext)
    const generatedId = React.useId()
    const triggerRef = React.useRef<HTMLButtonElement | null>(null)
    const setRefs = React.useCallback(
      (node: HTMLButtonElement | null) => {
        triggerRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      },
      [ref]
    )

    // Le conteneur du champ ne dépend que des props structurelles : un message
    // d'état qui apparaît ou disparaît ne doit pas changer le parent du
    // déclencheur, sinon il est remonté et perd le focus.
    const isField = Boolean(label || hint)
    const triggerId = isField ? id || generatedId : id
    const messageBaseId = id || generatedId
    const hintId = `${messageBaseId}-hint`
    const fieldState = error ? 'error' : success ? 'success' : undefined
    const messageId = fieldState ? `${messageBaseId}-${fieldState}` : undefined
    const describedBy = [ariaDescribedBy, hint ? hintId : undefined, messageId]
      .filter(Boolean)
      .join(' ')

    const trigger = (
      <SelectPrimitive.Trigger
        ref={setRefs}
        id={triggerId}
        aria-invalid={fieldState === 'error' ? true : undefined}
        aria-describedby={describedBy || undefined}
        className={cn(selectTriggerVariants({ variant: fieldState ?? variant, className }))}
        {...props}
      >
        {children}
        <SelectChevronIcon />
      </SelectPrimitive.Trigger>
    )
    const message =
      fieldState && messageId ? (
        <FieldStateMessage
          id={messageId}
          state={fieldState}
          className={isField ? undefined : 'mt-2'}
        >
          {error || success}
        </FieldStateMessage>
      ) : null

    if (!isField) {
      // Le message est un frère du déclencheur, sans conteneur ajouté.
      return (
        <>
          {trigger}
          {message}
        </>
      )
    }

    return (
      <div
        data-field="root"
        className={cn(
          'w-full space-y-2 relative transition-colors',
          fieldStateBarClassName(fieldState)
        )}
      >
        {label && (
          // biome-ignore lint/a11y/useKeyWithClickEvents: un libellé ne reçoit pas le focus clavier, le déclencheur garde ses propres touches.
          <label
            htmlFor={triggerId}
            data-field-part="label"
            className="block text-base leading-6 text-foreground"
            // Comme pour un <select> natif, le libellé donne le focus sans ouvrir la liste.
            onClick={(event) => {
              event.preventDefault()
              triggerRef.current?.focus()
            }}
          >
            {label}
            {required && (
              <span className="text-error ml-1" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}
        {hint && (
          <p id={hintId} data-field-part="hint" className="text-xs leading-5 text-muted-foreground">
            {hint}
          </p>
        )}
        {trigger}
        {message}
      </div>
    )
  }
)
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName

const SelectScrollUpButton = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollUpButton
    ref={ref}
    className={cn('flex cursor-default items-center justify-center py-1', className)}
    {...props}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="m18 15-6-6-6 6" />
    </svg>
  </SelectPrimitive.ScrollUpButton>
))
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName

const SelectScrollDownButton = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollDownButton
    ref={ref}
    className={cn('flex cursor-default items-center justify-center py-1', className)}
    {...props}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  </SelectPrimitive.ScrollDownButton>
))
SelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName

const SelectContent = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = 'popper', ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      className={cn(
        // DSFR : fond adaptatif, bordure grise, pas de border-radius
        'relative z-50 max-h-96 min-w-[8rem] overflow-hidden border border-border bg-background-overlap text-foreground elevation-overlap data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 motion-reduce:animate-none',
        position === 'popper' &&
          'data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1',
        className
      )}
      position={position}
      {...props}
    >
      <SelectScrollUpButton />
      <SelectPrimitive.Viewport
        className={cn(
          'py-1',
          position === 'popper' &&
            'h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]'
        )}
      >
        {children}
      </SelectPrimitive.Viewport>
      <SelectScrollDownButton />
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
))
SelectContent.displayName = SelectPrimitive.Content.displayName

const SelectLabel = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label
    ref={ref}
    className={cn('px-2 py-1.5 text-sm font-bold text-foreground', className)}
    {...props}
  />
))
SelectLabel.displayName = SelectPrimitive.Label.displayName

const SelectItem = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      // DSFR : pas de border-radius, fond adaptatif au focus
      'relative flex w-full cursor-default select-none items-center py-2 pl-10 pr-4 text-base leading-6 outline-none focus:bg-background-overlap-hover focus:text-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      className
    )}
    {...props}
  >
    <span className="absolute left-3 flex h-4 w-4 items-center justify-center">
      <SelectPrimitive.ItemIndicator>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 text-primary"
          aria-hidden="true"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </SelectPrimitive.ItemIndicator>
    </span>

    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
))
SelectItem.displayName = SelectPrimitive.Item.displayName

const SelectSeparator = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator
    ref={ref}
    className={cn('-mx-1 my-1 h-px bg-border', className)}
    {...props}
  />
))
SelectSeparator.displayName = SelectPrimitive.Separator.displayName

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}

/**
 * @example
 *
 * ```tsx
 * <Select>
 *   <SelectTrigger>
 *     <SelectValue placeholder="Sélectionnez une option" />
 *   </SelectTrigger>
 *   <SelectContent>
 *     <SelectGroup>
 *       <SelectLabel>Fruits</SelectLabel>
 *       <SelectItem value="apple">Pomme</SelectItem>
 *       <SelectItem value="banana">Banane</SelectItem>
 *       <SelectItem value="orange">Orange</SelectItem>
 *     </SelectGroup>
 *     <SelectSeparator />
 *     <SelectGroup>
 *       <SelectLabel>Légumes</SelectLabel>
 *       <SelectItem value="carrot">Carotte</SelectItem>
 *       <SelectItem value="potato">Pomme de terre</SelectItem>
 *     </SelectGroup>
 *   </SelectContent>
 * </Select>
 * ```
 */
