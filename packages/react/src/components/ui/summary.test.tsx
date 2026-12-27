import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { findCurrentSection } from '../../lib/use-current-section'
import { Summary } from './summary'

const items = [
  { label: 'Conditions', href: '#conditions' },
  {
    label: 'Démarche',
    href: '#demarche',
    items: [
      { label: 'Documents', href: '#documents' },
      { label: 'Délais', href: '#delais' },
    ],
  },
]

describe('Component: Summary (fr-summary)', () => {
  it('should expose a navigation landmark named by its title', () => {
    render(<Summary items={items} />)

    const nav = screen.getByRole('navigation', { name: 'Sommaire' })
    expect(within(nav).getByRole('heading', { level: 2, name: 'Sommaire' })).toBeInTheDocument()
  })

  it('should render nested ordered lists with anchor links', () => {
    render(<Summary items={items} />)

    const [rootList, nestedList] = screen.getAllByRole('list')
    expect(rootList.tagName).toBe('OL')
    expect(within(rootList).getAllByRole('listitem')).toHaveLength(4)
    expect(within(nestedList).getAllByRole('listitem')).toHaveLength(2)

    // Le numéro est décoratif : le nom accessible reste l'intitulé seul.
    expect(screen.getByRole('link', { name: 'Délais' })).toHaveAttribute('href', '#delais')
  })

  it('should number sub-sections after their parent', () => {
    render(<Summary items={items} />)

    const numbers = Array.from(document.querySelectorAll('a > span[aria-hidden="true"]')).map(
      (span) => span.textContent?.trim()
    )
    expect(numbers).toEqual(['1.', '2.', '2.1.', '2.2.'])
  })

  it('should let the title level follow the page hierarchy', () => {
    render(<Summary items={items} title="Sur cette page" titleAs="h3" />)

    expect(screen.getByRole('heading', { level: 3, name: 'Sur cette page' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Sur cette page' })).toBeInTheDocument()
  })
})

const currentLinks = () =>
  screen
    .getAllByRole('link')
    .filter((link) => link.getAttribute('aria-current') === 'location')
    .map((link) => link.getAttribute('href'))

describe('Summary: section en cours', () => {
  it('should not mark any entry by default', () => {
    render(<Summary items={items} />)

    expect(currentLinks()).toEqual([])
    expect(document.querySelector('[data-state]')).toBeNull()
  })

  it('should mark the entry given by currentHref and the ones before it', () => {
    render(<Summary items={items} currentHref="#documents" />)

    expect(currentLinks()).toEqual(['#documents'])
    const states = Array.from(document.querySelectorAll('[data-state]')).map((row) =>
      row.getAttribute('data-state')
    )
    expect(states).toEqual(['read', 'read', 'current', 'unread'])
  })

  it('should mark nothing when currentHref is unknown', () => {
    render(<Summary items={items} currentHref="#ailleurs" />)

    expect(currentLinks()).toEqual([])
  })
})

describe('Summary: trackSection', () => {
  const ids = ['conditions', 'demarche', 'documents', 'delais']
  let scrolled = 0

  beforeEach(() => {
    scrolled = 0
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'requestAnimationFrame'] })
    vi.spyOn(document.documentElement, 'clientHeight', 'get').mockReturnValue(600)
    vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(2000)
    vi.spyOn(document.documentElement, 'scrollTop', 'get').mockImplementation(() => scrolled)
    // Un titre tous les 400 px à partir de 200
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
      this: HTMLElement
    ) {
      return { top: 200 + ids.indexOf(this.id) * 400 - scrolled } as DOMRect
    })
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  const setup = () =>
    render(
      <>
        <Summary items={items} trackSection />
        {ids.map((id) => (
          <h2 key={id} id={id}>
            Titre {id}
          </h2>
        ))}
      </>
    )

  const scrollTo = (top: number) =>
    act(() => {
      scrolled = top
      fireEvent.scroll(document)
      vi.advanceTimersByTime(200)
    })

  it('should follow the reading position, down to the last section', () => {
    setup()
    expect(currentLinks()).toEqual(['#conditions'])

    scrollTo(550)
    expect(currentLinks()).toEqual(['#demarche'])

    scrollTo(1400)
    expect(currentLinks()).toEqual(['#delais'])
  })

  it('should keep the clicked section until the reader scrolls again', () => {
    setup()

    act(() => {
      fireEvent.click(screen.getByRole('link', { name: 'Documents' }))
      vi.advanceTimersByTime(20)
    })
    expect(currentLinks()).toEqual(['#documents'])

    // Défilement provoqué par le lien, puis du sommaire lui-même, puis par le lecteur
    scrollTo(1400)
    expect(currentLinks()).toEqual(['#documents'])
    act(() => {
      fireEvent.scroll(screen.getByRole('navigation'))
      vi.advanceTimersByTime(200)
    })
    expect(currentLinks()).toEqual(['#documents'])
    scrollTo(0)
    expect(currentLinks()).toEqual(['#conditions'])
  })

  it.each([
    ['wheel', () => fireEvent.wheel(document.body)],
    ['touch', () => fireEvent.touchMove(document.body)],
    ['keyboard', () => fireEvent.keyDown(document.body, { key: 'Home' })],
  ])('should release a clicked section that did not move the page (%s)', (_name, gesture) => {
    setup()
    scrollTo(1400)

    // Déjà en bas : le lien vers la dernière section ne provoque aucun défilement
    act(() => {
      fireEvent.click(screen.getByRole('link', { name: 'Délais' }))
      vi.advanceTimersByTime(200)
    })
    expect(currentLinks()).toEqual(['#delais'])

    // Un seul geste continu, sans pause
    act(() => {
      gesture()
      for (const top of [1000, 500, 0]) {
        scrolled = top
        fireEvent.scroll(document)
        vi.advanceTimersByTime(20)
      }
    })
    expect(currentLinks()).toEqual(['#conditions'])
  })

  it('should keep the clicked section when the page takes time to scroll to it', () => {
    setup()
    act(() => {
      fireEvent.click(screen.getByRole('link', { name: 'Documents' }))
      vi.advanceTimersByTime(500)
    })
    scrollTo(1400)
    expect(currentLinks()).toEqual(['#documents'])
  })
})

