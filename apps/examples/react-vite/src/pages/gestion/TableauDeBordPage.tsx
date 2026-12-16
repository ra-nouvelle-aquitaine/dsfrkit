import { RiAddLineIcon } from '@dsfrkit/icons'
import {
  Button,
  Card,
  CardHeader,
  Heading,
  Link,
  Progress,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Text,
} from '@dsfrkit/react'
import { Reveal } from '../../components/Reveal'
import { StatutBadge } from '../../components/StatutBadge'
import { GestionLayout } from '../../layouts/GestionLayout'
import { aideLabel, useDemandes } from '../../lib/demandes'
import { formatDate } from '../../lib/format'
import { usePageTitle } from '../../lib/page'
import { to } from '../../lib/router'

/** Tableau de bord : indicateurs, demandes prioritaires, objectifs. */
export function TableauDeBordPage({ route }: { route: string }) {
  usePageTitle('Tableau de bord')
  const demandes = useDemandes()

  const count = (predicate: (statut: string) => boolean) =>
    demandes.filter((demande) => predicate(demande.statut)).length
  const aInstruire = count((statut) => statut === 'a-instruire')
  const pieces = count((statut) => statut === 'piece-manquante')
  const traitees = count((statut) => statut === 'acceptee' || statut === 'refusee')
  const tauxTraitement = demandes.length ? Math.round((traitees / demandes.length) * 100) : 0

  const indicateurs = [
    { label: 'Demandes à instruire', value: aInstruire },
    { label: 'En attente d’une pièce', value: pieces },
    { label: 'Demandes traitées', value: traitees },
    { label: 'Demandes au total', value: demandes.length },
  ]

  const prioritaires = demandes.filter((demande) => demande.statut === 'a-instruire').slice(0, 5)

  return (
    <GestionLayout
      route={route}
      title="Tableau de bord"
      description="Suivi des demandes d’aide de la campagne 2026-2027"
      breadcrumb={[
        { label: 'Espace de gestion', href: to('/gestion') },
        { label: 'Tableau de bord' },
      ]}
      actions={
        // Aller vers le formulaire : un lien, habillé en bouton principal
        <Button asChild icon={<RiAddLineIcon />}>
          <a href={to('/gestion/demandes/nouvelle')}>Enregistrer une demande</a>
        </Button>
      }
    >
      {/* Les chiffres ne sont pas des titres : texte mis en forme, dans une liste */}
      <ul className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 xl:grid-cols-4">
        {indicateurs.map((indicateur, index) => (
          <li key={indicateur.label} className="flex">
            {/*
              Apparition en cascade. Tuile DSFR non cliquable : contour fin et trait bas de
              4 px gris (le trait bleu est réservé aux tuiles qui sont des liens), dessinés
              en ombres internes pour que le trait couvre le contour sans biseau aux coins.
              Le chiffre est l'information principale, le libellé le précise dessous.
            */}
            <Reveal delay={index * 80} className="flex w-full">
              <Card
                size="sm"
                variant="ghost"
                className="w-full shadow-[inset_0_-4px_0_0_var(--border-plain-grey),inset_0_0_0_1px_var(--border-default-grey)]"
              >
                <CardHeader className="pb-7">
                  <Text size="7" weight="bold" className="m-0 text-foreground-title">
                    {indicateur.value}
                  </Text>
                  <Text size="2" className="m-0 text-foreground-muted">
                    {indicateur.label}
                  </Text>
                </CardHeader>
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>

      <section className="mt-10" aria-labelledby="prioritaires-titre">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-4">
          <Heading as="h2" size="3" id="prioritaires-titre" className="mb-0">
            À instruire en priorité
          </Heading>
          <Link href={to('/gestion/demandes')}>Voir toutes les demandes</Link>
        </div>
        {prioritaires.length === 0 ? (
          <Text>Aucune demande n’attend d’instruction.</Text>
        ) : (
          <Table caption="Demandes à instruire en priorité" captionHidden>
            <TableHeader>
              <TableRow>
                <TableHead>Référence</TableHead>
                <TableHead>Élève</TableHead>
                <TableHead>Aide</TableHead>
                <TableHead>Dépôt</TableHead>
                <TableHead>Statut</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {prioritaires.map((demande) => (
                <TableRow key={demande.id}>
                  <TableHead scope="row">
                    <Link href={to(`/gestion/demandes/${demande.id}`)}>{demande.reference}</Link>
                  </TableHead>
                  <TableCell>
                    {demande.eleve.prenom} {demande.eleve.nom}
                  </TableCell>
                  <TableCell>{aideLabel(demande.aide)}</TableCell>
                  <TableCell>
                    <time dateTime={demande.depot}>{formatDate(demande.depot)}</time>
                  </TableCell>
                  <TableCell>
                    <StatutBadge statut={demande.statut} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </section>

      <section className="mt-10" aria-labelledby="objectifs-titre">
        <Heading as="h2" size="3" id="objectifs-titre">
          Objectifs de la campagne
        </Heading>
        <div className="max-w-xl space-y-6">
          <div>
            <div className="mb-2 flex justify-between text-sm">
              <span id="objectif-traitement">Demandes traitées</span>
              <span>{tauxTraitement}&nbsp;%</span>
            </div>
            {/* Avancement chiffré : Progress, relié à son libellé */}
            <Progress value={tauxTraitement} aria-labelledby="objectif-traitement" />
          </div>
          <div>
            <div className="mb-2 flex justify-between text-sm">
              <span id="objectif-delai">Demandes traitées en moins de 3 semaines</span>
              <span>82&nbsp;%</span>
            </div>
            <Progress value={82} aria-labelledby="objectif-delai" />
          </div>
        </div>
      </section>
    </GestionLayout>
  )
}
