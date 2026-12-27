import { useSyncExternalStore } from 'react'
import { type AideId, aides } from './aides'
import { etablissements } from './etablissements'
import { agents, currentAgent, findAgent } from './service'

/**
 * Demandes d'aide fictives et petit magasin en mémoire, partagé par la liste,
 * la fiche de détail et le formulaire. Aucune API : les délais sont simulés.
 * Dans une vraie application, remplacer ces fonctions par des appels au serveur.
 */

export type Statut = 'a-instruire' | 'en-cours' | 'piece-manquante' | 'acceptee' | 'refusee'

export type Evenement = { date: string; label: string; auteur: string }

export type Demande = {
  id: string
  reference: string
  aide: AideId
  statut: Statut
  /** Identifiant de l'agent qui instruit la demande. */
  instructeur: string
  /** Date ISO du dépôt. */
  depot: string
  eleve: { prenom: string; nom: string; naissance: string; classe: string }
  etablissement: string
  responsable: { nom: string; email: string; telephone: string }
  documents: { name: string; size: string }[]
  historique: Evenement[]
}

/** Bleu : à faire ; orange : à corriger ; vert : terminé. Rouge réservé au critique. */
export const statuts: Record<
  Statut,
  { label: string; variant: 'info' | 'purple-glycine' | 'warning' | 'success' | 'default' }
> = {
  'a-instruire': { label: 'À instruire', variant: 'info' },
  'en-cours': { label: 'En cours', variant: 'purple-glycine' },
  'piece-manquante': { label: 'Pièce manquante', variant: 'warning' },
  acceptee: { label: 'Acceptée', variant: 'success' },
  refusee: { label: 'Refusée', variant: 'default' },
}

export const aideLabel = (id: AideId) => aides.find((aide) => aide.id === id)?.title ?? id

export const instructeurName = (demande: Demande) => findAgent(demande.instructeur)?.name ?? '—'

export const isClosed = (statut: Statut) => statut === 'acceptee' || statut === 'refusee'

// ─── Jeu de données fictif ───────────────────────────────────────────────────

/** Date du jour de la démonstration, figée pour que délais et échéances restent vraisemblables. */
export const AUJOURD_HUI = new Date(2026, 9, 15, 11, 30)

const prenoms = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Louis', 'Chloé', 'Adam', 'Lina', 'Jules']
const noms = ['Exemple', 'Fictif', 'Démo', 'Modèle', 'Essai', 'Maquette', 'Prototype', 'Test']
const ordreAides: AideId[] = [
  'pass-cartable',
  'aide-trajet',
  'pass-cartable',
  'horizon-numerique',
  'pass-cartable',
]
const pieceParAide: Record<AideId, string> = {
  'pass-cartable': 'justificatif de domicile',
  'horizon-numerique': 'facture d’achat',
  'aide-trajet': 'attestation d’abonnement',
}

const codesStatut: Record<string, Statut> = {
  I: 'a-instruire',
  C: 'en-cours',
  P: 'piece-manquante',
  A: 'acceptee',
  R: 'refusee',
}

/**
 * Une ligne par semaine de dépôt (date du lundi) : une lettre par demande pour son
 * statut, puis une lettre par demande pour son agent (c, s, n, a).
 */
const semainesDeDepot: [lundi: [mois: number, jour: number], statuts: string, agents: string][] = [
  [[7, 24], 'AARA', 'csna'],
  [[7, 31], 'AAARAAAAA', 'scncsancs'],
  [[8, 7], 'AARAAAACAARAPA', 'ncsacnscnscsna'],
  [[8, 14], 'AACACARAPIAA', 'sccnsnsccccs'],
  [[8, 21], 'AIAPCICAP', 'cnsccsncn'],
  [[8, 28], 'ACIPAIC', 'scnscas'],
  [[9, 5], 'ICIPIAII', 'cnscsncs'],
  [[9, 12], 'IICII', 'ncscn'],
]

const agentParLettre = (lettre: string) =>
  agents.find((agent) => agent.id.startsWith(lettre)) ?? currentAgent

/** Date ISO de `date` décalée de `jours`, ramenée au vendredi si elle tombe un week-end. */
const jourOuvre = (date: Date, jours: number, heure: number, minute: number) => {
  const result = new Date(date)
  result.setDate(result.getDate() + jours)
  const jour = result.getDay()
  if (jour === 6) result.setDate(result.getDate() - 1)
  if (jour === 0) result.setDate(result.getDate() - 2)
  result.setHours(heure, minute, 0, 0)
  return result
}

