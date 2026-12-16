import { render, screen } from '@testing-library/react'
import type { ComponentProps } from 'react'
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  type MockInstance,
  vi,
} from 'vitest'
import { CommandDialog, CommandEmpty, CommandInput, CommandItem, CommandList } from './command'
import { ModalDescription, ModalTitle } from './modal'

// cmdk mesure sa liste et fait défiler l'élément actif : jsdom ne fournit ni l'un ni l'autre.
beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver
  Element.prototype.scrollIntoView ??= () => {}
})

const Palette = (props: Partial<ComponentProps<typeof CommandDialog>>) => (
  <CommandDialog open {...props}>
    <CommandInput placeholder="Rechercher..." />
    <CommandList>
      <CommandEmpty>Aucun résultat trouvé.</CommandEmpty>
      <CommandItem>Calendrier</CommandItem>
    </CommandList>
  </CommandDialog>
)

describe('Component: CommandDialog', () => {
  let erreurs: MockInstance
  let avertissements: MockInstance

  beforeEach(() => {
    erreurs = vi.spyOn(console, 'error').mockImplementation(() => {})
    avertissements = vi.spyOn(console, 'warn').mockImplementation(() => {})
  })

  afterEach(() => {
    erreurs.mockRestore()
    avertissements.mockRestore()
  })

  it('donne au dialogue le nom accessible « Palette de commandes » par défaut', () => {
    render(<Palette />)
    const dialogue = screen.getByRole('dialog', { name: 'Palette de commandes' })
    expect(dialogue).not.toHaveAttribute('aria-describedby')
    // Le titre est lu mais masqué à l'écran.
    expect(screen.getByText('Palette de commandes')).toHaveClass('sr-only')
  })

  it('accepte un titre et une description personnalisés', () => {
    render(<Palette title="Rechercher une page" description="Ouvrir avec Ctrl+K." />)
    const dialogue = screen.getByRole('dialog', { name: 'Rechercher une page' })
    expect(dialogue).toHaveAccessibleDescription('Ouvrir avec Ctrl+K.')
    expect(screen.getByText('Ouvrir avec Ctrl+K.')).toHaveClass('sr-only')
  })

  it("n'émet aucun avertissement Radix (titre ou description manquants)", () => {
    render(<Palette />)
    render(<Palette description="Toutes les pages du site." />)
    const messages = [...erreurs.mock.calls, ...avertissements.mock.calls].flat().join('\n')
    expect(messages).not.toMatch(/DialogTitle|Description|aria-describedby/)
  })

  it('garde un nom accessible quand un titre est déjà passé en enfant', () => {
    render(
      <CommandDialog open title="Rechercher une page">
        <ModalTitle>Rechercher une page</ModalTitle>
        <CommandInput placeholder="Rechercher..." />
      </CommandDialog>
    )
    expect(screen.getByRole('dialog', { name: 'Rechercher une page' })).toBeInTheDocument()
  })

  it('ne double pas le titre quand un ModalTitle est passé en enfant', () => {
    render(
      <CommandDialog open>
        <ModalTitle>Aller à une page</ModalTitle>
        <CommandInput placeholder="Rechercher..." />
      </CommandDialog>
    )
    const dialogue = screen.getByRole('dialog', { name: 'Aller à une page' })
    expect(screen.queryByText('Palette de commandes')).not.toBeInTheDocument()
    // Un seul titre, donc un seul identifiant référencé par aria-labelledby.
    const titres = dialogue.querySelectorAll(`[id="${dialogue.getAttribute('aria-labelledby')}"]`)
    expect(titres).toHaveLength(1)
    expect(dialogue).not.toHaveAttribute('aria-describedby')
  })

  it('relie une ModalDescription passée en enfant, même imbriquée, sans en ajouter une autre', () => {
    render(
      <CommandDialog open>
        <div>
          <ModalTitle>Aller à une page</ModalTitle>
          <ModalDescription>Toutes les pages du site.</ModalDescription>
        </div>
        <CommandInput placeholder="Rechercher..." />
      </CommandDialog>
    )
    const dialogue = screen.getByRole('dialog', { name: 'Aller à une page' })
    expect(dialogue).toHaveAccessibleDescription('Toutes les pages du site.')
    const description = screen.getByText('Toutes les pages du site.')
    expect(dialogue).toHaveAttribute('aria-describedby', description.id)
    expect(screen.queryByText('Palette de commandes')).not.toBeInTheDocument()
  })

  it('garde le titre par défaut sans ModalTitle enfant ni prop title', () => {
    render(
      <CommandDialog open>
        <div>
          <CommandInput placeholder="Rechercher..." />
        </div>
      </CommandDialog>
    )
    expect(screen.getByRole('dialog', { name: 'Palette de commandes' })).toBeInTheDocument()
  })

  it('place « Fermer » dans sa propre bande, au-dessus du champ de recherche', () => {
    render(<Palette />)
    const dialog = screen.getByRole('dialog', { name: 'Palette de commandes' })
    // Bande d'en-tête réservée au bouton, comme fr-modal__header.
    expect(dialog).toHaveClass('pt-12')
    expect(screen.getByRole('button', { name: 'Fermer' })).toBeInTheDocument()
    // Le champ garde toute la largeur : plus de marge réservée au bouton.
    const wrapper = screen.getByPlaceholderText('Rechercher...').closest('[cmdk-input-wrapper]')
    expect(wrapper).not.toHaveClass('pr-28')
  })
})
