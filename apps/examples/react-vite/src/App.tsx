import { Toaster, TooltipProvider } from '@dsfrkit/react'
import { PublicLayout } from './layouts/PublicLayout'
import { findAide } from './lib/aides'
import { useFocusOnRouteChange } from './lib/page'
import { matchRoute, useRoute } from './lib/router'
import { DemandeDetailPage } from './pages/gestion/DemandeDetailPage'
import { DemandesPage } from './pages/gestion/DemandesPage'
import { NouvelleDemandePage } from './pages/gestion/NouvelleDemandePage'
import { TableauDeBordPage } from './pages/gestion/TableauDeBordPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { AccueilPage } from './pages/public/AccueilPage'
import { AidePage } from './pages/public/AidePage'
import { ComposantsPage } from './pages/public/ComposantsPage'
import { DemandeEnLignePage } from './pages/public/DemandeEnLignePage'

/**
 * Table des écrans. Un fichier par écran dans src/pages ; deux gabarits dans
 * src/layouts : site public (PublicLayout) et espace de gestion (GestionLayout).
 */
function Screen({ route }: { route: string }) {
  // ── Espace de gestion (chaque page porte son GestionLayout : titre, actions, fil d'Ariane)
  if (matchRoute('/gestion', route)) return <TableauDeBordPage route={route} />
  if (matchRoute('/gestion/demandes', route)) return <DemandesPage route={route} />
  if (matchRoute('/gestion/demandes/nouvelle', route)) return <NouvelleDemandePage route={route} />
  const detail = matchRoute('/gestion/demandes/:id', route)
  if (detail) return <DemandeDetailPage route={route} id={detail.id} />

  // ── Site public
  if (matchRoute('/', route)) {
    return (
      <PublicLayout route={route} showFollow>
        <AccueilPage />
      </PublicLayout>
    )
  }
  if (matchRoute('/composants', route)) {
    return (
      <PublicLayout route={route}>
        <ComposantsPage />
      </PublicLayout>
    )
  }
  const aidePage = matchRoute('/aides/:id', route)
  const aide = aidePage && findAide(aidePage.id)
  if (aide) {
    return (
      <PublicLayout route={route}>
        <AidePage aide={aide} />
      </PublicLayout>
    )
  }
  const demandePage = matchRoute('/aides/:id/demande', route)
  const aideDemandee = demandePage && findAide(demandePage.id)
  if (aideDemandee) {
    return (
      <PublicLayout route={route}>
        {/* key : un formulaire neuf quand on passe d'une aide à l'autre */}
        <DemandeEnLignePage key={aideDemandee.id} aide={aideDemandee} />
      </PublicLayout>
    )
  }

  return (
    <PublicLayout route={route}>
      <NotFoundPage />
    </PublicLayout>
  )
}

export default function App() {
  const route = useRoute()
  useFocusOnRouteChange(route)

  return (
    // Fournisseurs à la racine : TooltipProvider pour toutes les infobulles,
    // un seul <Toaster /> (sans lui, toast() n'affiche rien). ThemeProvider est dans main.tsx.
    <TooltipProvider>
      <Screen route={route} />
      <Toaster />
    </TooltipProvider>
  )
}
