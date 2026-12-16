/** Date courte au format français : 15/10/2026. */
export const formatDate = (iso: string) => new Date(iso).toLocaleDateString('fr-FR')

/** Date longue : 15 octobre 2026. */
export const formatLongDate = (iso: string) =>
  new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

/** Accord simple : « 1 demande », « 3 demandes ». */
export const plural = (count: number, singular: string, pluralForm = `${singular}s`) =>
  `${count} ${count > 1 ? pluralForm : singular}`
