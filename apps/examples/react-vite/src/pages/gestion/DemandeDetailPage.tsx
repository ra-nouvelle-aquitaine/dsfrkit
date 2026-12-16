import { RiDeleteBinLineIcon, RiDownloadLineIcon, RiMailSendLineIcon } from '@dsfrkit/icons'
import {
  Alert,
  Button,
  DataList,
  Heading,
  Link,
  Modal,
  ModalClose,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Text,
  Textarea,
  toast,
} from '@dsfrkit/react'
import { type FormEvent, useState } from 'react'
import { FieldError } from '../../components/FieldError'
import { StatutBadge } from '../../components/StatutBadge'
import { GestionLayout } from '../../layouts/GestionLayout'
import { findAide } from '../../lib/aides'
import {
  aideLabel,
  type Demande,
  deleteDemandes,
  isClosed,
  updateStatut,
  useDemande,
} from '../../lib/demandes'
import { findEtablissement } from '../../lib/etablissements'
import { formatDate, formatLongDate } from '../../lib/format'
import { usePageTitle } from '../../lib/page'
import { navigate, to } from '../../lib/router'
import { NotFoundContent } from '../NotFoundPage'

/**
 * Fiche complète d'une demande : une page (adresse partageable, « Précédent »),
 * pas une superposition. Vues parallèles du même objet dans des onglets (Tabs),
 * paires libellé / valeur dans des DataList, actions de l'écran en tête.
 */
