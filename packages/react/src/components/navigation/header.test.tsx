import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Header, HeaderBody, HeaderBrand } from './header'

describe('Component: Header (fr-header)', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('affiche la marque composée avec HeaderBrand', () => {
    render(
      <Header>
        <HeaderBody>
          <HeaderBrand logo={<span>Logo</span>} serviceTitle="Mon service" />
        </HeaderBody>
      </Header>
    )
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Mon service' })).toBeInTheDocument()
  })

  it('ne transmet pas les props dépréciées au <header> et avertit une seule fois', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})

    const { rerender } = render(
      <Header logo={<span>Logo</span>} serviceTitle="Mon service" serviceTagline="Devise">
        <HeaderBody />
      </Header>
    )

    const header = screen.getByRole('banner')
    for (const name of ['logo', 'servicetitle', 'servicetagline']) {
      expect(header.hasAttribute(name)).toBe(false)
    }
    // Aucun avertissement React d'attribut inconnu sur un élément DOM.
    expect(error).not.toHaveBeenCalled()

    const messages = warn.mock.calls.map(([message]) => String(message))
    expect(messages).toHaveLength(3)
    expect(messages.some((m) => m.includes('`serviceTitle`') && m.includes('HeaderBrand'))).toBe(
      true
    )

    rerender(
      <Header logo={<span>Logo</span>} serviceTitle="Autre service" serviceTagline="Devise">
        <HeaderBody />
      </Header>
    )
    expect(warn).toHaveBeenCalledTimes(3)
  })

  it('transmet les autres attributs HTML au <header>', () => {
    render(<Header id="entete" data-testid="entete" aria-label="En-tête du site" />)
    const header = screen.getByTestId('entete')
    expect(header).toHaveAttribute('id', 'entete')
    expect(header).toHaveAttribute('aria-label', 'En-tête du site')
  })
})
