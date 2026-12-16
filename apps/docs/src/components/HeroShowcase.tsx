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
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { DSFRKitLogo } from './DSFRKitLogo'

/*
 * Vitrine du bandeau d'accueil : la fenêtre du service fictif de transport
 * scolaire (indicateurs, dossiers, tiroir du dossier ouvert) et un
 * « inspecteur » qui suit le composant en action. Un cadre au trait de focus
 * DSFR l'entoure et la barre du bas affiche son code : le courriel se corrige,
 * le parcours avance, le dossier est validé.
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

const TICK_MS = 100
/**
 * Horloge de la scène : avance seulement quand la vitrine est visible, l'onglet
 * affiché et la scène pas en pause (survol). Avec « réduire les animations »,
 * figée sur l'état final.
 */
function useSceneClock(
  ref: React.RefObject<HTMLElement | null>,
  reduced: boolean,
  paused: boolean
) {
  const [elapsed, setElapsed] = useState(reduced ? S_FINAL : 0)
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
      setElapsed(S_FINAL)
      return
    }
    if (!visible || !pageVisible || paused) return
    const timer = window.setInterval(
      () => setElapsed((current) => (current + TICK_MS) % S.fin),
      TICK_MS
    )
    return () => window.clearInterval(timer)
  }, [reduced, visible, pageVisible, paused])

  return [elapsed, setElapsed] as const
}

