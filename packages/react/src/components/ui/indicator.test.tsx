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

  it('garde par défaut la pastille rentrée dans le coin, comme avant', () => {
    render(
      <>
        <Indicator count={3} data-testid="defaut">
          <span>Icône</span>
        </Indicator>
        <Indicator count={3} size="sm" data-testid="petite">
          <span>Icône</span>
        </Indicator>
      </>
    )
    const defaut = screen.getByTestId('defaut')
    expect(defaut).toHaveClass('-top-1', '-right-1')
    expect(defaut).not.toHaveClass('translate-x-1/2')
    const petite = screen.getByTestId('petite')
    expect(petite).toHaveClass('-top-0.5', '-right-0.5')
    expect(petite).not.toHaveClass('translate-x-1/2')
  })

  it('centre la pastille sur le coin avec placement="corner"', () => {
    render(
      <Indicator count={3} placement="corner" data-testid="pastille">
        <span>Icône</span>
      </Indicator>
    )
    const pastille = screen.getByTestId('pastille')
    expect(pastille).toHaveClass('top-0', 'right-0', 'translate-x-1/2', '-translate-y-1/2')
    expect(pastille).not.toHaveClass('-top-1', '-right-1')
  })

  it('laisse la classe du consommateur positionner la pastille', () => {
    render(
      <Indicator count={3} className="bottom-0 top-auto" data-testid="pastille">
        <span>Icône</span>
      </Indicator>
    )
    const pastille = screen.getByTestId('pastille')
    expect(pastille).toHaveClass('bottom-0', 'top-auto')
    expect(pastille).not.toHaveClass('translate-x-1/2')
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
