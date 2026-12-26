import {
  RiBookOpenLineIcon,
  RiCodeSSlashLineIcon,
  RiEyeLineIcon,
  RiGithubLineIcon,
  RiLightbulbLineIcon,
  RiMegaphoneLineIcon,
  RiRocketLineIcon,
  RiSparklingLineIcon,
  RiWindowLineIcon,
} from '@dsfrkit/icons'
import {
  Box,
  Button,
  Footer,
  FooterBody,
  FooterBottom,
  FooterBrand,
  FooterContent,
  FooterLegalLinks,
  Header,
  HeaderActions,
  HeaderBody,
  HeaderBrand,
  HeaderNav,
  Navigation,
  NavigationItem,
  SkipLinks,
  ThemeToggle,
} from '@dsfrkit/react'
import { useEffect, useRef, useState } from 'react'
import { DSFRKitLogo } from './DSFRKitLogo'

const BASE = import.meta.env.BASE_URL
const isDev = import.meta.env.DEV

export const links = {
  nouveautes: `${BASE}nouveautes/`,
  storybook: isDev ? 'http://localhost:6006' : `${BASE}storybook/`,
  example: isDev ? 'http://localhost:5173' : `${BASE}example/`,
  github: 'https://github.com/ra-nouvelle-aquitaine/dsfrkit',
  npm: 'https://www.npmjs.com/package/@dsfrkit/react',
  changelog:
    'https://github.com/ra-nouvelle-aquitaine/dsfrkit/blob/main/packages/react/CHANGELOG.md',
  dsfr: 'https://www.systeme-de-design.gouv.fr/',
  licence: 'https://github.com/ra-nouvelle-aquitaine/dsfrkit/blob/main/LICENSE.md',
}

/**
 * Bloc-marque neutre, sans Marianne : logo DSFRKit, nom en taille de titre et
 * sous-titre dessous. Tout le bloc est le lien vers l'accueil.
 */
function Brand({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const lg = size === 'lg'
  return (
    <span className="brand flex items-center gap-3 md:gap-4">
      <DSFRKitLogo
        animated
        className={lg ? 'h-16 w-16 md:h-20 md:w-20' : 'h-11 w-11 md:h-14 md:w-14'}
      />
      <span className="flex flex-col">
        <span
          className={
            lg
              ? 'text-h3 font-bold leading-none text-foreground-title md:text-h3-desktop'
              : 'text-h4 font-bold leading-none text-foreground-title md:text-h4-desktop'
          }
        >
          DSFR<span className="text-primary">Kit</span>
        </span>
        <span className="mt-1 hidden text-sm font-normal text-foreground-muted sm:block">
          Composants React conformes au DSFR
        </span>
      </span>
    </span>
  )
}

/**
 * En-tête compact au défilement, sans toucher à la bibliothèque.
 *
 * À partir de `lg`, l'en-tête est collant avec un `top` négatif égal à la
 * hauteur de sa rangée de marque : celle-ci défile normalement et seule la
 * barre de navigation (≈ 56 px) reste en haut. Le logo réduit qui apparaît
 * alors dans cette barre occupe une place réservée dès le départ (retrait
 * gauche du menu) : aucun lien ne bouge. Sous `lg`, l'en-tête entier (marque
 * et bouton du menu) reste collant.
 *
 * Expose aussi `--docs-header-h`, la hauteur réellement collée, pour que les
 * ancres des sections ne passent pas dessous.
 */
function useCompactHeader() {
  const ref = useRef<HTMLElement>(null)
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    const header = ref.current
    if (!header) return
    const brandRow = header.querySelector<HTMLElement>(':scope > div > div')
    const desktop = window.matchMedia('(min-width: 992px)')
    let brandHeight = 0
    let frame = 0

    const measure = () => {
      brandHeight = brandRow?.offsetHeight ?? 0
      const root = document.documentElement.style
      root.setProperty('--docs-brand-h', `${brandHeight}px`)
      root.setProperty(
        '--docs-header-h',
        `${desktop.matches ? header.offsetHeight - brandHeight : header.offsetHeight}px`
      )
      onScroll()
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() =>
        setCompact(desktop.matches && window.scrollY >= brandHeight - 1)
      )
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(header)
    window.addEventListener('scroll', onScroll, { passive: true })
    desktop.addEventListener('change', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      desktop.removeEventListener('change', measure)
      cancelAnimationFrame(frame)
    }
  }, [])

  return { ref, compact }
}

/** Sections du menu principal, dans l'ordre de la page. */
export const sections = [
  {
    id: 'pourquoi',
    label: 'Pourquoi DSFRKit',
    icon: <RiLightbulbLineIcon className="nav-icon" data-geste="lueur" />,
  },
  {
    id: 'votre-code',
    label: 'Votre code',
    icon: <RiCodeSSlashLineIcon className="nav-icon" data-geste="ouvre" />,
  },
  {
    id: 'demarrer',
    label: 'Démarrer',
    icon: <RiRocketLineIcon className="nav-icon" data-geste="decolle" />,
  },
  {
    id: 'ia',
    label: 'Avec une IA',
    icon: <RiSparklingLineIcon className="nav-icon" data-geste="scintille" />,
  },
  {
    id: 'apercu',
    label: 'Aperçu',
    icon: <RiEyeLineIcon className="nav-icon" data-geste="cligne" />,
  },
  {
    id: 'exemples',
    label: 'Exemples',
    icon: <RiWindowLineIcon className="nav-icon" data-geste="leve" />,
  },
]

