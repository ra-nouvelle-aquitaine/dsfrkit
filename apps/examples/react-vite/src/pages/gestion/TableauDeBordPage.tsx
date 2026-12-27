import {
  RiAddLineIcon,
  RiAlertLineIcon,
  RiArrowDownLineIcon,
  RiArrowRightLineIcon,
  RiArrowUpLineIcon,
  RiEqualLineIcon,
  RiMailSendLineIcon,
  RiParentLineIcon,
} from '@dsfrkit/icons'
import {
  Artwork,
  Button,
  ButtonGroup,
  ButtonGroupItem,
  Card,
  Link,
  Progress,
  Text,
} from '@dsfrkit/react'
import { type ReactNode, useMemo, useRef, useState } from 'react'
import { AgentAvatar } from '../../components/AgentAvatar'
import { DepotsGraphique } from '../../components/DepotsGraphique'
import { Panneau } from '../../components/Panneau'
import { PrioritesTable, resumeMotifs } from '../../components/PrioritesTable'
import { Reveal } from '../../components/Reveal'
import { GestionLayout } from '../../layouts/GestionLayout'
import { aides } from '../../lib/aides'
import { AUJOURD_HUI, type Demande, isClosed, useDemandes } from '../../lib/demandes'
import { routeDesFiltres } from '../../lib/filtres'
import { formatMoment, plural } from '../../lib/format'
import { usePageTitle } from '../../lib/page'
import { to } from '../../lib/router'
import { agents, currentAgent } from '../../lib/service'
import {
  activiteRecente,
  bilan,
  DELAI_JOURS,
  decisionsDeLaSemaine,
  estEnRetard,
  parSemaine,
  priorites as prioritesDe,
} from '../../lib/suivi'

const LIGNES = 7

