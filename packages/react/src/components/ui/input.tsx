import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'
import { cn } from '../../lib/utils'
import { FieldStateMessage, resolveFieldState } from './field-message'

/**
 * Variants de l'input DSFR
 * Conforme au design system : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/champ-de-saisie
 *
 * L'input DSFR a un border-radius en haut seulement et une bordure inférieure épaisse
 */
const inputVariants = cva(
  // Base DSFR : fond adaptatif, bordure inférieure
  'flex w-full rounded-t rounded-b-none border-0 text-base leading-6 transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground placeholder:italic focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        // Default : fond adaptatif, bordure inférieure grise
        default:
          'bg-muted text-foreground shadow-[inset_0_-2px_0_0_theme(colors.border-contrast)] focus:shadow-[inset_0_-2px_0_0_theme(colors.ring)]',
        // Error : bordure inférieure rouge
        error:
          'bg-muted text-foreground shadow-[inset_0_-2px_0_0_theme(colors.destructive.DEFAULT)] focus:shadow-[inset_0_-2px_0_0_theme(colors.destructive.DEFAULT)]',
        // Success : bordure inférieure verte
        success:
          'bg-muted text-foreground shadow-[inset_0_-2px_0_0_theme(colors.success.DEFAULT)] focus:shadow-[inset_0_-2px_0_0_theme(colors.success.DEFAULT)]',
        // Info : bordure inférieure bleue
        info: 'bg-muted text-foreground shadow-[inset_0_-2px_0_0_theme(colors.info.DEFAULT)] focus:shadow-[inset_0_-2px_0_0_theme(colors.info.DEFAULT)]',
        // Warning : bordure inférieure orange
        warning:
          'bg-muted text-foreground shadow-[inset_0_-2px_0_0_theme(colors.warning.DEFAULT)] focus:shadow-[inset_0_-2px_0_0_theme(colors.warning.DEFAULT)]',
      },
      inputSize: {
        // SM : hauteur 32px
        sm: 'h-8 px-4 py-1 text-sm',
        // MD : hauteur 40px (défaut DSFR)
        md: 'h-10 px-4 py-2',
        // LG : hauteur 48px
        lg: 'h-12 px-4 py-3 text-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
      inputSize: 'md',
    },
  }
)

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  label?: string
  error?: string
  success?: string
  info?: string
  warning?: string
  hint?: string
  /** Icône à afficher dans le champ */
  icon?: React.ReactNode
  /** Élément d'action (ex: bouton) à afficher dans le champ */
  addon?: React.ReactNode
  /** Bouton d'action à accoler au champ de saisie (supprime l'arrondi de jonction) */
  action?: React.ReactNode
  /** Position de l'icône ou de l'addon ('start' par défaut, 'end' inversera) */
  position?: 'start' | 'end'
  /** Élément décoratif absolu injecté dans la zone de saisie */
  inputOverlay?: React.ReactNode
}

/**
 * Composant Input DSFR
 *
 * @example
 * ```tsx
 * // Avec icône
 * <Input
 *   label="Rechercher un utilisateur"
 *   icon={<SearchIcon />}
 *   position="start"
 * />
 *
 * // Avec bouton d'action
 * <Input
 *   label="Nom de domaine"
 *   addon={<Button variant="ghost">Vérifier</Button>}
 *   position="end"
 * />
 * ```
 */
