import { toast } from '@dsfrkit/react'
import { DemandeForm } from '../../components/DemandeForm'
import { GestionLayout } from '../../layouts/GestionLayout'
import { usePageTitle } from '../../lib/page'
import { navigate, to } from '../../lib/router'

/**
 * Saisie par un agent d'une demande reçue par courrier. Après l'enregistrement,
 * la suite est évidente (la fiche s'ouvre) : une confirmation brève par toast suffit.
 */
export function NouvelleDemandePage({ route }: { route: string }) {
  usePageTitle('Enregistrer une demande')

  return (
    <GestionLayout
      route={route}
      title="Enregistrer une demande"
      description="Pour une demande reçue par courrier ou au guichet."
      breadcrumb={[
        { label: 'Espace de gestion', href: to('/gestion') },
        { label: 'Demandes', href: to('/gestion/demandes') },
        { label: 'Enregistrer une demande' },
      ]}
    >
      <DemandeForm
        submitLabel="Enregistrer la demande"
        onCreated={(demande) => {
          toast({ title: `Demande ${demande.reference} enregistrée`, variant: 'success' })
          navigate(`/gestion/demandes/${demande.id}`)
        }}
      />
    </GestionLayout>
  )
}
