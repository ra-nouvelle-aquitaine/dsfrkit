import { AUJOURD_HUI } from './demandes'

/** Date courte au format français : 15/10/2026. */
export const formatDate = (iso: string) => new Date(iso).toLocaleDateString('fr-FR')

/** Date longue : 15 octobre 2026. */
export const formatLongDate = (iso: string) =>
  new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

/** Accord simple : « 1 demande », « 3 demandes ». */
export const plural = (count: number, singular: string, pluralForm = `${singular}s`) =>
  `${count} ${count > 1 ? pluralForm : singular}`

/** Jour et mois : 1er octobre, 15 octobre. */
export const formatDayMonth = (date: Date | string) =>
  new Date(date)
    .toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })
    .replace(/^1 /, '1er ')

/** Moment d'un événement récent : « 9 h 55 » aujourd'hui, puis « Hier », puis « 12 oct. ». */
export const formatMoment = (iso: string) => {
  const date = new Date(iso)
  const hier = new Date(AUJOURD_HUI)
  hier.setDate(hier.getDate() - 1)
  if (date.toDateString() === AUJOURD_HUI.toDateString()) {
    return `${date.getHours()}\u00a0h\u00a0${String(date.getMinutes()).padStart(2, '0')}`
  }
  if (date.toDateString() === hier.toDateString()) return 'Hier'
  return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
}