export function DemandeDetailPage({ route, id }: { route: string; id: string }) {
  const demande = useDemande(id)
  usePageTitle(demande ? `Demande ${demande.reference}` : 'Demande introuvable')

  const breadcrumb = [
    { label: 'Espace de gestion', href: to('/gestion') },
    { label: 'Demandes', href: to('/gestion/demandes') },
    { label: demande ? demande.reference : 'Demande introuvable' },
  ]

  if (!demande) {
    return (
      <GestionLayout route={route} title="Demande introuvable" breadcrumb={breadcrumb}>
        <NotFoundContent
          message="Cette demande n’existe pas ou a été supprimée."
          backHref={to('/gestion/demandes')}
          backLabel="Retour à la liste des demandes"
        />
      </GestionLayout>
    )
  }

  const closed = isClosed(demande.statut)

  return (
    <GestionLayout
      route={route}
      title={`Demande ${demande.reference}`}
      description={
        <div className="flex flex-wrap items-center gap-3">
          <StatutBadge statut={demande.statut} size="md" />
          <span>
            {aideLabel(demande.aide)} · déposée le {formatLongDate(demande.depot)}
          </span>
        </div>
      }
      breadcrumb={breadcrumb}
      actions={!closed && <DemandeActions demande={demande} />}
    >
      {/* Message à l'affichage de l'écran : un Alert, jamais une Modal ni un toast */}
      {closed && (
        <Alert variant="info" size="sm" className="mb-8" title="Demande clôturée">
          {demande.statut === 'acceptee'
            ? 'L’aide a été accordée. La demande ne peut plus être modifiée.'
            : 'La demande a été refusée. La famille peut déposer un recours.'}
        </Alert>
      )}

      <Tabs defaultValue="informations">
        <TabsList aria-label="Sections de la demande">
          <TabsTrigger value="informations">Informations</TabsTrigger>
          <TabsTrigger value="documents">Documents ({demande.documents.length})</TabsTrigger>
          <TabsTrigger value="historique">Historique</TabsTrigger>
        </TabsList>

        <TabsContent value="informations" className="space-y-8">
          <InformationsSection demande={demande} />
        </TabsContent>

        <TabsContent value="documents">
          <Table caption="Pièces justificatives">
            <TableHeader>
              <TableRow>
                <TableHead>Fichier</TableHead>
                <TableHead>Taille</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {demande.documents.map((document) => (
                <TableRow key={document.name}>
                  <TableHead scope="row">{document.name}</TableHead>
                  <TableCell>{document.size}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      type="button"
                      variant="tertiary"
                      size="sm"
                      icon={<RiDownloadLineIcon />}
                      onClick={() =>
                        toast({ title: 'Téléchargement simulé dans la démonstration.' })
                      }
                    >
                      Télécharger<span className="sr-only">&nbsp;{document.name}</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabsContent>

        <TabsContent value="historique">
          <Heading as="h2" size="3">
            Historique de la demande
          </Heading>
          <ol className="m-0 list-none space-y-4 border-l-2 border-border p-0 pl-6">
            {[...demande.historique].reverse().map((evenement, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: l'historique ne se réordonne pas
              <li key={index}>
                <Text weight="bold" className="m-0">
                  {evenement.label}
                </Text>
                <Text size="2" className="m-0 text-foreground-muted">
                  <time dateTime={evenement.date}>{formatLongDate(evenement.date)}</time> ·{' '}
                  {evenement.auteur}
                </Text>
              </li>
            ))}
          </ol>
        </TabsContent>
      </Tabs>
    </GestionLayout>
  )
}

function InformationsSection({ demande }: { demande: Demande }) {
  const etablissement = findEtablissement(demande.etablissement)
  const aide = findAide(demande.aide)
  const sections = [
    {
      id: 'eleve',
      title: 'Élève',
      items: [
        ['Prénom et nom', `${demande.eleve.prenom} ${demande.eleve.nom}`],
        ['Date de naissance', formatDate(demande.eleve.naissance)],
        ['Classe', demande.eleve.classe],
        [
          'Établissement',
          etablissement
            ? `${etablissement.name}, ${etablissement.commune} (UAI ${etablissement.uai})`
            : '—',
        ],
      ],
    },
    {
      id: 'responsable',
      title: 'Responsable légal',
      items: [
        ['Nom', demande.responsable.nom],
        ['Adresse électronique', demande.responsable.email],
        ['Téléphone', demande.responsable.telephone || 'Non renseigné'],
      ],
    },
    {
      id: 'aide',
      title: 'Aide demandée',
      items: [
        ['Aide', aide?.title ?? demande.aide],
        ['Montant', aide?.amount ?? '—'],
      ],
    },
  ]

  return sections.map((section) => (
    <section key={section.id} aria-labelledby={`section-${section.id}`}>
      <Heading as="h2" size="3" id={`section-${section.id}`}>
        {section.title}
      </Heading>
      <DataList.Root>
        {section.items.map(([label, value]) => (
          <DataList.Item key={label}>
            <DataList.Label>{label}</DataList.Label>
            <DataList.Value>
              {label === 'Adresse électronique' ? (
                <Link href={`mailto:${value}`}>{value}</Link>
              ) : (
                value
              )}
            </DataList.Value>
          </DataList.Item>
        ))}
      </DataList.Root>
    </section>
  ))
}

const pieces = [
  'Justificatif de domicile',
  'Certificat de scolarité',
  'Relevé d’identité bancaire',
  'Facture d’achat',
  'Attestation de quotient familial',
  'Attestation d’abonnement',
]

/**
 * Actions de l'écran : une seule en bouton principal (Accepter) ; une tâche courte
 * (demander une pièce : deux champs) dans une Modal md ; la suppression, action
 * destructive, confirmée dans une Modal sm.
 */
function DemandeActions({ demande }: { demande: Demande }) {
  const [pieceOpen, setPieceOpen] = useState(false)
  const [piece, setPiece] = useState('')
  const [message, setMessage] = useState('')
  const [pieceError, setPieceError] = useState<string>()

  const submitPiece = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!piece) {
      setPieceError('Sélectionnez la pièce demandée.')
      document.getElementById('piece-demandee')?.focus()
      return
    }
    updateStatut(demande.id, 'piece-manquante', `Pièce demandée : ${piece.toLowerCase()}`)
    toast({ title: 'Demande de pièce envoyée à la famille', variant: 'success' })
    // Fermer après succès, pas avant
    setPieceOpen(false)
  }

  return (
    <>
      <Button
        type="button"
        onClick={() => {
          updateStatut(demande.id, 'acceptee', 'Demande acceptée')
          toast({ title: `Demande ${demande.reference} acceptée`, variant: 'success' })
        }}
      >
        Accepter
      </Button>

      <Modal
        open={pieceOpen}
        onOpenChange={(open) => {
          setPieceOpen(open)
          if (open) {
            setPiece('')
            setMessage('')
            setPieceError(undefined)
          }
        }}
      >
        <ModalTrigger asChild>
          <Button type="button" variant="secondary" icon={<RiMailSendLineIcon />}>
            Demander une pièce
          </Button>
        </ModalTrigger>
        <ModalContent size="md">
          {/* Le form englobe les champs et le pied ; le bouton d'envoi est type="submit" */}
          <form noValidate onSubmit={submitPiece} className="grid gap-6">
            <ModalHeader>
              <ModalTitle>Demander une pièce</ModalTitle>
              <ModalDescription>
                La famille reçoit un courriel et la demande passe au statut «&nbsp;Pièce
                manquante&nbsp;».
              </ModalDescription>
            </ModalHeader>
            <div>
              <label htmlFor="piece-demandee" className="mb-2 block text-base leading-6">
                Pièce demandée
              </label>
              <Select
                value={piece}
                onValueChange={(value) => {
                  setPiece(value)
                  setPieceError(undefined)
                }}
              >
                <SelectTrigger
                  id="piece-demandee"
                  variant={pieceError ? 'error' : 'default'}
                  aria-invalid={pieceError ? true : undefined}
                  aria-describedby={pieceError ? 'piece-demandee-error' : undefined}
                >
                  <SelectValue placeholder="Sélectionnez une pièce" />
                </SelectTrigger>
                <SelectContent>
                  {pieces.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {pieceError && <FieldError id="piece-demandee-error">{pieceError}</FieldError>}
            </div>
            <Textarea
              label="Message à la famille (facultatif)"
              rows={3}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
            <ModalFooter>
              <ModalClose asChild>
                <Button type="button" variant="secondary">
                  Annuler
                </Button>
              </ModalClose>
              <Button type="submit">Envoyer la demande de pièce</Button>
            </ModalFooter>
          </form>
        </ModalContent>
      </Modal>

      <Modal>
        <ModalTrigger asChild>
          <Button
            type="button"
            variant="tertiary"
            icon={<RiDeleteBinLineIcon />}
            className="text-destructive"
          >
            Supprimer
          </Button>
        </ModalTrigger>
        <ModalContent size="sm">
          <ModalHeader>
            <ModalTitle>Supprimer la demande {demande.reference}&nbsp;?</ModalTitle>
            <ModalDescription>
              La demande et ses pièces jointes seront définitivement supprimées.
            </ModalDescription>
          </ModalHeader>
          <ModalFooter>
            <ModalClose asChild>
              <Button type="button" variant="secondary">
                Annuler
              </Button>
            </ModalClose>
            <Button
              type="button"
              variant="destructive"
              onClick={() => {
                toast({ title: `Demande ${demande.reference} supprimée`, variant: 'success' })
                navigate('/gestion/demandes')
                // Supprimer après le changement d'écran, pour ne pas afficher « introuvable »
                setTimeout(() => deleteDemandes([demande.id]), 0)
              }}
            >
              Supprimer
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  )
}
