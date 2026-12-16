import { Upload } from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Inputs/Upload',
  component: Upload,
  parameters: {
    docs: {
      description: {
        component: `Champ d'ajout de fichier DSFR (\`input type="file"\`) avec libellé, aide et messages d'erreur ou de succès.

**Aussi appelé :** file input, upload, ajout de fichier, pièce jointe, dropzone (react-dsfr \`Upload\`, DSFR \`fr-upload\`).

**Quand l'utiliser ?** Joindre un ou plusieurs documents à une démarche ou à un formulaire : justificatif, pièce jointe, photo.

**Ne pas l'utiliser pour :** proposer un fichier à télécharger : \`Tile variant="download"\` ou un \`Link\`.

**Bonnes pratiques :**
- \`label\` obligatoire ; \`hint\` indique les formats acceptés et la taille maximale (« Formats acceptés : PDF, JPG. Taille maximale : 10 Mo. ») ; l'attribut natif \`accept\` limite les formats proposés.
- \`multiple\` pour plusieurs fichiers ; \`required\` ajoute l'astérisque au libellé.
- \`error\` affiche le message et passe le champ en erreur (format ou poids refusé, fichier manquant) ; \`success\` confirme un fichier accepté.
- C'est un champ natif : on peut y déposer un fichier par glisser-déposer, mais il n'y a pas de grande zone de dépôt.
- Lister les fichiers déjà joints sous le champ, avec un bouton pour retirer chacun.
`,
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    multiple: { control: 'boolean' },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
    label: { control: 'text' },
    hint: { control: 'text' },
    error: { control: 'text' },
    success: { control: 'text' },
    id: { control: 'text' },
  },
} satisfies Meta<typeof Upload>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'Ajouter des fichiers',
    hint: 'Formats acceptés : PDF, DOCX — Taille max : 10 Mo',
    id: 'upload-default',
  },
}

export const Multiple: Story = {
  args: {
    label: 'Documents justificatifs',
    hint: 'Vous pouvez sélectionner plusieurs fichiers',
    multiple: true,
    id: 'upload-multiple',
  },
}

export const WithError: Story = {
  args: {
    label: 'Document obligatoire',
    error: 'Le fichier est trop volumineux. La taille maximale est 10 Mo.',
    id: 'upload-error',
  },
}

export const WithSuccess: Story = {
  args: {
    label: "Pièce d'identité",
    success: 'Fichier importé avec succès.',
    id: 'upload-success',
  },
}

export const Required: Story = {
  args: {
    label: 'Justificatif de domicile',
    required: true,
    id: 'upload-required',
  },
}
