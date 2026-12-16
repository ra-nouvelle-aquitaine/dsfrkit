import { RiArrowDownLineIcon, RiArrowUpLineIcon, RiCheckLineIcon } from '@dsfrkit/icons'
import {
  Badge,
  Button,
  Input,
  Stepper,
  type StepperStep,
  Tag,
  usePrefersReducedMotion,
} from '@dsfrkit/react'
import { useEffect, useRef, useState } from 'react'
import { DSFRKitLogo } from './DSFRKitLogo'

/*
 * Vitrine du bandeau d'accueil : un tableau de bord dense du service fictif de
 * transport scolaire (indicateurs, dossiers, tiroir d'aperçu), entouré de
 * cartes de composants qui débordent légèrement. Une séquence longue et
 * lisible les anime à tour de rôle : le courriel se corrige, le dossier est
 * validé (badge, indicateurs, notification), le parcours avance.
 */

type Statut = 'À compléter' | 'En instruction' | 'Validé' | 'Refusé'

const variante: Record<Statut, 'warning' | 'info' | 'success' | 'error'> = {
  'À compléter': 'warning',
  'En instruction': 'info',
  Validé: 'success',
  Refusé: 'error',
}

const dossiers: { eleve: string; lieu: string; statut: Statut }[] = [
  { eleve: 'Camille Martin', lieu: 'Lycée Montesquieu, Bordeaux', statut: 'À compléter' },
  { eleve: 'Léa Moreau', lieu: 'Lycée Camille-Jullian, Bordeaux', statut: 'En instruction' },
  { eleve: 'Inès Dubois', lieu: 'Lycée Gay-Lussac, Limoges', statut: 'Validé' },
  { eleve: 'Yanis Bernard', lieu: 'Collège Jean-Moulin, Poitiers', statut: 'En instruction' },
  { eleve: 'Lucas Petit', lieu: 'Collège Albert-Camus, Pau', statut: 'Refusé' },
]

const COURRIEL = 'sophie.martin@exemple.fr'
const COURRIEL_DEBUT = 'sophie.martin@'

/** Chronologie d'un cycle (14 s), en millisecondes : chaque étape a le temps d'être lue. */
const T = {
  frappe: 1200, // le courriel se complète, une lettre toutes les 90 ms
  appui: 4200, // appui sur « Valider le dossier »
  valide: 4600, // le dossier passe à « Validé », les indicateurs suivent
  toast: 5100, // notification « Dossier validé »
  etape: 7600, // le parcours passe à l'étape 3
  toastFin: 10600, // la notification se retire
  sortie: 13200, // tout revient en douceur
  fin: 14000,
}
const TICK_MS = 100
/** État figé, complet, pour « réduire les animations ». */
const ETAT_FINAL = T.toast + 400

/**
 * Horloge de la scène : avance seulement quand la vitrine est visible et
 * l'onglet affiché. Avec « réduire les animations », figée sur l'état final.
 */
function useSceneClock(ref: React.RefObject<HTMLElement | null>, reduced: boolean) {
  const [elapsed, setElapsed] = useState(reduced ? ETAT_FINAL : 0)
  const [visible, setVisible] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(el)
    const onVisibility = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [ref])

  useEffect(() => {
    if (reduced) {
      setElapsed(ETAT_FINAL)
      return
    }
    if (!visible || !pageVisible) return
    const timer = window.setInterval(
      () => setElapsed((current) => (current + TICK_MS) % T.fin),
      TICK_MS
    )
    return () => window.clearInterval(timer)
  }, [reduced, visible, pageVisible])

  return elapsed
}

/**
 * Léger flottement des plans qui suit la souris (quelques pixels), sur un
 * pointeur précis seulement : rien au tactile ni avec « réduire les
 * animations ». Passe par des variables CSS, sans nouveau rendu React.
 */
