import { Logo } from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Branding/Logo',
  component: Logo,
  parameters: {
    docs: {
      description: {
        component: `Bloc-marque officiel de l'État (Marianne, intitulé « République Française » et devise), à placer dans l'en-tête et le pied de page.

**Aussi appelé :** bloc-marque, logo République française, Marianne, \`fr-logo\`.

**Quand l'utiliser ?** Dans \`HeaderBrand logo={<Logo />}\` et \`FooterBrand logo={<Logo size="lg" />}\`.

**Ne pas l'utiliser pour :**
- le nom du service → \`serviceTitle\` de \`HeaderBrand\` ;
- le logo d'un opérateur → \`operatorLogo\` de \`FooterBrand\`.

**Bonnes pratiques :**
- Ne jamais redessiner le bloc-marque en image ou en SVG : les couleurs et les proportions officielles sont gérées, en thème clair comme sombre.
- \`serviceTitle\` remplace l'intitulé « République Française » par celui d'une entité (ministère, préfecture), avec des sauts de ligne dans la chaîne ; adapter alors \`alt\`, qui donne le nom accessible (« République Française » par défaut).
- \`size\` : \`sm\`, \`md\` (défaut), \`lg\` ; \`showMotto={false}\` retire la devise.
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
      table: { type: { summary: 'string' }, defaultValue: { summary: 'md' } },
    },
    showMotto: {
      control: 'boolean',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'true' } },
    },
    alt: { control: 'text', table: { type: { summary: 'string' } } },
    serviceTitle: {
      control: 'text',
      description: 'Texte institutionnel surligné personnalisable',
      table: { type: { summary: 'string' } },
    },
  },
} satisfies Meta<typeof Logo>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { size: 'md', showMotto: true },
}

export const CustomServiceTitle: Story = {
  args: {
    size: 'lg',
    showMotto: true,
    serviceTitle: 'Ministère\nde la Transition\nÉcologique',
  },
}

export const WithoutMotto: Story = {
  args: { size: 'md', showMotto: false },
}

export const Small: Story = {
  args: { size: 'sm', showMotto: true },
}

export const Large: Story = {
  args: { size: 'lg', showMotto: true },
}
