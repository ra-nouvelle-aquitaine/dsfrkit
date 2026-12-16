import { Box, SkipLinks, Text } from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Navigation/SkipLinks',
  component: SkipLinks,
  parameters: {
    docs: {
      description: {
        component: `Liens d'évitement placés tout en haut de la page, visibles seulement au focus clavier, pour aller directement au contenu, à la navigation ou au pied de page.

**Aussi appelé :** skip links, skip to content, liens d'accès rapide (react-dsfr \`SkipLinks\`, DSFR \`fr-skiplinks\`).

**Quand l'utiliser ?** Sur toutes les pages d'un site ou d'une application (exigence RGAA) : un seul \`SkipLinks\`, premier élément de la page, avant le \`Header\`. \`Header\` ne l'inclut pas.

**Cibles par défaut :**
- \`#main-content\` — à poser sur \`<main id="main-content" tabIndex={-1}>\` ;
- \`#main-navigation\` — posé automatiquement sur la navigation principale de l'en-tête (\`Navigation\` ou \`HeaderNav\` dans un \`Header\`) ;
- \`#footer\` — posé automatiquement par \`Footer\`.

Si une cible n'existe pas dans la page, passez vos propres liens avec \`links\` : un tableau de \`{ targetId, label }\`, \`targetId\` sans \`#\`.

**Bonnes pratiques :** chaque cible existe une seule fois dans la page. Ajouter un lien vers la recherche (l'\`id\` du formulaire \`role="search"\`) quand elle est centrale.
`,
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SkipLinks>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {},
  render: (args) => (
    <Box>
      <SkipLinks {...args} />
      <Text className="p-4 text-sm text-foreground-muted">
        Utilisez la touche Tab pour voir les liens d'évitement.
      </Text>
    </Box>
  ),
}

export const Custom: Story = {
  args: {
    links: [
      { targetId: 'content', label: 'Aller au contenu' },
      { targetId: 'search', label: 'Aller à la recherche' },
    ],
  },
  render: (args) => (
    <Box>
      <SkipLinks {...args} />
      <Text className="p-4 text-sm text-foreground-muted">
        Utilisez la touche Tab pour voir les liens d'évitement.
      </Text>
    </Box>
  ),
}
