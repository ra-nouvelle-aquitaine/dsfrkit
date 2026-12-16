import { Flex, Kbd, Text } from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Typography/Kbd',
  component: Kbd,
  parameters: {
    docs: {
      description: {
        component: `Touche ou combinaison de touches du clavier, rendue dans un élément \`<kbd>\`.

**Aussi appelé :** keyboard key, raccourci clavier, \`Kbd\` (Chakra, shadcn).

**Quand l'utiliser ?** Pour citer une touche dans un texte d'aide (« Appuyez sur Échap ») ou rappeler un raccourci près d'une commande (Ctrl+K).

**Ne pas l'utiliser pour :**
- un raccourci dans un menu d'actions → \`DropdownMenuShortcut\` ; dans une palette de commandes → \`CommandShortcut\` ;
- du code → \`Code\`.

**Bonnes pratiques :** une touche par \`Kbd\` (\`<Kbd>Ctrl</Kbd> + <Kbd>K</Kbd>\`). L'affichage ne crée pas le raccourci, qui reste à programmer.
`,
      },
    },
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof Kbd>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: '⌘ + K',
  },
}

export const ShortcutCombination: Story = {
  render: () => {
    return (
      <Flex align="center" className="gap-2">
        <Text as="span">
          Pour sauvegarder votre travail, appuyez sur <Kbd>Ctrl</Kbd> + <Kbd>S</Kbd>
        </Text>
        <Text as="span" size="2" className="ml-4 text-foreground-muted">
          (ou <Kbd>⌘</Kbd> + <Kbd>S</Kbd> sur Mac)
        </Text>
      </Flex>
    )
  },
}
