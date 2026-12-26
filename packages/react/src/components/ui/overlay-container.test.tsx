import { render, screen } from '@testing-library/react'
import * as React from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { revealInViewport } from '../../lib/overlay-container'
import { Modal, ModalContent, ModalDescription, ModalTitle } from './modal'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from './sheet'

/** Conteneur `relative overflow-hidden` dont l'élément est passé en `container`. */
function DansUnConteneur({ children }: { children: (el: HTMLElement | null) => React.ReactNode }) {
  const [el, setEl] = React.useState<HTMLDivElement | null>(null)
  return (
    <div ref={setEl} data-testid="conteneur" className="relative overflow-hidden">
      {children(el)}
    </div>
  )
}

const overlayDe = (dialog: HTMLElement) =>
  dialog.parentElement?.querySelector<HTMLElement>('[data-state="open"]:not([role="dialog"])')

describe('Sheet : prop container', () => {
  it('ouvre le tiroir dans le conteneur, en position absolue', () => {
    render(
      <DansUnConteneur>
        {(el) => (
          <Sheet open>
            <SheetContent container={el}>
              <SheetTitle>Filtres</SheetTitle>
              <SheetDescription>Affinez la liste.</SheetDescription>
            </SheetContent>
          </Sheet>
        )}
      </DansUnConteneur>
    )
    const dialog = screen.getByRole('dialog', { name: 'Filtres' })
    expect(screen.getByTestId('conteneur')).toContainElement(dialog)
    expect(dialog).toHaveClass('absolute', 'max-w-full', 'max-h-[100dvh]', 'overflow-y-auto')
    expect(dialog).not.toHaveClass('fixed')
    const overlay = overlayDe(dialog)
    expect(overlay).toHaveClass('absolute', 'inset-0')
    expect(overlay).not.toHaveClass('fixed')
  })

  it('garde le rendu plein écran par défaut', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetTitle>Filtres</SheetTitle>
          <SheetDescription>Affinez la liste.</SheetDescription>
        </SheetContent>
      </Sheet>
    )
    const dialog = screen.getByRole('dialog', { name: 'Filtres' })
    expect(dialog.parentElement).toBe(document.body)
    expect(dialog).toHaveClass('fixed')
    expect(dialog).not.toHaveClass('absolute', 'max-w-full')
    expect(overlayDe(dialog)).toHaveClass('fixed')
  })
})

describe('Modal : prop container', () => {
  it('ouvre la modale dans le conteneur, en position absolue', () => {
    render(
      <DansUnConteneur>
        {(el) => (
          <Modal open>
            <ModalContent container={el} size="sm">
              <ModalTitle>Supprimer le dossier ?</ModalTitle>
              <ModalDescription>Cette action est définitive.</ModalDescription>
            </ModalContent>
          </Modal>
        )}
      </DansUnConteneur>
    )
    const dialog = screen.getByRole('dialog', { name: 'Supprimer le dossier ?' })
    expect(screen.getByTestId('conteneur')).toContainElement(dialog)
    expect(dialog).toHaveClass(
      'absolute',
      'max-w-[25rem]',
      'max-h-[min(calc(100%-2rem),calc(100dvh-2rem))]'
    )
    expect(dialog).not.toHaveClass('fixed', 'max-h-[calc(100vh-2rem)]')
    const overlay = overlayDe(dialog)
    expect(overlay).toHaveClass('absolute')
    expect(overlay).not.toHaveClass('fixed')
  })

  it('garde le rendu plein écran par défaut', () => {
    render(
      <Modal open>
        <ModalContent>
          <ModalTitle>Titre</ModalTitle>
          <ModalDescription>Description</ModalDescription>
        </ModalContent>
      </Modal>
    )
    const dialog = screen.getByRole('dialog', { name: 'Titre' })
    expect(dialog.parentElement).toBe(document.body)
    expect(dialog).toHaveClass('fixed', 'max-h-[calc(100vh-2rem)]', 'md:max-h-[80vh]')
    expect(dialog).not.toHaveClass('absolute')
    expect(overlayDe(dialog)).toHaveClass('fixed')
  })
})

describe('revealInViewport', () => {
  afterEach(() => vi.restoreAllMocks())

  const evenementSur = (top: number, height: number) => {
    const element = document.createElement('div')
    element.getBoundingClientRect = () => ({ top, bottom: top + height, height }) as DOMRect
    element.scrollIntoView = vi.fn()
    const event = new Event('focusScope.autoFocusOnMount')
    element.addEventListener(event.type, revealInViewport)
    element.dispatchEvent(event)
    return element.scrollIntoView as ReturnType<typeof vi.fn>
  }

  it('ne fait pas défiler une superposition déjà visible', () => {
    expect(evenementSur(100, 300)).not.toHaveBeenCalled()
  })

  it('fait défiler jusqu’à une superposition sortie de l’écran', () => {
    expect(evenementSur(-400, 300)).toHaveBeenCalledWith({ block: 'nearest' })
  })

  it('aligne par le haut une superposition plus haute que l’écran', () => {
    expect(evenementSur(-400, window.innerHeight + 200)).toHaveBeenCalledWith({ block: 'start' })
  })

  it('compte la marge de défilement comme hors de l’écran', () => {
    vi.spyOn(window, 'getComputedStyle').mockReturnValue({
      scrollMarginTop: '80px',
      scrollMarginBottom: '0px',
    } as CSSStyleDeclaration)
    const scroll = evenementSur(20, 300)
    expect(scroll).toHaveBeenCalledWith({ block: 'nearest' })
  })

  it('mesure la position finale, hors animation d’entrée, puis reprend l’animation', () => {
    const animation = {
      currentTime: 0 as number | null,
      effect: { getComputedTiming: () => ({ endTime: 500 }) },
    }
    const tempsVus: Array<number | null> = []
    const element = document.createElement('div')
    // Au début du glissement, le tiroir est décalé hors de l'écran ; à la fin, il est visible.
    element.getBoundingClientRect = () => {
      tempsVus.push(animation.currentTime)
      return (
        animation.currentTime === 500
          ? { top: 400, bottom: 600, height: 200 }
          : { top: 600, bottom: 800, height: 200 }
      ) as DOMRect
    }
    element.getAnimations = () => [animation as unknown as Animation]
    element.scrollIntoView = vi.fn()
    element.addEventListener('ouverture', revealInViewport)
    element.dispatchEvent(new Event('ouverture'))
    expect(tempsVus).toEqual([500])
    expect(element.scrollIntoView).not.toHaveBeenCalled()
    expect(animation.currentTime).toBe(0)
  })
})
