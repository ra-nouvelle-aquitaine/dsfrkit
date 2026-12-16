import {
  Badge,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Data Display/Table',
  component: Table,
  parameters: {
    docs: {
      description: {
        component: `Tableau de données DSFR (\`fr-table\`) pour comparer des éléments selon les mêmes colonnes, avec légende, lignes alternées et défilement horizontal sur petit écran.

**Aussi appelé :** table, tableau, data table, datagrid (shadcn \`Table\`, MUI \`Table\`, react-dsfr \`Table\`).

**Quand l'utiliser ?** Éléments à comparer selon les mêmes colonnes, à trier ou à sélectionner : dossiers, demandes, utilisateurs, résultats chiffrés.

**Ne pas l'utiliser pour :**
- le détail d'un seul élément (paires libellé / valeur) : \`DataList\` ;
- des éléments hétérogènes avec image, résumé et lien (actualités, ressources) : \`Card\` dans une \`Grid\` ;
- de la mise en page : \`Grid\` ou \`Flex\` ;
- une liste vide : un texte explicatif et l'action utile (\`Button\`), pas un tableau vide ;
- un chargement : \`Skeleton\` à la forme des lignes attendues.

**Composition :** \`Table\` > \`TableHeader\` > \`TableRow\` > \`TableHead\`, puis \`TableBody\` > \`TableRow\` > \`TableCell\` ; \`TableFooter\` pour les totaux.

**Bonnes pratiques :**
- Toujours une légende : prop \`caption\` (ou \`TableCaption\` en premier enfant). \`captionHidden\` la masque visuellement quand un titre la précède déjà, en la gardant pour les lecteurs d'écran.
- \`TableHead\` porte \`scope="col"\` ; pour un en-tête de ligne dans \`TableBody\`, \`TableHead scope="row"\`.
- \`striped\` pour des lignes alternées, \`noBorder\` sans bordures ; \`tableProps\` transmet des attributs à l'élément \`table\`.
- Tri, pagination et sélection ne sont pas intégrés : un \`Button\` dans le \`TableHead\` triable avec \`aria-sort\` sur ce \`TableHead\` ; une \`Checkbox\` par ligne dont l'\`aria-label\` cite la ligne ; \`Pagination\` sous le tableau.
- Actions d'une ligne : une ou deux en \`Button variant="tertiary"\` avec icône et \`aria-label\` ; au-delà, un \`DropdownMenu\`.
- Détail d'une ligne : un \`Sheet\` si on reste dans la liste, une page si le détail est riche ou doit être partageable.
`,
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    caption: {
      control: 'text',
      description:
        "Le titre générique ou la description lue par les lecteurs d'écran attachée au tableau.",
      table: { defaultValue: { summary: 'Liste des agents' } },
    },
    captionHidden: {
      control: 'boolean',
      description:
        "Masque visuellement la légende (fr-table--no-caption), toujours lue par les lecteurs d'écran : à utiliser quand un titre de section la précède déjà.",
    },
    striped: {
      control: 'boolean',
      description: 'Applique un fond gris alterné sur une ligne sur deux (zebra striping).',
    },
    noBorder: {
      control: 'boolean',
      description: 'Retire les bordures (lignes de séparation) du tableau.',
    },
  },
} satisfies Meta<typeof Table>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    caption: 'Liste des agents',
    striped: false,
    noBorder: false,
  },
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>Nom</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Rôle</TableHead>
          <TableHead>Statut</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">Jean Dupont</TableCell>
          <TableCell>jean.dupont@gouv.fr</TableCell>
          <TableCell>Administrateur</TableCell>
          <TableCell>
            <Badge variant="success">Actif</Badge>
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-medium">Marie Martin</TableCell>
          <TableCell>marie.martin@gouv.fr</TableCell>
          <TableCell>Éditeur</TableCell>
          <TableCell>
            <Badge variant="success">Actif</Badge>
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-medium">Pierre Bernard</TableCell>
          <TableCell>pierre.bernard@gouv.fr</TableCell>
          <TableCell>Lecteur</TableCell>
          <TableCell>
            <Badge variant="warning">En attente</Badge>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
}

export const Striped: Story = {
  args: {
    ...Default.args,
    caption: 'Liste des agents (Zebra)',
    striped: true,
  },
  render: Default.render,
}

export const NoBorder: Story = {
  args: {
    ...Default.args,
    caption: 'Liste des agents (Sans bordure)',
    noBorder: true,
  },
  render: Default.render,
}
