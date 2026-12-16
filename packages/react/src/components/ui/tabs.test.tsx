import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import * as React from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs'

/** Géométrie simulée : liste de 300 px, trois onglets de 150 px (le dernier déborde). */
function mockLayout() {
  const rect = (left: number, width: number) =>
    ({ left, right: left + width, width, top: 0, bottom: 40, height: 40, x: left, y: 0 }) as DOMRect
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
    this: HTMLElement
  ) {
    if (this.getAttribute('role') === 'tablist') return rect(0, 300)
    if (this.getAttribute('role') === 'tab') {
      const index = Array.from(this.parentElement?.children ?? []).indexOf(this)
      const scrollLeft = this.parentElement?.scrollLeft ?? 0
      return rect(12 + index * 154 - scrollLeft, 150)
    }
    return rect(0, 0)
  })
  const scrollTo = vi.fn(function (this: HTMLElement, options: ScrollToOptions) {
    this.scrollLeft = options.left ?? 0
  })
  HTMLElement.prototype.scrollTo = scrollTo as unknown as HTMLElement['scrollTo']
  return scrollTo
}

function Example(props: React.ComponentProps<typeof Tabs>) {
  return (
    <Tabs {...props}>
      <TabsList>
        <TabsTrigger value="informations">Informations</TabsTrigger>
        <TabsTrigger value="documents">Documents</TabsTrigger>
        <TabsTrigger value="historique">Historique</TabsTrigger>
      </TabsList>
      <TabsContent value="informations">Informations</TabsContent>
      <TabsContent value="documents">Documents</TabsContent>
      <TabsContent value="historique">Historique</TabsContent>
    </Tabs>
  )
}

function Controlled() {
  const [value, setValue] = React.useState('informations')
  return (
    <>
      <button type="button" onClick={() => setValue('historique')}>
        Voir l'historique
      </button>
      <Example value={value} onValueChange={setValue} />
    </>
  )
}

const originalScrollTo = HTMLElement.prototype.scrollTo
const originalScrollIntoView = HTMLElement.prototype.scrollIntoView

describe('Component: Tabs (fr-tabs)', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    HTMLElement.prototype.scrollTo = originalScrollTo
    HTMLElement.prototype.scrollIntoView = originalScrollIntoView
  })

  it("ramène l'onglet actif dans la vue au montage, sans faire défiler la page", () => {
    const scrollTo = mockLayout()
    const scrollIntoView = vi.fn()
    HTMLElement.prototype.scrollIntoView = scrollIntoView
    render(<Example defaultValue="historique" />)

    // Onglet 3 : droite à 12 + 2 × 154 + 150 = 470 px, liste de 300 px, marge DSFR de 16 px.
    expect(scrollTo).toHaveBeenCalledWith({ left: 186, behavior: 'auto' })
    expect(scrollIntoView).not.toHaveBeenCalled()
  })

  it("ne défile pas quand l'onglet actif est déjà visible", () => {
    const scrollTo = mockLayout()
    render(<Example defaultValue="informations" />)
    expect(scrollTo).not.toHaveBeenCalled()
  })

  it("ramène dans la vue l'onglet sélectionné, y compris en mode contrôlé", async () => {
    const scrollTo = mockLayout()
    render(<Controlled />)
    expect(scrollTo).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole('button', { name: "Voir l'historique" }))
    await waitFor(() =>
      expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ left: 186 }))
    )
    expect(screen.getByRole('tab', { name: 'Historique' })).toHaveAttribute('data-state', 'active')
  })

  it("garde visible l'onglet focalisé au clavier", () => {
    const scrollTo = mockLayout()
    render(<Example defaultValue="informations" activationMode="manual" />)
    fireEvent.focus(screen.getByRole('tab', { name: 'Historique' }))
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ left: 186 }))
  })

  it('ignore les flèches combinées à Alt, Ctrl, Meta ou Maj (DSFR #1545)', async () => {
    mockLayout()
    render(<Example defaultValue="informations" />)
    const first = screen.getByRole('tab', { name: 'Informations' })
    first.focus()
    for (const modifier of ['altKey', 'ctrlKey', 'metaKey', 'shiftKey']) {
      fireEvent.keyDown(first, { key: 'ArrowRight', [modifier]: true })
      // Radix déplace le focus dans un setTimeout : on laisse passer un tour.
      await new Promise((resolve) => setTimeout(resolve, 0))
      expect(document.activeElement).toBe(first)
    }
    fireEvent.keyDown(first, { key: 'ArrowRight' })
    await waitFor(() =>
      expect(document.activeElement).toBe(screen.getByRole('tab', { name: 'Documents' }))
    )
  })

  it('signale le débordement par les attributs data-overflow-*', () => {
    mockLayout()
    vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(500)
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(300)
    render(<Example defaultValue="informations" />)
    const list = screen.getByRole('tablist')
    expect(list).toHaveAttribute('data-overflow-end')
    expect(list).not.toHaveAttribute('data-overflow-start')

    list.scrollLeft = 200
    fireEvent.scroll(list)
    expect(list).toHaveAttribute('data-overflow-start')
    expect(list).not.toHaveAttribute('data-overflow-end')
  })

  it('la liste ne peint aucun fond ; le panneau porte le fond par défaut comme fr-tabs', () => {
    render(<Example defaultValue="informations" />)
    expect(screen.getByRole('tablist').className).not.toMatch(/(^|\s)bg-/)
    expect(screen.getByRole('tabpanel')).toHaveClass('bg-background')
    expect(screen.getByRole('tab', { name: 'Informations' }).className).toContain(
      'data-[state=active]:bg-background'
    )
  })
})