function useParallax(ref: React.RefObject<HTMLElement | null>, reduced: boolean) {
  useEffect(() => {
    const el = ref.current
    if (!el || reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let frame = 0
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect()
        const x = (event.clientX - (rect.left + rect.width / 2)) / window.innerWidth
        const y = (event.clientY - (rect.top + rect.height / 2)) / window.innerHeight
        el.style.setProperty('--px', Math.max(-1, Math.min(1, x * 2)).toFixed(3))
        el.style.setProperty('--py', Math.max(-1, Math.min(1, y * 2)).toFixed(3))
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [ref, reduced])
}

function Indicateur({
  valeur,
  libelle,
  tendance,
  hausse,
}: {
  valeur: number
  libelle: string
  tendance: string
  hausse: boolean
}) {
  return (
    <div className="min-w-0 border border-border bg-background px-3 py-2">
      <span key={valeur} className="scene-swap block text-2xl font-bold leading-tight text-primary">
        {valeur}
      </span>
      <span className="block truncate text-xs text-foreground">{libelle}</span>
      <span
        className={`flex items-center gap-0.5 text-xs ${hausse ? 'text-success' : 'text-foreground-muted'}`}
      >
        {hausse ? (
          <RiArrowUpLineIcon className="h-3 w-3" />
        ) : (
          <RiArrowDownLineIcon className="h-3 w-3" />
        )}
        {tendance}
      </span>
    </div>
  )
}

export function HeroShowcase() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const t = useSceneClock(ref, reduced)
  useParallax(ref, reduced)

  const at = (moment: number) => t >= moment
  const entre = (debut: number, fin: number) => t >= debut && t < fin

  // Courriel : se complète, puis l'erreur devient un succès.
  const lettres = at(T.frappe)
    ? Math.min(COURRIEL.length, COURRIEL_DEBUT.length + Math.floor((t - T.frappe) / 90))
    : COURRIEL_DEBUT.length
  const courriel = COURRIEL.slice(0, lettres)
  const courrielOk = lettres === COURRIEL.length

  const valide = at(T.valide)
  const etape = at(T.etape) ? 3 : 2
  const etapes: StepperStep[] = [
    { title: 'Informations sur l’élève', variant: 'success' },
    { title: 'Pièces justificatives', variant: etape === 3 ? 'success' : undefined },
    { title: 'Confirmation' },
  ]

  return (
    <>
      <p className="sr-only">
        Illustration animée d’un service fictif de transport scolaire construit avec DSFRKit&nbsp;:
        tableau de bord, liste de dossiers, dossier ouvert dont le courriel est corrigé puis validé,
        parcours en étapes et notification.
      </p>
      <div
        ref={ref}
        aria-hidden="true"
        {...{ inert: '' }}
        className="hero-art hero-scene pointer-events-none relative mx-auto w-full max-w-2xl select-none pb-10"
      >
        {/* Fenêtre principale : tableau de bord du service */}
        <div className="hero-layer-back border border-border bg-background elevation-raised">
          <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-2.5">
            <div className="flex items-center gap-2">
              <DSFRKitLogo className="h-6 w-6" />
              <span className="text-sm font-bold text-foreground-title">Transport scolaire</span>
            </div>
            <span className="flex items-center gap-2 text-xs text-foreground-muted">
              Sophie Laurent
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[0.625rem] font-bold text-primary-foreground">
                SL
              </span>
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 border-b border-border bg-background-alt p-3">
            <Indicateur valeur={128} libelle="Dossiers reçus" tendance="12 cette semaine" hausse />
            <Indicateur
              valeur={valide ? 22 : 23}
              libelle="À traiter"
              tendance="3 depuis lundi"
              hausse={false}
            />
            <Indicateur valeur={valide ? 97 : 96} libelle="Validés" tendance="75 %" hausse />
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)_40%]">
            {/* Liste des dossiers ; le bas de colonne accueille la carte du parcours */}
            <div className="relative min-w-0 p-3">
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="text-sm font-bold text-foreground-title">Dossiers</span>
                <Tag size="sm" dismissible>
                  Rentrée 2026
                </Tag>
              </div>
              <ul className="m-0 list-none p-0">
                {dossiers.slice(0, 3).map((dossier, index) => {
                  const statut: Statut = index === 0 && valide ? 'Validé' : dossier.statut
                  return (
                    <li
                      key={dossier.eleve}
                      className={`flex items-center justify-between gap-3 border-b border-border px-2 py-1.5 ${
                        index === 0 ? 'bg-background-alt-blue-france' : ''
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-bold text-foreground">
                          {dossier.eleve}
                        </span>
                        <span className="block truncate text-[0.6875rem] text-foreground-muted">
                          {dossier.lieu}
                        </span>
                      </span>
                      <span key={statut} className="scene-swap shrink-0">
                        <Badge size="sm" variant={variante[statut]} noIcon>
                          {statut}
                        </Badge>
                      </span>
                    </li>
                  )
                })}
              </ul>

              {/* Carte flottante : parcours en étapes, sous la liste, qui déborde de la fenêtre */}
              <div
                className="hero-float hero-float-b scene-focus relative -mx-1 mt-4 translate-y-8 border border-border bg-background px-3 pb-2 pt-3 elevation-lifted"
                data-actif={entre(T.etape, T.toastFin) || undefined}
              >
                <Stepper
                  steps={etapes}
                  currentStep={etape}
                  titleAs="p"
                  animated={etape === 2}
                  className="hero-stepper"
                />
              </div>
            </div>

            {/* Tiroir d'aperçu, ouvert sur la droite de la fenêtre */}
            <div className="relative flex min-w-0 flex-col border-l border-border bg-background p-3 pb-12 shadow-[-6px_0_12px_-8px_rgba(0,0,18,0.25)]">
              <div className="mb-3">
                <span className="block font-mono text-[0.6875rem] text-foreground-muted">
                  TS-2026-0142
                </span>
                <span className="mb-1 block truncate text-sm font-bold text-foreground-title">
                  Camille Martin
                </span>
                <span key={valide ? 'v' : 'a'} className="scene-swap">
                  <Badge size="sm" variant={valide ? 'success' : 'warning'} noIcon>
                    {valide ? 'Validé' : 'À compléter'}
                  </Badge>
                </span>
              </div>
              <div className="hero-input mb-3">
                <Input
                  label="Courriel du responsable"
                  type="email"
                  value={courriel}
                  readOnly
                  tabIndex={-1}
                  error={courrielOk ? undefined : 'Nom de domaine manquant'}
                  success={courrielOk ? 'Adresse valide' : undefined}
                />
              </div>
              <dl className="m-0 mb-3 text-xs">
                <dt className="text-foreground-muted">Trajet</dt>
                <dd className="m-0 truncate text-foreground">Saint-Médard → Bordeaux</dd>
              </dl>
              <span className="scene-press flex" data-on={entre(T.appui, T.valide) || undefined}>
                <Button
                  size="sm"
                  fullWidth
                  tabIndex={-1}
                  icon={valide ? <RiCheckLineIcon /> : undefined}
                >
                  {valide ? 'Dossier validé' : 'Valider le dossier'}
                </Button>
              </span>

              {/* Carte flottante : notification, qui déborde à droite sous le bouton */}
              <div
                className="hero-float hero-float-c scene-toast absolute -bottom-6 -right-4 flex items-center gap-2 whitespace-nowrap border-l-4 border-l-success bg-success-background px-4 py-3 text-sm font-bold text-foreground elevation-lifted"
                data-on={entre(T.toast, T.toastFin) || (reduced && valide) || undefined}
              >
                <RiCheckLineIcon className="h-4 w-4 text-success" />
                Dossier validé
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