interface SiteHeaderProps {
  page: 'accueil' | 'nouveautes'
  /** Section de l'accueil en cours de lecture. */
  active?: string | null
}

/** Liens d'évitement et en-tête, communs aux pages du site. */
export function SiteHeader({ page, active }: SiteHeaderProps) {
  const { ref, compact } = useCompactHeader()

  // Le contenu est rendu après le chargement : l'ancre de l'adresse n'existait pas
  // encore quand le navigateur l'a cherchée. Un rechargement ou un retour garde, lui,
  // la position de lecture que le navigateur rétablit.
  useEffect(() => {
    const [visit] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
    if (visit && visit.type !== 'navigate') return
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <>
      <SkipLinks />

      {/* En-tête collant et compact au défilement, sous les superpositions (z-50). */}
      <Header
        ref={ref}
        data-compact={compact || undefined}
        className="docs-header sticky top-0 z-40 lg:top-[calc(-1*var(--docs-brand-h,0px))]"
      >
        <HeaderBody>
          <HeaderBrand logo={<Brand />} href={BASE} />
          {/* Accès rapides : sous lg, le bouton de thème passe dans le menu burger */}
          <HeaderActions className="hidden lg:flex">
            <Button asChild variant="tertiary" size="sm" icon={<RiBookOpenLineIcon />}>
              <a href={links.storybook}>Storybook</a>
            </Button>
            <Button asChild variant="tertiary" size="sm" icon={<RiGithubLineIcon />}>
              <a href={links.github}>GitHub</a>
            </Button>
            <ThemeToggle iconOnly variant="tertiary" size="sm" />
          </HeaderActions>
          <HeaderNav>
            {/* Retrait gauche à partir de lg : place réservée au logo réduit. */}
            <Navigation aria-label="Menu principal" className="lg:pl-16">
              {sections.map((section) => (
                <NavigationItem
                  key={section.id}
                  icon={section.icon}
                  href={page === 'accueil' ? `#${section.id}` : `${BASE}#${section.id}`}
                  isActive={active === section.id}
                  // Ancre de la même page : « location » plutôt que « page ».
                  aria-current={active === section.id ? 'location' : undefined}
                >
                  {section.label}
                </NavigationItem>
              ))}
              <NavigationItem
                href={links.nouveautes}
                icon={<RiMegaphoneLineIcon className="nav-icon" data-geste="annonce" />}
                isActive={page === 'nouveautes'}
              >
                Nouveautés
              </NavigationItem>
            </Navigation>
            <Box className="flex flex-wrap gap-4 border-t border-border py-4 lg:hidden">
              <Button asChild variant="tertiary" size="sm" icon={<RiBookOpenLineIcon />}>
                <a href={links.storybook}>Storybook</a>
              </Button>
              <ThemeToggle variant="tertiary" size="sm" />
              <Button asChild variant="tertiary" size="sm" icon={<RiGithubLineIcon />}>
                <a href={links.github}>GitHub</a>
              </Button>
            </Box>
          </HeaderNav>
        </HeaderBody>
        {/* Logo réduit de la barre compacte, posé dans la place réservée du menu. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[var(--docs-header-h)] lg:block">
          <div className="fr-container flex h-full items-center">
            <button
              type="button"
              onClick={() => {
                window.scrollTo({ top: 0 })
                document.getElementById('main-content')?.focus({ preventScroll: true })
              }}
              tabIndex={compact ? 0 : -1}
              aria-hidden={!compact}
              className="docs-mini-logo brand pointer-events-auto -ml-1 p-1"
            >
              <DSFRKitLogo animated className="h-10 w-10" />
              <span className="sr-only">DSFRKit, revenir en haut de la page</span>
            </button>
          </div>
        </div>
      </Header>
    </>
  )
}

/** Pied de page, commun aux pages du site. */
export function SiteFooter() {
  return (
    <Footer>
      <FooterBody>
        <FooterBrand
          logo={<Brand size="lg" />}
          href={BASE}
          linkTitle="Retour à l’accueil du site - DSFRKit"
        />
        <FooterContent
          description="DSFRKit est une bibliothèque libre de composants React accessibles et conformes au Système de Design de l’État, éditée par la DSI de la Région académique Nouvelle-Aquitaine."
          links={[
            { label: 'systeme-de-design.gouv.fr', href: links.dsfr, external: true },
            { label: 'github.com', href: links.github, external: true },
            { label: 'npmjs.com', href: links.npm, external: true },
          ]}
        />
      </FooterBody>
      <FooterBottom
        copyright={
          <p className="m-0">
            Sauf mention explicite de propriété intellectuelle détenue par des tiers, les contenus
            de ce site et le code de DSFRKit sont proposés sous{' '}
            <a
              href={links.licence}
              target="_blank"
              rel="noopener external"
              title="Licence etalab-2.0 - nouvelle fenêtre"
            >
              licence etalab-2.0
            </a>
          </p>
        }
      >
        <FooterLegalLinks>
          <a href={`${links.github}/issues`}>Accessibilité&nbsp;: non conforme</a>
          <a href={links.nouveautes}>Nouveautés</a>
          <a href={`${BASE}llms.txt`}>llms.txt</a>
        </FooterLegalLinks>
      </FooterBottom>
    </Footer>
  )
}
