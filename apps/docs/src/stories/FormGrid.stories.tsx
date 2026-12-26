import {
  Autocomplete,
  FormGrid,
  FormGridItem,
  Input,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'

const meta = {
  title: 'Inputs/FormGrid',
  component: FormGrid,
  parameters: {
    docs: {
      description: {
        component: `Grille de formulaire : les champs d'une même ligne partagent leurs rangées (libellé, aide, saisie, message). Les zones de saisie restent alignées quand une seule aide passe sur deux lignes, ou quand un seul champ affiche une erreur.

**Aussi appelé :** formulaire à plusieurs colonnes, \`fr-fieldset__element--inline\` (DSFR), \`Form.Row\` (Bootstrap).

**Quand l'utiliser ?** Dès que deux champs se suivent sur une même ligne : adresse, dates de début et de fin, port et protocole.

**Ne pas l'utiliser pour :**
- un formulaire sur une seule colonne : un conteneur \`space-y-6\` suffit ;
- une grille de cartes ou de tuiles : \`Grid\` ou \`TileGrid\`.

**Bonnes pratiques :**
- Le nombre de colonnes se donne par \`className\` (\`sm:grid-cols-2\`) ; une seule colonne par défaut.
- S'y placent sans réglage : \`Input\`, \`Textarea\`, \`PasswordInput\`, \`Autocomplete\`, \`DatePicker\`, \`Select\` avec un \`label\` sur \`SelectTrigger\` et \`RadioGroup\` avec une \`legend\`.
- Pour étendre un champ sur plusieurs colonnes : \`FormGridItem className="sm:col-span-2"\` autour de lui.
- L'écart entre deux lignes est de 24 px ; ne pas ajouter de \`gap-y-*\`.
`,
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof FormGrid>

export default meta
type Story = StoryObj<typeof meta>

const services = [
  { value: 'ldap', label: 'Annuaire' },
  { value: 'smtp', label: 'Relais de messagerie' },
]

const top = (element: HTMLElement) => Math.round(element.getBoundingClientRect().top)

/** Une aide longue, un champ sans aide et une erreur : les saisies restent sur la même ligne. */
export const Default: Story = {
  render: () => (
    <div className="max-w-2xl space-y-6">
      <FormGrid className="grid-cols-2">
        <Input
          label="Validité (jours)"
          hint="365 jours au plus, soit la durée de vie habituelle d'un modèle de machine virtuelle dans le parc."
        />
        <Input label="Nombre de serveurs" />
        <Input label="Port" error="Le port est obligatoire." />
        <Autocomplete label="Service cible" options={services} />
        <Select>
          <SelectTrigger label="Forge" hint="Hébergeur du dépôt">
            <SelectValue placeholder="Choisir…" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="gitlab">GitLab</SelectItem>
          </SelectContent>
        </Select>
        <Input label="Dépôt" />
        <RadioGroup legend="Transport" className="flex gap-6">
          <RadioGroupItem value="tcp" label="TCP" />
          <RadioGroupItem value="udp" label="UDP" />
        </RadioGroup>
        <Input label="Délai" hint="En secondes" />
        <FormGridItem className="col-span-2" data-testid="large">
          <Textarea label="Message" />
        </FormGridItem>
      </FormGrid>
      <Input label="Champ suivant" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const field = (name: string) => canvas.getByRole('textbox', { name })
    await expect(top(field('Validité (jours)'))).toBe(
      top(canvas.getByLabelText('Nombre de serveurs'))
    )
    await expect(top(field('Port'))).toBe(top(canvas.getByLabelText('Service cible')))
    await expect(top(canvas.getByLabelText('Forge'))).toBe(top(field('Dépôt')))
    const message = field('Message').getBoundingClientRect()
    await expect(Math.round(message.width)).toBe(
      Math.round(canvas.getByTestId('large').getBoundingClientRect().width)
    )
    // 24 px entre la grille et le champ qui la suit, comme entre deux lignes.
    await expect(
      Math.round(canvas.getByText('Champ suivant').getBoundingClientRect().top - message.bottom)
    ).toBeLessThanOrEqual(32)
  },
}
