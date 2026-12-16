import { Header, HeaderBody, HeaderBrand, HeaderNav, Logo, NavLink } from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Navigation/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `En-tête DSFR (\`fr-header\`) : bloc-marque, nom du service, actions et navigation principale, avec le bouton burger et le panneau mobile déjà intégrés.

**Aussi appelé :** header, en-tête, navbar, top bar, app bar, \`AppBar\` (MUI), \`Header\` (react-dsfr), \`fr-header\`.

**Quand l'utiliser ?** En haut de toutes les pages, une seule fois, juste après \`SkipLinks\` et avant le contenu principal (et avant un éventuel \`Notice\`).

**Ne pas l'utiliser pour :**
- un menu mobile fait à la main : le bouton burger et son panneau sont fournis dès qu'il y a un \`HeaderNav\` → aucun \`Sheet\`, \`DropdownMenu\` ni bouton à ajouter (\`HeaderMenuButton\` n'est gardé que pour compatibilité) ;
- un bandeau d'information sous l'en-tête → \`Notice\`, placé après \`Header\` ;
- un fil d'Ariane → \`Breadcrumb\`, dans le contenu de la page.

**Composition :**
- \`Header\` — conteneur (\`<header>\`), \`size\` règle la largeur du contenu : \`lg\` (défaut, \`fr-container\`), \`sm\`, \`md\`, \`xl\`, \`2xl\`, \`full\` ;
- \`HeaderBody\` — enfant unique de \`Header\`, qui répartit ses enfants entre la barre du haut et la zone de navigation ;
- \`HeaderBrand\` — \`logo={<Logo />}\`, \`serviceTitle\`, \`serviceTagline\` (masquée sur petit écran) et \`href\` (\`/\` par défaut) ;
- \`HeaderActions\` — liens ou boutons d'accès rapide (espace personnel, aide, \`ThemeToggle\`), qui restent dans la barre du haut sur mobile ;
- \`HeaderNav\` — navigation principale : une \`Navigation\` complète (menus et méga-menus) ou une liste simple de \`NavLink\`.

**Comportement :** à partir de \`lg\` (992px), la navigation s'affiche sous la barre du haut. En dessous, elle est rendue dans un panneau ouvert par le bouton burger, qui se referme avec **Échap** (le focus revient sur le bouton) ou quand un lien est activé. La navigation reçoit \`id="main-navigation"\`, cible de « Aller à la navigation » dans \`SkipLinks\`.

**Bonnes pratiques :**
- Le nom du service et le logo passent par \`HeaderBrand\`. Les props \`logo\`, \`serviceTitle\` et \`serviceTagline\` de \`Header\` sont **dépréciées** : elles n'affichent rien, ne sont plus transmises au DOM et déclenchent un avertissement en développement.
- \`isActive\` des entrées de navigation se calcule depuis la route courante.
- Liens internes par \`href="/…"\` : avec \`RouterProvider\`, le bloc-marque et la navigation passent par le routeur.
- Peu d'actions dans \`HeaderActions\` : le reste va dans la navigation ou dans la page.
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
