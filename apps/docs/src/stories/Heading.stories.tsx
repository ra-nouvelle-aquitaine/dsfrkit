import { Box, Flex, Heading, Text } from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Typography/Heading',
  component: Heading,
  parameters: {
    docs: {
      description: {
        component: `Titre de page ou de section (\`h1\` à \`h6\`) aux tailles typographiques DSFR, dont le niveau sémantique (\`as\`) et la taille visuelle (\`size\`) se règlent séparément.

**Aussi appelé :** titre, title, \`Typography variant="h2"\` (MUI), classes DSFR \`fr-h1\` à \`fr-h6\`.

**Quand l'utiliser ?** Pour tout texte qui introduit une page ou une section de contenu. Les lecteurs d'écran naviguent par titres (RGAA, thème 9) : la structure de la page repose sur eux.

**Ne pas l'utiliser pour :**
- un texte simplement mis en gras ou en grand, sans valeur de titre → \`Text\` ;
- le titre d'une superposition → \`ModalTitle\`, \`SheetTitle\` (ils donnent son nom accessible à la fenêtre) ;
- le titre d'une carte → \`CardTitle\`.

**Bonnes pratiques :**
- Un seul \`h1\` par page, en général le titre de la page.
- Les niveaux se suivent sans saut : un \`h3\` vient après un \`h2\`, jamais directement après le \`h1\`.
- \`as\` vaut \`h1\` par défaut : toujours le préciser.
- \`size\` suit le niveau par défaut (\`h1\` → \`6\`, \`h2\` → \`5\`, … \`h6\` → \`1\`). Pour un titre plus discret sans toucher à la hiérarchie : \`<Heading as="h2" size="4">\`. Ne jamais choisir le niveau pour sa taille.
- \`weight\` vaut \`bold\` par défaut ; le composant inclut une marge basse (\`mb-6\`).
`,
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    as: {
      control: 'select',
      options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
      description: 'Balise sémantique HTML utilisée (impacte le SEO)',
      table: {
        type: { summary: "'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'" },
        defaultValue: { summary: 'h1' },
      },
    },
    size: {
      control: 'select',
      options: ['1', '2', '3', '4', '5', '6'],
      description: 'Taille visuelle du titre (par défaut, celle du niveau : h1 → 6, h6 → 1)',
      table: { type: { summary: "'1' - '6'" }, defaultValue: { summary: 'selon as' } },
    },
    weight: {
      control: 'select',
      options: ['light', 'regular', 'medium', 'bold'],
      description: 'Graisse de la police',
      table: {
        type: { summary: "'light' | 'regular' | 'medium' | 'bold'" },
        defaultValue: { summary: 'bold' },
      },
    },
    asChild: {
      control: 'boolean',
      description:
        'Délègue le rendu du composant et ses classes Tailwind à son unique enfant (modèle Radix Slot). Idéal pour styliser un composant externe comme un NextLink.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
} satisfies Meta<typeof Heading>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    as: 'h1',
    size: '6',
    weight: 'bold',
    asChild: false,
    children: 'Le renard brun et rapide saute...',
  },
}

export const Hierarchy: Story = {
  render: () => {
    return (
      <Flex direction="col" className="gap-6 w-full p-8 bg-background-alt border border-border">
        <Heading as="h1" size="6">
          Titre principal de la page (H1)
        </Heading>
        <Box>
          <Heading as="h2" size="5">
            Section majeure (H2)
          </Heading>
          <Text as="p">Un peu de contenu texte pour l'introduction de cette section.</Text>
          <Heading as="h3" size="4">
            Sous-section (H3)
          </Heading>
          <Text as="p">Détails spécifiques à la sous-section.</Text>
        </Box>
      </Flex>
    )
  },
}
