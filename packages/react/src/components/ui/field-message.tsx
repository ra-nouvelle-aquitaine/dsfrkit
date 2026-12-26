import type * as React from 'react'
import { cn } from '../../lib/utils'

/**
 * Message d'état des champs de formulaire DSFR (`fr-message`).
 *
 * Module interne, non exporté par le paquet : il garantit que `Input`,
 * `Textarea`, `PasswordInput`, `Select` et `RadioGroup` affichent les messages
 * d'erreur, de succès, d'avertissement et d'information avec la même icône,
 * la même couleur et la même annonce aux technologies d'assistance.
 */

/** État de validation d'un champ, par ordre de priorité. */
export type FieldState = 'error' | 'success' | 'warning' | 'info'

/** Messages d'état acceptés par les champs. */
export interface FieldStateMessages {
  error?: React.ReactNode
  success?: React.ReactNode
  warning?: React.ReactNode
  info?: React.ReactNode
}

/**
 * Retient l'état à afficher : l'erreur l'emporte sur le succès, qui l'emporte
 * sur l'avertissement, puis sur l'information. Un seul message est rendu.
 */
export function resolveFieldState(messages: FieldStateMessages): FieldState | undefined {
  if (messages.error) return 'error'
  if (messages.success) return 'success'
  if (messages.warning) return 'warning'
  if (messages.info) return 'info'
  return undefined
}

/**
 * Barre verticale colorée à gauche du champ (`fr-input-group--error`,
 * `fr-fieldset--error`…). À poser sur un conteneur `relative`.
 */
export function fieldStateBarClassName(state: FieldState | undefined) {
  if (!state) return undefined
  return cn(
    'before:absolute before:inset-y-0 before:-left-3 before:w-0.5',
    state === 'error' && 'before:bg-destructive',
    state === 'success' && 'before:bg-success',
    state === 'warning' && 'before:bg-warning',
    state === 'info' && 'before:bg-info'
  )
}

function SuccessIcon(props: React.ComponentProps<'svg'>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
      <path
        fill="currentColor"
        d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM11.0026 16L18.0737 8.92893L16.6595 7.51472L11.0026 13.1716L8.17421 10.3431L6.75999 11.7574L11.0026 16Z"
      />
    </svg>
  )
}

function WarningIcon(props: React.ComponentProps<'svg'>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
      <path
        fill="currentColor"
        d="M12.866 3L22.3923 19.5C22.6684 19.9782 22.5045 20.5901 22.0263 20.8661C21.8744 20.9539 21.7011 21 21.5263 21H2.47373C1.92144 21 1.47373 20.5523 1.47373 20C1.47373 19.8251 1.5198 19.6518 1.60769 19.5L11.134 3C11.41 2.52179 12.0219 2.35786 12.5001 2.63397C12.6513 2.72108 12.7788 2.84861 12.866 3ZM11 16V18H13V16H11ZM11 9V14H13V9H11Z"
      />
    </svg>
  )
}

function SystemInfoIcon(props: React.ComponentProps<'svg'>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
      <path
        fill="currentColor"
        d="M19.5,2.5h-15c-1.1,0-2,0.9-2,2v15c0,1.1,0.9,2,2,2h15c1.1,0,2-0.9,2-2v-15C21.5,3.4,20.6,2.5,19.5,2.5z M13,17h-2v-6h2V17z M13,9h-2V7h2V9z"
      />
    </svg>
  )
}

function SystemErrorIcon(props: React.ComponentProps<'svg'>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
      <path
        fill="currentColor"
        d="M17.5,2.5h-11L1,12l5.5,9.5h11L23,12L17.5,2.5z M16.2,14.8l-1.4,1.4L12,13.4l-2.8,2.8l-1.4-1.4l2.8-2.8L7.8,9.2l1.4-1.4l2.8,2.8l2.8-2.8l1.4,1.4L13.4,12L16.2,14.8z"
      />
    </svg>
  )
}

const stateStyles: Record<
  FieldState,
  { className: string; Icon: (props: React.ComponentProps<'svg'>) => React.JSX.Element }
> = {
  error: { className: 'text-error', Icon: SystemErrorIcon },
  success: { className: 'text-success', Icon: SuccessIcon },
  warning: { className: 'text-warning', Icon: WarningIcon },
  info: { className: 'text-info', Icon: SystemInfoIcon },
}

export interface FieldStateMessageProps {
  /** Identifiant du message, à référencer dans l'`aria-describedby` du champ. */
  id: string
  /** État du message : fixe l'icône, la couleur et l'annonce. */
  state: FieldState
  children: React.ReactNode
  /** Classes supplémentaires (espacement dans la mise en page du champ). */
  className?: string
}

/**
 * Message d'état sous un champ. L'erreur est annoncée immédiatement
 * (`role="alert"`), le succès poliment (`role="status"`) ; l'avertissement et
 * l'information sont seulement reliés au champ par `aria-describedby`.
 */
export function FieldStateMessage({
  id,
  state,
  children,
  className: extraClassName,
}: FieldStateMessageProps) {
  const { className, Icon } = stateStyles[state]
  const role = state === 'error' ? 'alert' : state === 'success' ? 'status' : undefined

  return (
    <p
      id={id}
      data-field-part="message"
      className={cn('text-xs leading-5', className, 'flex items-center space-x-1', extraClassName)}
      role={role}
    >
      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}
