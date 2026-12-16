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
 * Les fragments qui ne commencent pas par « #/ » restent des ancres de la page
 * courante (liens d'évitement, sommaire) : ils ne changent pas de route.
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

export function useRoute() {
  const [route, setRoute] = useState(() => readRoute('/'))

  useEffect(() => {
    const onHashChange = () => setRoute((current) => readRoute(current))
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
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
    if (part.startsWith(':')) params[part.slice(1)] = decodeURIComponent(value)
    else if (part !== value) return null
  }
  return params
}