function Indicateur({
  cible,
  valeur,
  libelle,
  tendance,
  hausse,
}: {
  cible: Cible
  valeur: number
  libelle: string
  tendance: string
  hausse: boolean
}) {
  return (
    <div data-cible={cible} className="min-w-0 border border-border bg-background px-3 py-2">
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

/** Chronologie d'un cycle (14 s), en millisecondes : chaque étape a le temps d'être lue. */
const S = {
  frappe: 1200, // le courriel se complète (fini vers 2,1 s)
  etape: 2800, // coordonnées vérifiées : le parcours passe à « Décision »
  appui: 4300, // appui sur « Valider le dossier »
  valide: 4700, // le dossier passe à « Validé »
  retour: 5200, // l'inspecteur passe au badge du dossier validé
  sortie: 12600, // l'inspecteur s'efface avant la nouvelle boucle
  fin: 14000,
}
/** État figé, complet, pour « réduire les animations ». */
const S_FINAL = S.retour + 400

function useScenario(t: number) {
  const at = (moment: number) => t >= moment
  const lettres = at(S.frappe)
    ? Math.min(COURRIEL.length, COURRIEL_DEBUT.length + Math.floor((t - S.frappe) / 90))
    : COURRIEL_DEBUT.length
  const valide = at(S.valide)
  const etape = at(S.etape) ? 3 : 2
  const etapes: StepperStep[] = [
    { title: 'Pièces justificatives', variant: 'success' },
    { title: 'Coordonnées du responsable', variant: 'success' },
    { title: 'Décision', variant: 'success' },
  ]
  return {
    courriel: COURRIEL.slice(0, lettres),
    courrielOk: lettres === COURRIEL.length,
    etape,
    etapes,
    appui: at(S.appui) && !valide,
    valide,
  }
}

type Scenario = ReturnType<typeof useScenario>

/**
 * Composants que l'inspecteur sait désigner : ceux de la boucle et ceux qu'on
 * survole. Chaque élément porte `data-cible` ; `data-cadre` précise, au besoin,
 * la partie à encadrer (le badge d'une ligne de la liste).
 */
type Cible =
  | 'input'
  | 'stepper'
  | 'button'
  | 'badge'
  | 'tag'
  | 'recus'
  | 'atraiter'
  | 'valides'
  | `ligne-${number}`

/** Code affiché dans la barre de l'inspecteur : nom, props utiles (réelles) et contenu. */
function codeDe(cible: Cible, sc: Scenario): { nom: string; props: string; enfant?: string } {
  const statutLigne = (index: number): Statut =>
    index === 0 && sc.valide ? 'Validé' : dossiers[index].statut
  if (cible.startsWith('ligne-')) {
    const statut = statutLigne(Number(cible.slice(6)))
    return { nom: 'Badge', props: `variant="${variante[statut]}"`, enfant: statut }
  }
  switch (cible) {
    case 'input':
      return {
        nom: 'Input',
        props: sc.courrielOk
          ? 'type="email" success="Adresse valide"'
          : 'type="email" error="Nom de domaine manquant"',
      }
    case 'stepper':
      return {
        nom: 'Stepper',
        props: `steps={etapes} currentStep={${sc.etape}}${sc.valide ? ' currentStepVariant="success"' : ' animated'}`,
      }
    case 'button':
      return sc.valide
        ? { nom: 'Button', props: 'icon={<RiCheckLineIcon />}', enfant: 'Dossier validé' }
        : { nom: 'Button', props: 'onClick={valider}', enfant: 'Valider le dossier' }
    case 'badge':
      return sc.valide
        ? { nom: 'Badge', props: 'variant="success"', enfant: 'Validé' }
        : { nom: 'Badge', props: 'variant="warning"', enfant: 'À compléter' }
    case 'tag':
      return { nom: 'Tag', props: 'dismissible', enfant: 'Rentrée 2026' }
    default:
      // Les indicateurs ne sont pas un composant : une boîte stylée avec les jetons Tailwind.
      return { nom: 'div', props: 'className="border bg-background px-3 py-2"' }
  }
}

/** Fenêtre du service ; chaque composant désignable porte `data-cible`. */
function FenetreService({ sc, barre }: { sc: Scenario; barre: React.ReactNode }) {
  return (
    <div className="border border-border bg-background elevation-raised">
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
        <Indicateur
          cible="recus"
          valeur={128}
          libelle="Dossiers reçus"
          tendance="12 cette semaine"
          hausse
        />
        <Indicateur
          cible="atraiter"
          valeur={sc.valide ? 22 : 23}
          libelle="À traiter"
          tendance="3 depuis lundi"
          hausse={false}
        />
        <Indicateur
          cible="valides"
          valeur={sc.valide ? 97 : 96}
          libelle="Validés"
          tendance="75 %"
          hausse
        />
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_44%]">
        <div className="min-w-0 p-3">
          <div className="mb-2 flex items-center justify-between gap-3">
            <span className="text-sm font-bold text-foreground-title">Dossiers</span>
            <div data-cible="tag" className="inline-flex">
              <Tag size="sm" dismissible>
                Rentrée 2026
              </Tag>
            </div>
          </div>
          <ul className="m-0 list-none p-0">
            {dossiers.map((dossier, index) => {
              const statut: Statut = index === 0 && sc.valide ? 'Validé' : dossier.statut
              return (
                <li
                  key={dossier.eleve}
                  data-cible={`ligne-${index}`}
                  className={`hero-ligne flex items-center justify-between gap-3 border-b border-border px-2 py-2 ${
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
                  <span key={statut} data-cadre className="scene-swap shrink-0">
                    <Badge size="sm" variant={variante[statut]} noIcon>
                      {statut}
                    </Badge>
                  </span>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="flex min-w-0 flex-col gap-3.5 border-l border-border bg-background p-3 shadow-[-6px_0_12px_-8px_rgba(0,0,18,0.25)]">
          <div>
            <span className="block font-mono text-[0.6875rem] text-foreground-muted">
              TS-2026-0142
            </span>
            <span className="mb-1 block truncate text-sm font-bold text-foreground-title">
              Camille Martin
            </span>
            <div data-cible="badge" className="inline-flex">
              <span key={sc.valide ? 'v' : 'a'} className="scene-swap">
                <Badge size="sm" variant={sc.valide ? 'success' : 'warning'} noIcon>
                  {sc.valide ? 'Validé' : 'À compléter'}
                </Badge>
              </span>
            </div>
          </div>
          <div data-cible="stepper">
            <Stepper
              steps={sc.etapes}
              currentStep={sc.etape}
              currentStepVariant={sc.valide ? 'success' : 'primary'}
              titleAs="p"
              animated={!sc.valide}
              className="hero-stepper"
            />
          </div>
          <div data-cible="input" className="hero-input">
            <Input
              label="Courriel du responsable"
              type="email"
              value={sc.courriel}
              readOnly
              tabIndex={-1}
              error={sc.courrielOk ? undefined : 'Nom de domaine manquant'}
              success={sc.courrielOk ? 'Adresse valide' : undefined}
            />
          </div>
          <div data-cible="button" className="scene-press flex" data-on={sc.appui || undefined}>
            <Button
              size="sm"
              fullWidth
              tabIndex={-1}
              icon={sc.valide ? <RiCheckLineIcon /> : undefined}
            >
              {sc.valide ? 'Dossier validé' : 'Valider le dossier'}
            </Button>
          </div>
        </div>
      </div>

      {barre}
    </div>
  )
}

/** Parcours de l'inspecteur pendant la boucle : à chaque moment, le composant désigné. */
const planInspecteur: { debut: number; cible: Cible }[] = [
  { debut: 0, cible: 'input' },
  { debut: S.etape, cible: 'stepper' },
  { debut: S.appui - 400, cible: 'button' },
  { debut: S.retour, cible: 'badge' },
  { debut: 9000, cible: 'tag' },
]

/** Délai avant la reprise de la boucle quand le pointeur quitte la fenêtre. */
const REPRISE_MS = 1200

const survolPrecis = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

export function HeroShowcase() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  // Survol : composant désigné par le pointeur, qui met la boucle en pause.
  const [survol, setSurvol] = useState<Cible | null>(null)
  // Rejeu : un clic sur « Valider » rejoue l'action même pendant la pause.
  const [rejeu, setRejeu] = useState(false)
  const [t, setT] = useSceneClock(ref, reduced, survol !== null && !rejeu)
  const sc = useScenario(t)
  const reprise = useRef<number>()

  const auto = [...planInspecteur].reverse().find((e) => t >= e.debut) ?? planInspecteur[0]
  const cible: Cible = survol ?? auto.cible
  const visible = survol !== null || reduced || t < S.sortie
  const code = codeDe(cible, sc)
  const [cadre, setCadre] = useState<{ x: number; y: number; l: number; h: number } | null>(null)

  useEffect(() => {
    if (rejeu && t >= S_FINAL) setRejeu(false)
  }, [rejeu, t])
  useEffect(() => () => window.clearTimeout(reprise.current), [])

  // Mesure la cible, à l'échelle réelle de la scène (qui peut être en train d'apparaître).
  // Aucun élément de la scène ne doit recevoir le focus : elle est masquée aux aides techniques.
  // biome-ignore lint/correctness/useExhaustiveDependencies: on remesure à chaque pas de l'horloge.
  useLayoutEffect(() => {
    const scene = ref.current
    if (!scene) return
    for (const el of scene.querySelectorAll<HTMLElement>('a, button, input, [tabindex]')) {
      if (el.tabIndex !== -1) el.tabIndex = -1
    }
    const zone = scene.querySelector(`[data-cible="${cible}"]`)
    const el = zone?.querySelector('[data-cadre]') ?? zone
    if (!el) return
    const s = scene.getBoundingClientRect()
    const r = el.getBoundingClientRect()
    const k = scene.offsetWidth / s.width || 1
    const suivant = {
      x: Math.round((r.left - s.left) * k),
      y: Math.round((r.top - s.top) * k),
      l: Math.round(r.width * k),
      h: Math.round(r.height * k),
    }
    setCadre((c) =>
      c && c.x === suivant.x && c.y === suivant.y && c.l === suivant.l && c.h === suivant.h
        ? c
        : suivant
    )
  }, [t, cible])

  const onPointerOver = (event: React.PointerEvent) => {
    if (event.pointerType !== 'mouse' || !survolPrecis()) return
    window.clearTimeout(reprise.current)
    const zone = (event.target as Element).closest<HTMLElement>('[data-cible]')
    if (zone) setSurvol(zone.dataset.cible as Cible)
  }
  const onPointerLeave = () => {
    window.clearTimeout(reprise.current)
    reprise.current = window.setTimeout(() => setSurvol(null), REPRISE_MS)
  }
  // Aucun clic n'a d'effet (ni focus, ni suppression du tag), sauf « Valider » qui rejoue l'action.
  const onClickCapture = (event: React.MouseEvent) => {
    event.preventDefault()
    event.stopPropagation()
    if (reduced) return
    if ((event.target as Element).closest('[data-cible="button"]')) {
      setT(S.appui)
      setRejeu(true)
    }
  }

  return (
    <>
      <p className="sr-only">
        Illustration animée d’un service fictif de transport scolaire construit avec DSFRKit&nbsp;:
        indicateurs, liste de dossiers et dossier ouvert dont le courriel est corrigé, le parcours
        avance, puis le dossier est validé. Un repère désigne à tour de rôle les composants utilisés
        et affiche leur code.
      </p>
      {/* Scène décorative : masquée aux aides techniques, sans élément focalisable. */}
      <div
        ref={ref}
        aria-hidden="true"
        onPointerOver={onPointerOver}
        onPointerLeave={onPointerLeave}
        onMouseDownCapture={(event) => event.preventDefault()}
        onClickCapture={onClickCapture}
        className="hero-art hero-scene relative mx-auto w-full max-w-2xl select-none"
      >
        <FenetreService
          sc={sc}
          barre={
            <div className="flex h-9 items-center justify-between gap-4 bg-primary px-4 font-mono text-xs text-primary-foreground">
              <span
                key={`${cible}-${code.props}`}
                className="inspecteur-code truncate"
                data-off={!visible || undefined}
              >
                <b>{`<${code.nom}`}</b> <span className="opacity-80">{code.props}</span>
                {code.enfant ? (
                  <>
                    <b>&gt;</b>
                    {code.enfant}
                    <b>{`</${code.nom}>`}</b>
                  </>
                ) : (
                  <b> /&gt;</b>
                )}
              </span>
              <span className="shrink-0 opacity-80">@dsfrkit/react</span>
            </div>
          }
        />
        {cadre && (
          <div
            className="inspecteur pointer-events-none absolute left-0 top-0"
            data-off={!visible || undefined}
            style={{
              transform: `translate(${cadre.x - 4}px, ${cadre.y - 4}px)`,
              width: cadre.l + 8,
              height: cadre.h + 8,
            }}
          />
        )}
      </div>
    </>
  )
}
