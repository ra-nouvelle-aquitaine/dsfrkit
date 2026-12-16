import {
  Button,
  DataList,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  toast,
} from '@dsfrkit/react'
import { aideLabel, type Demande, isClosed, updateStatut } from '../lib/demandes'
import { findEtablissement } from '../lib/etablissements'
import { formatLongDate } from '../lib/format'
import { to } from '../lib/router'
import { StatutBadge } from './StatutBadge'

/**
 * Aperçu d'une ligne du tableau en gardant la liste visible : `Sheet side="right"`.
 * Le détail complet (onglets, documents, historique) est une page, partageable
 * par son adresse. Pas de confirmation en `Modal` depuis le tiroir : la suppression
 * reste dans la liste.
 */
export function DemandeApercuSheet({
  demande,
  open,
  onOpenChange,
  returnFocusTo,
}: {
  /** Gardée pendant l'animation de fermeture : le parent ne la remet pas à vide. */
  demande: Demande | undefined
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Ouvert par programme (sans SheetTrigger) : Radix ne sait pas où rendre le focus. */
  returnFocusTo?: HTMLElement | null
}) {
  const etablissement = demande ? findEtablissement(demande.etablissement) : undefined

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 p-0 sm:max-w-md"
        onCloseAutoFocus={(event) => {
          if (returnFocusTo?.isConnected) {
            event.preventDefault()
            returnFocusTo.focus()
          }
        }}
      >
        {demande && (
          <>
            <SheetHeader className="border-b border-border p-6 pr-28">
              <SheetTitle>Demande {demande.reference}</SheetTitle>
              <SheetDescription>
                {demande.eleve.prenom} {demande.eleve.nom}, déposée le{' '}
                {formatLongDate(demande.depot)}
              </SheetDescription>
              <div>
                <StatutBadge statut={demande.statut} size="md" />
              </div>
            </SheetHeader>

            <div className="flex-1 overflow-y-auto p-6">
              <DataList.Root>
                <DataList.Item>
                  <DataList.Label>Aide</DataList.Label>
                  <DataList.Value>{aideLabel(demande.aide)}</DataList.Value>
                </DataList.Item>
                <DataList.Item>
                  <DataList.Label>Classe</DataList.Label>
                  <DataList.Value>{demande.eleve.classe}</DataList.Value>
                </DataList.Item>
                <DataList.Item>
                  <DataList.Label>Établissement</DataList.Label>
                  <DataList.Value>
                    {etablissement ? `${etablissement.name}, ${etablissement.commune}` : '—'}
                  </DataList.Value>
                </DataList.Item>
                <DataList.Item>
                  <DataList.Label>Responsable légal</DataList.Label>
                  <DataList.Value>{demande.responsable.nom}</DataList.Value>
                </DataList.Item>
                <DataList.Item>
                  <DataList.Label>Pièces jointes</DataList.Label>
                  <DataList.Value>{demande.documents.length}</DataList.Value>
                </DataList.Item>
              </DataList.Root>
            </div>

            <SheetFooter className="gap-3 border-t border-border p-6">
              {/* Aller vers la fiche : un lien habillé en bouton */}
              <Button asChild variant="secondary">
                <a href={to(`/gestion/demandes/${demande.id}`)}>Ouvrir la fiche complète</a>
              </Button>
              {!isClosed(demande.statut) && (
                <Button
                  type="button"
                  onClick={() => {
                    updateStatut(demande.id, 'acceptee', 'Demande acceptée')
                    // Confirmation brève, sans suite à donner : toast
                    toast({ title: `Demande ${demande.reference} acceptée`, variant: 'success' })
                    onOpenChange(false)
                  }}
                >
                  Accepter la demande
                </Button>
              )}
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
