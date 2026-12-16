/**
 * Exécute `callback` avec les animations de l'élément placées à leur fin : la mise en
 * page lue (getBoundingClientRect, scrollIntoView) est alors celle de la position
 * finale, et non celle de la première image d'une entrée animée (un tiroir `top` ou
 * `bottom` est encore décalé de toute sa hauteur au début de son glissement). Les
 * animations reprennent ensuite là où elles étaient, dans la même tâche : rien ne
 * s'affiche dans l'état intermédiaire et aucun `animationend` n'est émis.
 */
function withFinalLayout<T>(element: HTMLElement, callback: () => T): T {
  const animations = typeof element.getAnimations === 'function' ? element.getAnimations() : []
  const saved = animations.map((animation) => animation.currentTime)
  for (const animation of animations) {
    const end = animation.effect?.getComputedTiming().endTime
    if (typeof end === 'number' && Number.isFinite(end)) animation.currentTime = end
  }
  try {
    return callback()
  } finally {
    animations.forEach((animation, index) => {
      animation.currentTime = saved[index] ?? null
    })
  }
}

/**
 * Superposition (Sheet, Modal) ouverte dans un conteneur de la page : à l'ouverture,
 * le défilement de la page est bloqué. Si le conteneur dépasse de l'écran, la
 * superposition pourrait rester hors de vue sans moyen d'y accéder : on la fait
 * défiler jusqu'à l'écran avant que le focus n'y entre, d'après sa position finale
 * (hors animation d'entrée). Plus haute que l'écran, elle est alignée par le haut, où
 * se trouvent le titre et le bouton « Fermer ».
 *
 * Une marge de défilement (`scroll-mt-*` sur le contenu) laisse la place à un
 * en-tête collant.
 */
export function revealInViewport(event: Event) {
  const element = event.currentTarget
  if (!(element instanceof HTMLElement) || typeof element.scrollIntoView !== 'function') return
  withFinalLayout(element, () => {
    const { top, bottom, height } = element.getBoundingClientRect()
    // La marge de défilement (en-tête collant) compte comme hors de l'écran.
    const style = window.getComputedStyle(element)
    const marginTop = Number.parseFloat(style.scrollMarginTop) || 0
    const marginBottom = Number.parseFloat(style.scrollMarginBottom) || 0
    const viewport = window.innerHeight
    if (top - marginTop >= 0 && bottom + marginBottom <= viewport) return
    element.scrollIntoView({
      block: height + marginTop + marginBottom > viewport ? 'start' : 'nearest',
    })
  })
}
