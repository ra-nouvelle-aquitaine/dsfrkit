import {
  RiAlertLineIcon,
  RiArrowLeftLineIcon,
  RiAttachmentLineIcon,
  RiBookOpenLineIcon,
  RiBusLineIcon,
  RiComputerLineIcon,
  RiDashboardLineIcon,
  RiFileAddLineIcon,
  RiFileListLineIcon,
  RiInboxLineIcon,
  RiLogoutBoxRLineIcon,
  RiSearchLineIcon,
  RiUserSettingsLineIcon,
} from '@dsfrkit/icons'
import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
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
  Heading,
  Kbd,
  Logo,
  Navigation,
  NavigationItem,
  NavigationSection,
  Progress,
  SkipLinks,
  Text,
  toast,
  useTheme,
} from '@dsfrkit/react'
import { type ReactNode, useState } from 'react'
import { CommandPalette } from '../components/CommandPalette'
import { NotificationsPopover } from '../components/NotificationsPopover'
import { type Crumb, PageBreadcrumb } from '../components/PageBreadcrumb'
import { AUJOURD_HUI, aideLabel, isClosed, useDemandes } from '../lib/demandes'
import { routeDesFiltres } from '../lib/filtres'
import { formatDayMonth, plural } from '../lib/format'
import { to } from '../lib/router'
import { CAMPAGNE, currentAgent, SERVICE } from '../lib/service'
import { estEnRetard, joursEntre } from '../lib/suivi'
import { cn } from '../lib/utils'

/**
 * Gabarit de l'application de gestion : en-tête DSFR avec recherche rapide,
 * notifications et compte ; menu latéral avec ses compteurs ; fil d'Ariane, titre
 * unique (h1) et actions de l'écran ; pied de page allégé. L'écran prend toute la
 * largeur : une application de travail, pas une page éditoriale.
 */
