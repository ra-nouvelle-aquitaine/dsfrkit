import {
  RiArrowRightLineIcon,
  RiBookOpenLineIcon,
  RiGithubLineIcon,
  RiNpmjsLineIcon,
  RiRouteLineIcon,
  RiTerminalBoxLineIcon,
  RiWindowLineIcon,
} from '@dsfrkit/icons'
import {
  Artwork,
  Badge,
  Box,
  Button,
  Callout,
  Container,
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
  Heading,
  Navigation,
  NavigationItem,
  SkipLinks,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Text,
  ThemeProvider,
  ThemeToggle,
  Tile,
  TileGrid,
  Toaster,
} from '@dsfrkit/react'
import { useEffect, useRef, useState } from 'react'
import { AiSection } from './components/AiSection'
import { ComponentPreview } from './components/ComponentPreview'
import { DSFRKitLogo } from './components/DSFRKitLogo'
import { HeroShowcase } from './components/HeroShowcase'
import { IconLink } from './components/IconLink'
import { CountUp, useScrollReveal } from './components/motion'
import { VotreCode } from './components/VotreCode'
import { InstallationGuide, NpmGuide, RoutingGuide } from './Guides'

/** Version publiée de @dsfrkit/react, lue à la compilation (voir vite.config.ts). */
declare const __DSFRKIT_VERSION__: string
/** Nombre de fiches `llms/<module>.md`, compté à la compilation. */
declare const __DSFRKIT_MODULES__: number
declare const __DSFRKIT_ICONS__: number
/** Version du DSFR suivie par la bibliothèque, lue à la compilation. */
declare const __DSFR_VERSION__: string

const VERSION = __DSFRKIT_VERSION__
const BASE = import.meta.env.BASE_URL
const isDev = import.meta.env.DEV