function creerDemande(
  index: number,
  depot: Date,
  statut: Statut,
  instructeur: { id: string; name: string }
): Demande {
  const prenom = prenoms[index % prenoms.length]
  const nom = noms[(index * 3) % noms.length]
  const aide = ordreAides[index % ordreAides.length]
  const evenement = (jours: number, label: string, auteur = instructeur.name) => {
    const date = jourOuvre(depot, jours, 9 + (index % 8), (index * 17) % 60)
    // Jamais dans le futur : au plus tard ce matin
    const limite = new Date(AUJOURD_HUI.getTime() - (15 + ((index * 13) % 170)) * 60_000)
    return { date: (date > limite ? limite : date).toISOString(), label, auteur }
  }

  const historique: Evenement[] = [
    {
      date: depot.toISOString(),
      label: 'Dépôt en ligne',
      auteur: `Famille ${nom}`,
    },
  ]
  if (statut !== 'a-instruire') historique.push(evenement(2, 'Instruction ouverte'))
  if (statut === 'piece-manquante') {
    historique.push(evenement(4, `Pièce demandée\u00a0: ${pieceParAide[aide]}`))
  }
  if (isClosed(statut)) {
    // Dix à vingt et un jours d'instruction, un peu plus pour quelques demandes
    const duree = index % 11 === 0 ? 25 : 10 + ((index * 7) % 12)
    historique.push(
      evenement(
        duree,
        statut === 'acceptee'
          ? 'Demande acceptée'
          : 'Demande refusée\u00a0: ressources supérieures au plafond'
      )
    )
  }

  // L'aide numérique s'adresse aux élèves de seconde, les autres aux collégiens
  const lycee = aide === 'horizon-numerique'
  const candidats = etablissements.filter((e) => e.type === (lycee ? 'Lycée' : 'Collège'))

  return {
    id: String(index + 1),
    reference: `ECO-2026-${String(index + 1).padStart(4, '0')}`,
    aide,
    statut,
    instructeur: instructeur.id,
    depot: depot.toISOString(),
    eleve: {
      prenom,
      nom,
      naissance: new Date(
        lycee ? 2011 : 2012 + (index % 4),
        index % 12,
        (index % 27) + 1
      ).toISOString(),
      classe: lycee ? '2de' : ['6e', '5e', '4e', '3e'][3 - (index % 4)],
    },
    etablissement: candidats[(index * 5) % candidats.length].uai,
    responsable: {
      nom: `${index % 2 === 0 ? 'Mme' : 'M.'} ${nom}`,
      email: `${nom.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()}.${index + 1}@courriel.example`,
      telephone: `01 99 00 ${String(10 + index).padStart(2, '0')} ${String(20 + index).padStart(2, '0')}`,
    },
    documents: [
      { name: 'certificat-scolarite.pdf', size: '96 Ko' },
      ...(statut === 'piece-manquante'
        ? []
        : [{ name: 'justificatif-domicile.pdf', size: '182 Ko' }]),
    ],
    historique,
  }
}

/** Les demandes sont numérotées par ordre de dépôt et rangées de la plus récente à la plus ancienne. */
const initialDemandes: Demande[] = semainesDeDepot
  .flatMap(([[mois, jour], codes, lettres]) => {
    // Dépôts répartis sur la semaine ; la dernière s'arrête aujourd'hui, un jeudi
    const lundi = new Date(2026, mois, jour)
    const jours = AUJOURD_HUI.getTime() - lundi.getTime() < 7 * 86_400_000 ? 4 : 7
    return [...codes].map((code, rang) => ({
      depot: new Date(
        2026,
        mois,
        jour + Math.floor((rang * jours) / codes.length),
        8 + (rang % 3),
        (rang * 23) % 60
      ),
      statut: codesStatut[code],
      instructeur: agentParLettre(lettres[rang]),
    }))
  })
  .map(({ depot, statut, instructeur }, index) => creerDemande(index, depot, statut, instructeur))
  .reverse()

// ─── Magasin en mémoire ──────────────────────────────────────────────────────

let demandes = initialDemandes
const listeners = new Set<() => void>()

const emit = () => {
  for (const listener of listeners) listener()
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useDemandes() {
  return useSyncExternalStore(subscribe, () => demandes)
}

export function useDemande(id: string) {
  return useDemandes().find((demande) => demande.id === id)
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** Chargement simulé, pour montrer l'état `Skeleton`. */
export const loadDemandes = () => wait(700)

export function updateStatut(id: string, statut: Statut, label: string) {
  demandes = demandes.map((demande) =>
    demande.id === id
      ? {
          ...demande,
          statut,
          historique: [
            ...demande.historique,
            { date: AUJOURD_HUI.toISOString(), label, auteur: currentAgent.name },
          ],
        }
      : demande
  )
  emit()
}

export function deleteDemandes(ids: string[]) {
  const removed = new Set(ids)
  demandes = demandes.filter((demande) => !removed.has(demande.id))
  emit()
}

export type NouvelleDemande = Pick<Demande, 'aide' | 'eleve' | 'etablissement' | 'responsable'> & {
  documents: File[]
}

/**
 * Enregistrement simulé. Pour voir le message d'échec, saisir « Erreur » comme
 * nom de l'élève.
 */
export async function createDemande(input: NouvelleDemande): Promise<Demande> {
  await wait(900)
  if (input.eleve.nom.trim().toLowerCase() === 'erreur') {
    throw new Error('Échec simulé de l’enregistrement')
  }
  const id = String(Math.max(0, ...demandes.map((demande) => Number(demande.id))) + 1)
  const now = AUJOURD_HUI.toISOString()
  const demande: Demande = {
    ...input,
    id,
    reference: `ECO-2026-${id.padStart(4, '0')}`,
    statut: 'a-instruire',
    instructeur: currentAgent.id,
    depot: now,
    documents: input.documents.map((file) => ({
      name: file.name,
      size: `${Math.max(1, Math.round(file.size / 1024))} Ko`,
    })),
    historique: [{ date: now, label: 'Demande enregistrée', auteur: input.responsable.nom }],
  }
  demandes = [demande, ...demandes]
  emit()
  return demande
}
