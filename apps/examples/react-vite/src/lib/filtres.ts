import type { DateRange } from '@dsfrkit/react'
import { type AideId, aides } from './aides'
import { type Statut, statuts } from './demandes'

export type Filtres = {
  statuts: Statut[]
  aides: AideId[]
  etablissement: string
  /** Identifiant d'un agent, ou vide pour toute l'équipe. */
  instructeur: string
  /** Seulement les demandes hors délai. */
  retard: boolean
  periode?: DateRange
}

export const filtresVides: Filtres = {
  statuts: [],
  aides: [],
  etablissement: '',
  instructeur: '',
  retard: false,
}

/** Une période ne filtre la liste que si elle a une date de début et une date de fin. */
export const hasPeriode = (
  periode: DateRange | undefined
): periode is DateRange & { from: Date; to: Date } => Boolean(periode?.from && periode.to)

export const countFiltres = (filtres: Filtres) =>
  filtres.statuts.length +
  filtres.aides.length +
  (filtres.etablissement ? 1 : 0) +
  (filtres.instructeur ? 1 : 0) +
  (filtres.retard ? 1 : 0) +
  (hasPeriode(filtres.periode) ? 1 : 0)

/** Jour local au format AAAA-MM-JJ (toISOString changerait de jour selon le fuseau). */
const toJour = (date: Date) =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')

const depuisJour = (jour: string | null) => {
  const date = jour ? new Date(`${jour}T00:00:00`) : undefined
  return date && !Number.isNaN(date.getTime()) ? date : undefined
}

/** Adresse de la liste filtrée, à partager ou à mettre dans un lien. */
export function routeDesFiltres(filtres: Partial<Filtres>) {
  const params = new URLSearchParams()
  if (filtres.statuts?.length) params.set('statut', filtres.statuts.join(','))
  if (filtres.aides?.length) params.set('aide', filtres.aides.join(','))
  if (filtres.etablissement) params.set('etablissement', filtres.etablissement)
  if (filtres.instructeur) params.set('instructeur', filtres.instructeur)
  if (filtres.retard) params.set('retard', 'oui')
  if (hasPeriode(filtres.periode)) {
    params.set('du', toJour(filtres.periode.from))
    params.set('au', toJour(filtres.periode.to))
  }
  const query = params.toString().replaceAll('%2C', ',')
  return `/gestion/demandes${query && `?${query}`}`
}

/** Lecture inverse ; une valeur inconnue est ignorée. */
export function filtresDepuisRoute(route: string): Filtres {
  const params = new URLSearchParams(route.split('?')[1] ?? '')
  const liste = (name: string) => params.get(name)?.split(',') ?? []
  const periode = { from: depuisJour(params.get('du')), to: depuisJour(params.get('au')) }
  return {
    statuts: (Object.keys(statuts) as Statut[]).filter((id) => liste('statut').includes(id)),
    aides: aides.map((aide) => aide.id).filter((id) => liste('aide').includes(id)),
    etablissement: params.get('etablissement') ?? '',
    instructeur: params.get('instructeur') ?? '',
    retard: params.get('retard') === 'oui',
    periode: hasPeriode(periode) ? periode : undefined,
  }
}
