import { RiCheckLineIcon, RiSearchLineIcon } from '@dsfrkit/icons'
import { Badge, Button, Input, Tag, usePrefersReducedMotion } from '@dsfrkit/react'
import { useEffect, useRef, useState } from 'react'
import { DSFRKitLogo } from './DSFRKitLogo'

/*
 * Vitrine du bandeau d'accueil : une scène courte et cohérente du même service
 * fictif que l'aperçu (transport scolaire). Le gestionnaire cherche
 * « Bordeaux », filtre les dossiers à compléter, ouvre celui de Camille Martin
 * et le valide : le statut change dans la liste et une notification confirme.
 */

const RECHERCHE = 'Bordeaux'

const dossiers = [
  { eleve: 'Camille Martin', etablissement: 'Lycée Montesquieu, Bordeaux', statut: 'À compléter' },
  {
    eleve: 'Léa Moreau',
    etablissement: 'Lycée Camille-Jullian, Bordeaux',
    statut: 'En instruction',
  },
  { eleve: 'Yanis Bernard', etablissement: 'Collège Jean-Moulin, Poitiers', statut: 'À compléter' },
  { eleve: 'Inès Dubois', etablissement: 'Lycée Gay-Lussac, Limoges', statut: 'En instruction' },
] as const

type Statut = 'À compléter' | 'En instruction' | 'Validé'

const variante: Record<Statut, 'warning' | 'info' | 'success'> = {
  'À compléter': 'warning',
  'En instruction': 'info',
  Validé: 'success',
}

/** Chronologie d'un cycle (12,3 s), en millisecondes : chaque étape a le temps d'être lue. */
const T = {
  frappe: 800, // la recherche se tape, une lettre toutes les 100 ms
  filtre: 3200, // le filtre « Statut : à compléter » s'ajoute
  ouverture: 4800, // le dossier de Camille Martin s'ouvre
  appui: 6800, // appui sur « Valider le dossier »
  valide: 7200, // le statut passe à « Validé », dans la fiche et dans la liste
  toast: 7700, // notification « Dossier validé »
  sortie: 11500, // la scène s'efface
  fin: 12300, // puis repart de l'état initial
}
const TICK_MS = 100
const FIN_STATIQUE = T.sortie - TICK_MS

/**
 * Horloge de la scène : avance seulement quand la vitrine est visible et
 * l'onglet affiché. Avec « réduire les animations », figée sur l'état final.
 */
