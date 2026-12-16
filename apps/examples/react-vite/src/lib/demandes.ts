import { useSyncExternalStore } from 'react'
import { type AideId, aides } from './aides'
import { etablissements } from './etablissements'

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
  /** Date ISO du dépôt. */
  depot: string
  eleve: { prenom: string; nom: string; naissance: string; classe: string }
  etablissement: string
  responsable: { nom: string; email: string; telephone: string }
  documents: { name: string; size: string }[]
  historique: Evenement[]
}

export const statuts: Record<
  Statut,
  { label: string; variant: 'info' | 'warning' | 'success' | 'error' | 'new' }
> = {
  'a-instruire': { label: 'À instruire', variant: 'new' },
  'en-cours': { label: 'En cours', variant: 'info' },
  'piece-manquante': { label: 'Pièce manquante', variant: 'warning' },
  acceptee: { label: 'Acceptée', variant: 'success' },
  refusee: { label: 'Refusée', variant: 'error' },
}

export const aideLabel = (id: AideId) => aides.find((aide) => aide.id === id)?.title ?? id

export const isClosed = (statut: Statut) => statut === 'acceptee' || statut === 'refusee'

// ─── Jeu de données fictif ───────────────────────────────────────────────────

const prenoms = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Louis', 'Chloé', 'Adam', 'Lina', 'Jules']
const noms = ['Exemple', 'Fictif', 'Démo', 'Modèle', 'Essai', 'Maquette', 'Prototype', 'Test']
const classes = ['6e', '5e', '4e', '3e', '2de']
const ordreStatuts: Statut[] = ['a-instruire', 'en-cours', 'piece-manquante', 'acceptee', 'refusee']
const ordreAides: AideId[] = ['pass-cartable', 'pass-cartable', 'horizon-numerique', 'aide-trajet']

const isoDaysAgo = (days: number) => {
  const date = new Date(2026, 9, 15)
  date.setDate(date.getDate() - days)
  return date.toISOString()
}

const initialDemandes: Demande[] = Array.from({ length: 42 }, (_, index) => {
  const prenom = prenoms[index % prenoms.length]
  const nom = noms[(index * 3) % noms.length]
  const statut = ordreStatuts[(index * 7) % ordreStatuts.length]
  const depot = isoDaysAgo(index * 2 + 1)
  const historique: Evenement[] = [
    { date: depot, label: 'Demande déposée en ligne', auteur: `Responsable de ${prenom}` },
  ]
  if (statut !== 'a-instruire') {
    historique.push({
      date: isoDaysAgo(index * 2),
      label: 'Instruction commencée',
      auteur: 'Camille Martin',
    })
  }
  if (statut === 'piece-manquante') {
    historique.push({
      date: isoDaysAgo(index * 2),
      label: 'Pièce demandée\u00a0: justificatif de domicile',
      auteur: 'Camille Martin',
    })
  }
  if (isClosed(statut)) {
    historique.push({
      date: isoDaysAgo(Math.max(0, index * 2 - 1)),
      label:
        statut === 'acceptee'
          ? 'Demande acceptée'
          : 'Demande refusée\u00a0: ressources supérieures au plafond',
      auteur: 'Camille Martin',
    })
  }

  return {
    id: String(index + 1),
    reference: `ECO-2026-${String(index + 1).padStart(4, '0')}`,
    aide: ordreAides[index % ordreAides.length],
    statut,
    depot,
    eleve: {
      prenom,
      nom,
      naissance: new Date(2012 + (index % 4), index % 12, (index % 27) + 1).toISOString(),
      classe: classes[index % classes.length],
    },
    etablissement: etablissements[(index * 5) % etablissements.length].uai,
    responsable: {
      nom: `${index % 2 === 0 ? 'Mme' : 'M.'} ${nom}`,
      email: `${nom.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()}.${index + 1}@courriel.example`,
      telephone: `01 99 00 ${String(10 + index).padStart(2, '0')} ${String(20 + index).padStart(2, '0')}`,
    },
    documents: [
      { name: 'justificatif-domicile.pdf', size: '182 Ko' },
      { name: 'certificat-scolarite.pdf', size: '96 Ko' },
    ],
    historique,
  }
})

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
            { date: new Date().toISOString(), label, auteur: 'Camille Martin' },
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
  const now = new Date().toISOString()
  const demande: Demande = {
    ...input,
    id,
    reference: `ECO-2026-${id.padStart(4, '0')}`,
    statut: 'a-instruire',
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
