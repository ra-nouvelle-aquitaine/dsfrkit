import { AUJOURD_HUI, type Demande, type Evenement, isClosed } from './demandes'
import { formatDayMonth } from './format'

/**
 * Suivi des délais, calculé depuis les demandes : ce qui est en retard, ce qui
 * arrive à échéance, ce qu'il faut relancer. Aucun chiffre n'est écrit en dur.
 */

/** Délai d'instruction visé, en jours. */
export const DELAI_JOURS = 21
/** Une échéance est proche à partir de ce nombre de jours restants. */
const SEUIL_PROCHE = 5
/** Sans réponse de la famille après ce nombre de jours, on la relance. */
const SEUIL_RELANCE = 10

export const debutDuJour = (date: Date | string) => {
  const jour = new Date(date)
  jour.setHours(0, 0, 0, 0)
  return jour
}

export const ajouterJours = (date: Date | string, jours: number) => {
  const result = new Date(date)
  result.setDate(result.getDate() + jours)
  return result
}

/** Nombre de jours de calendrier entre deux dates (arrondi : changement d'heure). */
export const joursEntre = (debut: Date | string, fin: Date | string = AUJOURD_HUI) =>
  Math.round((debutDuJour(fin).getTime() - debutDuJour(debut).getTime()) / 86_400_000)

export const echeance = (demande: Demande) => ajouterJours(demande.depot, DELAI_JOURS)

const dernierEvenement = (demande: Demande, debut: string): Evenement | undefined =>
  demande.historique.filter((evenement) => evenement.label.startsWith(debut)).at(-1)

export type Priorite = {
  demande: Demande
  motif: 'retard' | 'echeance' | 'relance'
  /** Jours de retard, jours restants ou jours sans réponse, selon le motif. */
  jours: number
  /** Ce qui explique le motif, en une phrase. */
  detail: string
  /** Jours comptés dans le délai d'instruction. */
  attente: number
}

/** Motif pour lequel une demande passe avant les autres, s'il y en a un. */
export function priorite(demande: Demande): Priorite | undefined {
  if (isClosed(demande.statut)) return undefined

  // Le délai est suspendu tant que la famille n'a pas envoyé la pièce
  if (demande.statut === 'piece-manquante') {
    const evenement = dernierEvenement(demande, 'Pièce demandée')
    if (!evenement) return undefined
    const jours = joursEntre(evenement.date)
    if (jours < SEUIL_RELANCE) return undefined
    const piece = evenement.label.split(':')[1]?.trim() ?? 'pièce'
    return {
      demande,
      motif: 'relance',
      jours,
      detail: `${piece.charAt(0).toUpperCase()}${piece.slice(1)}`,
      attente: joursEntre(demande.depot, evenement.date),
    }
  }

  const attente = joursEntre(demande.depot)
  const reste = DELAI_JOURS - attente
  if (reste > SEUIL_PROCHE) return undefined
  const ouverte = dernierEvenement(demande, 'Instruction ouverte')
  return {
    demande,
    motif: reste < 0 ? 'retard' : 'echeance',
    jours: Math.abs(reste),
    detail: ouverte ? `Ouverte le ${formatDayMonth(ouverte.date)}` : 'Pas encore ouverte',
    attente,
  }
}

const ordreMotifs = { retard: 0, echeance: 1, relance: 2 } as const

/** Retards d'abord (le plus long en tête), puis échéances les plus proches, puis relances. */
export const priorites = (demandes: Demande[]): Priorite[] =>
  demandes
    .flatMap((demande) => priorite(demande) ?? [])
    .sort(
      (a, b) =>
        ordreMotifs[a.motif] - ordreMotifs[b.motif] ||
        (a.motif === 'echeance' ? a.jours - b.jours : b.jours - a.jours)
    )

export const estEnRetard = (demande: Demande) => priorite(demande)?.motif === 'retard'

/** Date de la décision d'une demande acceptée ou refusée. */
export const decision = (demande: Demande) =>
  isClosed(demande.statut) ? demande.historique.at(-1)?.date : undefined

const lundiDe = (date: Date | string) => {
  const jour = debutDuJour(date)
  return ajouterJours(jour, -((jour.getDay() + 6) % 7))
}

/** Décisions rendues depuis lundi, et sur les mêmes jours de la semaine précédente. */
export function decisionsDeLaSemaine(demandes: Demande[]) {
  const lundi = lundiDe(AUJOURD_HUI)
  const entre = (debut: Date, fin: Date) =>
    demandes.filter((demande) => {
      const date = decision(demande)
      return date && new Date(date) >= debut && new Date(date) <= fin
    }).length
  return {
    semaine: entre(lundi, AUJOURD_HUI),
    precedente: entre(ajouterJours(lundi, -7), ajouterJours(AUJOURD_HUI, -7)),
  }
}

export type Semaine = { lundi: Date; depots: number; decisions: number; enCours: boolean }

/** Dépôts et décisions des dernières semaines, de la plus ancienne à la semaine en cours. */
export function parSemaine(demandes: Demande[], nombre = 8): Semaine[] {
  const courante = lundiDe(AUJOURD_HUI)
  const dansLaSemaine = (date: string | undefined, lundi: Date) =>
    date !== undefined && lundiDe(date).getTime() === lundi.getTime()
  return Array.from({ length: nombre }, (_, index) => {
    const lundi = ajouterJours(courante, (index - nombre + 1) * 7)
    return {
      lundi,
      depots: demandes.filter((demande) => dansLaSemaine(demande.depot, lundi)).length,
      decisions: demandes.filter((demande) => dansLaSemaine(decision(demande), lundi)).length,
      enCours: index === nombre - 1,
    }
  })
}

/** Volume, avancement et délai d'un ensemble de demandes. */
export function bilan(demandes: Demande[]) {
  const durees = demandes.flatMap((demande) => {
    const date = decision(demande)
    return date ? [joursEntre(demande.depot, date)] : []
  })
  const part = (count: number, total: number) => (total ? Math.round((count / total) * 100) : 0)
  return {
    total: demandes.length,
    traitees: durees.length,
    avancement: part(durees.length, demandes.length),
    /** Durée moyenne d'instruction, en jours ; vide sans décision. */
    delaiMoyen: durees.length
      ? Math.round(durees.reduce((somme, duree) => somme + duree, 0) / durees.length)
      : undefined,
    /** Part des décisions rendues dans le délai visé. */
    dansLeDelai: part(durees.filter((duree) => duree <= DELAI_JOURS).length, durees.length),
  }
}

/** Derniers événements de toutes les demandes, du plus récent au plus ancien. */
export const activiteRecente = (demandes: Demande[], nombre: number) =>
  demandes
    .flatMap((demande) => demande.historique.map((evenement) => ({ demande, evenement })))
    .sort((a, b) => b.evenement.date.localeCompare(a.evenement.date))
    .slice(0, nombre)
