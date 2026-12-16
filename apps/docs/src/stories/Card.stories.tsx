import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardImage,
  CardTitle,
  Text,
} from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Data Display/Card',
  component: Card,
  parameters: {
    docs: {
      description: {
        component: `Carte : bloc qui présente un élément d'une liste (actualité, ressource, démarche) avec un titre, une description et, au besoin, une image et des actions.

**Aussi appelé :** card (shadcn, MUI), vignette, teaser, \`fr-card\`.

**Quand l'utiliser ?**
- Une liste d'éléments hétérogènes avec image, résumé et lien (actualités, ressources), dans une \`Grid\`.
- Un bloc de synthèse dans un tableau de bord.

**Ne pas l'utiliser pour :**
- L'accès à une rubrique ou une démarche, avec une surface entièrement cliquable et un pictogramme : \`Tile\`.
- Des éléments à comparer selon les mêmes colonnes : \`Table\`.
- Le détail d'un élément en paires libellé / valeur : \`DataList\`.
- Mettre en avant un message : \`Callout\` ou \`Alert\`.

**Comportement :** la carte n'est pas cliquable par elle-même, c'est un conteneur. Pour mener vers une page, placer un \`Link\` dans \`CardTitle\`, ou des boutons dans \`CardFooter\`.

**Composition :** \`Card\` (\`variant\` : \`default\`, \`bordered\`, \`shadow\`, \`ghost\`, \`outlined\` ; \`size\` : \`sm\`, \`md\`, \`lg\`) > \`CardImage\` (une \`img\` en 16/9, recadrée, toujours affichée en tête) + \`CardHeader\` (\`CardTitle\`, \`CardDescription\`) + \`CardContent\` (ou \`CardBody\`) + \`CardFooter\` (actions).

**Bonnes pratiques :**
- \`CardTitle\` est un \`h3\` par défaut : \`as="h2"\`… selon la hiérarchie de la page.
- \`alt=""\` sur l'image si elle est décorative.
- Un seul lien principal par carte, et la même structure pour toutes les cartes d'une grille.
`,
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'bordered', 'shadow', 'ghost', 'outlined'],
      description: 'Variante visuelle de la carte, agissant sur sa bordure, son fond ou son ombre.',
    },
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof Card>

export const Default: Story = {
  render: (args) => (
    <Card {...args} className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Titre de la carte</CardTitle>
        <CardDescription>Description de la carte</CardDescription>
      </CardHeader>
      <CardContent>
        <Text as="p">Contenu de la carte avec du texte d'exemple.</Text>
      </CardContent>
      <CardFooter>
        <Button>Action</Button>
      </CardFooter>
    </Card>
  ),
}

export const Bordered: Story = {
  render: (args) => (
    <Card {...args} variant="bordered" className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Carte avec bordure</CardTitle>
        <CardDescription>Bordure bleue France</CardDescription>
      </CardHeader>
      <CardContent>
        <Text as="p">Cette carte a une bordure mise en évidence.</Text>
      </CardContent>
    </Card>
  ),
}

export const Shadow: Story = {
  render: (args) => (
    <Card {...args} variant="shadow" className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Carte avec ombre</CardTitle>
        <CardDescription>Avec une ombre prononcée</CardDescription>
      </CardHeader>
      <CardContent>
        <Text as="p">Cette carte a une ombre plus importante pour se démarquer.</Text>
      </CardContent>
    </Card>
  ),
}

export const Ghost: Story = {
  render: (args) => (
    <Card {...args} variant="ghost" className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Carte sans bordure</CardTitle>
      </CardHeader>
      <CardContent>
        <Text as="p">Cette carte n'a pas de bordure visible.</Text>
      </CardContent>
    </Card>
  ),
}

// ── Avec image ────────────────────────────────────────────────────────────────
export const WithImage: Story = {
  render: () => (
    <Card className="max-w-sm">
      <CardImage>
        <img src="https://picsum.photos/seed/nature/800/450" alt="Paysage naturel" />
      </CardImage>
      <CardHeader>
        <CardTitle>Parc naturel régional</CardTitle>
        <CardDescription>Découvrez les espaces naturels protégés de votre région.</CardDescription>
      </CardHeader>
      <CardContent>
        <Text>
          Le DSFR réserve la photographie à la carte : l'image occupe toute la largeur dans un
          rapport 16/9. La tuile, elle, n'accueille qu'une vignette carrée de 80 px.
        </Text>
      </CardContent>
    </Card>
  ),
}
