import { Header, HeaderBody, HeaderBrand, HeaderNav, Logo, NavLink } from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Navigation/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `En-tête DSFR (\`fr-header\`) : bloc-marque, nom et devise du service, navigation principale et menu burger en mobile.

La marque se compose avec \`HeaderBrand\` (\`logo\`, \`serviceTitle\`, \`serviceTagline\`, \`href\`) dans \`HeaderBody\`. Les props homonymes de \`Header\` sont **dépréciées** : elles n'affichent rien, ne sont plus transmises au DOM et déclenchent un avertissement en développement.
`,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl', '2xl', 'full'],
      description: 'Taille du conteneur du corps du header',
      table: { defaultValue: { summary: 'lg' } },
    },
    logo: {
      description: 'Dépréciée et sans effet : utiliser `HeaderBrand logo`.',
      control: false,
      table: { category: 'Dépréciées' },
    },
    serviceTitle: {
      description: 'Dépréciée et sans effet : utiliser `HeaderBrand serviceTitle`.',
      control: false,
      table: { category: 'Dépréciées' },
    },
    serviceTagline: {
      description: 'Dépréciée et sans effet : utiliser `HeaderBrand serviceTagline`.',
      control: false,
      table: { category: 'Dépréciées' },
    },
  },
} satisfies Meta<typeof Header>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    size: 'lg',
  },
  render: (args) => (
    <Header {...args}>
      <HeaderBody>
        <HeaderBrand
          logo={<Logo size="sm" />}
          serviceTitle="Mon Service"
          serviceTagline="Description du service"
          href="/"
        />
        <HeaderNav>
          <NavLink href="#" variant="header" isActive>
            Accueil
          </NavLink>
          <NavLink href="#" variant="header">
            Démarches
          </NavLink>
          <NavLink href="#" variant="header">
            Contact
          </NavLink>
        </HeaderNav>
      </HeaderBody>
    </Header>
  ),
}

export const Large: Story = {
  args: {
    size: 'xl',
  },
  render: (args) => (
    <Header {...args}>
      <HeaderBody>
        <HeaderBrand
          logo={<Logo size="md" />}
          serviceTitle="Ministère de l'Éducation"
          serviceTagline="Liberté, Égalité, Fraternité"
          href="/"
        />
        <HeaderNav>
          <NavLink href="#" variant="header" isActive>
            Accueil
          </NavLink>
          <NavLink href="#" variant="header">
            Établissements
          </NavLink>
          <NavLink href="#" variant="header">
            Diplômes
          </NavLink>
        </HeaderNav>
      </HeaderBody>
    </Header>
  ),
}
