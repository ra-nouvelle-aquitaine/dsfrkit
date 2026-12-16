import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { RadioGroup, RadioGroupItem } from './radio'

describe('Component: Radio (DSFR/Radix)', () => {
  it('should properly link group items and permit keyboard/mouse selections', async () => {
    const user = userEvent.setup()

    render(
      <RadioGroup defaultValue="choice2" aria-label="Choices">
        <RadioGroupItem value="choice1" label="Prélèvement" id="r1" />
        <RadioGroupItem value="choice2" label="Chèque" id="r2" />
      </RadioGroup>
    )

    const radio1 = screen.getByRole('radio', { name: 'Prélèvement' })
    const radio2 = screen.getByRole('radio', { name: 'Chèque' })

    // By default choice 2 is selected
    expect(radio2).toBeChecked()
    expect(radio1).not.toBeChecked()

    // The user decides to use choice 1
    await user.click(radio1)

    // The react state propagates the toggle across the radix context
    expect(radio1).toBeChecked()
    expect(radio2).not.toBeChecked()
  })

  it('should connect ARIA definitions for hints and descriptions', () => {
    render(
      <RadioGroup>
        <RadioGroupItem value="a" label="Titre" hint="Sous-titre informatif" />
      </RadioGroup>
    )

    // Radix radio groups bind the item correctly
    const radio = screen.getByRole('radio', { name: 'Titre' })
    const ariaDescribedBy = radio.getAttribute('aria-describedby')

    expect(ariaDescribedBy).toBeDefined()
    // Finding the physical description block
    const matchingHint = screen.getByText('Sous-titre informatif')
    expect(matchingHint.getAttribute('id')).toBe(ariaDescribedBy)
  })
})

describe('Component: Radio riche (fr-radio-rich)', () => {
  it('should select the option from anywhere on the card and keep the pictogram decorative', async () => {
    const user = userEvent.setup()

    render(
      <RadioGroup aria-label="Retrait">
        <RadioGroupItem
          value="mairie"
          label="En mairie"
          hint="Sur rendez-vous"
          pictogram={<svg data-testid="picto-mairie" />}
        />
        <RadioGroupItem
          value="domicile"
          label="À domicile"
          pictogram={<svg data-testid="picto-domicile" />}
        />
      </RadioGroup>
    )

    const mairie = screen.getByRole('radio', { name: 'En mairie Sur rendez-vous' })
    // L'aide est dans le libellé : elle n'est pas répétée en description.
    expect(mairie).not.toHaveAttribute('aria-describedby')

    const picto = screen.getByTestId('picto-domicile')
    expect(picto.parentElement).toHaveAttribute('aria-hidden', 'true')

    await user.click(screen.getByText('À domicile'))
    expect(screen.getByRole('radio', { name: 'À domicile' })).toBeChecked()
    expect(mairie).not.toBeChecked()
  })
})

