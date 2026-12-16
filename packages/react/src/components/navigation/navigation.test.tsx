import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ReactNode } from 'react'
import { describe, expect, it } from 'vitest'
import { Header, HeaderBody, HeaderBrand, HeaderNav } from './header'
import {
  Navigation,
  NavigationItem,
  NavigationMegaMenu,
  NavigationMegaMenuCategory,
  NavigationMenu,
  NavigationSection,
} from './navigation'

const renderNavigation = () =>
  render(
    <>
      <Navigation aria-label="Menu principal">
        <NavigationItem href="#accueil" isActive>
          Accueil
        </NavigationItem>
        <NavigationMenu title="Démarches">
          <NavigationItem href="#identite">Carte d’identité</NavigationItem>
          <NavigationItem href="#passeport">Passeport</NavigationItem>
        </NavigationMenu>
        <NavigationMegaMenu
          title="Thématiques"
          leader={{
            title: 'Toutes les thématiques',
            description: 'Les démarches classées par thème.',
            link: { label: 'Voir toute la rubrique', href: '#thematiques' },
          }}
        >
          <NavigationMegaMenuCategory title="Famille" href="#famille">
            <NavigationItem href="#naissance">Naissance</NavigationItem>
          </NavigationMegaMenuCategory>
        </NavigationMegaMenu>
      </Navigation>
      <button type="button">Hors navigation</button>
    </>
  )

