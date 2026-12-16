/**
 * Superposition (Sheet, Modal) ouverte dans un conteneur de la page : à l'ouverture,
 * le défilement de la page est bloqué. Si le conteneur dépasse de l'écran, la
 * superposition pourrait rester hors de vue sans moyen d'y accéder : on la fait
 * défiler jusqu'à l'écran avant que le focus n'y entre. Plus haute que l'écran, elle
 * est alignée par le haut, où se trouvent le titre et le bouton « Fermer ».
 *
 * Une marge de défilement (`scroll-mt-*` sur le contenu) laisse la place à un
 * en-tête collant.
 */
export function revealInViewport(event: Event) {
  const element = event.currentTarget
  if (!(element instanceof HTMLElement) || typeof element.scrollIntoView !== 'function') return
  const { top, bottom, height } = element.getBoundingClientRect()
  const viewport = window.innerHeight
  if (top >= 0 && bottom <= viewport) return
  element.scrollIntoView({ block: height > viewport ? 'start' : 'nearest' })
}