describe('Component: Tabs, géométrie qui change après le montage', () => {
  /** ResizeObserver simulé : garde les éléments observés et rappelle à la demande. */
  class FakeResizeObserver {
    static instances: FakeResizeObserver[] = []
    observed = new Set<Element>()
    disconnected = false
    constructor(public callback: ResizeObserverCallback) {
      FakeResizeObserver.instances.push(this)
    }
    observe(element: Element) {
      this.observed.add(element)
    }
    unobserve(element: Element) {
      this.observed.delete(element)
    }
    disconnect() {
      this.disconnected = true
      this.observed.clear()
    }
    trigger() {
      this.callback([], this as unknown as ResizeObserver)
    }
  }

  let resolveFonts: () => void
  let scrollWidth: number

  beforeEach(() => {
    FakeResizeObserver.instances = []
    vi.stubGlobal('ResizeObserver', FakeResizeObserver)
    const ready = new Promise<void>((resolve) => {
      resolveFonts = resolve
    })
    Object.defineProperty(document, 'fonts', { configurable: true, value: { ready } })
    scrollWidth = 300
    vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockImplementation(() => scrollWidth)
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(300)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    delete (document as { fonts?: unknown }).fonts
    HTMLElement.prototype.scrollTo = originalScrollTo
  })

  it('recalcule les ombres et le défilement une fois les polices chargées', async () => {
    mockLayout()
    // Comme dans un navigateur, faire défiler la liste émet un événement « scroll ».
    const scrollTo = vi.fn(function (this: HTMLElement, options: ScrollToOptions) {
      this.scrollLeft = options.left ?? 0
      this.dispatchEvent(new Event('scroll'))
    })
    HTMLElement.prototype.scrollTo = scrollTo as unknown as HTMLElement['scrollTo']
    // Avant les polices, la liste semble tenir sans défiler.
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
      this: HTMLElement
    ) {
      const width = scrollWidth === 300 ? 90 : 150
      if (this.getAttribute('role') === 'tablist') {
        return { left: 0, right: 300, width: 300, top: 0, bottom: 40, height: 40 } as DOMRect
      }
      const index = Array.from(this.parentElement?.children ?? []).indexOf(this)
      const left = 12 + index * (width + 4) - (this.parentElement?.scrollLeft ?? 0)
      return { left, right: left + width, width, top: 0, bottom: 40, height: 40 } as DOMRect
    })
    render(<Example defaultValue="historique" />)
    const list = screen.getByRole('tablist')
    expect(list).not.toHaveAttribute('data-overflow-end')
    expect(scrollTo).not.toHaveBeenCalled()

    // Les polices élargissent les onglets.
    scrollWidth = 500
    resolveFonts()
    await waitFor(() => expect(list).toHaveAttribute('data-overflow-start'))
    expect(scrollTo).toHaveBeenCalledWith({ left: 186, behavior: 'auto' })
  })

  it('observe chaque onglet, y compris ceux ajoutés, et se déconnecte au démontage', async () => {
    mockLayout()
    const { rerender, unmount } = render(
      <Tabs defaultValue="a">
        <TabsList>
          <TabsTrigger value="a">Informations</TabsTrigger>
          <TabsTrigger value="b">Documents</TabsTrigger>
        </TabsList>
      </Tabs>
    )
    const list = screen.getByRole('tablist')
    const [observer] = FakeResizeObserver.instances
    expect(observer.observed).toContain(list)
    for (const tab of screen.getAllByRole('tab')) expect(observer.observed).toContain(tab)

    // Un onglet élargi (police, libellé) fait apparaître l'ombre.
    scrollWidth = 500
    observer.trigger()
    await waitFor(() => expect(list).toHaveAttribute('data-overflow-end'))

    // Un onglet retiré la fait disparaître, un onglet ajouté est observé.
    scrollWidth = 300
    rerender(
      <Tabs defaultValue="a">
        <TabsList>
          <TabsTrigger value="a">Informations</TabsTrigger>
        </TabsList>
      </Tabs>
    )
    await waitFor(() => expect(list).not.toHaveAttribute('data-overflow-end'))

    scrollWidth = 500
    rerender(
      <Tabs defaultValue="a">
        <TabsList>
          <TabsTrigger value="a">Informations</TabsTrigger>
          <TabsTrigger value="c">Historique</TabsTrigger>
        </TabsList>
      </Tabs>
    )
    await waitFor(() => expect(list).toHaveAttribute('data-overflow-end'))
    expect(observer.observed).toContain(screen.getByRole('tab', { name: 'Historique' }))

    unmount()
    expect(observer.disconnected).toBe(true)
    // Les polices chargées après le démontage ne touchent plus au composant.
    resolveFonts()
    await Promise.resolve()
  })
})
