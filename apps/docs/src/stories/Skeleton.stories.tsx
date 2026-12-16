import { Box, Flex, Separator, Skeleton } from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Data Display/Skeleton',
  component: Skeleton,
  parameters: {
    docs: {
      description: {
        component: `Forme grise et animée qui occupe la place d'un contenu en cours de chargement, pour éviter que la page ne saute à son arrivée.

**Aussi appelé :** skeleton, squelette, placeholder de chargement, shimmer (shadcn \`Skeleton\`, MUI \`Skeleton\`).

**Quand l'utiliser ?** Chargement d'une liste, d'une carte, d'un tableau ou d'une fiche dont on connaît la forme : reproduire cette forme (lignes de texte, avatar, image).

**Ne pas l'utiliser pour :**
- un traitement dont on connaît l'avancement (téléversement, import) : \`Progress\` ;
- une liste vide une fois chargée : un texte explicatif et l'action utile (\`Button\`).

**Bonnes pratiques :**
- Donner les dimensions par \`className\` (\`h-4 w-3/4\` pour une ligne de texte, \`size-12 rounded-full\` pour un avatar).
- \`animation\` : \`pulse\` par défaut, \`wave\` ou \`none\` ; l'animation est coupée quand l'utilisateur réduit les animations.
- Les formes n'ont pas de sens pour un lecteur d'écran : \`aria-hidden="true"\` sur elles et \`aria-busy="true"\` sur la zone qui charge, ou un texte « Chargement… » masqué visuellement (\`sr-only\`).
`,
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    animation: {
      control: 'select',
      options: ['pulse', 'wave', 'none'],
      table: { type: { summary: 'string' }, defaultValue: { summary: 'pulse' } },
      description: 'Animation visuelle du Skeleton',
    },
    className: {
      control: 'text',
      description:
        'Classes utilitaires Tailwind pour dimensionner ou ajuster la zone de chargement',
    },
  },
} satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    animation: 'pulse',
    className: 'w-[250px] h-4 rounded-md',
  },
  render: (args) => <Skeleton {...args} />,
}

export const AvatarAndText: Story = {
  render: () => (
    <Flex align="center" className="gap-4">
      <Skeleton className="h-12 w-12 rounded-full flex-shrink-0" />
      <Box className="space-y-2">
        <Skeleton className="h-4 w-[250px] rounded-md" />
        <Skeleton className="h-4 w-[200px] rounded-md" />
      </Box>
    </Flex>
  ),
}

export const ArticleLoading: Story = {
  render: () => (
    <Box className="space-y-6 max-w-3xl w-full p-4">
      <Box className="space-y-3">
        <Skeleton className="h-8 w-3/4 rounded-md" />
        <Skeleton className="h-4 w-1/4 rounded-md" />
      </Box>
      <Separator />
      <Box className="space-y-3 pt-4">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[90%]" />
        <Skeleton className="h-4 w-[95%]" />
        <Skeleton className="h-4 w-[85%]" />
      </Box>
      <Box className="space-y-3 pt-4">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[92%]" />
        <Skeleton className="h-4 w-2/3" />
      </Box>
    </Box>
  ),
}
