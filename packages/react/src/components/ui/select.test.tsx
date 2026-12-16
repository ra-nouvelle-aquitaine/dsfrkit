import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select'

function Options() {
  return (
    <SelectContent>
      <SelectItem value="idf">Île-de-France</SelectItem>
      <SelectItem value="na">Nouvelle-Aquitaine</SelectItem>
    </SelectContent>
  )
}

describe('Component: Select (fr-select-group)', () => {
  it('relie le libellé, l’aide et le message d’erreur au déclencheur', () => {
    render(
      <Select required>
        <SelectTrigger
          label="Région"
          hint="Région de résidence"
          error="Veuillez sélectionner une région"
        >
          <SelectValue placeholder="Sélectionnez une région" />
        </SelectTrigger>
        <Options />
      </Select>
    )

    const trigger = screen.getByLabelText(/Région/)
    expect(trigger).toBe(screen.getByRole('combobox', { name: /Région/ }))
    expect(trigger).toHaveAttribute('aria-invalid', 'true')
    expect(trigger).toHaveAttribute('aria-required', 'true')

    const error = screen.getByRole('alert')
    expect(error).toHaveTextContent('Veuillez sélectionner une région')
    const hint = screen.getByText('Région de résidence')
    expect(trigger.getAttribute('aria-describedby')?.split(' ')).toEqual([hint.id, error.id])
    expect(trigger).toHaveClass('shadow-[inset_0_-2px_0_0_theme(colors.destructive.DEFAULT)]')
    // L'astérisque est décoratif.
    expect(screen.getByText('*')).toHaveAttribute('aria-hidden', 'true')
  })

  it('annonce le succès sans marquer le champ invalide', () => {
    render(
      <Select>
        <SelectTrigger label="Région" success="Région enregistrée" id="region">
          <SelectValue placeholder="Sélectionnez une région" />
        </SelectTrigger>
        <Options />
      </Select>
    )

    const trigger = screen.getByRole('combobox', { name: 'Région' })
    expect(trigger).toHaveAttribute('id', 'region')
    expect(trigger).not.toHaveAttribute('aria-invalid')
    expect(screen.getByRole('status')).toHaveAttribute('id', 'region-success')
    expect(trigger).toHaveAttribute('aria-describedby', 'region-success')
  })

  it('donne le focus au déclencheur au clic sur le libellé, sans ouvrir la liste', async () => {
    const user = userEvent.setup()
    render(
      <Select>
        <SelectTrigger label="Région">
          <SelectValue placeholder="Sélectionnez une région" />
        </SelectTrigger>
        <Options />
      </Select>
    )

    await user.click(screen.getByText('Région'))
    const trigger = screen.getByRole('combobox', { name: 'Région' })
    expect(trigger).toHaveFocus()
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('garde le rendu historique sans les nouvelles props', () => {
    const { container } = render(
      <div>
        <label htmlFor="pays">Pays</label>
        <Select>
          <SelectTrigger id="pays" variant="error" aria-describedby="pays-erreur">
            <SelectValue placeholder="Sélectionnez un pays" />
          </SelectTrigger>
          <Options />
        </Select>
      </div>
    )

    const trigger = screen.getByRole('combobox', { name: 'Pays' })
    // Le déclencheur reste l'enfant direct : aucun conteneur ajouté.
    expect(trigger.parentElement).toBe(container.firstChild)
    expect(trigger).toHaveAttribute('aria-describedby', 'pays-erreur')
    expect(trigger).not.toHaveAttribute('aria-invalid')
    expect(trigger).toHaveClass('shadow-[inset_0_-2px_0_0_theme(colors.destructive.DEFAULT)]')
  })
})

describe('Component: Select, message d’état ajouté après coup', () => {
  it('garde le même déclencheur et son focus quand une erreur apparaît', async () => {
    const user = userEvent.setup()
    const { rerender } = render(
      <Select defaultValue="na">
        <SelectTrigger aria-label="Région">
          <SelectValue />
        </SelectTrigger>
        <Options />
      </Select>
    )

    const trigger = screen.getByRole('combobox', { name: 'Région' })
    const parent = trigger.parentElement
    await user.tab()
    expect(trigger).toHaveFocus()

    rerender(
      <Select defaultValue="na">
        <SelectTrigger aria-label="Région" error="Région indisponible">
          <SelectValue />
        </SelectTrigger>
        <Options />
      </Select>
    )

    expect(screen.getByRole('combobox', { name: 'Région' })).toBe(trigger)
    expect(trigger.parentElement).toBe(parent)
    expect(trigger).toHaveFocus()
    expect(trigger).toHaveTextContent('Nouvelle-Aquitaine')

    const error = screen.getByRole('alert')
    expect(error).toHaveTextContent('Région indisponible')
    expect(trigger).toHaveAttribute('aria-invalid', 'true')
    expect(trigger).toHaveAttribute('aria-describedby', error.id)
  })
})
