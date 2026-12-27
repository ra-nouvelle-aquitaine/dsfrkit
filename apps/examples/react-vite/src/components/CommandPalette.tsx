import {
  RiDashboardLineIcon,
  RiFileAddLineIcon,
  RiFileListLineIcon,
  RiFileTextLineIcon,
} from '@dsfrkit/icons'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Kbd,
  Modal,
  ModalContent,
  ModalDescription,
  ModalTitle,
} from '@dsfrkit/react'
import { useEffect, useState } from 'react'
import { aideLabel, type Demande, useDemandes } from '../lib/demandes'
import { navigate } from '../lib/router'
import { currentAgent } from '../lib/service'
import { priorites } from '../lib/suivi'
import { StatutBadge } from './StatutBadge'

const ecrans = [
  { label: 'Tableau de bord', path: '/gestion', Icon: RiDashboardLineIcon },
  { label: 'Toutes les demandes', path: '/gestion/demandes', Icon: RiFileListLineIcon },
  { label: 'Enregistrer une demande', path: '/gestion/demandes/nouvelle', Icon: RiFileAddLineIcon },
]

/**
 * Recherche rapide (Ctrl+K). Avant toute saisie, elle propose les demandes les plus
 * urgentes de l'agent. Elle sert à aller vite vers un écran ou une demande, pas à
 * remplir un champ de formulaire (pour cela : `Autocomplete`).
 */
export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const demandes = useDemandes()
  const [recherche, setRecherche] = useState('')
  const enRecherche = recherche.trim() !== ''

  // Toutes les demandes pendant la saisie : cmdk ne filtre que les éléments rendus
  const proposees = enRecherche
    ? demandes
    : priorites(demandes)
        .map(({ demande }) => demande)
        .filter((demande) => demande.instructeur === currentAgent.id)
        .slice(0, 4)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        onOpenChange(!open)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onOpenChange])

  useEffect(() => {
    if (!open) setRecherche('')
  }, [open])

  const go = (path: string) => {
    onOpenChange(false)
    navigate(path)
  }

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalContent className="gap-0 overflow-hidden p-0 sm:max-w-[600px] md:p-0">
        {/* À la hauteur du bouton « Fermer » de la modale */}
        <ModalTitle className="flex h-12 items-center px-6 text-xl leading-7 sm:h-16">
          Rechercher
        </ModalTitle>
        <ModalDescription className="sr-only">
          Saisissez une référence, le nom d’un élève, une aide ou le nom d’un écran.
        </ModalDescription>
        <Command className="border-0 [&_[cmdk-input-wrapper]]:mx-6 [&_[cmdk-input-wrapper]]:mb-2 [&_[cmdk-input-wrapper]]:rounded-t [&_[cmdk-input-wrapper]]:border-b-2 [&_[cmdk-input-wrapper]]:border-[var(--border-action-high-blue-france)] [&_[cmdk-input-wrapper]]:bg-muted [&_[cmdk-input]]:h-12 [&_[cmdk-input]]:text-base">
          <CommandInput
            value={recherche}
            onValueChange={setRecherche}
            placeholder="Référence, élève, aide, écran…"
          />
          <CommandList className="max-h-[22rem] px-3 pb-3 [scrollbar-width:thin]">
            <CommandEmpty className="px-3 py-8 text-center text-sm text-foreground-muted">
              Aucun résultat pour «&nbsp;{recherche}&nbsp;».
            </CommandEmpty>
            <CommandGroup heading={enRecherche ? 'Demandes' : 'Vos demandes les plus urgentes'}>
              {proposees.map((demande) => (
                <LigneDemande
                  key={demande.id}
                  demande={demande}
                  onSelect={() => go(`/gestion/demandes/${demande.id}`)}
                />
              ))}
            </CommandGroup>
            <CommandGroup heading="Écrans">
              {ecrans.map(({ label, path, Icon }) => (
                <CommandItem
                  key={path}
                  className="gap-3 rounded px-2 py-2"
                  onSelect={() => go(path)}
                >
                  <Icon size={20} aria-hidden className="shrink-0 text-foreground-muted" />
                  {label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
        <div
          className="hidden gap-6 border-t border-border bg-background-alt px-6 py-3 text-xs text-foreground-muted sm:flex"
          aria-hidden="true"
        >
          <span className="flex items-center gap-1.5">
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd> choisir
          </span>
          <span className="flex items-center gap-1.5">
            <Kbd>Entrée</Kbd> ouvrir
          </span>
          <span className="flex items-center gap-1.5">
            <Kbd>Échap</Kbd> fermer
          </span>
        </div>
      </ModalContent>
    </Modal>
  )
}

function LigneDemande({ demande, onSelect }: { demande: Demande; onSelect: () => void }) {
  const eleve = `${demande.eleve.prenom} ${demande.eleve.nom}`
  const aide = aideLabel(demande.aide)
  return (
    <CommandItem
      value={`${demande.reference} ${eleve} ${aide}`}
      className="gap-3 rounded px-2 py-2"
      onSelect={onSelect}
    >
      <RiFileTextLineIcon size={20} aria-hidden className="shrink-0 text-foreground-muted" />
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium">{eleve}</span>
        <span className="block truncate text-xs leading-5 text-foreground-muted">
          {demande.reference}, {aide}
        </span>
      </span>
      <StatutBadge statut={demande.statut} />
    </CommandItem>
  )
}
