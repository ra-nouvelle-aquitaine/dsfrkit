import { RiArrowRightLineIcon, RiSearchLineIcon } from '@dsfrkit/icons'
import {
  Button,
  Follow,
  FollowNewsletter,
  FollowNewsletterForm,
  FollowSocial,
  FollowSocialLink,
  Footer,
  FooterBody,
  FooterBottom,
  FooterBrand,
  FooterContent,
  FooterLegalLinks,
  FooterLinks,
  FooterTop,
  Header,
  HeaderActions,
  HeaderBody,
  HeaderBrand,
  HeaderNav,
  Input,
  Logo,
  Navigation,
  NavigationItem,
  NavigationMegaMenu,
  NavigationMegaMenuCategory,
  Notice,
  SkipLinks,
  ThemeToggle,
  toast,
} from '@dsfrkit/react'
import type { ReactNode } from 'react'
import { aides } from '../lib/aides'
import { to } from '../lib/router'
import { SERVICE } from '../lib/service'

const DSFRKIT_URL = 'https://ra-nouvelle-aquitaine.github.io/dsfrkit/'

/**
 * Gabarit du site public : liens d'évitement, en-tête avec navigation et
 * méga-menu, bandeau d'information, contenu, lettre d'information, pied de page.
 */
export function PublicLayout({
  route,
  showFollow = false,
  children,
}: {
  route: string
  /** Bloc « lettre d'information et réseaux sociaux », réservé à l'accueil. */
  showFollow?: boolean
  children: ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <SkipLinks
        links={[
          { targetId: 'main-content', label: 'Contenu' },
          { targetId: 'main-navigation', label: 'Menu' },
          { targetId: 'footer', label: 'Pied de page' },
        ]}
      />

      <Header>
        <HeaderBody>
          <HeaderBrand
            logo={<Logo size="md" />}
            serviceTitle={SERVICE.name}
            serviceTagline={SERVICE.tagline}
            href={to('/')}
          />
          <HeaderActions className="hidden lg:flex lg:flex-col lg:items-end lg:gap-3">
            <div className="flex items-center gap-2">
              {/* Aller vers une autre page : un lien, habillé en bouton */}
              <Button asChild variant="ghost" size="sm" icon={<RiArrowRightLineIcon />}>
                <a href={to('/gestion')}>Espace de gestion</a>
              </Button>
              <ThemeToggle iconOnly variant="ghost" size="sm" />
            </div>
            {/* biome-ignore lint/a11y/useSemanticElements: l'élément <search> n'est pas typé par React 18 ; role="search" expose le repère de recherche, comme dans le DSFR. */}
            <form
              role="search"
              className="w-80"
              onSubmit={(event) => {
                event.preventDefault()
                toast({ title: 'La recherche n’est pas disponible dans la démonstration.' })
              }}
            >
              <Input
                type="search"
                placeholder="Rechercher"
                aria-label="Rechercher sur le site"
                action={
                  <Button type="submit" icon={<RiSearchLineIcon />} aria-label="Rechercher" />
                }
              />
            </form>
          </HeaderActions>
          <HeaderNav>
            <Navigation id="main-navigation" aria-label="Menu principal">
              <NavigationItem href={to('/')} isActive={route === '/'}>
                Accueil
              </NavigationItem>
              <NavigationMegaMenu
                title="Aides et démarches"
                isActive={route.startsWith('/aides')}
                leader={{
                  title: 'Toutes les aides',
                  description:
                    'Les aides fictives du service Écoliance pour la scolarité des collégiens et des lycéens.',
                  link: { label: 'Voir l’accueil', href: to('/') },
                }}
              >
                {aides.map((aide) => (
                  <NavigationMegaMenuCategory
                    key={aide.id}
                    title={aide.title}
                    href={to(`/aides/${aide.id}`)}
                  >
                    <NavigationItem
                      href={to(`/aides/${aide.id}`)}
                      isActive={route === `/aides/${aide.id}`}
                    >
                      Conditions et montant
                    </NavigationItem>
                    <NavigationItem
                      href={to(`/aides/${aide.id}/demande`)}
                      isActive={route === `/aides/${aide.id}/demande`}
                    >
                      Faire une demande
                    </NavigationItem>
                  </NavigationMegaMenuCategory>
                ))}
              </NavigationMegaMenu>
              <NavigationItem href={to('/composants')} isActive={route === '/composants'}>
                Démonstration des composants
              </NavigationItem>
              {/* Sous lg, les accès rapides de l'en-tête sont masqués : on les reprend ici */}
              <NavigationItem href={to('/gestion')} className="lg:hidden">
                Espace de gestion
              </NavigationItem>
            </Navigation>
          </HeaderNav>
        </HeaderBody>
      </Header>

      {/* Bandeau sous l'en-tête, hors de tout conteneur */}
      <Notice
        variant="info"
        title={SERVICE.demoNotice}
        link={{ label: 'Découvrir DSFRKit', href: DSFRKIT_URL, external: true }}
      >
        Les aides, démarches, numéros et adresses sont inventés.
      </Notice>

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>

      {showFollow && (
        <Follow>
          <FollowNewsletter
            title="Abonnez-vous à notre lettre d’information"
            description="Les nouvelles aides et les dates limites de dépôt, une fois par mois."
          >
            <FollowNewsletterForm
              onSubmit={() => toast({ title: 'Inscription enregistrée', variant: 'success' })}
            />
          </FollowNewsletter>
          <FollowSocial>
            {/* Compte fictif (domaine réservé .example) et dépôt réel de DSFRKit */}
            <FollowSocialLink network="mastodon" href="https://mastodon.example/@ecoliance" />
            <FollowSocialLink
              network="github"
              href="https://github.com/ra-nouvelle-aquitaine/dsfrkit"
            />
          </FollowSocial>
        </Follow>
      )}

      <Footer id="footer">
        <FooterTop>
          <FooterLinks title="Aides" titleAs="h2">
            {aides.map((aide) => (
              <a key={aide.id} href={to(`/aides/${aide.id}`)}>
                {aide.title}
              </a>
            ))}
          </FooterLinks>
          <FooterLinks title="Démonstration" titleAs="h2">
            <a href={to('/composants')}>Démonstration des composants</a>
            <a href={to('/gestion')}>Espace de gestion</a>
          </FooterLinks>
          <FooterLinks title="DSFRKit" titleAs="h2">
            <a href={DSFRKIT_URL}>Documentation</a>
            <a href={`${DSFRKIT_URL}storybook/`}>Storybook</a>
            <a href="https://github.com/ra-nouvelle-aquitaine/dsfrkit">Code source</a>
          </FooterLinks>
        </FooterTop>
        <FooterBody>
          <FooterBrand
            logo={<Logo size="lg" />}
            href={to('/')}
            linkTitle={`Retour à l’accueil du site - ${SERVICE.name}`}
          />
          <FooterContent
            description={`${SERVICE.demoNotice} Ce site montre les composants de DSFRKit dans un service public inventé\u00a0; aucune donnée saisie n’est envoyée.`}
          />
        </FooterBody>
        <FooterBottom copyright="Sauf mention explicite de propriété intellectuelle détenue par des tiers, les contenus de ce site sont proposés sous licence etalab-2.0">
          <FooterLegalLinks>
            <a href={to('/plan-du-site')}>Plan du site</a>
            <a href={to('/accessibilite')}>Accessibilité&nbsp;: partiellement conforme</a>
            <a href={to('/mentions-legales')}>Mentions légales</a>
            <a href={to('/donnees-personnelles')}>Données personnelles</a>
            {/* Comme le prévoit le DSFR ; seul accès au thème sous lg */}
            <ThemeToggle size="sm" className="min-h-0 p-0 font-normal hover:bg-transparent" />
          </FooterLegalLinks>
        </FooterBottom>
      </Footer>
    </div>
  )
}
