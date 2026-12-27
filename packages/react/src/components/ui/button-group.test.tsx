import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ButtonGroup, ButtonGroupItem } from './button-group'

describe('Component: ButtonGroup (fr-segmented)', () => {
  it('should space segments apart only in multiple selection', () => {
    render(
      <>
        <ButtonGroup type="single" aria-label="Affichage">
          <ButtonGroupItem value="liste">Liste</ButtonGroupItem>
        </ButtonGroup>
        <ButtonGroup type="multiple" aria-label="Mise en forme" defaultValue={['gras', 'italique']}>
          <ButtonGroupItem value="gras">Gras</ButtonGroupItem>
          <ButtonGroupItem value="italique">Italique</ButtonGroupItem>
        </ButtonGroup>
      </>
    )

    expect(screen.getByRole('radiogroup', { name: 'Affichage' })).not.toHaveClass('gap-1')
    expect(screen.getByRole('group', { name: 'Mise en forme' })).toHaveClass('gap-1')
  })

  describe('required', () => {
    const setup = (required?: boolean) => {
      const onValueChange = vi.fn()
      render(
        <ButtonGroup
          type="single"
          required={required}
          defaultValue="liste"
          onValueChange={onValueChange}
          aria-label="Affichage"
        >
          <ButtonGroupItem value="liste">Liste</ButtonGroupItem>
          <ButtonGroupItem value="carte">Carte</ButtonGroupItem>
        </ButtonGroup>
      )
      return { onValueChange, user: userEvent.setup() }
    }

    it('should clear the selection on a second click by default', async () => {
      const { onValueChange, user } = setup()
      await user.click(screen.getByRole('radio', { name: 'Liste' }))
      expect(onValueChange).toHaveBeenCalledWith('')
      expect(screen.getByRole('radiogroup')).not.toHaveAttribute('aria-required')
    })

    it('should keep the active option on click, Enter and Space', async () => {
      const { onValueChange, user } = setup(true)
      const liste = screen.getByRole('radio', { name: 'Liste' })
      await user.click(liste)
      await user.keyboard('{Enter}')
      await user.keyboard(' ')
      expect(onValueChange).not.toHaveBeenCalled()
      expect(liste).toBeChecked()
      expect(screen.getByRole('radiogroup')).toHaveAttribute('aria-required', 'true')
    })

    it('should still switch option with the mouse and the arrows', async () => {
      const { onValueChange, user } = setup(true)
      await user.click(screen.getByRole('radio', { name: 'Carte' }))
      expect(onValueChange).toHaveBeenLastCalledWith('carte')
      await user.keyboard('{ArrowRight}')
      expect(onValueChange).toHaveBeenLastCalledWith('liste')
      expect(screen.getByRole('radio', { name: 'Liste' })).toBeChecked()
    })
  })
})