describe('Component: RadioGroup en fieldset (fr-fieldset)', () => {
  it('nomme le groupe par sa légende et relie aide et erreur', () => {
    render(
      <RadioGroup
        legend="Civilité"
        hint="Telle qu'indiquée sur votre pièce d'identité"
        error="Veuillez sélectionner une civilité"
        required
      >
        <RadioGroupItem value="mme" label="Madame" />
        <RadioGroupItem value="m" label="Monsieur" />
      </RadioGroup>
    )

    const group = screen.getByRole('radiogroup', { name: /Civilité/ })
    expect(group.tagName).toBe('FIELDSET')
    expect(group).toHaveAttribute('aria-invalid', 'true')
    expect(group).toHaveAttribute('aria-required', 'true')

    const error = screen.getByRole('alert')
    expect(error).toHaveTextContent('Veuillez sélectionner une civilité')
    const hint = screen.getByText("Telle qu'indiquée sur votre pièce d'identité")
    expect(group.getAttribute('aria-describedby')?.split(' ')).toEqual([hint.id, error.id])
    expect(group).toHaveAccessibleDescription(
      "Telle qu'indiquée sur votre pièce d'identité Veuillez sélectionner une civilité"
    )

    // Les options passent en état d'erreur.
    expect(screen.getByRole('radio', { name: 'Madame' })).toHaveClass('border-destructive')
  })

  it('annonce le succès et garde la variante explicite d’une option', () => {
    render(
      <RadioGroup legend="Livraison" success="Choix enregistré">
        <RadioGroupItem value="a" label="Standard" />
        <RadioGroupItem value="b" label="Express" variant="default" />
      </RadioGroup>
    )

    const group = screen.getByRole('radiogroup', { name: 'Livraison' })
    expect(group).not.toHaveAttribute('aria-invalid')
    expect(screen.getByRole('status')).toHaveTextContent('Choix enregistré')
    expect(screen.getByRole('radio', { name: 'Standard' })).toHaveClass('border-success')
    expect(screen.getByRole('radio', { name: 'Express' })).toHaveClass('border-primary')
  })

  it('garde le rendu historique sans les nouvelles props', () => {
    const { container } = render(
      <fieldset>
        <legend id="legende-manuelle">Mode de paiement</legend>
        <RadioGroup aria-labelledby="legende-manuelle" className="flex flex-row">
          <RadioGroupItem value="cb" label="Carte" />
        </RadioGroup>
      </fieldset>
    )

    const group = screen.getByRole('radiogroup', { name: 'Mode de paiement' })
    expect(group.tagName).toBe('DIV')
    expect(group).toHaveClass('gap-3', 'flex', 'flex-row')
    expect(group).not.toHaveAttribute('aria-describedby')
    expect(group).not.toHaveAttribute('aria-invalid')
    expect(container.querySelectorAll('fieldset')).toHaveLength(1)
    expect(screen.getByRole('radio', { name: 'Carte' })).toHaveClass('border-primary')
  })
})

describe('Component: RadioGroup, message d’état ajouté après coup', () => {
  it('garde la même racine, la valeur choisie et le focus quand une erreur apparaît', async () => {
    const user = userEvent.setup()
    const { rerender } = render(
      <RadioGroup aria-label="Retrait" defaultValue="mairie">
        <RadioGroupItem value="mairie" label="En mairie" />
        <RadioGroupItem value="domicile" label="À domicile" />
      </RadioGroup>
    )

    const group = screen.getByRole('radiogroup', { name: 'Retrait' })
    const domicile = screen.getByRole('radio', { name: 'À domicile' })
    await user.click(domicile)
    expect(domicile).toBeChecked()
    expect(domicile).toHaveFocus()

    rerender(
      <RadioGroup aria-label="Retrait" defaultValue="mairie" error="Choix indisponible">
        <RadioGroupItem value="mairie" label="En mairie" />
        <RadioGroupItem value="domicile" label="À domicile" />
      </RadioGroup>
    )

    // Aucun remontage : mêmes nœuds DOM, valeur non contrôlée et focus conservés.
    expect(screen.getByRole('radiogroup', { name: 'Retrait' })).toBe(group)
    expect(screen.getByRole('radio', { name: 'À domicile' })).toBe(domicile)
    expect(domicile).toBeChecked()
    expect(domicile).toHaveFocus()

    const error = screen.getByRole('alert')
    expect(error).toHaveTextContent('Choix indisponible')
    expect(group).toHaveAttribute('aria-invalid', 'true')
    expect(group).toHaveAttribute('aria-describedby', error.id)
    expect(domicile).toHaveClass('border-destructive')

    rerender(
      <RadioGroup aria-label="Retrait" defaultValue="mairie">
        <RadioGroupItem value="mairie" label="En mairie" />
        <RadioGroupItem value="domicile" label="À domicile" />
      </RadioGroup>
    )
    expect(screen.getByRole('radiogroup', { name: 'Retrait' })).toBe(group)
    expect(domicile).toBeChecked()
    expect(group).not.toHaveAttribute('aria-invalid')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
