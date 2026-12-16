import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Navigation/Pagination',
  component: Pagination,
  parameters: {
    docs: {
      description: {
        component: `Pagination DSFR (\`fr-pagination\`) : liens vers les pages d'une liste ou de résultats découpés, avec page courante, page précédente et suivante, première et dernière page, et ellipses.

**Aussi appelé :** pager, paginateur, \`Pagination\` (MUI, shadcn), \`fr-pagination\`.

**Quand l'utiliser ?** Sous un \`Table\` ou une liste de résultats ou de cartes trop longue pour une seule page.

**Ne pas l'utiliser pour :**
- les étapes d'un formulaire → \`Stepper\` ;
- la navigation entre rubriques → \`Navigation\` ;
- une liste qui tient sur une page → aucune pagination.

**Composition :** \`Pagination\` (\`nav\`, \`aria-label="Pagination"\` par défaut) > \`PaginationContent\` > un \`PaginationItem\` par entrée, contenant \`PaginationLink\`, \`PaginationPrevious\`, \`PaginationNext\`, \`PaginationFirst\`, \`PaginationLast\` ou \`PaginationEllipsis\`.

**Bonnes pratiques :**
- Des liens réels : \`href\` avec la page dans l'adresse (\`?page=3\`), pour qu'une page de résultats se partage et que « Précédent » du navigateur fonctionne. Avec \`RouterProvider\`, les liens internes passent par le routeur.
- \`isActive\` sur la page courante (\`aria-current="page"\`) ; \`disabled\` sur « Page précédente » et « Première page » à la page 1, sur « Page suivante » et « Dernière page » à la dernière (le lien n'est alors plus atteignable au clavier).
- Afficher la première et la dernière page, les pages voisines de la page courante, et \`PaginationEllipsis\` pour les autres.
- \`label\` change l'intitulé de \`PaginationFirst\`, \`PaginationPrevious\`, \`PaginationNext\` et \`PaginationLast\` ; \`iconOnly\` n'affiche que la flèche (l'intitulé reste le nom accessible). Sous \`sm\`, l'intitulé est masqué.
- Plusieurs paginations sur la même page : leur donner des \`aria-label\` distincts.
`,
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Pagination>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">10</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
}

export const AvecPremiereEtDernierePage: Story = {
  render: () => (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationFirst href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">4</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            5
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">6</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">10</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLast href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
}

export const BoutonsDesactives: Story = {
  render: () => (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationFirst href="#" disabled />
        </PaginationItem>
        <PaginationItem>
          <PaginationPrevious href="#" disabled />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            1
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">2</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">10</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLast href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
}

export const SansIcones: Story = {
  render: () => (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" iconOnly />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            1
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">2</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" iconOnly />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
}
