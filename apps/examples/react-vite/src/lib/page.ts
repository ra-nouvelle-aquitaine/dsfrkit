import { useEffect, useRef } from 'react'
import { SERVICE } from './service'

/** Titre de l'onglet du navigateur, propre à chaque écran (RGAA 8.6). */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title} - ${SERVICE.name} (démonstration DSFRKit)`
  }, [title])
}

/**
 * Une application monopage ne recharge pas la page : à chaque changement de
 * route, remonter en haut et placer le focus sur `<main id="main-content">`, pour
 * que le lecteur d'écran annonce le nouvel écran (RGAA 12.x). Rien au premier
 * affichage. Appelé une fois, à la racine (App.tsx), pour tous les gabarits.
 */
export function useFocusOnRouteChange(fullRoute: string) {
  // Les filtres d'une liste (« ?statut=… ») ne changent pas d'écran
  const route = fullRoute.split('?')[0]
  // Route précédente plutôt qu'un drapeau « premier rendu » : le double montage
  // de StrictMode ne doit pas déplacer le focus au chargement
  const previousRoute = useRef(route)

  useEffect(() => {
    if (previousRoute.current === route) return
    previousRoute.current = route
    window.scrollTo(0, 0)
    document.getElementById('main-content')?.focus({ preventScroll: true })
  }, [route])
}
