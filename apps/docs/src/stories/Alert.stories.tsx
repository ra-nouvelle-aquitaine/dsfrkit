import { Alert } from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Feedback/Alert',
  component: Alert,
  parameters: {
    docs: {
      description: {
        component: `Alerte : message d'état persistant (erreur, succès, avertissement, information) affiché près de ce qu'il concerne.

**Aussi appelé :** alert (shadcn, MUI), message d'erreur, message de succès, encart d'état, \`fr-alert\`.

**Quand l'utiliser ?**
- Le résultat d'une action qui doit rester visible : échec d'un envoi, succès qui change la suite du parcours.
- Le récapitulatif des erreurs d'un formulaire, en tête du formulaire.
- Un message à l'affichage de la page : droits insuffisants, dossier clôturé, service indisponible pour cet usager.

**Ne pas l'utiliser pour :**
- Une erreur sur un champ : la prop \`error\` du champ (\`Input\`, \`Select\`, \`Checkbox\`…), jamais une \`Alert\` à côté.
- La confirmation brève d'une action réussie (enregistré, copié) : \`toast()\`.
- Une information temporaire qui concerne tout le site (maintenance, vigilance) : \`Notice\`.
- Un encadré éditorial dans un contenu : \`Callout\`.
- Demander une confirmation : \`Modal\` avec \`ModalContent size="sm"\`. Une alerte n'est jamais ouverte dans une \`Modal\` au chargement de la page.

**Bonnes pratiques :**
- \`variant\` selon le sens : \`info\` (par défaut), \`success\`, \`warning\`, \`error\`, ou \`default\` (gris, sans icône).
- \`title\` pour un titre court ; le détail va dans les enfants. Le titre est rendu en texte gras, pas en balise de titre.
- \`size="sm"\` pour une alerte compacte (une phrase, sans titre).
- \`closable\` ajoute un bouton de fermeture (libellé \`closeLabel\`, « Masquer le message » par défaut) ; l'alerte se masque seule et appelle \`onClose\`.
- Le composant porte \`role="alert"\` : il est annoncé dès son insertion. L'afficher à la suite de l'action qu'il commente, et ne pas empiler plusieurs alertes.
`,
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'info', 'success', 'warning', 'error'],
      description:
        "Définit la couleur et l'icône de l'alerte selon l'état communiqué (info, succès, avertissement, erreur).",
      table: { type: { summary: 'string' }, defaultValue: { summary: 'info' } },
    },
    title: {
      control: 'text',
      description: "Titre optionnel de l'alerte. Si omis, l'alerte aura un format plus compact.",
      table: { type: { summary: 'string' } },
    },
    children: {
      control: 'text',
      description: "Le texte explicatif ou le contenu de l'alerte.",
      table: { type: { summary: 'ReactNode' } },
    },
    closable: {
      control: 'boolean',
      description: "Rend l'alerte refermable en ajoutant un bouton croix.",
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    closeLabel: {
      control: 'text',
      description: "Libellé d'accessibilité pour le bouton de fermeture.",
      table: { type: { summary: 'string' }, defaultValue: { summary: 'Masquer le message' } },
    },
  },
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    variant: 'default',
    title: 'Défaut',
    children: 'Ceci est une alerte par défaut. Elle est neutre.',
  },
}

export const Info: Story = {
  args: {
    variant: 'info',
    title: 'Information',
    children: "Ceci est une alerte d'information. Elle attire l'attention sur un point important.",
  },
}

export const Success: Story = {
  args: {
    variant: 'success',
    title: 'Succès',
    children: 'Votre action a été effectuée avec succès !',
  },
}

export const Warning: Story = {
  args: {
    variant: 'warning',
    title: 'Avertissement',
    children: 'Attention, cette action nécessite votre attention.',
  },
}

export const Error: Story = {
  args: {
    variant: 'error',
    title: 'Erreur',
    children: 'Une erreur est survenue lors du traitement de votre demande.',
  },
}

export const WithoutTitle: Story = {
  args: {
    variant: 'info',
    children: 'Alerte sans titre',
  },
}

export const Closable: Story = {
  args: {
    variant: 'success',
    title: 'Succès',
    children: 'Cette alerte peut être fermée. Cliquez sur la croix en haut à droite.',
    closable: true,
  },
}
