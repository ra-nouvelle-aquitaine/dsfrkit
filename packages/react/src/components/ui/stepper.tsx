import * as React from 'react'
import { cn } from '../../lib/utils'

export interface StepperStep {
  /** Identifiant stable, recommandé lorsque plusieurs étapes portent le même titre. */
  id?: React.Key
  title: string
  description?: string
  /** Couleur de l'étape une fois complétée (par défaut: 'primary') */
  variant?: 'success' | 'error' | 'warning' | 'info' | 'primary'
}

export interface StepperProps extends React.HTMLAttributes<HTMLDivElement> {
  steps: StepperStep[]
  /** Index de l'étape courante (1-indexed comme dans le DSFR officiel) */
  currentStep: number
  /** Titre optionnel de l'étape courante */
  stepLabel?: string
  /**
   * Niveau du titre de l'étape courante, à adapter à la hiérarchie de la page (par exemple
   * `h3` sous un `h2` de section). Le style visuel reste le même quel que soit le niveau.
   * @default 'h2'
   */
  titleAs?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'
  /** Orientation de la barre de progression (par défaut: horizontal) */
  orientation?: 'horizontal' | 'vertical'
  /**
   * Anime le segment de l'étape courante pour signaler une étape en train de se faire :
   * un reflet clair le traverse en boucle (de gauche à droite, ou de haut en bas en vertical).
   * Purement décoratif : la barre de progression et son libellé ne changent pas, et aucune
   * animation n'est jouée lorsque l'usager a demandé à réduire les animations
   * (`prefers-reduced-motion: reduce`). L'animation est fournie par le preset
   * `@dsfrkit/config` : sans lui, le segment reste fixe. Par défaut: false.
   */
  animated?: boolean
  /**
   * Couleur du segment de l'étape courante (par défaut: 'primary'). Par exemple 'error'
   * quand l'étape en cours a échoué. La couleur ne porte pas l'information à elle seule :
   * dites aussi l'état de l'étape dans le texte (titre, `stepLabel` ou contenu voisin).
   */
  currentStepVariant?: NonNullable<StepperStep['variant']>
}

const variantColorMap: Record<string, string> = {
  success: 'bg-success',
  error: 'bg-destructive',
  warning: 'bg-warning',
  info: 'bg-info',
  primary: 'bg-primary',
}

/**
 * Reflet du segment de l'étape courante quand `animated` est actif. Les keyframes
 * `stepper-shine` et `stepper-shine-vertical` viennent du preset `@dsfrkit/config`.
 * Hors animation, le reflet reste caché hors du segment, puis il est masqué sous
 * `prefers-reduced-motion: reduce`.
 */
const shineClasses = {
  horizontal:
    "relative overflow-hidden after:content-[''] after:absolute after:inset-y-0 after:left-0 after:w-[45%] after:translate-x-[-110%] after:bg-gradient-to-r after:from-transparent after:via-grey-1000/55 after:to-transparent motion-safe:after:animate-stepper-shine motion-reduce:after:hidden",
  vertical:
    "relative overflow-hidden after:content-[''] after:absolute after:inset-x-0 after:top-0 after:h-[45%] after:translate-y-[-110%] after:bg-gradient-to-b after:from-transparent after:via-grey-1000/55 after:to-transparent motion-safe:after:animate-stepper-shine-vertical motion-reduce:after:hidden",
} as const

/**
 * Composant Stepper (Indicateur d'étapes) DSFR — fr-stepper
 * Conforme : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/indicateur-d-etapes
 *
 * Chaque étape peut avoir sa propre couleur via la prop `variant` dans l'objet step.
 * La prop `animated` signale une étape en cours de traitement par un reflet qui traverse
 * le segment de l'étape courante.
 *
 * @example
 * ```tsx
 * const steps = [
 *   { title: 'Informations personnelles', variant: 'success' },
 *   { title: 'Documents justificatifs', variant: 'error' },
 *   { title: 'Confirmation' },
 * ]
 * <Stepper steps={steps} currentStep={3} />
 * <Stepper steps={steps} currentStep={1} titleAs="h3" />
 * <Stepper steps={steps} currentStep={2} animated />
 * <Stepper steps={steps} currentStep={2} currentStepVariant="error" />
 * ```
 */
const Stepper = React.forwardRef<HTMLDivElement, StepperProps>(
  (
    {
      className,
      steps,
      currentStep,
      stepLabel,
      titleAs: Title = 'h2',
      orientation = 'horizontal',
      animated = false,
      currentStepVariant = 'primary',
      ...props
    },
    ref
  ) => {
    const total = steps.length
    if (total === 0) return null

    const current = Math.max(1, Math.min(currentStep, total))
    const currentStepData = steps[current - 1]

    return (
      <div
        ref={ref}
        className={cn(
          'fr-stepper mb-8 flex gap-3',
          orientation === 'horizontal' ? 'flex-col w-full' : 'flex-row items-stretch',
          className
        )}
        {...props}
      >
        {/* Contenu textuel */}
        <div className={cn('flex flex-col', orientation === 'vertical' && 'order-2')}>
          {currentStepData && (
            <Title className="mb-3 flex flex-col text-lg font-bold leading-6 text-foreground-title">
              {currentStepData.title}
              <span className="order-first mb-1 text-sm font-normal leading-6 text-muted-foreground">
                {stepLabel ?? `Étape ${current} sur ${total}`}
              </span>
            </Title>
          )}
        </div>

        {/* Barre de progression segmentée */}
        <div
          className={cn(
            'flex gap-1',
            orientation === 'horizontal'
              ? 'flex-row w-full mt-2'
              : 'flex-col w-2 min-h-[100px] order-1 mt-1 mr-4'
          )}
          role="progressbar"
          aria-valuenow={current}
          aria-valuemin={1}
          aria-valuemax={total}
          aria-label={`Étape ${current} sur ${total}`}
        >
          {steps.map((step, idx) => {
            const isCompleted = idx < current - 1
            const isActive = idx === current - 1
            const stepColor = isCompleted
              ? (variantColorMap[step.variant ?? 'primary'] ?? 'bg-primary')
              : isActive
                ? variantColorMap[currentStepVariant]
                : 'bg-background-contrast'
            return (
              <div
                key={step.id ?? step.title}
                className={cn(
                  'flex-1 transition-colors',
                  orientation === 'horizontal' ? 'h-2' : 'w-2',
                  stepColor,
                  animated && isActive && shineClasses[orientation]
                )}
                aria-hidden="true"
              />
            )
          })}
        </div>

        {currentStepData?.description && (
          <p
            className={cn(
              'mt-3 text-xs leading-5 text-muted-foreground',
              orientation === 'vertical' && 'order-3'
            )}
          >
            {currentStepData.description}
          </p>
        )}
      </div>
    )
  }
)

Stepper.displayName = 'Stepper'

export { Stepper }