describe('Summary: entrée en cours visible', () => {
  const summaryHeight = 200

  // Une entrée tous les 100 px, dans une zone de 200 px de haut
  const mockLayout = (area: () => HTMLElement) => {
    vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockReturnValue(400)
    vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(summaryHeight)
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
      this: HTMLElement
    ) {
      if (this === area()) return { top: 0, bottom: summaryHeight } as DOMRect
      const rank = ['#conditions', '#demarche', '#documents', '#delais'].indexOf(
        this.getAttribute('href') ?? ''
      )
      const top = rank * 100 - area().scrollTop
      return { top, bottom: top + 20 } as DOMRect
    })
  }

  afterEach(() => vi.restoreAllMocks())

  it('should scroll its own area to the current entry, both ways', () => {
    mockLayout(() => screen.getByRole('navigation'))
    const style = { overflowY: 'auto' } as const
    const { rerender } = render(<Summary items={items} currentHref="#conditions" style={style} />)
    const nav = screen.getByRole('navigation')
    expect(nav.scrollTop).toBe(0)

    rerender(<Summary items={items} currentHref="#delais" style={style} />)
    expect(nav.scrollTop).toBe(136)

    rerender(<Summary items={items} currentHref="#demarche" style={style} />)
    expect(nav.scrollTop).toBe(84)
  })

  it('should never scroll an area that also holds the section', () => {
    mockLayout(() => screen.getByTestId('zone'))
    render(
      <div data-testid="zone" style={{ overflowY: 'auto' }}>
        <Summary items={items} currentHref="#delais" />
        <h2 id="delais">Délais</h2>
      </div>
    )
    expect(screen.getByTestId('zone').scrollTop).toBe(0)
  })

  it('should still forward its ref', () => {
    const ref = { current: null as HTMLElement | null }
    render(<Summary ref={ref} items={items} />)
    expect(ref.current).toBe(screen.getByRole('navigation'))
  })
})

describe('findCurrentSection', () => {
  it('should give their turn to last sections too short to reach the top', () => {
    // Fin d'une longue page : 1000 px sont déjà défilés, il en reste 500
    const tops = [-900, 200, 450, 700]
    const at = (offset: number) =>
      findCurrentSection(
        tops.map((top) => top + 500 - offset),
        { height: 800, scrolled: 1000 + offset, remaining: 500 - offset }
      )

    expect([0, 250, 400, 500].map(at)).toEqual([0, 1, 2, 3])
  })

  it('should start on the first section, however little there is to scroll', () => {
    const tops = [200, 450, 700]
    const atTop = (remaining: number) =>
      findCurrentSection(tops, { height: 800, scrolled: 0, remaining })

    expect([2000, 500, 100, 0].map(atTop)).toEqual([0, 0, 0, 0])
  })
})
