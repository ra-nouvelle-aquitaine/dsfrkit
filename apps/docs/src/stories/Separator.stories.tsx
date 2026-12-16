import { Box, Flex, Separator, Text } from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Layout/Separator',
  component: Separator,
  parameters: {
    docs: {
      description: {
        component: `Filet horizontal ou vertical qui sépare visuellement deux groupes de contenu.

**Quand l'utiliser ?** Séparer des blocs dans un panneau, une carte ou une barre d'outils (\`orientation="vertical"\`).

**Ne pas l'utiliser pour :** espacer des sections de page (marges, \`Section\`) ni séparer les options d'un menu (\`DropdownMenuSeparator\`, \`SelectSeparator\`, \`CommandSeparator\`).

**Bonnes pratiques :** décoratif par défaut, donc ignoré des lecteurs d'écran ; passer \`decorative={false}\` seulement si la séparation porte un sens. En vertical, le parent doit avoir une hauteur.
`,
      },
    },
    // `padded` plutôt que `centered` : ce composant occupe toute la largeur
    // disponible. La mise en page centrée de Storybook place la story dans un
    // élément flex ajusté au contenu, ce qui faisait varier sa largeur selon
    // le contenu affiché au lieu de rester stable.
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      table: { type: { summary: 'string' }, defaultValue: { summary: 'horizontal' } },
      control: 'radio',
      options: ['horizontal', 'vertical'],
      description: 'Orientation du séparateur',
    },
    decorative: {
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'true' } },
      control: 'boolean',
      description: "Si true, le séparateur est ignoré par les lecteurs d'écran",
    },
  },
} satisfies Meta<typeof Separator>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    orientation: 'horizontal',
    decorative: true,
  },
  render: (args) => {
    if (args.orientation === 'vertical') {
      return (
        <Flex align="center" className="h-5 space-x-4 text-sm">
          <Text as="span">Accueil</Text>
          <Separator {...args} />
          <Text as="span">Actualités</Text>
          <Separator {...args} />
          <Text as="span">Contact</Text>
        </Flex>
      )
    }

    return (
      <Box className="w-full max-w-[300px]">
        <Text size="2" className="font-medium">
          Titre de section
        </Text>
        <Separator {...args} className="my-4" />
        <Text size="2">Contenu sous le séparateur.</Text>
      </Box>
    )
  },
}

export const Vertical: Story = {
  args: {
    orientation: 'vertical',
    decorative: true,
  },
  render: (args) => (
    <Flex align="center" justify="start" className="h-5 space-x-4 text-sm font-medium">
      <Text as="span">Article 1</Text>
      <Separator {...args} />
      <Text as="span">Article 2</Text>
      <Separator {...args} />
      <Text as="span">Article 3</Text>
    </Flex>
  ),
}
