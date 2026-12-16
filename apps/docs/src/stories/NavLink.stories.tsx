import { NavLink } from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Navigation/NavLink',
  component: NavLink,
  parameters: {
    docs: {
      description: {
        component: `Lien de navigation stylé (\`fr-nav__link\`) avec état actif et variantes pour l'en-tête, le menu latéral et le pied de page.

**Aussi appelé :** lien de menu, nav item, \`NavLink\` (React Router).

**Quand l'utiliser ?** Pour une liste simple de liens dans \`HeaderNav\` (la variante \`header\` y est posée automatiquement), ou un lien de navigation isolé composé à la main. Pour un menu principal ou latéral avec sous-menus, préférer \`Navigation\` + \`NavigationItem\`, qui gèrent menus, clavier et mobile.

**Ne pas l'utiliser pour :**
- une entrée d'une \`Navigation\` → \`NavigationItem\` ;
- un lien dans un texte → \`Link\` ;
- une action → \`Button\` ;
- les liens du pied de page → \`FooterLinks\`, \`FooterLegalLinks\`.

**Bonnes pratiques :**
- \`isActive\` (calculé depuis la route) pose \`aria-current="page"\` et le style de page courante.
- \`variant\` : \`default\`, \`header\`, \`side\`, \`footer\` ; \`size\` : \`sm\`, \`md\`, \`lg\`.
- \`icon\` (décorative, masquée aux lecteurs d'écran) et \`iconPosition\` (\`start\` par défaut).
- Liens internes par \`href="/…"\` : avec \`RouterProvider\`, ils passent par le routeur ; \`asChild\` pour envelopper un composant de lien tiers.
`,
      },
    },
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'header', 'side', 'footer'],
      table: { type: { summary: 'string' }, defaultValue: { summary: 'default' } },
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      table: { type: { summary: 'string' }, defaultValue: { summary: 'md' } },
    },
    isActive: {
      control: 'boolean',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    href: { control: 'text', table: { type: { summary: 'string' } } },
    children: { control: 'text', table: { type: { summary: 'ReactNode' } } },
  },
} satisfies Meta<typeof NavLink>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { href: '#', children: 'Accueil' },
}

export const Active: Story = {
  args: { href: '#', children: 'Page active', isActive: true },
}

export const HeaderVariant: Story = {
  args: { href: '#', variant: 'header', children: 'Navigation header' },
}

export const SideVariant: Story = {
  args: { href: '#', variant: 'side', children: 'Menu latéral' },
}