const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      variant,
      inputSize,
      label,
      error,
      success,
      info,
      warning,
      hint,
      icon,
      addon,
      action,
      position = 'end',
      inputOverlay,
      id,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId()
    const inputId = id || generatedId
    const inputOrGeneratedId = inputId
    const errorId = `${inputOrGeneratedId}-error`
    const successId = `${inputOrGeneratedId}-success`
    const infoId = `${inputOrGeneratedId}-info`
    const warningId = `${inputOrGeneratedId}-warning`
    const hintId = `${inputOrGeneratedId}-hint`

    // Calcul du padding nécessaire pour éviter le chevauchement du texte
    // Padding par défaut (cva) : px-4
    const hasElementAtStart = position === 'start' && (icon || addon)
    const hasElementAtEnd = position === 'end' && (icon || addon)

    const isError = !!error
    const isSuccess = !!success && !isError
    const isWarning = !!warning && !isError && !isSuccess
    const isInfo = !!info && !isError && !isSuccess && !isWarning

    const inputStateVariant = isError
      ? 'error'
      : isSuccess
        ? 'success'
        : isWarning
          ? 'warning'
          : isInfo
            ? 'info'
            : variant
    const fieldState = resolveFieldState({ error, success, warning, info })
    const stateDescriptionId = isError
      ? errorId
      : isSuccess
        ? successId
        : isWarning
          ? warningId
          : isInfo
            ? infoId
            : undefined
    const describedBy = [ariaDescribedBy, hint ? hintId : undefined, stateDescriptionId]
      .filter(Boolean)
      .join(' ')

    return (
      <div
        data-field="root"
        className={cn(
          'w-full space-y-2 relative transition-colors',
          (isError || isSuccess || isWarning || isInfo) &&
            'before:absolute before:inset-y-0 before:-left-3 before:w-0.5',
          isError
            ? 'before:bg-destructive'
            : isSuccess
              ? 'before:bg-success'
              : isWarning
                ? 'before:bg-warning'
                : isInfo
                  ? 'before:bg-info'
                  : ''
        )}
      >
        {label && (
          <label
            htmlFor={inputId}
            data-field-part="label"
            className="block text-base leading-6 text-foreground"
          >
            {label}
            {props.required && (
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

        <div className={cn('flex items-stretch', action ? 'flex-row' : 'flex-col')}>
          {action && position === 'start' && (
            <div className="flex-none [&>button]:h-full [&>button]:border-r-0">{action}</div>
          )}

          <div className="relative flex items-center flex-1">
            {inputOverlay}

            {hasElementAtStart && (
              <div
                className={cn(
                  'absolute left-3 flex h-full items-center justify-center',
                  icon ? 'pointer-events-none text-muted-foreground' : 'pointer-events-auto'
                )}
              >
                {icon || addon}
              </div>
            )}

            <input
              id={inputId}
              className={cn(
                inputVariants({ variant: inputStateVariant, inputSize, className }),
                hasElementAtStart && 'pl-10',
                hasElementAtEnd && 'pr-10'
              )}
              ref={ref}
              aria-invalid={isError ? 'true' : 'false'}
              aria-describedby={describedBy || undefined}
              {...props}
            />

            {hasElementAtEnd && (
              <div
                className={cn(
                  'absolute right-3 flex h-full items-center justify-center',
                  icon ? 'pointer-events-none text-muted-foreground' : 'pointer-events-auto'
                )}
              >
                {icon || addon}
              </div>
            )}
          </div>

          {action && (!position || position === 'end') && (
            <div className="flex-none [&>button]:h-full [&>button]:border-l-0">{action}</div>
          )}
        </div>

        {fieldState && stateDescriptionId && (
          <FieldStateMessage id={stateDescriptionId} state={fieldState}>
            {error || success || warning || info}
          </FieldStateMessage>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

/**
 * Composant Textarea DSFR
 * Même style que l'input avec border-radius en haut et bordure inférieure
 */
const textareaVariants = cva(
  // Base DSFR : fond adaptatif, bordure inférieure
  'flex min-h-[120px] w-full rounded-t rounded-b-none border-0 text-base leading-6 transition-colors placeholder:text-muted-foreground placeholder:italic focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 resize-y',
  {
    variants: {
      variant: {
        // Default : fond adaptatif, bordure inférieure grise
        default:
          'bg-muted text-foreground shadow-[inset_0_-2px_0_0_theme(colors.border-contrast)] focus:shadow-[inset_0_-2px_0_0_theme(colors.ring)]',
        // Error : bordure inférieure rouge
        error:
          'bg-muted text-foreground shadow-[inset_0_-2px_0_0_theme(colors.destructive.DEFAULT)] focus:shadow-[inset_0_-2px_0_0_theme(colors.destructive.DEFAULT)]',
        // Success : bordure inférieure verte
        success:
          'bg-muted text-foreground shadow-[inset_0_-2px_0_0_theme(colors.success.DEFAULT)] focus:shadow-[inset_0_-2px_0_0_theme(colors.success.DEFAULT)]',
        // Info : bordure inférieure bleue
        info: 'bg-muted text-foreground shadow-[inset_0_-2px_0_0_theme(colors.info.DEFAULT)] focus:shadow-[inset_0_-2px_0_0_theme(colors.info.DEFAULT)]',
        // Warning : bordure inférieure orange
        warning:
          'bg-muted text-foreground shadow-[inset_0_-2px_0_0_theme(colors.warning.DEFAULT)] focus:shadow-[inset_0_-2px_0_0_theme(colors.warning.DEFAULT)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof textareaVariants> {
  label?: string
  error?: string
  success?: string
  info?: string
  warning?: string
  hint?: string
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      variant,
      label,
      error,
      success,
      info,
      warning,
      hint,
      id,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId()
    const textareaId = id || generatedId
    const inputOrGeneratedId = textareaId
    const errorId = `${inputOrGeneratedId}-error`
    const successId = `${inputOrGeneratedId}-success`
    const infoId = `${inputOrGeneratedId}-info`
    const warningId = `${inputOrGeneratedId}-warning`
    const hintId = `${inputOrGeneratedId}-hint`

    const isError = !!error
    const isSuccess = !!success && !isError
    const isWarning = !!warning && !isError && !isSuccess
    const isInfo = !!info && !isError && !isSuccess && !isWarning

    const inputStateVariant = isError
      ? 'error'
      : isSuccess
        ? 'success'
        : isWarning
          ? 'warning'
          : isInfo
            ? 'info'
            : variant
    const fieldState = resolveFieldState({ error, success, warning, info })
    const stateDescriptionId = isError
      ? errorId
      : isSuccess
        ? successId
        : isWarning
          ? warningId
          : isInfo
            ? infoId
            : undefined
    const describedBy = [ariaDescribedBy, hint ? hintId : undefined, stateDescriptionId]
      .filter(Boolean)
      .join(' ')

    return (
      <div
        data-field="root"
        className={cn(
          'w-full space-y-2 relative transition-colors',
          (isError || isSuccess || isWarning || isInfo) &&
            'before:absolute before:inset-y-0 before:-left-3 before:w-0.5',
          isError
            ? 'before:bg-destructive'
            : isSuccess
              ? 'before:bg-success'
              : isWarning
                ? 'before:bg-warning'
                : isInfo
                  ? 'before:bg-info'
                  : ''
        )}
      >
        {label && (
          <label
            htmlFor={textareaId}
            data-field-part="label"
            className="block text-base leading-6 text-foreground"
          >
            {label}
            {props.required && (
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

        <textarea
          id={textareaId}
          className={cn(textareaVariants({ variant: inputStateVariant, className }), 'px-4 py-2')}
          ref={ref}
          aria-invalid={isError ? 'true' : 'false'}
          aria-describedby={describedBy || undefined}
          {...props}
        />

        {fieldState && stateDescriptionId && (
          <FieldStateMessage id={stateDescriptionId} state={fieldState}>
            {error || success || warning || info}
          </FieldStateMessage>
        )}
      </div>
    )
  }
)

Textarea.displayName = 'Textarea'

/**
 * Composant PasswordInput DSFR
 * Champ mot de passe avec bouton "Afficher/Masquer" intégré
 */
export interface PasswordInputProps
  extends Omit<InputProps, 'type' | 'icon' | 'addon' | 'action' | 'position' | 'inputOverlay'> {}

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  (
    {
      className,
      variant,
      inputSize,
      label,
      error,
      success,
      info,
      warning,
      hint,
      id,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId()
    const inputId = id || generatedId
    const inputOrGeneratedId = inputId
    const errorId = `${inputOrGeneratedId}-error`
    const successId = `${inputOrGeneratedId}-success`
    const infoId = `${inputOrGeneratedId}-info`
    const warningId = `${inputOrGeneratedId}-warning`
    const hintId = `${inputOrGeneratedId}-hint`
    const toggleId = `${inputOrGeneratedId}-show`
    const [showPassword, setShowPassword] = React.useState(false)

    const isError = !!error
    const isSuccess = !!success && !isError
    const isWarning = !!warning && !isError && !isSuccess
    const isInfo = !!info && !isError && !isSuccess && !isWarning

    const inputStateVariant = isError
      ? 'error'
      : isSuccess
        ? 'success'
        : isWarning
          ? 'warning'
          : isInfo
            ? 'info'
            : variant
    const fieldState = resolveFieldState({ error, success, warning, info })
    const stateDescriptionId = isError
      ? errorId
      : isSuccess
        ? successId
        : isWarning
          ? warningId
          : isInfo
            ? infoId
            : undefined
    const describedBy = [ariaDescribedBy, hint ? hintId : undefined, stateDescriptionId]
      .filter(Boolean)
      .join(' ')

    return (
      <div
        data-field="root"
        className={cn(
          'w-full space-y-2 relative transition-colors',
          (isError || isSuccess || isWarning || isInfo) &&
            'before:absolute before:inset-y-0 before:-left-3 before:w-0.5',
          isError
            ? 'before:bg-destructive'
            : isSuccess
              ? 'before:bg-success'
              : isWarning
                ? 'before:bg-warning'
                : isInfo
                  ? 'before:bg-info'
                  : ''
        )}
      >
        <div data-field-part="label" className="flex items-end gap-4">
          {label && (
            <label
              htmlFor={inputId}
              className="block min-w-0 flex-1 text-base leading-6 text-foreground"
            >
              {label}
              {props.required && (
                <span className="text-error ml-1" aria-hidden="true">
                  *
                </span>
              )}
            </label>
          )}
          <label
            htmlFor={toggleId}
            className="inline-flex min-h-8 shrink-0 cursor-pointer items-center gap-2 text-sm leading-6 text-foreground"
          >
            <input
              id={toggleId}
              type="checkbox"
              checked={showPassword}
              onChange={(event) => setShowPassword(event.currentTarget.checked)}
              aria-label="Afficher le mot de passe"
              className="h-4 w-4 accent-primary"
            />
            Afficher
          </label>
        </div>

        {hint && (
          <p id={hintId} data-field-part="hint" className="text-xs leading-5 text-muted-foreground">
            {hint}
          </p>
        )}

        <div>
          <input
            id={inputId}
            type={showPassword ? 'text' : 'password'}
            className={cn(inputVariants({ variant: inputStateVariant, inputSize }), className)}
            ref={ref}
            aria-invalid={isError ? 'true' : 'false'}
            aria-describedby={describedBy || undefined}
            autoCapitalize="off"
            autoCorrect="off"
            {...props}
          />
        </div>

        {fieldState && stateDescriptionId && (
          <FieldStateMessage id={stateDescriptionId} state={fieldState}>
            {error || success || warning || info}
          </FieldStateMessage>
        )}
      </div>
    )
  }
)

PasswordInput.displayName = 'PasswordInput'

export { Input, inputVariants, PasswordInput, Textarea, textareaVariants }

/**
 * @example
 * ```tsx
 * <Input label="Nom" placeholder="Saisissez votre nom" />
 * <Textarea label="Message" rows={4} />
 * <PasswordInput label="Mot de passe" />
 * ```
 */
