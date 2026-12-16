import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  ModalDescription,
  ModalTitle,
} from '@dsfrkit/react'
import { useEffect } from 'react'
import { useDemandes } from '../lib/demandes'
import { navigate } from '../lib/router'

/**
 * Palette de recherche et d'actions (Ctrl+K). Elle sert à aller vite vers un écran
 * ou une demande, pas à remplir un champ de formulaire (pour cela : `Autocomplete`).
 */
export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const demandes = useDemandes()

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

  const go = (path: string) => {
    onOpenChange(false)
    navigate(path)
  }

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      {/* La fenêtre doit avoir un nom accessible, même s'il n'est pas affiché */}
      <ModalTitle className="sr-only">Recherche rapide</ModalTitle>
      <ModalDescription className="sr-only">
        Saisissez le nom d’un écran, une référence ou le nom d’un élève.
      </ModalDescription>
      <CommandInput placeholder="Rechercher un écran, une demande…" />
      <CommandList>
        <CommandEmpty>Aucun résultat.</CommandEmpty>
        <CommandGroup heading="Écrans">
          <CommandItem onSelect={() => go('/gestion')}>Tableau de bord</CommandItem>
          <CommandItem onSelect={() => go('/gestion/demandes')}>Demandes</CommandItem>
          <CommandItem onSelect={() => go('/gestion/demandes/nouvelle')}>
            Enregistrer une demande
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Demandes">
          {/* Toutes les demandes : cmdk ne filtre que les éléments rendus */}
          {demandes.map((demande) => (
            <CommandItem
              key={demande.id}
              value={`${demande.reference} ${demande.eleve.prenom} ${demande.eleve.nom}`}
              onSelect={() => go(`/gestion/demandes/${demande.id}`)}
            >
              {demande.reference} — {demande.eleve.prenom} {demande.eleve.nom}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
