import {
  RiArrowLeftLineIcon,
  RiLogoutBoxRLineIcon,
  RiSearchLineIcon,
  RiUserSettingsLineIcon,
} from '@dsfrkit/icons'
import {
  Avatar,
  AvatarFallback,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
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
  SkipLinks,
  Text,
  ThemeToggle,
  toast,
} from '@dsfrkit/react'
import { type ReactNode, useState } from 'react'
import { CommandPalette } from '../components/CommandPalette'
import { NotificationsPopover } from '../components/NotificationsPopover'
import { type Crumb, PageBreadcrumb } from '../components/PageBreadcrumb'
import { to } from '../lib/router'
import { currentAgent, SERVICE } from '../lib/service'

/**
 * Gabarit de l'application de gestion : en-tête DSFR avec recherche rapide,
 * notifications et compte ; menu latéral ; fil d'Ariane, titre unique (h1) et
 * actions de l'écran ; pied de page allégé.
 */
export function GestionLayout({
  route,
  title,
  description,
  breadcrumb,
  actions,
  children,
}: {
  route: string
  title: ReactNode
  description?: ReactNode
  /** Du plus général au plus précis ; le dernier élément est l'écran courant. */
  breadcrumb: Crumb[]
  /** Actions de l'écran : un seul bouton principal, les autres en secondaire. */
  actions?: ReactNode
  children: ReactNode
}) {
  const [paletteOpen, setPaletteOpen] = useState(false)

  const isActive = (path: string) => route === path || route.startsWith(`${path}/`)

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
        <HeaderBody>
          <HeaderBrand
            logo={<Logo size="md" />}
            serviceTitle={SERVICE.name}
            serviceTagline={SERVICE.agentTagline}
            href={to('/gestion')}
          />
          {/* Sans HeaderNav, pas de menu burger : les actions restent visibles sur mobile */}
          <HeaderActions className="flex-wrap justify-end">
            <Button
              variant="ghost"
              size="sm"
              icon={<RiSearchLineIcon />}
              onClick={() => setPaletteOpen(true)}
              aria-keyshortcuts="Control+K"
            >
              <span className="sr-only md:not-sr-only">Rechercher</span>
              <span className="hidden gap-1 xl:inline-flex" aria-hidden="true">
                <Kbd>Ctrl</Kbd>
                <Kbd>K</Kbd>
              </span>
            </Button>
            <NotificationsPopover />
            <ThemeToggle iconOnly variant="ghost" size="sm" />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" aria-label={`Compte de ${currentAgent.name}`}>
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

      <div className="fr-container grid flex-1 gap-8 py-8 md:grid-cols-12">
        <aside className="md:col-span-4 lg:col-span-3">
          {/* Sous md, le titre « Menu » devient un bouton qui déplie le menu */}
          <Navigation
            id="side-navigation"
            orientation="vertical"
            title="Menu"
            aria-label="Menu latéral"
          >
            <NavigationItem href={to('/gestion')} isActive={route === '/gestion'}>
              Tableau de bord
            </NavigationItem>
            <NavigationSection
              title="Demandes"
              defaultOpen
              isActive={isActive('/gestion/demandes')}
            >
              <NavigationItem
                href={to('/gestion/demandes')}
                isActive={isActive('/gestion/demandes') && route !== '/gestion/demandes/nouvelle'}
              >
                Toutes les demandes
              </NavigationItem>
              <NavigationItem
                href={to('/gestion/demandes/nouvelle')}
                isActive={route === '/gestion/demandes/nouvelle'}
              >
                Enregistrer une demande
              </NavigationItem>
            </NavigationSection>
            <NavigationItem href={to('/')}>Retour au site public</NavigationItem>
          </Navigation>
          <Text size="1" className="mt-6 text-foreground-muted">
            {SERVICE.demoNotice} Les demandes, élèves et établissements sont inventés.
          </Text>
        </aside>

        <main
          id="main-content"
          tabIndex={-1}
          className="min-w-0 outline-none md:col-span-8 lg:col-span-9"
        >
          <PageBreadcrumb items={breadcrumb} className="mt-0" />

          <div className="mb-8 flex flex-col gap-4 2xl:flex-row 2xl:items-start 2xl:justify-between">
            <div className="min-w-0">
              <Heading as="h1" size="5" className="mb-2">
                {title}
              </Heading>
              {description && <div className="text-foreground-muted">{description}</div>}
            </div>
            {actions && <div className="flex shrink-0 flex-wrap gap-3">{actions}</div>}
          </div>

          {children}
        </main>
      </div>

      <Footer id="footer">
        <FooterBody>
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
        <FooterBottom>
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