const links = {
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

const atouts = [
  {
    title: 'Accessible dès la conception',
    description:
      'Primitives Radix UI : clavier, focus et motifs WAI-ARIA, pour viser le RGAA 4.1 et le niveau AA du WCAG 2.1.',
    picto: 'accessibility/accessibility',
  },
  {
    title: `Conforme au DSFR ${__DSFR_VERSION__}`,
    description:
      'Couleurs, typographie Marianne, espacements et composants officiels : en-tête, pied de page, formulaires, tableaux.',
    picto: 'buildings/city-hall',
  },
  {
    title: 'Tailwind CSS et tokens',
    description:
      'Le preset @dsfrkit/config expose les variables du DSFR en classes sémantiques qui suivent le thème.',
    picto: 'digital/coding',
  },
  {
    title: 'Thème sombre natif',
    description:
      'ThemeProvider bascule entre clair, sombre et préférence du système, sans une ligne de CSS en plus.',
    picto: 'environment/moon',
  },
  {
    title: 'Deux façons de l’adopter',
    description:
      'Le paquet npm @dsfrkit/react, ou la CLI qui copie le code des composants dans votre projet.',
    picto: 'document/document-download',
  },
  {
    title: 'Prêt pour les assistants IA',
    description:
      'Un fichier llms.txt et une fiche par composant, générés depuis le code, pour que l’assistant écrive des écrans conformes.',
    picto: 'digital/innovation',
  },
].map((atout) => ({ ...atout, description: atout.description.replace(/ ([:;!?])/g, ' $1') }))

/** Chiffres clés de « Pourquoi DSFRKit », animés à leur arrivée à l'écran. */
const chiffres = [
  { value: __DSFRKIT_MODULES__, label: 'composants prêts à l’emploi, chacun documenté' },
  { value: 102, label: `pictogrammes officiels du DSFR ${__DSFR_VERSION__}` },
  { value: __DSFRKIT_ICONS__, label: 'icônes Remix, la famille d’icônes du DSFR' },
].filter((chiffre) => chiffre.value > 0)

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
const sections = [
  { id: 'pourquoi', label: 'Pourquoi DSFRKit' },
  { id: 'votre-code', label: 'Votre code' },
  { id: 'demarrer', label: 'Démarrer' },
  { id: 'ia', label: 'Avec une IA' },
  { id: 'apercu', label: 'Aperçu' },
  { id: 'exemples', label: 'Exemples' },
]

/**
 * Suivi de défilement : la section active est la dernière dont le haut a
 * passé une ligne située juste sous l'en-tête collant (un tiers de la fenêtre).
 * Aucune dans le bandeau d'accueil, la dernière en bas de page. Recalculé au
 * défilement (une fois par image), au redimensionnement et au changement
 * d'ancre.
 */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    let frame = 0
    const compute = () => {
      const headerH =
        Number.parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue('--docs-header-h')
        ) || 0
      const line = headerH + window.innerHeight * 0.33
      let current: string | null = null
      for (const { id } of sections) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      if (atBottom && current) current = sections[sections.length - 1].id
      setActive(current)
    }
    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(compute)
    }
    compute()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('hashchange', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('hashchange', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  return active
}

function AppContent() {
  useScrollReveal()
  const { ref: headerRef, compact } = useCompactHeader()
  const active = useActiveSection()

  return (
    <Box className="docs-site flex min-h-screen flex-col">
      <SkipLinks />

      {/* En-tête collant et compact au défilement, sous les superpositions (z-50). */}
      <Header
        ref={headerRef}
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
                  href={`#${section.id}`}
                  isActive={active === section.id}
                  // Ancre de la même page : « location » plutôt que le « page » posé par isActive.
                  aria-current={active === section.id ? 'location' : undefined}
                >
                  {section.label}
                </NavigationItem>
              ))}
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

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {/* Bandeau d'introduction : promesse, actions, et une vraie interface DSFRKit */}
        <section className="overflow-hidden bg-background-alt-blue-france">
          <Container className="grid items-center gap-12 py-10 lg:grid-cols-12 lg:py-12">
            <Box className="lg:col-span-6">
              <Badge variant="info" noIcon className="hero-in mb-6">
                Version {VERSION} · DSFR {__DSFR_VERSION__}
              </Badge>
              <Heading
                as="h1"
                className="hero-in mb-6 text-4xl leading-tight md:text-5xl md:leading-tight"
              >
                Le DSFR, moderne et prêt à l’emploi pour React
              </Heading>
              <Text size="5" className="hero-in mb-10">
                Des composants accessibles et fidèles au Système de Design de l’État, dont le code
                vous appartient&nbsp;: copiés dans votre projet à la manière de shadcn/ui,
                personnalisables avec Tailwind CSS.
              </Text>
              <Box className="hero-in mb-8 flex flex-col gap-4 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  icon={<RiArrowRightLineIcon />}
                  iconPosition="end"
                  className="nudge-x"
                >
                  <a href="#demarrer">Commencer</a>
                </Button>
                <Button asChild size="lg" variant="secondary" icon={<RiBookOpenLineIcon />}>
                  <a href={links.storybook}>Explorer les composants</a>
                </Button>
              </Box>
              <ul className="hero-in m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0">
                <li>
                  <IconLink href={links.example} icon={<RiWindowLineIcon />}>
                    Site d’exemple
                  </IconLink>
                </li>
                <li>
                  <IconLink href={links.github} icon={<RiGithubLineIcon />}>
                    Code source sur GitHub
                  </IconLink>
                </li>
                <li>
                  <IconLink href={links.npm} icon={<RiNpmjsLineIcon />}>
                    Paquet npm
                  </IconLink>
                </li>
              </ul>
            </Box>
            <Box className="hidden md:block lg:col-span-6">
              <HeroShowcase />
            </Box>
          </Container>
        </section>

        {/* Pourquoi DSFRKit */}
        <section id="pourquoi" aria-labelledby="pourquoi-titre" className="py-12 md:py-16">
          <Container>
            <Heading as="h2" id="pourquoi-titre">
              Pourquoi DSFRKit&nbsp;?
            </Heading>
            <Text size="4" className="mb-8 max-w-3xl">
              Un socle commun pour construire vite des services publics cohérents, sans réécrire le
              DSFR composant par composant.
            </Text>
            <dl
              data-reveal
              className="m-0 mb-10 grid gap-6 border-y border-border py-6 sm:grid-cols-3"
            >
              {chiffres.map((chiffre) => (
                <div
                  key={chiffre.label}
                  data-reveal-item
                  className="flex flex-col-reverse justify-end"
                >
                  <dt className="text-foreground-muted">{chiffre.label}</dt>
                  <dd className="m-0 text-h2 font-bold text-primary md:text-h2-desktop">
                    <CountUp value={chiffre.value} />
                  </dd>
                </div>
              ))}
            </dl>
            <TileGrid columns={3} data-reveal>
              {atouts.map((atout) => (
                <div key={atout.title} data-reveal-item className="flex">
                  <Tile
                    className="w-full"
                    title={atout.title}
                    description={atout.description}
                    icon={<Artwork name={atout.picto} size={80} />}
                  />
                </div>
              ))}
            </TileGrid>
          </Container>
        </section>

        {/* Votre code, pas une boîte noire : l'approche à la shadcn/ui et Tailwind */}
        <section
          id="votre-code"
          aria-labelledby="code-titre"
          className="bg-background-alt py-12 md:py-16"
        >
          <Container>
            <VotreCode />
          </Container>
        </section>

        {/* Démarrer */}
        <section id="demarrer" aria-labelledby="demarrer-titre" className="py-12 md:py-16">
          <Container>
            <Heading as="h2" id="demarrer-titre">
              Démarrer avec DSFRKit
            </Heading>
            <Text size="4" className="mb-8 max-w-3xl">
              Copiez les composants dans votre projet avec la CLI, ou installez le paquet npm.
            </Text>
            <Tabs defaultValue="installation" data-reveal>
              <TabsList aria-label="Guides de démarrage">
                <TabsTrigger value="installation" className="gap-2">
                  <RiTerminalBoxLineIcon aria-hidden="true" className="h-4 w-4 shrink-0" />
                  Installation et mise en route
                </TabsTrigger>
                <TabsTrigger value="npm" className="gap-2">
                  <RiNpmjsLineIcon aria-hidden="true" className="h-4 w-4 shrink-0" />
                  Paquet npm seul
                </TabsTrigger>
                <TabsTrigger value="routing" className="gap-2">
                  <RiRouteLineIcon aria-hidden="true" className="h-4 w-4 shrink-0" />
                  Routage et liens
                </TabsTrigger>
              </TabsList>
              <TabsContent value="installation" className="bg-background md:p-8">
                <InstallationGuide />
              </TabsContent>
              <TabsContent value="npm" className="bg-background md:p-8">
                <NpmGuide />
              </TabsContent>
              <TabsContent value="routing" className="bg-background md:p-8">
                <RoutingGuide />
              </TabsContent>
            </Tabs>
          </Container>
        </section>

        {/* Construire avec une IA */}
        <section id="ia" aria-labelledby="ia-titre" className="bg-background-alt py-12 md:py-16">
          <Container>
            <div data-reveal>
              <AiSection />
            </div>
          </Container>
        </section>

        {/* Aperçu des composants */}
        <section id="apercu" aria-labelledby="apercu-titre" className="py-12 md:py-16">
          <Container>
            <Box className="mb-4 flex flex-wrap items-baseline justify-between gap-4">
              <Heading as="h2" id="apercu-titre" className="mb-0">
                Aperçu des composants
              </Heading>
              <IconLink href={links.storybook} iconEnd={<RiArrowRightLineIcon />}>
                Tous les composants dans Storybook
              </IconLink>
            </Box>
            <Text size="4" className="mb-8 max-w-3xl">
              Un service fictif de transport scolaire, assemblé uniquement avec des composants
              DSFRKit, et qui fonctionne&nbsp;: tiroirs, modale, filtres, notifications, formulaire
              validé.
            </Text>
            <Box data-reveal>
              <ComponentPreview />
            </Box>
          </Container>
        </section>

        {/* Exemples */}
        <section
          id="exemples"
          aria-labelledby="exemples-titre"
          className="bg-background-alt py-12 md:py-16"
        >
          <Container>
            <Heading as="h2" id="exemples-titre">
              Voir DSFRKit en situation
            </Heading>
            <Text size="4" className="mb-8 max-w-3xl">
              Le site d’exemple montre deux gabarits complets, à copier comme point de départ.
            </Text>
            <TileGrid columns={3} data-reveal>
              <div data-reveal-item className="flex">
                <div className="lift flex w-full">
                  <Tile
                    className="w-full"
                    title="Site vitrine"
                    description="Portail public : en-tête avec méga-menu, tuiles, actualités, lettre d’information et pied de page."
                    href={links.example}
                    icon={<Artwork name="digital/internet" size={80} />}
                  />
                </div>
              </div>
              <div data-reveal-item className="flex">
                <div className="lift flex w-full">
                  <Tile
                    className="w-full"
                    title="Tableau de bord métier"
                    description="Application de gestion : menu latéral, indicateurs, tableau filtrable, modales et tiroirs."
                    href={links.example}
                    icon={<Artwork name="digital/data-visualization" size={80} />}
                  />
                </div>
              </div>
              <div data-reveal-item className="flex">
                <div className="lift flex w-full">
                  <Tile
                    className="w-full"
                    title="Catalogue Storybook"
                    description="Chaque composant, ses variantes et ses props, avec la documentation d’accessibilité."
                    href={links.storybook}
                    icon={<Artwork name="leisure/book" size={80} />}
                  />
                </div>
              </div>
            </TileGrid>
            <Callout
              className="mt-12"
              title="Une question, un composant manquant&nbsp;?"
              titleMarkup="h3"
              action={
                <Button
                  asChild
                  variant="secondary"
                  icon={<RiArrowRightLineIcon />}
                  iconPosition="end"
                  className="nudge-x"
                >
                  <a href={`${links.github}/issues`}>Ouvrir un ticket sur GitHub</a>
                </Button>
              }
            >
              DSFRKit est un logiciel libre&nbsp;: les retours et les contributions des équipes
              publiques sont les bienvenus.
            </Callout>
          </Container>
        </section>
      </main>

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
            <a href={links.changelog}>Notes de version</a>
            <a href={`${BASE}llms.txt`}>llms.txt</a>
          </FooterLegalLinks>
        </FooterBottom>
      </Footer>
    </Box>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
      {/* Notifications de l'aperçu interactif (toast) */}
      <Toaster />
    </ThemeProvider>
  )
}

export default App
