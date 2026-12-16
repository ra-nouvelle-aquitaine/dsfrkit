import { Box, Text } from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Typography/Text',
  component: Text,
  parameters: {
    docs: {
      description: {
        component: `Texte courant (paragraphe ou texte en ligne) aux tailles et graisses du DSFR.

**Quand l'utiliser ?** Tout texte qui n'est pas un titre : paragraphe (\`p\`, par défaut), texte en ligne (\`span\`), mention, légende.

**Ne pas l'utiliser pour :**
- un titre, même petit : \`Heading\` (jamais un texte gros et gras à la place d'un titre) ;
- un lien : \`Link\` ;
- le libellé d'un champ qui a une prop \`label\` (\`Input\`, \`Checkbox\`, \`Upload\`…) : cette prop ;
- une phrase mise en valeur : \`Highlight\` ; une citation : \`Quote\`.

**Bonnes pratiques :** \`as\` choisit l'élément (\`p\`, \`span\`, \`div\`, \`label\`, \`strong\`, \`em\`, \`b\`, \`i\`) selon le sens, pas l'apparence ; avec \`as="label"\`, toujours un \`htmlFor\`. \`size\` de \`1\` à \`9\` (\`3\` par défaut, 16 px) et \`weight\` (\`regular\`, \`medium\`, \`bold\`).
`,
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    as: {
      control: 'select',
      options: ['p', 'span', 'div', 'label'],
      description: 'Balise HTML de rendu',
      table: {
        type: { summary: "'p' | 'span' | 'div' | 'label'" },
        defaultValue: { summary: 'p' },
      },
    },
    size: {
      control: 'select',
      options: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
      description: 'Taille normalisée du texte',
      table: { type: { summary: "'1' - '9'" }, defaultValue: { summary: '3' } },
    },
    weight: {
      control: 'select',
      options: ['light', 'regular', 'medium', 'bold'],
      description: 'Graisse',
      table: {
        type: { summary: "'light' | 'regular' | 'medium' | 'bold'" },
        defaultValue: { summary: 'regular' },
      },
    },
    asChild: {
      control: 'boolean',
      description:
        'Délègue le rendu du composant et ses classes Tailwind à son unique enfant (modèle Radix Slot). Idéal pour styliser un composant externe comme un NextLink.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
} satisfies Meta<typeof Text>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    as: 'p',
    size: '3',
    weight: 'regular',
    children:
      "Le texte est le fondement de la transmission de connaissances. En utilisant DSFRKit, nous garantissons l'accessibilité pour tous les usagers.",
  },
}

export const RichParagraphs: Story = {
  render: () => {
    return (
      <Box className="max-w-2xl space-y-4">
        <Text as="p" size="3" className="leading-relaxed">
          Le Système de Design de l'État permet de créer des sites internet et des applications web
          qui assurent une expérience utilisateur fluide, cohérente et accessible pour l'ensemble
          des usagers des services publics numériques.
        </Text>
        <Text as="p" size="2" className="text-foreground-muted">
          Veuillez noter que ces typographies sont calibrées pour respecter le contraste minimum
          ratio de 4.5:1 exigé par le RGAA.
        </Text>
      </Box>
    )
  },
}