export function GestionLayout({
  route,
  title,
  description,
  breadcrumb,
  actions,
  surface = 'default',
  children,
}: {
  route: string
  title: ReactNode
  description?: ReactNode
  /** Du plus général au plus précis ; le dernier est l'écran courant. Absent à l'accueil. */
  breadcrumb?: Crumb[]
  /** Actions de l'écran : un seul bouton principal, les autres en secondaire. */
  actions?: ReactNode
  /** `alt` : fond gris en clair, pour détacher des blocs posés dessus. */
  surface?: 'default' | 'alt'
  children: ReactNode
}) {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const { theme, setTheme } = useTheme()

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SkipLinks
        links={[
          { targetId: 'main-content', label: 'Contenu' },
          { targetId: 'side-navigation', label: 'Menu' },
          { targetId: 'footer', label: 'Pied de page' },
        ]}
      />

      <Header>
        {/* En-tête compact : une application ouverte toute la journée */}
        <HeaderBody size="full" className="[&>div]:py-2">
          <HeaderBrand
            className="md:shrink-0"
            logo={<Logo size="sm" showMotto={false} />}
            serviceTitle={SERVICE.name}
            serviceTagline={SERVICE.agentTagline}
            href={to('/gestion')}
          />
          {/* L'allure d'un champ, mais un bouton : la saisie se fait dans la palette */}
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-haspopup="dialog"
            aria-keyshortcuts="Control+K"
            className="mx-auto hidden h-10 w-full min-w-0 max-w-md items-center gap-3 rounded-t bg-muted px-3 text-left text-sm text-foreground-muted shadow-[inset_0_-2px_0_0_var(--border-action-high-blue-france)] transition-colors hover:bg-[var(--background-contrast-grey-hover)] dark:bg-background dark:hover:bg-[var(--background-contrast-grey-hover)] md:flex"
          >
            <RiSearchLineIcon
              size={18}
              aria-hidden
              className="shrink-0 text-[var(--text-action-high-blue-france)]"
            />
            <span className="min-w-0 flex-1 truncate">Rechercher une demande, un élève…</span>
            <Kbd className="hidden border-border bg-background lg:inline-flex" aria-hidden="true">
              Ctrl K
            </Kbd>
          </button>
          {/* Sans HeaderNav, pas de menu burger : les actions restent visibles sur mobile */}
          <HeaderActions className="shrink-0">
            <Button
              variant="tertiary"
              className="w-10 px-0 md:hidden"
              icon={<RiSearchLineIcon />}
              onClick={() => setPaletteOpen(true)}
              aria-label="Rechercher"
              aria-haspopup="dialog"
            />
            <NotificationsPopover />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="tertiary"
                  className="px-1.5 py-1 text-sm lg:pr-3"
                  aria-label={`Compte de ${currentAgent.name}`}
                >
                  {/* Fond d'action bleu : le fond gris par défaut se confond avec l'en-tête en sombre */}
                  <Avatar className="h-7 w-7">
                    <AvatarFallback className="bg-[var(--background-action-low-blue-france)] text-xs text-[var(--text-action-high-blue-france)]">
                      {currentAgent.initials}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden lg:inline" aria-hidden="true">
                    {currentAgent.name}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-56">
                <DropdownMenuLabel>
                  {currentAgent.name}
                  <span className="block text-xs font-normal text-foreground-muted">
                    {currentAgent.role}
                  </span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {/* L'apparence se règle une fois : dans le compte plutôt que dans l'en-tête */}
                <DropdownMenuLabel className="text-xs font-normal text-foreground-muted">
                  Apparence
                </DropdownMenuLabel>
                <DropdownMenuRadioGroup
                  value={theme ?? 'system'}
                  onValueChange={(value) => setTheme(value as 'light' | 'dark' | 'system')}
                >
                  <DropdownMenuRadioItem value="light">Clair</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="dark">Sombre</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="system">Comme le système</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
                <DropdownMenuSeparator />
                {/* Un menu d'actions : aller vers une page reste un lien */}
                <DropdownMenuItem asChild>
                  <a href={to('/')}>
                    <RiArrowLeftLineIcon aria-hidden className="mr-2 size-4" />
                    Retour au site public
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() =>
                    toast({ title: 'Le profil n’est pas disponible dans la démonstration.' })
                  }
                >
                  <RiUserSettingsLineIcon aria-hidden className="mr-2 size-4" />
                  Mon profil
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() =>
                    toast({
                      title: 'Déconnexion simulée\u00a0: vous restez dans la démonstration.',
                    })
                  }
                >
                  <RiLogoutBoxRLineIcon aria-hidden className="mr-2 size-4" />
                  Se déconnecter
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </HeaderActions>
        </HeaderBody>
      </Header>

      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />

      <div className="flex flex-1 flex-col md:flex-row">
        <aside className="shrink-0 border-b border-border md:w-56 md:border-b-0 md:border-r lg:w-64">
          <MenuLateral route={route} />
        </aside>

        <main
          id="main-content"
          tabIndex={-1}
          className={cn(
            'min-w-0 flex-1 px-4 py-6 outline-none lg:px-8',
            surface === 'alt' && 'bg-background-alt dark:bg-background'
          )}
        >
          <div className="mx-auto max-w-[78rem]">
            {breadcrumb && <PageBreadcrumb items={breadcrumb} className="mb-4 mt-0" />}

            <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="min-w-0">
                <Heading as="h1" size="4" className="mb-2">
                  {title}
                </Heading>
                {description && <div className="text-foreground-muted">{description}</div>}
              </div>
              {actions && <div className="flex shrink-0 flex-wrap gap-3">{actions}</div>}
            </div>

            {children}
          </div>
        </main>
      </div>

      <Footer id="footer">
        <FooterBody className="max-w-none">
          <FooterBrand
            logo={<Logo size="lg" />}
            href={to('/gestion')}
            linkTitle="Retour au tableau de bord"
          />
          {/* Application interne : liens institutionnels retirés */}
          <FooterContent
            description={`Application de gestion des demandes d’aide, réservée aux agents. ${SERVICE.demoNotice}`}
            links={false}
          />
        </FooterBody>
        <FooterBottom className="max-w-none">
          <FooterLegalLinks>
            <a href={to('/accessibilite')}>Accessibilité&nbsp;: non conforme</a>
            <a href={to('/mentions-legales')}>Mentions légales</a>
            <a href={to('/donnees-personnelles')}>Données personnelles</a>
          </FooterLegalLinks>
        </FooterBottom>
      </Footer>
    </div>
  )
}

