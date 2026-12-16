'use client'

import * as TooltipPrimitive from '@radix-ui/react-tooltip'
import * as React from 'react'
import { cn } from '../../lib/utils'

const TooltipProvider = ({
  delayDuration = 300,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) => (
  <TooltipPrimitive.Provider delayDuration={delayDuration} {...props} />
)

const Tooltip = TooltipPrimitive.Root
const TooltipTrigger = TooltipPrimitive.Trigger
const TooltipPortal = TooltipPrimitive.Portal

export interface TooltipContentProps
  extends React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content> {
  size?: 'sm' | 'md' | 'lg'
  /**
   * Affiche la flèche du tooltip.
   * @default true
   */
  showArrow?: boolean
}

/**
 * Contenu du Tooltip DSFR — fr-tooltip
 * Conforme : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/infobulle
 *
 * Fond: background-elevated avec ombre (shadow-lg), texte standard
 */
const TooltipContent = React.forwardRef<
  React.ComponentRef<typeof TooltipPrimitive.Content>,
  TooltipContentProps
>(
  (
    {
      className,
      sideOffset = 6,
      collisionPadding = 8,
      size = 'md',
      showArrow = true,
      children,
      ...props
    },
    ref
  ) => (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        ref={ref}
        sideOffset={sideOffset}
        // Marge gardée avec les bords de l'écran : près du haut (outils d'un en-tête),
        // l'infobulle passe dessous au lieu d'être collée ou coupée contre le bord.
        collisionPadding={collisionPadding}
        className={cn(
          // DSFR : fond élevé, ombre, texte par défaut
          // drop-shadow (≠ box-shadow) suit le contour SVG de la flèche → bordure continue autour du tooltip ET de la flèche
          'z-[100] overflow-visible bg-background-overlap text-foreground border border-border elevation-overlap',
          'animate-in fade-in-0 zoom-in-95 motion-reduce:animate-none',
          'data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95',
          'data-[side=bottom]:slide-in-from-top-2',
          'data-[side=left]:slide-in-from-right-2',
          'data-[side=right]:slide-in-from-left-2',
          'data-[side=top]:slide-in-from-bottom-2',
          size === 'sm' && 'px-2 py-1 text-xs max-w-[12.5rem]',
          size === 'md' && 'px-2 py-2 text-xs max-w-[min(24rem,calc((100vw-2rem)*2/3))]',
          size === 'lg' && 'px-4 py-2 text-base max-w-[22.5rem]',
          className
        )}
        {...props}
      >
        {children}
        {showArrow && <TooltipArrow />}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
)
TooltipContent.displayName = TooltipPrimitive.Content.displayName

const TooltipArrow = React.forwardRef<
  React.ComponentRef<typeof TooltipPrimitive.Arrow>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Arrow>
>(({ className, ...props }, ref) => (
  <TooltipPrimitive.Arrow
    ref={ref}
    className={cn('fill-background-overlap', className)}
    {...props}
  />
))
TooltipArrow.displayName = TooltipPrimitive.Arrow.displayName

/**
 * @example
 * ```tsx
 * <TooltipProvider>
 *   <Tooltip>
 *     <TooltipTrigger asChild>
 *       <Button variant="ghost">?</Button>
 *     </TooltipTrigger>
 *     <TooltipContent>
 *       <p>Information utile</p>
 *     </TooltipContent>
 *   </Tooltip>
 * </TooltipProvider>
 * ```
 */
export { Tooltip, TooltipArrow, TooltipContent, TooltipPortal, TooltipProvider, TooltipTrigger }
