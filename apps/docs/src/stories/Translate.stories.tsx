import { Box, Translate } from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Branding/Translate',
  component: Translate,
  parameters: {
    docs: {
      description: {
        component: `Sélecteur de langue DSFR : bouton qui affiche la langue courante et ouvre la liste des langues du site.

**Aussi appelé :** language switcher, sélecteur de langue, choix de la langue (react-dsfr \`LanguageSelect\`, DSFR \`fr-translate\`).

**Quand l'utiliser ?** Site proposé en plusieurs langues, dans les accès rapides de l'en-tête (\`HeaderActions\`).

**Ne pas l'utiliser pour :**
- choisir une langue comme valeur de formulaire : \`Select\` ou \`Autocomplete\` ;
- un menu d'actions : \`DropdownMenu\`.

**Bonnes pratiques :**
- \`languages\` : tableau de \`{ code, label, nativeLabel, href? }\`. \`currentLanguage\` doit valoir exactement l'un des \`code\` (même casse), sinon aucune langue n'est marquée comme courante.
- Avec \`href\`, chaque langue est un lien (avec \`hrefLang\` et \`lang\`, via le routeur) : à préférer quand chaque langue a sa propre adresse. Sans \`href\`, le choix appelle \`onLanguageChange(code)\`.
- Après un changement, mettre à jour l'attribut \`lang\` de l'élément \`html\`.
`,
      },
    },
    layout: 'padded',
  },
  decorators: [
    (Story) => (
      <Box className="min-h-[200px]">
        <Story />
      </Box>
    ),
  ],
  tags: ['autodocs'],
} satisfies Meta<typeof Translate>

export default meta
type Story = StoryObj<typeof meta>

const languages = [
  { code: 'fr', label: 'Français', nativeLabel: 'FR' },
  { code: 'en', label: 'English', nativeLabel: 'EN' },
  { code: 'de', label: 'Deutsch', nativeLabel: 'DE' },
  { code: 'es', label: 'Español', nativeLabel: 'ES' },
]

export const Default: Story = {
  args: {
    currentLanguage: 'fr',
    languages,
    onLanguageChange: (code: string) => console.log('Language changed:', code),
  },
}

export const English: Story = {
  args: {
    currentLanguage: 'en',
    languages,
  },
}