describe('Component: Navigation (menus DSFR)', () => {
  it('should expose the current page and toggle a menu with aria-expanded', async () => {
    const user = userEvent.setup()
    renderNavigation()

    expect(screen.getByRole('link', { name: 'Accueil' })).toHaveAttribute('aria-current', 'page')

    const menuButton = screen.getByRole('button', { name: 'Démarches' })
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('link', { name: 'Passeport' })).not.toBeInTheDocument()

    await user.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')
    const panel = document.getElementById(menuButton.getAttribute('aria-controls') ?? '')
    expect(panel).not.toHaveAttribute('hidden')
    expect(screen.getByRole('link', { name: 'Passeport' })).toBeVisible()

    await user.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
  })

  it('should keep a single menu open at a time', async () => {
    const user = userEvent.setup()
    renderNavigation()

    const menuButton = screen.getByRole('button', { name: 'Démarches' })
    const megaButton = screen.getByRole('button', { name: 'Thématiques' })

    await user.click(menuButton)
    await user.click(megaButton)

    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    expect(megaButton).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('heading', { name: 'Toutes les thématiques' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Famille' })).toBeVisible()
  })

  it('should close with Escape and give focus back to the menu button', async () => {
    const user = userEvent.setup()
    renderNavigation()

    const megaButton = screen.getByRole('button', { name: 'Thématiques' })
    await user.click(megaButton)
    await user.tab()
    await user.keyboard('{Escape}')

    expect(megaButton).toHaveAttribute('aria-expanded', 'false')
    expect(megaButton).toHaveFocus()
  })

  it('should close the mega menu with its « Fermer » button', async () => {
    const user = userEvent.setup()
    renderNavigation()

    const megaButton = screen.getByRole('button', { name: 'Thématiques' })
    await user.click(megaButton)
    await user.click(screen.getByRole('button', { name: 'Fermer' }))

    expect(megaButton).toHaveAttribute('aria-expanded', 'false')
    expect(megaButton).toHaveFocus()
  })

  it('should close when a link is activated or when clicking outside', async () => {
    const user = userEvent.setup()
    renderNavigation()

    const menuButton = screen.getByRole('button', { name: 'Démarches' })
    await user.click(menuButton)
    await user.click(screen.getByRole('link', { name: 'Passeport' }))
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')

    await user.click(menuButton)
    await user.click(screen.getByRole('button', { name: 'Hors navigation' }))
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
  })

  it('should open a menu rendered without a Navigation root', async () => {
    const user = userEvent.setup()
    render(
      <ul>
        <NavigationMenu title="Ressources">
          <NavigationItem href="#guides">Guides</NavigationItem>
        </NavigationMenu>
      </ul>
    )

    await user.click(screen.getByRole('button', { name: 'Ressources' }))
    expect(screen.getByRole('link', { name: 'Guides' })).toBeVisible()
  })

  it('should expose id="main-navigation" on the Header main menu for the skip link', () => {
    const { rerender } = render(
      <Header>
        <HeaderBody>
          <HeaderNav>
            <Navigation>
              <NavigationItem href="#accueil">Accueil</NavigationItem>
            </Navigation>
          </HeaderNav>
        </HeaderBody>
      </Header>
    )
    expect(screen.getByRole('navigation', { name: 'Menu principal' })).toHaveAttribute(
      'id',
      'main-navigation'
    )

    // Identifiant remplaçable
    rerender(
      <Header>
        <HeaderBody>
          <HeaderNav>
            <Navigation id="menu">
              <NavigationItem href="#accueil">Accueil</NavigationItem>
            </Navigation>
          </HeaderNav>
        </HeaderBody>
      </Header>
    )
    expect(screen.getByRole('navigation', { name: 'Menu principal' })).toHaveAttribute('id', 'menu')
  })

  it('should not set the main navigation id outside the Header or on a side menu', () => {
    render(
      <>
        <Navigation aria-label="Barre de liens">
          <NavigationItem href="#a">A</NavigationItem>
        </Navigation>
        <Navigation orientation="vertical">
          <NavigationItem href="#b">B</NavigationItem>
        </Navigation>
      </>
    )

    for (const nav of screen.getAllByRole('navigation')) {
      expect(nav).not.toHaveAttribute('id')
    }
  })

  it('should close the open menu before the Header mobile panel on Escape', async () => {
    const user = userEvent.setup()
    render(
      <Header>
        <HeaderBody>
          <HeaderBrand serviceTitle="Service" href="#" />
          <HeaderNav>
            <Navigation aria-label="Menu principal">
              <NavigationMenu title="Démarches">
                <NavigationItem href="#identite">Carte d’identité</NavigationItem>
              </NavigationMenu>
            </Navigation>
          </HeaderNav>
        </HeaderBody>
      </Header>
    )

    const burger = screen.getByRole('button', { name: 'Ouvrir le menu' })
    await user.click(burger)
    // Dans le Header, la navigation n'ajoute pas son propre bouton « Menu ».
    expect(screen.queryByRole('button', { name: 'Menu' })).not.toBeInTheDocument()

    const menuButton = screen.getByRole('button', { name: 'Démarches' })
    await user.click(menuButton)
    await user.keyboard('{Escape}')

    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByRole('button', { name: 'Fermer le menu' })).toHaveAttribute(
      'aria-expanded',
      'true'
    )

    await user.keyboard('{Escape}')
    expect(screen.getByRole('button', { name: 'Ouvrir le menu' })).toHaveAttribute(
      'aria-expanded',
      'false'
    )
  })
})

