import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Stepper } from './stepper'

const steps = [
  { title: 'Identité' },
  { title: 'Coordonnées' },
  { title: 'Documents' },
  { title: 'Confirmation' },
]

const segmentsOf = (container: HTMLElement) =>
  Array.from(container.querySelectorAll('[role="progressbar"] > div'))

describe('Component: Stepper (DSFR)', () => {
  it("affiche le titre de l'étape courante et sa position", () => {
    render(<Stepper steps={steps} currentStep={2} />)
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Coordonnées')
    expect(screen.getByText('Étape 2 sur 4')).toBeInTheDocument()
  })

  it("n'anime aucun segment par défaut", () => {
    const { container } = render(<Stepper steps={steps} currentStep={2} />)
    for (const segment of segmentsOf(container)) {
      expect(segment.className).not.toMatch(/animate-stepper-shine/)
      expect(segment).not.toHaveClass('overflow-hidden')
    }
  })

  it("anime uniquement le segment de l'étape courante avec `animated`", () => {
    const { container } = render(<Stepper steps={steps} currentStep={2} animated />)
    const segments = segmentsOf(container)
    expect(segments).toHaveLength(4)

    segments.forEach((segment, index) => {
      if (index === 1) {
        expect(segment).toHaveClass(
          'bg-primary',
          'relative',
          'overflow-hidden',
          'motion-safe:after:animate-stepper-shine',
          'motion-reduce:after:hidden'
        )
      } else {
        expect(segment.className).not.toMatch(/animate-stepper-shine/)
      }
    })
  })

  it('fait glisser le reflet de haut en bas en orientation verticale', () => {
    const { container } = render(
      <Stepper steps={steps} currentStep={3} orientation="vertical" animated />
    )
    const active = segmentsOf(container)[2]
    expect(active).toHaveClass(
      'motion-safe:after:animate-stepper-shine-vertical',
      'after:bg-gradient-to-b'
    )
    expect(active?.className).not.toMatch(/animate-stepper-shine(\s|$)/)
  })

  it("colore l'étape courante en primaire par défaut", () => {
    const { container } = render(<Stepper steps={steps} currentStep={2} />)
    expect(segmentsOf(container)[1]).toHaveClass('bg-primary')
  })

  it("colore l'étape courante selon `currentStepVariant`, sans toucher aux autres", () => {
    const { container } = render(
      <Stepper
        steps={steps.map((step, index) => (index === 0 ? { ...step, variant: 'success' } : step))}
        currentStep={2}
        currentStepVariant="error"
      />
    )
    const [premier, courant, suivant] = segmentsOf(container)
    expect(premier).toHaveClass('bg-success')
    expect(courant).toHaveClass('bg-destructive')
    expect(courant).not.toHaveClass('bg-primary')
    expect(suivant).toHaveClass('bg-background-contrast')
  })

  it("ne change pas la barre de progression accessible lorsqu'elle est animée", () => {
    const { container: fixe } = render(<Stepper steps={steps} currentStep={2} />)
    const { container: anime } = render(<Stepper steps={steps} currentStep={2} animated />)
    const barreFixe = fixe.querySelector('[role="progressbar"]')
    const barreAnimee = anime.querySelector('[role="progressbar"]')

    for (const attribut of ['aria-valuenow', 'aria-valuemin', 'aria-valuemax', 'aria-label']) {
      expect(barreAnimee?.getAttribute(attribut)).toBe(barreFixe?.getAttribute(attribut))
    }
    expect(barreAnimee?.getAttribute('aria-label')).toBe('Étape 2 sur 4')
    for (const segment of segmentsOf(anime)) {
      expect(segment).toHaveAttribute('aria-hidden', 'true')
    }
  })

  it('rend le titre en h2 par défaut', () => {
    const { container } = render(<Stepper steps={steps} currentStep={1} />)
    expect(container.querySelector('h2')).toHaveTextContent('Identité')
  })

  it.each(['h3', 'h4', 'h5', 'h6'] as const)(
    'rend le titre au niveau demandé par `titleAs="%s"`',
    (niveau) => {
      render(<Stepper steps={steps} currentStep={1} titleAs={niveau} />)
      const titre = screen.getByRole('heading', { level: Number(niveau.slice(1)) })
      expect(titre.tagName).toBe(niveau.toUpperCase())
      expect(titre).toHaveTextContent('Identité')
      expect(titre).toHaveClass('text-lg', 'font-bold')
    }
  )

  it('rend le titre en paragraphe avec `titleAs="p"`, sans titre de section', () => {
    const { container } = render(<Stepper steps={steps} currentStep={1} titleAs="p" />)
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
    expect(container.querySelector('p')).toHaveTextContent('Identité')
  })
})
