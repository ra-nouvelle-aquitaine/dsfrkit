import * as React from 'react'

/** Marge sous le haut de la zone visible à partir de laquelle une section est considérée comme lue. */
const READING_OFFSET = 96

/** Gestes par lesquels le lecteur fait lui-même défiler la page. */
const READER_GESTURES = ['wheel', 'touchmove', 'keydown'] as const
const SCROLL_KEYS = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '])

interface ReadingView {
  /** Hauteur visible de la zone qui défile. */
  height: number
  /** Distance déjà défilée. */
  scrolled: number
  /** Distance qui reste à défiler. */
  remaining: number
}

/**
 * Rang de la section en cours, d'après la position des titres dans la zone visible.
 * Près de la fin, la ligne de lecture descend avec le défilement : les dernières
 * sections, trop courtes pour atteindre le haut, ont ainsi leur tour. Elle part toujours
 * du haut : une page courte, ou un grand écran, commence bien par la première section.
 */
export function findCurrentSection(
  tops: number[],
  { height, scrolled, remaining }: ReadingView
): number {
  const travel = Math.max(0, height - READING_OFFSET)
  // Fin de page où la ligne descend : la page entière quand elle défile moins que `travel`
  const stretch = Math.min(travel, scrolled + remaining)
  const progress = stretch > 0 ? Math.min(1, Math.max(0, 1 - remaining / stretch)) : 0
  const line = READING_OFFSET + travel * progress
  let current = 0
  tops.forEach((top, index) => {
    if (top <= line) current = index
  })
  return current
}

/** Élément visé par une ancre `#identifiant`, encodée ou non. */
function targetOf(href: string): HTMLElement | null {
  if (!href.startsWith('#') || href.length < 2) return null
  const id = href.slice(1)
  try {
    return document.getElementById(id) ?? document.getElementById(decodeURIComponent(id))
  } catch {
    return null
  }
}

/** L'élément a-t-il son propre défilement vertical, avec du contenu à faire défiler ? */
function scrolls(element: HTMLElement): boolean {
  return (
    element.scrollHeight > element.clientHeight + 1 &&
    /auto|scroll/.test(getComputedStyle(element).overflowY)
  )
}

/** Marge laissée entre l'entrée en cours et le bord du sommaire. */
const ENTRY_MARGIN = 16

/**
 * Garde l'entrée en cours visible quand le sommaire défile de lui-même (colonne `sticky`
 * plus haute que l'écran). Ne fait jamais défiler la page, ni une zone qui contient aussi
 * la section : la lecture bougerait toute seule.
 */
export function keepEntryVisible(summary: HTMLElement, href: string): void {
  const link = Array.from(summary.querySelectorAll('a')).find(
    (anchor) => anchor.getAttribute('href') === href
  )
  if (!link) return
  const section = targetOf(href)
  for (let area: HTMLElement | null = summary; area; area = area.parentElement) {
    if (area === document.body || (section && area.contains(section))) return
    if (!scrolls(area)) continue
    const entry = link.getBoundingClientRect()
    const frame = area.getBoundingClientRect()
    if (entry.top < frame.top) area.scrollTop -= frame.top - entry.top + ENTRY_MARGIN
    else if (entry.bottom > frame.bottom) {
      area.scrollTop += entry.bottom - frame.bottom + ENTRY_MARGIN
    }
    return
  }
}

/** Ancêtre qui défile réellement, ou la page entière. */
function scrollAreaOf(element: HTMLElement): HTMLElement {
  for (let parent = element.parentElement; parent; parent = parent.parentElement) {
    if (parent === document.body || parent === document.documentElement) break
    if (scrolls(parent)) return parent
  }
  return document.documentElement
}

/**
 * Suit la lecture d'une page et renvoie l'ancre de la section en cours parmi `hrefs`.
 * Une section demandée par un lien reste en cours jusqu'au défilement suivant, même si
 * la page est trop courte pour l'amener en haut.
 */
export function useCurrentSection(hrefs: string[], enabled: boolean): string | undefined {
  const [current, setCurrent] = React.useState<string>()
  // `items` est souvent recréé à chaque rendu : seule la liste des ancres compte
  const key = hrefs.join('\n')

  React.useEffect(() => {
    if (!enabled) return
    const anchors = key.split('\n')
    let frame = 0
    let settleTimer = 0
    let requested: string | undefined
    let arrived = false

    const update = () => {
      frame = 0
      const sections = anchors.flatMap((href) => {
        const target = targetOf(href)
        return target ? [{ href, target }] : []
      })
      if (sections.length === 0) return setCurrent(undefined)
      if (requested && sections.some(({ href }) => href === requested)) {
        return setCurrent(requested)
      }

      const area = scrollAreaOf(sections[0].target)
      const origin = area === document.documentElement ? 0 : area.getBoundingClientRect().top
      const tops = sections.map(({ target }) => {
        const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0
        return target.getBoundingClientRect().top - origin - margin
      })
      const index = findCurrentSection(tops, {
        height: area.clientHeight,
        scrolled: area.scrollTop,
        remaining: area.scrollHeight - area.clientHeight - area.scrollTop,
      })
      setCurrent(sections[index].href)
    }

    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(update)
    }

    const request = (href: string | undefined) => {
      if (!href || !anchors.includes(href)) return
      requested = href
      arrived = false
      schedule()
    }

    const handleScroll = (event: Event) => {
      // Une zone sans section, comme le sommaire lui-même, ne dit rien de la lecture
      const area = event.target
      if (area instanceof Element && !anchors.some((href) => area.contains(targetOf(href)))) return
      if (requested) {
        // Le premier défilement mène à la section demandée ; le suivant vient du lecteur
        if (arrived) requested = undefined
        window.clearTimeout(settleTimer)
        settleTimer = window.setTimeout(() => {
          arrived = true
        }, 150)
      }
      schedule()
    }

    // Section déjà à l'écran : le lien n'a rien fait défiler. Un geste du lecteur suffit
    // alors à dire que le prochain défilement est le sien, quel que soit le délai
    const handleGesture = (event: Event) => {
      if (event instanceof KeyboardEvent && !SCROLL_KEYS.has(event.key)) return
      arrived = true
    }

    const handleClick = (event: MouseEvent) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null
      request(link?.getAttribute('href') ?? undefined)
    }

    const handleHashChange = () => request(window.location.hash)

    // Lien direct vers une section, sauf si la page a repris une autre position (rechargement)
    const initial = targetOf(window.location.hash)?.getBoundingClientRect().top
    if (initial !== undefined && initial >= 0 && initial < window.innerHeight) {
      request(window.location.hash)
    }

    update()
    // `scroll` ne remonte pas : la phase de capture couvre la page comme un conteneur
    document.addEventListener('scroll', handleScroll, { capture: true, passive: true })
    document.addEventListener('click', handleClick)
    for (const type of READER_GESTURES) {
      document.addEventListener(type, handleGesture, { capture: true, passive: true })
    }
    window.addEventListener('hashchange', handleHashChange)
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(settleTimer)
      document.removeEventListener('scroll', handleScroll, { capture: true })
      document.removeEventListener('click', handleClick)
      for (const type of READER_GESTURES) {
        document.removeEventListener(type, handleGesture, { capture: true })
      }
      window.removeEventListener('hashchange', handleHashChange)
      window.removeEventListener('resize', schedule)
    }
  }, [key, enabled])

  return enabled ? current : undefined
}
