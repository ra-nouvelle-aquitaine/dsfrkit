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
  Heading,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Text,
  ThemeProvider,
  Tile,
  TileGrid,
  Toaster,
} from '@dsfrkit/react'
import { useEffect, useState } from 'react'
import { AiSection } from './components/AiSection'
import { ComponentPreview } from './components/ComponentPreview'
import { HeroShowcase } from './components/HeroShowcase'
import { IconLink } from './components/IconLink'
import { CountUp, useScrollReveal } from './components/motion'
import { links, SiteFooter, SiteHeader, sections } from './components/SiteLayout'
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
  const active = useActiveSection()

  return (
    <Box className="docs-site flex min-h-screen flex-col">
      <SiteHeader page="accueil" active={active} />

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {/* Bandeau d'introduction : promesse, actions, et une vraie interface DSFRKit */}
        <section className="overflow-hidden bg-background-alt-blue-france">
          <Container className="grid items-center gap-12 py-10 lg:grid-cols-12 lg:py-12">
            <Box className="lg:col-span-6">
              <Box className="hero-in mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                <Badge variant="info" noIcon>
                  Version {VERSION} · DSFR {__DSFR_VERSION__}
                </Badge>
                <IconLink href={links.nouveautes} iconEnd={<RiArrowRightLineIcon />}>
                  Voir les nouveautés
                </IconLink>
              </Box>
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

      <SiteFooter />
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
