import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Indicator } from './indicator'

describe('Component: Indicator', () => {
  it('affiche le nombre et tronque au-delà du maximum', () => {
    const { rerender } = render(
      <Indicator count={4} data-testid="pastille">
        <span>Messages</span>
      </Indicator>
    )
    expect(screen.getByTestId('pastille')).toHaveTextContent('4')

    rerender(
      <Indicator count={150} data-testid="pastille">
        <span>Messages</span>
      </Indicator>
    )
    expect(screen.getByTestId('pastille')).toHaveTextContent('99+')
  })

  it("centre la pastille chiffrée sur le coin de l'élément, sans le recouvrir", () => {
    render(
      <Indicator count={3} data-testid="pastille">
        <span>Icône</span>
      </Indicator>
    )
    expect(screen.getByTestId('pastille')).toHaveClass(
      'top-0',
      'right-0',
      'translate-x-1/2',
      '-translate-y-1/2'
    )
  })

  it('garde le point rentré dans le coin (avatar rond)', () => {
    render(
      <Indicator size="dot" data-testid="point">
        <span>Avatar</span>
      </Indicator>
    )
    const point = screen.getByTestId('point')
    expect(point).toHaveClass('-top-0.5', '-right-0.5')
    expect(point).not.toHaveClass('translate-x-1/2')
    expect(point).toBeEmptyDOMElement()
  })

  it('ne rend que l’élément quand show vaut false', () => {
    render(
      <Indicator count={3} show={false} data-testid="pastille">
        <span>Icône</span>
      </Indicator>
    )
    expect(screen.queryByTestId('pastille')).not.toBeInTheDocument()
    expect(screen.getByText('Icône')).toBeInTheDocument()
  })
})
