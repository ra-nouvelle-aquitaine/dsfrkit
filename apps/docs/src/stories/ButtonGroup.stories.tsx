import { ButtonGroup, ButtonGroupItem } from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Inputs/ButtonGroup',
  component: ButtonGroup,
  parameters: {
    docs: {
      description: {
        component: `Contrôle segmenté : groupe de boutons à bascule pour choisir une option, ou plusieurs, parmi quelques-unes, par exemple un mode d'affichage.

**Aussi appelé :** segmented control, toggle group (Radix, shadcn), ToggleButtonGroup (MUI), sélecteur de vue, \`fr-segmented\`.

**Quand l'utiliser ?** Changer immédiatement la présentation d'un contenu : Carte / Liste / Tableau, période d'un graphique (Jour / Semaine / Mois). Deux à cinq options courtes.

**Ne pas l'utiliser pour :**
- Aligner plusieurs boutons d'action (Enregistrer, Annuler) : des \`Button\` côte à côte dans un \`Flex\` (\`className="gap-4"\`), ou \`ModalFooter\` / \`SheetFooter\` dans une superposition.
- Une valeur enregistrée avec un formulaire : \`RadioGroup\` (deux à quatre options) ou \`Select\`.
- Un réglage activé / désactivé : \`Toggle\`.
- Des vues avec leurs propres panneaux de contenu : \`Tabs\`.

**Comportement :**
- \`type\` obligatoire : \`single\` (rôle \`radiogroup\`, les flèches déplacent et sélectionnent) ou \`multiple\`.
- \`value\` / \`defaultValue\` / \`onValueChange\` : chaîne en \`single\`, tableau en \`multiple\`.
- En \`single\`, un nouveau clic sur le segment actif le désélectionne et \`onValueChange\` reçoit \`''\`. Avec \`required\`, une option reste toujours choisie : c'est ce qu'il faut pour un mode d'affichage.

**Bonnes pratiques :**
- Un nom accessible toujours : \`legend\` (affiche une légende et crée un \`fieldset\`) ou \`aria-label\`.
- Une \`value\` par \`ButtonGroupItem\` ; un segment à icône seule reçoit un \`aria-label\`.
`,
      },
    },
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md'],
      description: 'La taille des boutons du groupe.',
    },
    type: {
      control: 'select',
      options: ['single', 'multiple'],
      description:
        "Mode de sélection: 'single' (un seul choix actif) ou 'multiple' (plusieurs choix possibles).",
    },
    required: {
      control: 'boolean',
      description:
        "Garde toujours une option choisie : un clic sur le segment actif ne le désélectionne plus. Pour `type='single'`.",
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    defaultValue: {
      control: 'text',
      description: 'La/les valeurs sélectionnées par défaut.',
    },
  },
} satisfies Meta<typeof ButtonGroup>

export default meta
type Story = StoryObj<typeof ButtonGroup>

export const Single: Story = {
  args: { type: 'single', defaultValue: 'list', legend: "Mode d'affichage" },
  render: (args) => (
    <ButtonGroup {...args}>
      <ButtonGroupItem value="list">Liste</ButtonGroupItem>
      <ButtonGroupItem value="grid">Grille</ButtonGroupItem>
      <ButtonGroupItem value="map">Carte</ButtonGroupItem>
    </ButtonGroup>
  ),
}

/** Un second clic sur le segment actif ne le désélectionne pas : l'affichage a toujours un mode. */
export const Required: Story = {
  args: {
    type: 'single',
    required: true,
    defaultValue: 'semaine',
    legend: 'Période du graphique',
  },
  render: (args) => (
    <ButtonGroup {...args}>
      <ButtonGroupItem value="jour">Jour</ButtonGroupItem>
      <ButtonGroupItem value="semaine">Semaine</ButtonGroupItem>
      <ButtonGroupItem value="mois">Mois</ButtonGroupItem>
    </ButtonGroup>
  ),
}

export const Multiple: Story = {
  args: { type: 'multiple', defaultValue: ['bold', 'italic'], legend: 'Mise en forme' },
  render: (args) => (
    <ButtonGroup {...args}>
      <ButtonGroupItem value="bold">Gras</ButtonGroupItem>
      <ButtonGroupItem value="italic">Italique</ButtonGroupItem>
      <ButtonGroupItem value="underline">Souligné</ButtonGroupItem>
    </ButtonGroup>
  ),
}
