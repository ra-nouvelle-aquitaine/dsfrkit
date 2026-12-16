import { Flex, ThemeToggle } from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Branding/ThemeToggle',
  component: ThemeToggle,
  parameters: {
    docs: {
      description: {
        component: `Bouton « Paramètres d'affichage » du DSFR, qui ouvre une modale pour choisir le thème clair, le thème sombre ou celui du système.

**Aussi appelé :** dark mode toggle, sélecteur de thème, mode sombre, paramètres d'affichage (react-dsfr \`Display\`, DSFR \`fr-display\`).

**Quand l'utiliser ?** Une fois par site, dans les accès rapides de l'en-tête (\`HeaderActions\`) ou dans le pied de page.

**Ne pas l'utiliser pour :**
- un réglage de l'application qui s'active ou se désactive : \`Toggle\` ;
- changer de langue : \`Translate\`.

**Mise en place :** un \`ThemeProvider\` à la racine est obligatoire (sans lui, le composant lève une erreur) ; \`ThemeScript\` dans le \`head\` évite le flash du mauvais thème au chargement.

**Bonnes pratiques :** ne pas recréer de bouton clair / sombre à la main. \`iconOnly\` garde le nom accessible « Paramètres d'affichage » ; \`variant\` (\`ghost\` par défaut), \`size\` et \`withBorder\` ajustent le bouton.
`,
      },
    },
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Taille du bouton',
      table: { type: { summary: 'string' }, defaultValue: { summary: 'md' } },
    },
    iconOnly: {
      control: 'boolean',
      description: "Affiche uniquement l'icône",
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary', 'ghost'],
      description: 'Variante visuelle du bouton',
      table: { type: { summary: 'string' }, defaultValue: { summary: 'ghost' } },
    },
    withBorder: {
      control: 'boolean',
      description: 'Affiche la bordure (border-border)',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
} satisfies Meta<typeof ThemeToggle>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    size: 'md',
    iconOnly: false,
    variant: 'ghost',
  },
}

export const IconOnly: Story = {
  args: {
    size: 'md',
    iconOnly: true,
    variant: 'ghost',
  },
}

export const Sizes: Story = {
  render: () => (
    <Flex align="center" className="gap-4">
      <ThemeToggle size="sm" />
      <ThemeToggle size="md" />
      <ThemeToggle size="lg" />
    </Flex>
  ),
}
