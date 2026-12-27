import { RiFileSearchLineIcon, RiMailSendLineIcon } from '@dsfrkit/icons'
import {
  Badge,
  Button,
  Link,
  Progress,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  toast,
} from '@dsfrkit/react'
import { aideLabel, updateStatut } from '../lib/demandes'
import { plural } from '../lib/format'
import { to } from '../lib/router'
import { findAgent } from '../lib/service'
import { DELAI_JOURS, type Priorite } from '../lib/suivi'
import { AgentAvatar } from './AgentAvatar'

const motifLabel = ({ motif, jours }: Priorite) => {
  if (motif === 'retard') return `En retard de ${jours}\u00a0j`
  if (motif === 'relance') return 'Pièce à relancer'
  if (jours === 0) return 'Échéance aujourd’hui'
  return jours === 1 ? 'Échéance demain' : `Échéance dans ${jours}\u00a0j`
}

/** Demandes à traiter d'abord : pourquoi, depuis combien de temps, et quoi faire. */
export function PrioritesTable({
  priorites,
  showInstructeur,
  onRelance,
}: {
  priorites: Priorite[]
  /** Vue de l'équipe : qui instruit, à la place des actions sur ses propres demandes. */
  showInstructeur: boolean
  /** La ligne relancée disparaît : le parent replace le focus. */
  onRelance: () => void
}) {
  const relancer = ({ demande, detail }: Priorite) => {
    updateStatut(
      demande.id,
      'piece-manquante',
      `Pièce demandée à nouveau\u00a0: ${detail.toLowerCase()}`
    )
    toast({ title: `Famille relancée pour ${demande.reference}`, variant: 'success' })
    onRelance()
  }

  /** Relancer se fait d'ici ; instruire ouvre la fiche. */
  const actionDe = (priorite: Priorite, nom: string) =>
    priorite.motif === 'relance' ? (
      <Button
        type="button"
        variant="tertiary"
        size="sm"
        className="w-full"
        icon={<RiMailSendLineIcon size={16} />}
        onClick={() => relancer(priorite)}
      >
        Relancer<span className="sr-only"> la famille de {nom}</span>
      </Button>
    ) : (
      <Button
        asChild
        variant="tertiary"
        size="sm"
        className="w-full"
        icon={<RiFileSearchLineIcon size={16} />}
      >
        <a href={to(`/gestion/demandes/${priorite.demande.id}`)}>
          Instruire<span className="sr-only"> la demande de {nom}</span>
        </a>
      </Button>
    )

  return (
    <Table caption="Demandes à traiter en priorité" captionHidden>
      <TableHeader>
        <TableRow>
          <TableHead className="pl-4 pr-2 sm:pl-5 sm:pr-3">Demande</TableHead>
          <TableHead className="hidden px-3 sm:table-cell">Motif</TableHead>
          <TableHead className="hidden px-3 sm:table-cell">Délai</TableHead>
          <TableHead className="pl-2 pr-4 sm:pl-3 sm:pr-5">
            {showInstructeur ? 'Instruction' : <span className="sr-only">Action</span>}
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {priorites.map((priorite) => {
          const { demande, motif, attente } = priorite
          const agent = findAgent(demande.instructeur)
          const nom = `${demande.eleve.prenom} ${demande.eleve.nom}`
          const badge = (
            <Badge size="sm" variant={motif === 'retard' ? 'warning' : 'info'}>
              {motifLabel(priorite)}
            </Badge>
          )
          return (
            <TableRow key={demande.id} className="[&:last-child>*]:border-b-0">
              <TableHead scope="row" className="whitespace-nowrap py-3 pl-4 pr-2 sm:pl-5 sm:pr-3">
                <Link href={to(`/gestion/demandes/${demande.id}`)} size="sm" className="font-bold">
                  {nom}
                </Link>
                <span className="block text-xs font-normal leading-5 text-foreground-muted">
                  {aideLabel(demande.aide)}
                </span>
                {/* Téléphone : le motif passe sous le nom, sans défilement horizontal */}
                <span className="mt-1 block sm:hidden">{badge}</span>
              </TableHead>
              <TableCell className="hidden whitespace-nowrap px-3 py-3 sm:table-cell">
                {badge}
                <span className="block text-xs leading-5 text-foreground-muted">
                  {priorite.detail}
                </span>
              </TableCell>
              <TableCell className="hidden min-w-28 whitespace-nowrap px-3 py-3 sm:table-cell">
                <span className="block text-xs leading-5 tabular-nums">
                  {motif === 'relance' ? (
                    <>Suspendu à {attente}&nbsp;j</>
                  ) : (
                    <>
                      <strong className="text-sm text-foreground-title">{attente}</strong>&nbsp;j
                      sur {DELAI_JOURS}
                    </>
                  )}
                </span>
                {/* La jauge répète le texte : masquée aux lecteurs d'écran */}
                <Progress
                  aria-hidden="true"
                  value={(attente / DELAI_JOURS) * 100}
                  variant={motif === 'retard' ? 'warning' : 'primary'}
                  className="mt-1 h-1"
                />
              </TableCell>
              <TableCell className="py-3 pl-2 pr-4 sm:pl-3 sm:pr-5">
                {showInstructeur
                  ? agent && (
                      <span className="flex items-center gap-2 leading-5">
                        <AgentAvatar agent={agent} />
                        {agent.name}
                      </span>
                    )
                  : actionDe(priorite, nom)}
              </TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}

/** « 3 en retard, 2 à échéance, 2 à relancer », sans les motifs vides. */
export const resumeMotifs = (priorites: Priorite[]) => {
  const count = (motif: Priorite['motif']) => priorites.filter((p) => p.motif === motif).length
  return [
    { count: count('retard'), label: 'en retard' },
    { count: count('echeance'), label: 'à échéance' },
    { count: count('relance'), label: 'à relancer' },
  ]
    .filter((item) => item.count > 0)
    .map((item) => plural(item.count, item.label, item.label))
    .join(', ')
}
