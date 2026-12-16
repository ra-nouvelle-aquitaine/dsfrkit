import { Box, Highlight } from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Typography/Highlight',
  component: Highlight,
  parameters: {
    docs: {
      description: {
        component: `Mise en exergue DSFR (\`fr-highlight\`) : phrase courte mise en valeur dans le fil d'un texte par une bordure gauche colorée.

**Aussi appelé :** mise en exergue, texte mis en avant, encadré léger, \`fr-highlight\`, \`Highlight\` (react-dsfr).

**Quand l'utiliser ?** Pour une phrase ou un court paragraphe à retenir dans un contenu éditorial : rappel d'une règle, point clé d'une page.

**Ne pas l'utiliser pour :**
- un encadré avec titre et bouton → \`Callout\` ;
- une citation avec son auteur → \`Quote\` ;
- un message d'état (erreur, succès, avertissement) → \`Alert\` ;
- une information temporaire qui concerne tout le site → \`Notice\` ;
- mettre en valeur un mot dans une phrase → \`<strong>\`.

**Bonnes pratiques :**
- Le contenu est rendu dans un \`<p>\` : n'y mettre que du texte et des éléments en ligne (lien, \`<strong>\`), jamais de paragraphe, de liste ni de titre.
- \`accent\` change la couleur de la bordure (bleu France par défaut), \`size\` la taille du texte (\`sm\`, \`md\`, \`lg\`).
- Une ou deux mises en exergue par page au plus : au-delà, plus rien ne ressort.
`,
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      table: { type: { summary: 'string' }, defaultValue: { summary: 'md' } },
    },
    accent: {
      control: 'select',
      options: [
        'default',
        'green-tilleul-verveine',
        'green-bourgeon',
        'green-emeraude',
        'green-menthe',
        'green-archipel',
        'blue-ecume',
        'blue-cumulus',
        'purple-glycine',
        'pink-macaron',
        'pink-tuile',
        'yellow-tournesol',
        'yellow-moutarde',
        'orange-terre-battue',
        'brown-cafe-creme',
        'brown-caramel',
        'brown-opera',
        'beige-gris-galet',
      ],
      description: "Couleur d'accentuation (bordure gauche) de la mise en exergue.",
      table: { type: { summary: 'string' }, defaultValue: { summary: 'default' } },
    },
    children: { control: 'text', table: { type: { summary: 'ReactNode' } } },
  },
} satisfies Meta<typeof Highlight>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    size: 'md',
    children: "Cette phrase mérite d'être mise en lumière dans le contexte de la page.",
  },
}

export const Small: Story = {
  args: { size: 'sm', children: 'Une note courte mise en exergue.' },
}

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Une mise en exergue de grande taille pour les citations importantes.',
  },
}

const ACCENTS = [
  'green-tilleul-verveine',
  'green-bourgeon',
  'green-emeraude',
  'green-menthe',
  'green-archipel',
  'blue-ecume',
  'blue-cumulus',
  'purple-glycine',
  'pink-macaron',
  'pink-tuile',
  'yellow-tournesol',
  'yellow-moutarde',
  'orange-terre-battue',
  'brown-cafe-creme',
  'brown-caramel',
  'brown-opera',
  'beige-gris-galet',
] as const

export const AllAccents: Story = {
  name: 'Toutes les Accentuations (DSFR)',
  render: () => (
    <Box className="space-y-4">
      <Highlight accent="default">Défaut (border-l-primary)</Highlight>
      {ACCENTS.map((accent) => (
        <Highlight key={accent} accent={accent}>
          Accentuation : {accent}
        </Highlight>
      ))}
    </Box>
  ),
}