/** Menu latéral : chaque entrée de liste mène à une vue filtrée, avec son nombre de demandes. */
function MenuLateral({ route }: { route: string }) {
  const demandes = useDemandes()
  const [path] = route.split('?')
  const dansLesDemandes = path.startsWith('/gestion/demandes')

  const vues = [
    {
      label: 'Mes demandes',
      icon: <RiInboxLineIcon size={20} />,
      filtres: { instructeur: currentAgent.id },
      count: demandes.filter((d) => d.instructeur === currentAgent.id && !isClosed(d.statut))
        .length,
      unit: 'ouvertes',
    },
    {
      label: 'En retard',
      icon: <RiAlertLineIcon size={20} />,
      filtres: { retard: true },
      count: demandes.filter(estEnRetard).length,
      unit: 'en retard',
      late: true,
    },
    {
      label: 'Pièces manquantes',
      icon: <RiAttachmentLineIcon size={20} />,
      filtres: { statuts: ['piece-manquante' as const] },
      count: demandes.filter((d) => d.statut === 'piece-manquante').length,
      unit: 'en attente',
    },
  ].map((vue) => ({ ...vue, route: routeDesFiltres(vue.filtres) }))

  const parAide = [
    { id: 'pass-cartable' as const, icon: <RiBookOpenLineIcon size={20} /> },
    {
      id: 'horizon-numerique' as const,
      label: 'Horizon numérique',
      icon: <RiComputerLineIcon size={20} />,
    },
    { id: 'aide-trajet' as const, icon: <RiBusLineIcon size={20} /> },
  ].map((aide) => ({
    label: aideLabel(aide.id),
    ...aide,
    route: routeDesFiltres({ aides: [aide.id] }),
    count: demandes.filter((d) => d.aide === aide.id && !isClosed(d.statut)).length,
  }))
  const vueActive = [...vues, ...parAide].find((vue) => vue.route === route)
  const joursRestants = joursEntre(AUJOURD_HUI, CAMPAGNE.fin)
  const duree = joursEntre(CAMPAGNE.debut, CAMPAGNE.fin)
  const itemClass = 'md:py-2 md:text-sm md:leading-6'
  const sectionClass = 'md:mt-4 md:[&>div:first-child]:py-2 md:[&>div:first-child]:text-sm'

  return (
    // Toute la hauteur visible sous l'en-tête (85 px) : l'encart de campagne tient en bas
    <div className="md:sticky md:top-0 md:flex md:h-[calc(100dvh-85px)] md:flex-col md:justify-between md:gap-6 md:overflow-y-auto md:py-6 md:[scrollbar-width:thin]">
      {/* Sous md, le titre « Menu » devient un bouton qui déplie le menu */}
      <Navigation
        id="side-navigation"
        orientation="vertical"
        title="Menu"
        aria-label="Menu latéral"
        className="[&_p]:sr-only"
      >
        <NavigationItem
          href={to('/gestion')}
          isActive={path === '/gestion'}
          icon={<RiDashboardLineIcon size={20} />}
          className={itemClass}
        >
          Tableau de bord
        </NavigationItem>
        <NavigationItem
          href={to('/gestion/demandes/nouvelle')}
          isActive={path === '/gestion/demandes/nouvelle'}
          icon={<RiFileAddLineIcon size={20} />}
          className={itemClass}
        >
          Enregistrer une demande
        </NavigationItem>
        <NavigationSection title="Demandes" collapsible={false} className={sectionClass}>
          {vues.map((vue) => (
            <NavigationItem
              key={vue.label}
              href={to(vue.route)}
              isActive={vue === vueActive}
              icon={vue.icon}
              className={cn(itemClass, 'pl-4')}
            >
              <span className="min-w-0 flex-1">{vue.label}</span>
              <Badge
                size="sm"
                variant={vue.late && vue.count > 0 ? 'warning' : 'default'}
                noIcon
                className="tabular-nums"
              >
                {vue.count}
                <span className="sr-only"> {vue.unit}</span>
              </Badge>
            </NavigationItem>
          ))}
          <NavigationItem
            href={to('/gestion/demandes')}
            isActive={dansLesDemandes && path !== '/gestion/demandes/nouvelle' && !vueActive}
            icon={<RiFileListLineIcon size={20} />}
            className={cn(itemClass, 'pl-4')}
          >
            <span className="min-w-0 flex-1">Toutes les demandes</span>
            <Badge size="sm" className="tabular-nums">
              {demandes.length}
            </Badge>
          </NavigationItem>
        </NavigationSection>
        <NavigationSection title="Par aide" collapsible={false} className={sectionClass}>
          {parAide.map((aide) => (
            <NavigationItem
              key={aide.id}
              href={to(aide.route)}
              isActive={aide === vueActive}
              icon={aide.icon}
              className={cn(itemClass, 'pl-4')}
            >
              <span className="min-w-0 flex-1">{aide.label}</span>
              <Badge size="sm" className="tabular-nums">
                {aide.count}
                <span className="sr-only"> ouvertes</span>
              </Badge>
            </NavigationItem>
          ))}
        </NavigationSection>
      </Navigation>

      <div className="mx-4 hidden shrink-0 border border-border bg-background-alt p-4 md:block">
        <Text size="2" weight="bold" className="leading-6 text-foreground-title">
          Campagne 2026-2027
        </Text>
        <Progress
          aria-hidden="true"
          value={((duree - joursRestants) / duree) * 100}
          className="my-3 h-1"
        />
        <Text size="1" className="leading-5 text-foreground-muted">
          Encore {plural(joursRestants, 'jour')} pour déposer, jusqu’au{' '}
          {formatDayMonth(CAMPAGNE.fin)}.
        </Text>
      </div>
    </div>
  )
}
