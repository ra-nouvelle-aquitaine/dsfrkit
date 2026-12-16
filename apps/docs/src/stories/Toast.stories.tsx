import { Button, Flex, ToastAction, Toaster, useToast } from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Feedback/Toast',
  component: Toaster,
  parameters: {
    docs: {
      description: {
        component: `Notification éphémère et non bloquante qui confirme brièvement qu'une action a réussi, puis disparaît d'elle-même.

**Aussi appelé :** toast, snackbar, notification flottante (shadcn \`toast\` ou Sonner, MUI \`Snackbar\`).

**Quand l'utiliser ?** Confirmation brève d'une action réussie, sans suite à donner : « Brouillon enregistré », « Lien copié », « Message envoyé ».

**Ne pas l'utiliser pour :**
- une erreur qui demande une action, un résultat qui doit rester visible ou le récapitulatif des erreurs d'un formulaire : \`Alert\`, près de ce qu'il concerne ;
- une erreur sur un champ : la prop \`error\` du champ ;
- une information temporaire qui concerne tout le site (maintenance, vigilance) : \`Notice\` ;
- un message affiché au chargement d'une page (droits insuffisants, dossier clôturé) : \`Alert\` ;
- demander une confirmation : \`Modal\`.

**Mise en place (obligatoire) :** montez **un seul** \`<Toaster />\` à la racine de l'application, par exemple dans le layout à côté du \`ThemeProvider\`. \`toast()\` et \`useToast()\` ne font qu'ajouter la notification à une file partagée : sans \`Toaster\` monté, rien ne s'affiche. Ils s'appellent ensuite depuis n'importe quel composant, sans prop ni contexte à transmettre.

\`\`\`tsx
// Racine de l'application
<ThemeProvider>
  <App />
  <Toaster />
</ThemeProvider>

// N'importe où dans l'application
const { toast } = useToast()
toast({ title: 'Brouillon enregistré', variant: 'success' })
\`\`\`

Les primitives \`Toast\`, \`ToastTitle\`, \`ToastDescription\`, \`ToastAction\` et \`ToastClose\` ne servent qu'à écrire un \`Toaster\` personnalisé : elles doivent alors être rendues dans un \`ToastProvider\` contenant un \`ToastViewport\`.

**Bonnes pratiques :**
- \`toast\` s'importe aussi directement depuis \`@dsfrkit/react\` et s'appelle hors composant (après une requête) ; il renvoie \`id\`, \`dismiss\` et \`update\`.
- Un \`title\` court, une \`description\` facultative ; \`variant\` : \`default\`, \`success\`, \`error\`, \`warning\`, \`info\`.
- \`Toaster\` affiche trois toasts au plus (\`limit\`, 3 par défaut).
- Ne jamais confier à un toast la seule trace d'une information ou le seul moyen d'agir : il disparaît.
`,
      },
    },
    layout: 'fullscreen',
  },
  argTypes: {
    variant: {
      table: { type: { summary: 'string' } },
      control: 'select',
      options: ['default', 'success', 'error', 'warning', 'info'],
      description: "Détermine la couleur et l'intention du message.",
    },
    title: {
      table: { type: { summary: 'string' } },
      control: 'text',
      description: 'Titre principal du toast.',
    },
    description: {
      table: { type: { summary: 'string' } },
      control: 'text',
      description: 'Corps du message.',
    },
    duration: {
      table: { type: { summary: 'number' } },
      control: 'number',
      description: 'Temps (ms) avant la fermeture automatique.',
    },
    limit: {
      table: { type: { summary: 'number' } },
      control: 'number',
      description: "Nombre maximum de toasts visibles à l'écran",
    },
  },
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  args: {
    title: 'Action réussie',
    description:
      'Votre document a bien été enregistré. Il est maintenant disponible dans votre espace.',
    variant: 'default',
    duration: 5000,
    limit: 3,
  },
  render: (args: any) => {
    const { toast } = useToast()

    return (
      <Flex align="center" justify="center" style={{ minHeight: '300px' }}>
        <Button
          onClick={() => {
            toast({
              title: args.title,
              description: args.description,
              variant: args.variant,
              duration: args.duration,
            })
          }}
        >
          Afficher un Toast interactif
        </Button>
        <Toaster limit={args.limit} />
      </Flex>
    )
  },
}

export const Error: Story = {
  args: {
    title: 'Erreur système',
    description: 'Impossible de joindre le serveur. Veuillez réessayer plus tard.',
    variant: 'error',
    duration: 5000,
    limit: 3,
  },
  render: (args: any) => {
    const { toast } = useToast()

    return (
      <Flex align="center" justify="center" style={{ minHeight: '300px' }}>
        <Button
          variant="danger"
          onClick={() => {
            toast({
              variant: args.variant,
              title: args.title,
              description: args.description,
              action: <ToastAction altText="Réessayer">Réessayer</ToastAction>,
              duration: args.duration,
            })
          }}
        >
          Afficher un Toast d'Erreur
        </Button>
        <Toaster limit={args.limit} />
      </Flex>
    )
  },
}

export const MultiToastQueue: Story = {
  args: {
    limit: 3,
  },
  render: (args: any) => {
    const { toast } = useToast()

    return (
      <Flex align="center" justify="center" style={{ minHeight: '300px' }}>
        <Button
          onClick={() => {
            const variants = ['default', 'success', 'error', 'warning', 'info'] as const
            const randomV = variants[Math.floor(Math.random() * variants.length)]
            toast({
              title: `Toast ${randomV}`,
              description: "Exemple de file d'attente du Toaster limitant l'affichage.",
              variant: randomV as any,
            })
          }}
        >
          Afficher un flot de Toasts
        </Button>
        <Toaster limit={args.limit} />
      </Flex>
    )
  },
}
