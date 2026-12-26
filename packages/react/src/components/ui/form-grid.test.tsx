import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Autocomplete } from './autocomplete'
import { FormGrid, FormGridItem } from './form-grid'
import { Input, PasswordInput, Textarea } from './input'
import { Modal, ModalContent, ModalTitle } from './modal'
import { RadioGroup, RadioGroupItem } from './radio'
import { Sheet, SheetBody, SheetContent, SheetFooter, SheetHeader, SheetTitle } from './sheet'

describe('Component: FormGrid', () => {
  it('repère le libellé, l’aide et le message de chaque champ pour les aligner', () => {
    const { container } = render(
      <FormGrid>
        <Input label="Port" hint="Entre 1 et 65535" error="Obligatoire" />
        <PasswordInput label="Mot de passe" />
        <Textarea label="Message" />
        <RadioGroup legend="Transport">
          <RadioGroupItem value="tcp" label="TCP" />
        </RadioGroup>
      </FormGrid>
    )
    expect(container.querySelectorAll('[data-field="root"]')).toHaveLength(4)
    expect(
      container.querySelectorAll('[data-field="root"] > [data-field-part="label"]')
    ).toHaveLength(4)
    expect(screen.getByText('Entre 1 et 65535')).toHaveAttribute('data-field-part', 'hint')
    expect(screen.getByRole('alert')).toHaveAttribute('data-field-part', 'message')
  })

  it('relie la grille au champ d’une autocomplétion et d’un conteneur', () => {
    const { container } = render(
      <FormGrid>
        <FormGridItem className="col-span-2">
          <Autocomplete label="Service" options={[]} />
        </FormGridItem>
      </FormGrid>
    )
    expect(
      container.querySelector(
        '[data-field="wrapper"].col-span-2 > [data-field="wrapper"] > [data-field="wrapper"] > [data-field="root"]'
      )
    ).not.toBeNull()
  })
})

describe('Component: Modal', () => {
  it.each([
    ['sm', 'max-w-[25rem]'],
    ['md', 'max-w-[37.5rem]'],
    ['lg', 'max-w-[50rem]'],
  ] as const)('taille %s : largeur du DSFR', (size, width) => {
    render(
      <Modal open>
        <ModalContent size={size} aria-describedby={undefined}>
          <ModalTitle>Titre</ModalTitle>
        </ModalContent>
      </Modal>
    )
    expect(screen.getByRole('dialog')).toHaveClass(width)
  })
})

describe('Component: Sheet', () => {
  const sheet = (props: React.ComponentProps<typeof SheetContent>) =>
    render(
      <Sheet open>
        <SheetContent aria-describedby={undefined} {...props}>
          <SheetHeader data-testid="entete">
            <SheetTitle>Titre</SheetTitle>
          </SheetHeader>
          <SheetBody data-testid="corps" />
          <SheetFooter data-testid="pied" />
        </SheetContent>
      </Sheet>
    )

  it('garde sa largeur et ses marges par défaut', () => {
    sheet({})
    expect(screen.getByRole('dialog')).toHaveClass('w-3/4', 'sm:max-w-sm', 'p-6')
    expect(screen.getByTestId('entete')).not.toHaveClass('border-b')
  })

  it('fixe l’en-tête et le pied avec `fixedActions`, seul le corps défile', () => {
    sheet({ size: 'lg', fixedActions: true })
    expect(screen.getByRole('dialog')).toHaveClass('w-full', 'sm:max-w-[44rem]', 'flex-col', 'p-0')
    expect(screen.getByTestId('entete')).toHaveClass('border-b')
    expect(screen.getByTestId('corps')).toHaveClass('overflow-y-auto')
    expect(screen.getByTestId('pied')).toHaveClass('border-t')
  })
})
