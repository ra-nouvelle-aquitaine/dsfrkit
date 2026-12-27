import { CodeBlock } from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Typography/CodeBlock',
  component: CodeBlock,
  parameters: {
    docs: {
      description: {
        component: `Bloc de code sur plusieurs lignes, avec un bouton qui le copie et confirme la copie.

**Aussi appelé :** snippet, code snippet, bloc de commande, \`pre\`.

**Quand l'utiliser ?** Une commande à recopier dans un terminal, un extrait de configuration, une réponse d'API, une clé publique.

**Ne pas l'utiliser pour :**
- Un nom de fichier ou une valeur dans une phrase : \`Code\`.
- Un raccourci clavier : \`Kbd\`.
- Un mot de passe ou un jeton secret : ne pas l'afficher en clair.

**Comportement :**
- \`code\` est affiché et copié tel quel, sans les lignes vides du début et de la fin.
- \`title\` affiche un bandeau (nom du fichier, « Terminal »). Sans titre, le bouton se place à côté du code.
- Si le navigateur refuse la copie, le code est sélectionné : il ne reste qu'à le copier au clavier.
- Pour du code long, une hauteur maximale sur le bloc (\`className="max-h-80"\`) : le code défile, le titre et le bouton restent visibles.

**Bonnes pratiques :**
- Sans \`title\`, un \`label\` qui dit ce que contient le bloc : les lecteurs d'écran l'annoncent, ainsi que le bouton « Copier ».
- Coloration syntaxique : aucune n'est embarquée. Passer le rendu de l'outil de son choix en \`children\` ; le bouton copie toujours \`code\`.
`,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    code: { control: 'text', description: 'Texte affiché et copié.' },
    title: { control: 'text', description: 'Nom du fichier ou nature du bloc, au-dessus du code.' },
    label: { control: 'text', description: 'Nom accessible quand aucun `title` n’est affiché.' },
    copyable: { control: 'boolean', description: 'Affiche le bouton « Copier ».' },
    children: { control: false, description: 'Rendu du code, pour une coloration syntaxique.' },
  },
} satisfies Meta<typeof CodeBlock>

export default meta
type Story = StoryObj<typeof meta>

const configuration = `services:
  api:
    image: registry.example.fr/mon-service/api:1.4.0
    environment:
      DATABASE_URL: postgres://api@base:5432/mon-service
    healthcheck:
      test: ["CMD", "curl", "--fail", "http://localhost:8080/sante"]
      interval: 30s
  base:
    image: postgres:17
    volumes:
      - donnees:/var/lib/postgresql/data

volumes:
  donnees:`

export const Default: Story = {
  args: { title: 'Terminal', code: 'pnpm add @dsfrkit/react @dsfrkit/tokens' },
}

/** Sans titre : le bouton se place à côté du code. */
export const SansTitre: Story = {
  args: {
    label: 'Commande d’installation',
    code: 'pnpm add @dsfrkit/react @dsfrkit/tokens\npnpm add -D @dsfrkit/config',
  },
}

/** Une hauteur maximale sur le bloc : le code défile, le bandeau reste en place. */
export const HauteurMaximale: Story = {
  args: { title: 'compose.yaml', code: configuration, className: 'max-h-64' },
}

/** Le rendu est libre, le bouton copie toujours `code`. */
export const RenduPersonnalise: Story = {
  args: {
    title: 'Terminal',
    code: '# Vérifier la version installée\npnpm list @dsfrkit/react',
    children: (
      <>
        <span className="text-foreground-muted"># Vérifier la version installée</span>
        {'\npnpm list @dsfrkit/react'}
      </>
    ),
  },
}
