'use client'

import type { DialogProps } from '@radix-ui/react-dialog'
import { Command as CommandPrimitive } from 'cmdk'
import * as React from 'react'

import { cn } from '../../lib/utils'
import { Modal, ModalContent, ModalDescription, ModalTitle } from './modal'

const Command = React.forwardRef<
  React.ComponentRef<typeof CommandPrimitive>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive>
>(({ className, ...props }, ref) => (
  <CommandPrimitive
    ref={ref}
    className={cn(
      'flex h-full w-full min-w-0 flex-col overflow-hidden border border-border bg-background-elevated text-foreground-title',
      className
    )}
    {...props}
  />
))
Command.displayName = CommandPrimitive.displayName

export interface CommandDialogProps extends DialogProps {
  /**
   * Titre du dialogue, lu par les lecteurs d'écran à l'ouverture (nom accessible) et masqué
   * à l'écran. Radix exige un titre : il avertit dans la console quand il manque.
   * @default 'Palette de commandes'
   */
  title?: React.ReactNode
  /**
   * Description facultative du dialogue, lue après le titre (par exemple le raccourci clavier
   * qui l'ouvre ou ce que la recherche couvre). Masquée à l'écran, comme le titre.
   */
  description?: React.ReactNode
}

/**
 * Cherche un élément du type donné parmi les enfants, fragments et éléments imbriqués compris.
 * Sert à ne pas doubler le titre ou la description qu'un appelant passe déjà en enfant.
 */
function hasChildOfType(children: React.ReactNode, type: React.ElementType): boolean {
  return React.Children.toArray(children).some(
    (child) =>
      React.isValidElement<{ children?: React.ReactNode }>(child) &&
      (child.type === type || hasChildOfType(child.props.children, type))
  )
}

/**
 * Palette de commandes dans une modale (raccourci ⌘K / Ctrl+K le plus souvent).
 *
 * Le titre et la description sont rendus en `sr-only` : la palette garde son allure compacte
 * tout en ayant un nom accessible. Un `ModalTitle` ou un `ModalDescription` passé en enfant
 * remplace le titre ou la description par défaut ; ne le combinez pas avec `title` ou
 * `description`, le dialogue en aurait deux.
 *
 * Le bouton « Fermer » de la modale reste en haut à droite, centré dans la bande du champ
 * de recherche, qui lui réserve sa place pour que le texte saisi ne passe pas dessous.
 *
 * @example
 * ```tsx
 * <CommandDialog open={open} onOpenChange={setOpen} title="Rechercher une page">
 *   <CommandInput placeholder="Tapez une commande ou effectuez une recherche..." />
 *   <CommandList>...</CommandList>
 * </CommandDialog>
 * ```
 */
const CommandDialog = ({ children, title, description, ...props }: CommandDialogProps) => {
  // Le titre par défaut n'est rendu que si l'appelant n'en fournit aucun, ni par `title`
  // ni par un `ModalTitle` enfant : deux titres donneraient un nom accessible faux.
  const hasChildTitle = hasChildOfType(children, ModalTitle)
  const hasChildDescription = hasChildOfType(children, ModalDescription)
  const titleToRender = title ?? (hasChildTitle ? undefined : 'Palette de commandes')
  const hasDescription = description !== undefined || hasChildDescription

  return (
    <Modal {...props}>
      {/*
        La modale garde son bouton « Fermer » (dernier enfant de ModalContent) : on le recentre
        verticalement dans la bande du champ de recherche (48 px) et le champ lui réserve
        112 px à droite (`pr-28`) pour que le texte saisi ne passe jamais dessous.
        `md:p-0` annule le `md:p-8` de la modale, qui décalait le champ sous le bouton.
      */}
      <ModalContent
        className="overflow-hidden p-0 elevation-lifted sm:max-w-[500px] md:p-0 [&>button:last-child]:right-2 [&>button:last-child]:top-2"
        // Sans description, on le dit explicitement à Radix pour éviter son avertissement.
        {...(hasDescription ? {} : { 'aria-describedby': undefined })}
      >
        {titleToRender !== undefined && (
          <ModalTitle className="sr-only">{titleToRender}</ModalTitle>
        )}
        {description !== undefined && (
          <ModalDescription className="sr-only">{description}</ModalDescription>
        )}
        <Command className="border-0 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-foreground-muted [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input-wrapper]]:pr-28 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5">
          {children}
        </Command>
      </ModalContent>
    </Modal>
  )
}

const CommandInput = React.forwardRef<
  React.ComponentRef<typeof CommandPrimitive.Input>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Input>
>(({ className, ...props }, ref) => (
  <div className="flex items-center border-b border-border px-3" cmdk-input-wrapper="">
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
      className="mr-2 h-4 w-4 shrink-0 opacity-50"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
    <CommandPrimitive.Input
      ref={ref}
      className={cn(
        'flex h-11 w-full bg-transparent py-3 text-sm outline-none placeholder:text-foreground-muted disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  </div>
))

CommandInput.displayName = CommandPrimitive.Input.displayName

const CommandList = React.forwardRef<
  React.ComponentRef<typeof CommandPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.List>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.List
    ref={ref}
    className={cn('max-h-[300px] overflow-y-auto overflow-x-hidden', className)}
    {...props}
  />
))

CommandList.displayName = CommandPrimitive.List.displayName

const CommandEmpty = React.forwardRef<
  React.ComponentRef<typeof CommandPrimitive.Empty>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Empty>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Empty
    ref={ref}
    className={cn('py-6 text-center text-sm', className)}
    {...props}
  />
))

CommandEmpty.displayName = CommandPrimitive.Empty.displayName

const CommandGroup = React.forwardRef<
  React.ComponentRef<typeof CommandPrimitive.Group>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Group>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Group
    ref={ref}
    className={cn(
      'overflow-hidden p-1 text-foreground-title [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-foreground-muted',
      className
    )}
    {...props}
  />
))

CommandGroup.displayName = CommandPrimitive.Group.displayName

const CommandSeparator = React.forwardRef<
  React.ComponentRef<typeof CommandPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Separator
    ref={ref}
    className={cn('-mx-1 h-px bg-border', className)}
    {...props}
  />
))
CommandSeparator.displayName = CommandPrimitive.Separator.displayName

const CommandItem = React.forwardRef<
  React.ComponentRef<typeof CommandPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Item>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Item
    ref={ref}
    className={cn(
      'relative flex cursor-default select-none items-center px-2 py-1.5 text-sm outline-none aria-selected:bg-background-contrast aria-selected:text-primary data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50',
      className
    )}
    {...props}
  />
))

CommandItem.displayName = CommandPrimitive.Item.displayName

const CommandShortcut = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => {
  return (
    <span
      className={cn('ml-auto text-xs tracking-widest text-foreground-muted', className)}
      {...props}
    />
  )
}
CommandShortcut.displayName = 'CommandShortcut'

export {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
}
