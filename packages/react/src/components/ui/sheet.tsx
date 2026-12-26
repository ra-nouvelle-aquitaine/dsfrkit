'use client'

import * as SheetPrimitive from '@radix-ui/react-dialog'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'

import { revealInViewport } from '../../lib/overlay-container'
import { cn } from '../../lib/utils'
import { buttonVariants } from './button'

const Sheet = SheetPrimitive.Root

const SheetTrigger = SheetPrimitive.Trigger

const SheetClose = SheetPrimitive.Close

const SheetPortal = SheetPrimitive.Portal

const SheetOverlay = React.forwardRef<
  React.ComponentRef<typeof SheetPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Overlay
    className={cn(
      'fixed inset-0 z-50 bg-overlay data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 motion-reduce:animate-none',
      className
    )}
    {...props}
    ref={ref}
  />
))
SheetOverlay.displayName = SheetPrimitive.Overlay.displayName

const sheetVariants = cva(
  'fixed z-50 gap-4 bg-background-lifted p-6 elevation-lifted transition ease-in-out motion-reduce:transition-none motion-reduce:animate-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:duration-500',
  {
    variants: {
      side: {
        top: 'inset-x-0 top-0 border-b border-border data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top',
        bottom:
          'inset-x-0 bottom-0 border-t border-border data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom',
        left: 'inset-y-0 left-0 h-full border-r border-border data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left',
        right:
          'inset-y-0 right-0 h-full border-l border-border data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right',
      },
      size: { sm: '', md: '', lg: '' },
    },
    // La taille règle la largeur : elle ne s'applique qu'aux tiroirs latéraux.
    compoundVariants: [
      { side: ['left', 'right'], size: 'sm', className: 'w-3/4 sm:max-w-sm' },
      { side: ['left', 'right'], size: 'md', className: 'w-full sm:max-w-[37.5rem]' },
      { side: ['left', 'right'], size: 'lg', className: 'w-full sm:max-w-[44rem]' },
    ],
    defaultVariants: {
      side: 'right',
      size: 'sm',
    },
  }
)

/** Vrai dans un tiroir dont seul `SheetBody` défile : l'en-tête et le pied portent alors leurs marges. */
const SheetFixedActionsContext = React.createContext(false)

export interface SheetContentProps
  extends React.ComponentPropsWithoutRef<typeof SheetPrimitive.Content>,
    VariantProps<typeof sheetVariants> {
  /**
   * Garde `SheetHeader` et `SheetFooter` visibles : seul `SheetBody` défile. Pour un
   * formulaire plus long que l'écran. Si un `<form>` englobe `SheetBody` et `SheetFooter`,
   * lui donner `className="flex min-h-0 flex-1 flex-col"`.
   * @default false
   */
  fixedActions?: boolean
  /**
   * Élément dans lequel ouvrir le tiroir, au lieu de la fenêtre entière (`document.body`).
   * Le voile et le tiroir passent alors de `fixed` à `absolute` et se placent dans ce
   * conteneur, qui doit être positionné et couper ce qui dépasse :
   * `className="relative overflow-hidden"`. Le tiroir ne dépasse jamais la largeur du
   * conteneur, ni la hauteur de l'écran (`100dvh`) quand le conteneur est plus haut ; son
   * contenu défile alors à l'intérieur. Sous un en-tête collant, réduire ce plafond par
   * `className` (par exemple `scroll-mt-20 max-h-[calc(100dvh-5rem)]`).
   *
   * Le tiroir reste modal : pendant l'ouverture, le défilement de la page est bloqué et
   * le reste de la page est masqué aux technologies d'assistance (`aria-hidden`), comme
   * pour un tiroir plein écran (comportement de Radix Dialog). Tant que le conteneur vaut
   * `null` (ref pas encore attachée), le tiroir s'ouvre sur toute la fenêtre. À l'ouverture,
   * s'il dépasse de l'écran, la page défile jusqu'à lui (prévoir `scroll-mt-*` sous un
   * en-tête collant).
   */
  container?: React.ComponentPropsWithoutRef<typeof SheetPrimitive.Portal>['container']
}

const SheetContent = React.forwardRef<
  React.ComponentRef<typeof SheetPrimitive.Content>,
  SheetContentProps
>(
  (
    {
      side = 'right',
      size,
      fixedActions = false,
      className,
      children,
      container,
      onOpenAutoFocus,
      ...props
    },
    ref
  ) => (
    <SheetPortal container={container}>
      <SheetOverlay className={cn(container && 'absolute')} />
      <SheetPrimitive.Content
        ref={ref}
        className={cn(
          sheetVariants({ side, size }),
          fixedActions && 'flex flex-col gap-0 p-0',
          container && 'absolute max-h-[100dvh] max-w-full overflow-y-auto',
          className
        )}
        onOpenAutoFocus={(event) => {
          if (container) revealInViewport(event)
          onOpenAutoFocus?.(event)
        }}
        {...props}
      >
        <SheetFixedActionsContext.Provider value={fixedActions}>
          {children}
        </SheetFixedActionsContext.Provider>
        {/* Même bouton que la modale : un fond, et un survol visible en clair comme en sombre */}
        <SheetPrimitive.Close
          className={cn(
            buttonVariants({ variant: 'ghost', size: 'sm' }),
            'absolute right-2 top-2 z-10 bg-inherit hover:bg-background-lifted-hover active:bg-background-lifted-active sm:right-4 sm:top-4'
          )}
          aria-label="Fermer"
        >
          <span>Fermer</span>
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
            <line x1="18" x2="6" y1="6" y2="18" />
            <line x1="6" x2="18" y1="6" y2="18" />
          </svg>
        </SheetPrimitive.Close>
      </SheetPrimitive.Content>
    </SheetPortal>
  )
)
SheetContent.displayName = SheetPrimitive.Content.displayName

const SheetHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  const fixedActions = React.useContext(SheetFixedActionsContext)
  return (
    <div
      className={cn(
        'flex flex-col space-y-2 text-center sm:text-left',
        // `pt-14` laisse la place du bouton « Fermer ».
        fixedActions && 'border-b border-border px-6 pb-6 pt-14 text-left sm:px-10',
        className
      )}
      {...props}
    />
  )
}
SheetHeader.displayName = 'SheetHeader'

/** Contenu défilant d'un tiroir `fixedActions`, entre l'en-tête et le pied. */
const SheetBody = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('min-h-0 flex-1 overflow-y-auto px-6 py-8 sm:px-10', className)}
      {...props}
    />
  )
)
SheetBody.displayName = 'SheetBody'

const SheetFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  const fixedActions = React.useContext(SheetFixedActionsContext)
  return (
    <div
      className={cn(
        'flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2',
        fixedActions &&
          'gap-3 border-t border-border bg-background-lifted px-6 py-4 sm:space-x-0 sm:px-10',
        className
      )}
      {...props}
    />
  )
}
SheetFooter.displayName = 'SheetFooter'

const SheetTitle = React.forwardRef<
  React.ComponentRef<typeof SheetPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Title>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Title
    ref={ref}
    className={cn('text-lg font-bold text-foreground-title', className)}
    {...props}
  />
))
SheetTitle.displayName = SheetPrimitive.Title.displayName

const SheetDescription = React.forwardRef<
  React.ComponentRef<typeof SheetPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Description>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Description
    ref={ref}
    className={cn('text-base leading-6 text-foreground-muted', className)}
    {...props}
  />
))
SheetDescription.displayName = SheetPrimitive.Description.displayName

export {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetOverlay,
  SheetPortal,
  SheetTitle,
  SheetTrigger,
}
