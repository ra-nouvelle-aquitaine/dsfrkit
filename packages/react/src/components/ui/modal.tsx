import * as DialogPrimitive from '@radix-ui/react-dialog'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'
import { revealInViewport } from '../../lib/overlay-container'
import { cn } from '../../lib/utils'
import { buttonVariants } from './button'

/**
 * Composant Modal (Dialog) DSFR
 * Utilise Radix UI Dialog pour l'accessibilité
 * Conforme au design system : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/modale
 */

const Modal = DialogPrimitive.Root

const ModalTrigger = DialogPrimitive.Trigger

const ModalPortal = DialogPrimitive.Portal

const ModalClose = DialogPrimitive.Close

const ModalOverlay = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      'fixed inset-0 z-50 bg-overlay data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 motion-reduce:animate-none',
      className
    )}
    {...props}
  />
))
ModalOverlay.displayName = DialogPrimitive.Overlay.displayName

const modalContentVariants = cva(
  'fixed inset-x-0 bottom-0 z-50 grid w-full max-h-[calc(100vh-2rem)] overflow-y-auto gap-4 border border-border bg-background-lifted text-foreground p-4 elevation-lifted duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 motion-reduce:animate-none md:left-1/2 md:top-1/2 md:bottom-auto md:w-[calc(100%-3rem)] md:max-h-[80vh] md:-translate-x-1/2 md:-translate-y-1/2 md:p-8',
  {
    variants: {
      size: {
        // Largeurs du DSFR : 4, 6 et 8 colonnes de la grille (400, 600 et 800 px).
        sm: 'max-w-[25rem]',
        md: 'max-w-[37.5rem]',
        lg: 'max-w-[50rem]',
        xl: 'max-w-4xl',
        full: 'max-w-[95vw] max-h-[95vh]',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
)

export interface ModalContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>,
    VariantProps<typeof modalContentVariants> {
  /**
   * Élément dans lequel ouvrir la modale, au lieu de la fenêtre entière (`document.body`).
   * Le voile et la fenêtre passent alors de `fixed` à `absolute` et se placent dans ce
   * conteneur (centrés, ou en bas sous `md`), qui doit être positionné et couper ce qui
   * dépasse : `className="relative overflow-hidden"`. La hauteur est limitée à celle du
   * conteneur et à celle de l'écran, la plus petite des deux ; au-delà, le contenu défile.
   *
   * La modale reste modale : pendant l'ouverture, le défilement de la page est bloqué et
   * le reste de la page est masqué aux technologies d'assistance (`aria-hidden`), comme
   * pour une modale plein écran (comportement de Radix Dialog). Tant que le conteneur vaut
   * `null` (ref pas encore attachée), la modale s'ouvre sur toute la fenêtre. À l'ouverture,
   * si elle dépasse de l'écran, la page défile jusqu'à elle (prévoir `scroll-mt-*` sous un
   * en-tête collant).
   */
  container?: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Portal>['container']
}

/**
 * Une modale rendue conditionnellement (`{open && <Modal open>}`) est démontée d'un
 * bloc à la fermeture : Radix n'a plus de déclencheur où rendre le focus, qui
 * retombe sur `<body>` (WCAG 2.4.3). On mémorise l'élément focalisé à l'ouverture
 * et on le refocalise si le focus est perdu au démontage.
 */
function useRestoreFocusOnUnmount() {
  React.useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    return () => {
      window.setTimeout(() => {
        const active = document.activeElement
        if ((!active || active === document.body) && previous?.isConnected) {
          previous.focus({ preventScroll: true })
        }
      }, 0)
    }
  }, [])
}

const ModalContent = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Content>,
  ModalContentProps
>(({ className, children, size, container, onOpenAutoFocus, ...props }, ref) => {
  useRestoreFocusOnUnmount()
  return (
    <ModalPortal container={container}>
      <ModalOverlay className={cn(container && 'absolute')} />
      <DialogPrimitive.Content
        ref={ref}
        aria-modal="true"
        className={cn(
          modalContentVariants({ size }),
          container &&
            'absolute max-h-[min(calc(100%-2rem),calc(100dvh-2rem))] md:max-h-[min(calc(100%-2rem),calc(100dvh-2rem))]',
          className
        )}
        onOpenAutoFocus={(event) => {
          if (container) revealInViewport(event)
          onOpenAutoFocus?.(event)
        }}
        {...props}
      >
        {children}
        {/*
          Bouton tertiaire sans contour, au fond de la modale : un titre long passe dessous
          sans que les textes se chevauchent. Le survol et l'appui prennent les variantes
          du même fond, visibles en clair comme en sombre (#1e1e1e partout ailleurs).
        */}
        <DialogPrimitive.Close
          className={cn(
            buttonVariants({ variant: 'ghost', size: 'sm' }),
            'absolute right-2 top-2 z-10 bg-inherit hover:bg-background-lifted-hover active:bg-background-lifted-active sm:right-4 sm:top-4'
          )}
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
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </ModalPortal>
  )
})
ModalContent.displayName = DialogPrimitive.Content.displayName

const ModalHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn('flex flex-col space-y-1.5 text-center sm:text-left mt-8', className)}
    {...props}
  />
)
ModalHeader.displayName = 'ModalHeader'

const ModalFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn('flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2', className)}
    {...props}
  />
)
ModalFooter.displayName = 'ModalFooter'

const ModalTitle = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn('text-h4 font-bold text-foreground-title', className)}
    {...props}
  />
))
ModalTitle.displayName = DialogPrimitive.Title.displayName

const ModalDescription = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn('text-base leading-6 text-muted-foreground', className)}
    {...props}
  />
))
ModalDescription.displayName = DialogPrimitive.Description.displayName

export {
  Modal,
  ModalClose,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  ModalPortal,
  ModalTitle,
  ModalTrigger,
}

/**
 * Exemple d'utilisation :
 *
 * ```tsx
 * <Modal>
 *   <ModalTrigger asChild>
 *     <Button>Ouvrir la modale</Button>
 *   </ModalTrigger>
 *   <ModalContent>
 *     <ModalHeader>
 *       <ModalTitle>Titre de la modale</ModalTitle>
 *       <ModalDescription>
 *         Description de la modale
 *       </ModalDescription>
 *     </ModalHeader>
 *     <div className="py-4">
 *       Contenu de la modale
 *     </div>
 *     <ModalFooter>
 *       <ModalClose asChild>
 *         <Button variant="secondary">Annuler</Button>
 *       </ModalClose>
 *       <Button>Confirmer</Button>
 *     </ModalFooter>
 *   </ModalContent>
 * </Modal>
 * ```
 */
