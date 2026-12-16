import { useEffect, useState } from 'react'

/**
 * Routeur minimal par fragment d'adresse (« #/gestion/demandes »).
 *
 * Le site est publié en statique sur GitHub Pages, sans serveur pour renvoyer
 * index.html sur une adresse profonde : le fragment garde des adresses
 * partageables, l'historique du navigateur (« Précédent ») et aucune dépendance.
 * Dans une vraie application, utiliser react-router ou TanStack Router avec
 * `RouterProvider` (voir le README de @dsfrkit/react).
 *
 * Les fragments qui ne commencent pas par « #/ » sont des ancres de la page
 * courante (liens d'évitement, sommaire) : `useRoute` intercepte leurs clics pour
 * faire défiler jusqu'à la cible sans toucher au fragment, qui garde la route
 * (un rechargement ou un lien partagé reste sur le même écran).
 */

/** Adresse d'une route, à passer en `href` aux composants dsfrkit. */
export const to = (path: string) => `#${path}`

const readRoute = (fallback: string) => {
  const hash = window.location.hash
  if (hash.startsWith('#/')) return hash.slice(1)
  return hash === '' ? '/' : fallback
}

export function navigate(path: string) {
  window.location.hash = path
}

/**
 * Fait défiler jusqu'à l'élément `id` et y place le focus, comme le ferait le
 * navigateur pour une ancre : le lien d'évitement et le sommaire restent
 * utilisables au clavier et au lecteur d'écran (RGAA 12.7).
 */
export function scrollToAnchor(id: string) {
  const target = document.getElementById(id)
  if (!target) return false
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  // Un titre ou une section ne reçoit pas le focus sans tabindex
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })
  return true
}

const onAnchorClick = (event: MouseEvent) => {
  if (event.defaultPrevented || event.button !== 0) return
  // Ctrl/Cmd/Maj/Alt + clic : laisser le navigateur ouvrir un onglet, etc.
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const link = (event.target as Element | null)?.closest?.('a[href^="#"]')
  if (!link) return
  const href = link.getAttribute('href') ?? ''
  if (href === '#' || href.startsWith('#/')) return
  let id: string
  try {
    id = decodeURIComponent(href.slice(1))
  } catch {
    return
  }
  if (scrollToAnchor(id)) event.preventDefault()
}

export function useRoute() {
  const [route, setRoute] = useState(() => readRoute('/'))

  useEffect(() => {
    const onHashChange = () => setRoute((current) => readRoute(current))
    window.addEventListener('hashchange', onHashChange)
    document.addEventListener('click', onAnchorClick)
    return () => {
      window.removeEventListener('hashchange', onHashChange)
      document.removeEventListener('click', onAnchorClick)
    }
  }, [])

  return route
}

/** Compare une route à un motif (« /gestion/demandes/:id ») et renvoie ses paramètres. */
export function matchRoute(pattern: string, route: string): Record<string, string> | null {
  const patternParts = pattern.split('/').filter(Boolean)
  // La partie « ?… » (pagination, par exemple) ne compte pas dans la route
  const routeParts = route.split('?')[0].split('/').filter(Boolean)
  if (patternParts.length !== routeParts.length) return null
  const params: Record<string, string> = {}
  for (const [index, part] of patternParts.entries()) {
    const value = routeParts[index]
    if (part.startsWith(':')) {
      // Une séquence « % » mal formée (« #/aides/%E0 ») lève une URIError :
      // la route ne correspond pas, l'application affiche la page 404
      try {
        params[part.slice(1)] = decodeURIComponent(value)
      } catch {
        return null
      }
    } else if (part !== value) return null
  }
  return params
}