function useSceneClock(ref: React.RefObject<HTMLElement | null>, reduced: boolean) {
  const [elapsed, setElapsed] = useState(reduced ? FIN_STATIQUE : 0)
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
      setElapsed(FIN_STATIQUE)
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
 * Léger flottement des deux plans qui suit la souris (quelques pixels), sur
 * un pointeur précis seulement : rien au tactile ni avec « réduire les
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

export function HeroShowcase() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const t = useSceneClock(ref, reduced)
  useParallax(ref, reduced)

  const at = (moment: number) => t >= moment
  const lettres = at(T.frappe)
    ? Math.min(RECHERCHE.length, Math.floor((t - T.frappe) / 100) + 1)
    : 0
  const recherche = RECHERCHE.slice(0, lettres)
  const rechercheFaite = lettres === RECHERCHE.length
  const filtre = at(T.filtre)
  const valide = at(T.valide)

  const statutDe = (eleve: string, statut: Statut): Statut =>
    eleve === 'Camille Martin' && valide ? 'Validé' : statut

  const visible = (dossier: (typeof dossiers)[number]) =>
    (!rechercheFaite || dossier.etablissement.includes(RECHERCHE)) &&
    // Le dossier ouvert reste affiché une fois validé.
    (!filtre || dossier.statut === 'À compléter')

  const nombre = dossiers.filter(visible).length

  return (
    <>
      <p className="sr-only">
        Illustration animée&nbsp;: dans un service fictif de transport scolaire, un gestionnaire
        recherche les dossiers de Bordeaux, filtre ceux à compléter, ouvre le dossier de Camille
        Martin et le valide.
      </p>
      <div
        ref={ref}
        aria-hidden="true"
        {...{ inert: '' }}
        data-sortie={at(T.sortie) || undefined}
        className="hero-art hero-scene pointer-events-none relative mx-auto w-full max-w-xl select-none pb-10"
      >
        {/* Fenêtre principale : dossiers à traiter */}
        <div className="hero-layer-back relative border border-border bg-background elevation-raised">
          <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3">
            <div className="flex items-center gap-2">
              <DSFRKitLogo className="h-7 w-7" />
              <span className="font-bold text-foreground-title">Transport scolaire</span>
            </div>
            <span className="truncate font-mono text-xs text-foreground-muted">
              transport-scolaire.example
            </span>
          </div>
          <div className="scene-body space-y-3 p-4">
            <div className="flex items-baseline justify-between gap-4">
              <p className="m-0 font-bold text-foreground-title">Dossiers à traiter ({nombre})</p>
            </div>
            <Input
              aria-label="Rechercher un dossier"
              type="search"
              value={recherche}
              readOnly
              placeholder="Rechercher une commune"
              icon={<RiSearchLineIcon />}
              tabIndex={-1}
            />
            <div className="h-8">
              <span className="scene-fade inline-flex" data-on={filtre || undefined}>
                <Tag size="sm" dismissible>
                  Statut&nbsp;: à compléter
                </Tag>
              </span>
            </div>
            <ul className="m-0 h-[13.5rem] list-none p-0">
              {dossiers.map((dossier) => {
                const statut = statutDe(dossier.eleve, dossier.statut)
                const choisi = dossier.eleve === 'Camille Martin' && at(T.ouverture)
                return (
                  <li
                    key={dossier.eleve}
                    className="scene-row grid"
                    data-on={visible(dossier) || undefined}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div
                        className="scene-row-inner flex items-center justify-between gap-4 border-b border-border px-2 py-2"
                        data-choisi={choisi || undefined}
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-bold text-foreground">
                            {dossier.eleve}
                          </span>
                          <span className="block truncate text-xs text-foreground-muted">
                            {dossier.etablissement}
                          </span>
                        </span>
                        <span key={statut} className="scene-swap shrink-0">
                          <Badge size="sm" variant={variante[statut]}>
                            {statut}
                          </Badge>
                        </span>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Notification de confirmation, en haut à droite de la fenêtre */}
          <div
            className="scene-toast absolute right-3 top-14 flex items-center gap-2 border-l-4 border-l-success bg-success-background px-3 py-2 text-sm text-foreground elevation-lifted"
            data-on={at(T.toast) || undefined}
          >
            <RiCheckLineIcon className="h-4 w-4 text-success" />
            Dossier validé
          </div>
        </div>

        {/* Plan avant : le dossier ouvert, légèrement décalé sur la fenêtre */}
        <div
          className="hero-layer-front absolute bottom-0 right-0 w-[68%]"
          data-on={at(T.ouverture) || undefined}
        >
          <div className="scene-card border border-border bg-background p-4 elevation-lifted">
            <p className="m-0 font-mono text-xs text-foreground-muted">TS-2026-0142</p>
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="m-0 font-bold text-foreground-title">Camille Martin</p>
              <span key={valide ? 'v' : 'a'} className="scene-swap">
                <Badge size="sm" variant={valide ? 'success' : 'warning'}>
                  {valide ? 'Validé' : 'À compléter'}
                </Badge>
              </span>
            </div>
            <dl className="m-0 mb-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
              <dt className="text-foreground-muted">Trajet</dt>
              <dd className="m-0 truncate text-foreground">Saint-Médard → Bordeaux</dd>
              <dt className="text-foreground-muted">Pièces</dt>
              <dd className="m-0 text-foreground">3 sur 3 reçues</dd>
            </dl>
            <div className="flex justify-end gap-2">
              <Button size="sm" variant="secondary" tabIndex={-1}>
                Demander une pièce
              </Button>
              <span
                className="scene-press inline-flex"
                data-on={(at(T.appui) && !valide) || undefined}
              >
                <Button size="sm" tabIndex={-1} icon={valide ? <RiCheckLineIcon /> : undefined}>
                  {valide ? 'Validé' : 'Valider le dossier'}
                </Button>
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