describe('Component: NavigationItem (aria-current)', () => {
  const renderItems = (items: ReactNode, orientation?: 'vertical') =>
    render(
      <Navigation aria-label="Menu" orientation={orientation}>
        {items}
      </Navigation>
    )

  it('should set aria-current="page" on the active item by default', () => {
    renderItems(
      <>
        <NavigationItem href="#a" isActive>
          A
        </NavigationItem>
        <NavigationItem href="#b">B</NavigationItem>
      </>
    )
    expect(screen.getByRole('link', { name: 'A' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'B' })).not.toHaveAttribute('aria-current')
  })

  it.each([undefined, 'vertical'] as const)(
    'should let the consumer aria-current win over isActive (orientation %s)',
    (orientation) => {
      // Valeur calculée qui vaut undefined, comme `actif ? 'location' : undefined`.
      const notCurrent: 'location' | undefined = undefined
      renderItems(
        <>
          <NavigationItem href="#a" isActive aria-current="location">
            A
          </NavigationItem>
          <NavigationItem href="#b" isActive aria-current="true">
            B
          </NavigationItem>
          <NavigationItem href="#c" isActive aria-current={false}>
            C
          </NavigationItem>
          <NavigationItem href="#d" isActive aria-current={notCurrent}>
            D
          </NavigationItem>
          <NavigationItem href="#e" isActive={false} aria-current="page">
            E
          </NavigationItem>
          <NavigationItem href="#f" aria-current="page">
            F
          </NavigationItem>
        </>,
        orientation
      )
      expect(screen.getByRole('link', { name: 'A' })).toHaveAttribute('aria-current', 'location')
      expect(screen.getByRole('link', { name: 'B' })).toHaveAttribute('aria-current', 'true')
      expect(screen.getByRole('link', { name: 'C' })).toHaveAttribute('aria-current', 'false')
      // Clé écrite à undefined : elle l'emporte, aucun attribut.
      expect(screen.getByRole('link', { name: 'D' })).not.toHaveAttribute('aria-current')
      // isActive={false} n'efface pas la valeur passée.
      expect(screen.getByRole('link', { name: 'E' })).toHaveAttribute('aria-current', 'page')
      expect(screen.getByRole('link', { name: 'F' })).toHaveAttribute('aria-current', 'page')
    }
  )
})

describe('Component: NavigationSection (menu latéral)', () => {
  const renderSection = (defaultOpen: boolean) =>
    render(
      <Navigation aria-label="Menu latéral" orientation="vertical">
        <NavigationSection title="Demandes" defaultOpen={defaultOpen} isActive>
          <NavigationItem href="#toutes" isActive>
            Toutes les demandes
          </NavigationItem>
          <NavigationItem href="#nouvelle">Enregistrer une demande</NavigationItem>
        </NavigationSection>
      </Navigation>
    )

  it('section ouverte : seul le lien courant porte le trait, la section garde aria-current', () => {
    renderSection(true)
    const section = screen.getByRole('button', { name: 'Demandes' })
    const courant = screen.getByRole('link', { name: 'Toutes les demandes' })

    expect(section).toHaveAttribute('aria-expanded', 'true')
    expect(section).toHaveAttribute('data-state', 'open')
    expect(section).toHaveAttribute('aria-current', 'true')
    // Titre en bleu ; le trait n'est prévu que fermé, jamais le fond.
    expect(section).toHaveClass('text-primary', 'border-transparent')
    expect(section).not.toHaveClass('border-primary')
    expect(section).not.toHaveClass('bg-background-alt')

    expect(courant).toHaveAttribute('aria-current', 'page')
    expect(courant).toHaveClass('border-primary')
  })

  it('section fermée : elle garde le trait, indice qui ne repose pas sur la couleur', async () => {
    renderSection(false)
    const section = screen.getByRole('button', { name: 'Demandes' })

    expect(section).toHaveAttribute('aria-expanded', 'false')
    expect(section).toHaveAttribute('data-state', 'closed')
    expect(section).toHaveAttribute('aria-current', 'true')
    expect(section).toHaveClass('data-[state=closed]:border-primary')

    // Une fois ouverte, le trait passe au lien courant.
    await userEvent.click(section)
    expect(section).toHaveAttribute('data-state', 'open')
    expect(screen.getByRole('link', { name: 'Toutes les demandes' })).toHaveAttribute(
      'aria-current',
      'page'
    )
  })

  it("n'ajoute pas aria-current à une section inactive", () => {
    render(
      <Navigation aria-label="Menu latéral" orientation="vertical">
        <NavigationSection title="Autres" defaultOpen>
          <NavigationItem href="#x">X</NavigationItem>
        </NavigationSection>
      </Navigation>
    )
    const section = screen.getByRole('button', { name: 'Autres' })
    expect(section).not.toHaveAttribute('aria-current')
    expect(section).not.toHaveClass('data-[state=closed]:border-primary')
  })
})