const jourComplet = AUJOURD_HUI.toLocaleDateString('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

/**
 * Tableau de bord de l'agent : d'abord ce qu'il doit traiter aujourd'hui, puis
 * l'activité du service. Tous les chiffres se calculent depuis les demandes.
 */
export function TableauDeBordPage({ route }: { route: string }) {
  usePageTitle('Tableau de bord')
  const demandes = useDemandes()

  return (
    <GestionLayout
      route={route}
      surface="alt"
      title="Tableau de bord"
      description={<span className="inline-block first-letter:uppercase">{jourComplet}</span>}
      actions={
        // Aller vers le formulaire : un lien, habillé en bouton principal
        <Button asChild icon={<RiAddLineIcon />}>
          <a href={to('/gestion/demandes/nouvelle')}>Enregistrer une demande</a>
        </Button>
      }
    >
      <Reveal>
        <Indicateurs demandes={demandes} />
      </Reveal>

      <div className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="grid min-w-0 gap-6">
          <Priorites demandes={demandes} />
          <AvancementParAide demandes={demandes} />
        </div>
        <div className="grid min-w-0 gap-6 lg:grid-cols-2 xl:grid-cols-1">
          <Panneau title="Dépôts et décisions" description="Par semaine, depuis l’ouverture">
            <DepotsGraphique semaines={parSemaine(demandes)} />
          </Panneau>
          <Equipe demandes={demandes} />
          <Activite demandes={demandes} />
        </div>
      </div>
    </GestionLayout>
  )
}

// ─── Indicateurs ─────────────────────────────────────────────────────────────

/** Un bandeau unique : la charge de l'agent en tête, puis trois chiffres du service. */
function Indicateurs({ demandes }: { demandes: Demande[] }) {
  const miennes = prioritesDe(demandes.filter((d) => d.instructeur === currentAgent.id))
  const aInstruire = demandes.filter((d) => d.statut === 'a-instruire')
  const pieces = demandes.filter((d) => d.statut === 'piece-manquante')
  const aRelancer = prioritesDe(pieces)
  const ouvertes = demandes.filter((d) => !isClosed(d.statut)).length
  const retards = aInstruire.filter(estEnRetard).length
  const { semaine, precedente } = decisionsDeLaSemaine(demandes)
  const ecart = semaine - precedente

  return (
    <Card className="border-0">
      {/* Les chiffres ne sont pas des titres : texte mis en forme, dans une liste */}
      <ul className="m-0 grid list-none gap-px border border-border bg-border p-0 sm:grid-cols-3 xl:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))]">
        <li className="flex flex-col bg-[var(--background-contrast-blue-france)] p-5 sm:col-span-3 xl:col-span-1">
          <Text size="2" weight="bold" className="leading-6 text-foreground-title">
            Vos demandes prioritaires
          </Text>
          <span className="mt-1 text-4xl font-bold leading-none tabular-nums text-primary">
            {miennes.length}
          </span>
          <span className="mt-3 text-sm leading-6">
            {resumeMotifs(miennes) || 'Tout est à jour'}
          </span>
          {miennes.length > 0 && (
            <Link
              href={to(`/gestion/demandes/${miennes[0].demande.id}`)}
              size="sm"
              className="hover-nudge mt-1 self-start"
            >
              Commencer par la plus urgente
              <RiArrowRightLineIcon size={16} aria-hidden="true" />
            </Link>
          )}
        </li>
        <Indicateur
          label="À instruire"
          value={aInstruire.length}
          href={routeDesFiltres({ statuts: ['a-instruire'] })}
          icon={<RiAlertLineIcon size={16} />}
          tone={retards > 0 ? 'warning' : undefined}
          detail={`Sur ${plural(ouvertes, 'ouverte')}`}
        >
          {retards === 0 ? 'Aucune hors délai' : `Dont ${retards} hors délai`}
        </Indicateur>
        <Indicateur
          label="Pièces attendues"
          value={pieces.length}
          href={routeDesFiltres({ statuts: ['piece-manquante'] })}
          icon={<RiMailSendLineIcon size={16} />}
          detail={aRelancer.length > 0 && `Depuis ${plural(aRelancer[0].jours, 'jour')} au plus`}
        >
          {plural(aRelancer.length, 'famille')} à relancer
        </Indicateur>
        <Indicateur
          label="Traitées depuis lundi"
          value={semaine}
          href={routeDesFiltres({ statuts: ['acceptee', 'refusee'] })}
          icon={
            ecart > 0 ? (
              <RiArrowUpLineIcon size={16} />
            ) : ecart < 0 ? (
              <RiArrowDownLineIcon size={16} />
            ) : (
              <RiEqualLineIcon size={16} />
            )
          }
          tone={ecart > 0 ? 'success' : undefined}
          detail={`${demandes.filter((d) => isClosed(d.statut)).length} depuis l’ouverture`}
        >
          {ecart === 0
            ? 'Stable sur une semaine'
            : `${Math.abs(ecart)} de ${ecart > 0 ? 'plus' : 'moins'} en 7 jours`}
        </Indicateur>
      </ul>
    </Card>
  )
}

const tones = { warning: 'text-warning', success: 'text-success' }

/** Chiffre cliquable : le lien couvre toute la case et ouvre la liste filtrée. */
function Indicateur({
  label,
  value,
  href,
  icon,
  tone,
  detail,
  children,
}: {
  label: string
  value: number
  href: string
  icon: ReactNode
  tone?: keyof typeof tones
  detail?: ReactNode
  /** Contexte du chiffre : part, retard ou évolution. */
  children: ReactNode
}) {
  return (
    <li className="group relative flex flex-col bg-[var(--background-raised-grey)] p-5 transition-colors hover:bg-[var(--background-raised-grey-hover)] motion-reduce:transition-none">
      <a
        href={to(href)}
        className="flex items-start justify-between gap-2 text-sm leading-6 text-foreground no-underline after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring"
      >
        <span className="group-hover:underline group-hover:underline-offset-4">{label}</span>
        <RiArrowRightLineIcon size={16} aria-hidden="true" className="mt-1 shrink-0 text-primary" />
      </a>
      <span className="mt-1 text-4xl font-bold leading-none tabular-nums text-foreground-title">
        {value}
      </span>
      <span
        className={`mt-3 flex items-start gap-1.5 text-sm leading-6 ${tone ? tones[tone] : 'text-foreground-muted'}`}
      >
        <span className="mt-1 shrink-0" aria-hidden="true">
          {icon}
        </span>
        <span>{children}</span>
      </span>
      {detail && <span className="mt-1 text-sm leading-6 text-foreground-muted">{detail}</span>}
    </li>
  )
}

// ─── Priorités ───────────────────────────────────────────────────────────────

function Priorites({ demandes }: { demandes: Demande[] }) {
  const [perimetre, setPerimetre] = useState('moi')
  const statusRef = useRef<HTMLParagraphElement>(null)
  const equipe = useMemo(() => prioritesDe(demandes), [demandes])
  const miennes = equipe.filter(({ demande }) => demande.instructeur === currentAgent.id)
  const lignes = perimetre === 'moi' ? miennes : equipe
  const affichees = lignes.slice(0, LIGNES)

  return (
    <Panneau
      title="À traiter en priorité"
      description="Retards, échéances proches, pièces à relancer"
      tools={
        // Deux vues du même tableau : contrôle segmenté
        <ButtonGroup
          type="single"
          required
          size="sm"
          value={perimetre}
          onValueChange={setPerimetre}
          aria-label="Demandes affichées"
        >
          <ButtonGroupItem value="moi">Les miennes</ButtonGroupItem>
          <ButtonGroupItem value="equipe">Toute l’équipe</ButtonGroupItem>
        </ButtonGroup>
      }
    >
      {affichees.length > 0 ? (
        <PrioritesTable
          priorites={affichees}
          showInstructeur={perimetre === 'equipe'}
          onRelance={() => statusRef.current?.focus()}
        />
      ) : (
        <Text className="border-t border-border px-4 sm:px-5 py-8">
          Aucune demande en retard, à échéance ou à relancer.
        </Text>
      )}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border px-4 sm:px-5 py-3 text-sm">
        <p ref={statusRef} tabIndex={-1} role="status" className="m-0 leading-6 outline-none">
          {affichees.length < lignes.length && `${affichees.length} sur `}
          {plural(lignes.length, 'demande prioritaire', 'demandes prioritaires')}
        </p>
        <Link
          href={to(routeDesFiltres(perimetre === 'moi' ? { instructeur: currentAgent.id } : {}))}
          size="sm"
        >
          {perimetre === 'moi' ? 'Voir toutes mes demandes' : 'Voir toutes les demandes'}
        </Link>
      </div>
    </Panneau>
  )
}

// ─── Avancement par aide ─────────────────────────────────────────────────────

function AvancementParAide({ demandes }: { demandes: Demande[] }) {
  const global = bilan(demandes)
  return (
    <Panneau
      title="Avancement par aide"
      description={`${global.dansLeDelai}\u00a0% des décisions rendues en ${DELAI_JOURS} jours ou moins`}
    >
      <ul className="m-0 list-none p-0">
        {aides.map((aide) => {
          const { total, traitees, avancement, delaiMoyen, dansLeDelai } = bilan(
            demandes.filter((demande) => demande.aide === aide.id)
          )
          const id = `avancement-${aide.id}`
          return (
            <li
              key={aide.id}
              className="flex items-center gap-4 border-t border-border px-4 sm:px-5 py-4"
            >
              <Artwork name={aide.pictogram} size={48} className="shrink-0" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 text-sm leading-6">
                  <Link href={to(routeDesFiltres({ aides: [aide.id] }))} size="sm" id={id}>
                    {aide.title}
                  </Link>
                  <span className="tabular-nums">
                    <strong className="text-foreground-title">{traitees}</strong> traitées sur{' '}
                    {total}
                  </span>
                </div>
                <Progress value={avancement} size="sm" aria-labelledby={id} className="my-1.5" />
                <p className="m-0 text-xs leading-5 tabular-nums text-foreground-muted">
                  {delaiMoyen === undefined
                    ? 'Aucune décision pour le moment'
                    : `${delaiMoyen} jours en moyenne, ${dansLeDelai}\u00a0% dans le délai`}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </Panneau>
  )
}

// ─── Équipe et activité ──────────────────────────────────────────────────────

function Equipe({ demandes }: { demandes: Demande[] }) {
  const charges = agents.map((agent) => {
    const ouvertes = demandes.filter((d) => d.instructeur === agent.id && !isClosed(d.statut))
    return { agent, ouvertes: ouvertes.length, retards: ouvertes.filter(estEnRetard).length }
  })
  const maximum = Math.max(1, ...charges.map((charge) => charge.ouvertes))

  return (
    <Panneau title="Charge de l’équipe" description="Demandes ouvertes par agent">
      <ul className="m-0 list-none space-y-4 px-4 sm:px-5 pb-5 pt-0">
        {charges.map(({ agent, ouvertes, retards }) => (
          <li key={agent.id} className="flex items-center gap-3">
            <AgentAvatar agent={agent} />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2 text-sm leading-6">
                <Link href={to(routeDesFiltres({ instructeur: agent.id }))} size="sm">
                  {agent.name}
                </Link>
                <span className="tabular-nums">
                  {retards > 0 && (
                    <span className="mr-2 text-xs text-warning">{retards} en retard</span>
                  )}
                  <strong className="text-foreground-title">{ouvertes}</strong>
                </span>
              </div>
              <Progress
                aria-hidden="true"
                value={(ouvertes / maximum) * 100}
                className="mt-1 h-1"
              />
            </div>
          </li>
        ))}
      </ul>
    </Panneau>
  )
}

function Activite({ demandes }: { demandes: Demande[] }) {
  return (
    <Panneau title="Activité récente" className="lg:col-span-2 xl:col-span-1">
      <ol className="m-0 list-none space-y-4 px-4 sm:px-5 pb-5 pt-0">
        {activiteRecente(demandes, 4).map(({ demande, evenement }) => {
          const agent = agents.find((item) => item.name === evenement.auteur)
          return (
            <li key={`${demande.id}-${evenement.date}`} className="flex gap-3">
              {agent ? (
                <AgentAvatar agent={agent} />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-background-contrast text-foreground-muted"
                >
                  <RiParentLineIcon size={16} />
                </span>
              )}
              <div className="min-w-0 flex-1 text-xs leading-5 text-foreground-muted">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="m-0 text-sm text-foreground">{evenement.label}</p>
                  <time dateTime={evenement.date} className="shrink-0 tabular-nums">
                    {formatMoment(evenement.date)}
                  </time>
                </div>
                <p className="m-0 mt-0.5 flex flex-wrap gap-x-2">
                  <Link href={to(`/gestion/demandes/${demande.id}`)} className="text-xs">
                    {demande.reference}
                  </Link>
                  {evenement.auteur}
                </p>
              </div>
            </li>
          )
        })}
      </ol>
    </Panneau>
  )
}
