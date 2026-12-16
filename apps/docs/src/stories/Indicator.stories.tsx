import { RiMailLineIcon, RiNotification3LineIcon, RiShoppingCartLineIcon } from '@dsfrkit/icons'
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Box,
  Button,
  Flex,
  Grid,
  Indicator,
  Text,
} from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Data Display/Indicator',
  component: Indicator,
  parameters: {
    docs: {
      description: {
        component: `Pastille posée sur le coin d'un élément (icône, avatar, bouton) pour signaler un nombre de notifications ou un élément non lu.

**Aussi appelé :** badge de notification, compteur, dot, pastille, \`Badge\` (MUI, Ant Design).

**Quand l'utiliser ?**
- Nombre de notifications ou de messages non lus sur une icône ou un avatar (\`count\`).
- Simple présence d'une nouveauté, sans nombre (\`size="dot"\`).

**Ne pas l'utiliser pour :**
- le statut d'un élément (Brouillon, Validé, En retard) → \`Badge\` ;
- une catégorie ou un filtre → \`Tag\`.

**Bonnes pratiques :**
- \`Indicator\` enveloppe l'élément : \`<Indicator count={3}><Button … /></Indicator>\`. Sur un bouton à libellé, envelopper le bouton entier, jamais son texte : la pastille recouvrirait les lettres.
- Par défaut, la pastille est rentrée dans le coin de l'élément. \`placement="corner"\` la centre sur le coin haut droit : elle ne couvre plus qu'un quart d'une icône ou d'un bouton, mais déborde de moitié (laisser de l'espace, pas de parent \`overflow-hidden\` trop proche). Garder le défaut pour le point d'un avatar rond.
- La pastille n'a pas de texte accessible : porter l'information dans le nom de l'élément (\`aria-label="Notifications, 3 non lues"\`).
- \`show={count > 0}\` masque la pastille sans retirer l'élément ; \`max\` (99 par défaut) tronque l'affichage en « 99+ ».
- \`variant\` : \`default\` (rouge), \`success\`, \`warning\`, \`info\` ou une couleur d'accentuation ; \`size\` : \`default\`, \`sm\`, \`dot\`.
`,
      },
    },
    layout: 'centered',
  },
  argTypes: {
    count: {
      description: 'Nombre affiché dans la pastille. Ignoré si size="dot".',
      control: { type: 'number' },
      table: { type: { summary: 'number' } },
    },
    max: {
      description: 'Nombre maximum avant de tronquer (ex: 99+).',
      control: { type: 'number' },
      table: { type: { summary: 'number' }, defaultValue: { summary: '99' } },
    },
    show: {
      description: 'Permet de masquer ou afficher la pastille.',
      control: { type: 'boolean' },
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'true' } },
    },
    placement: {
      description:
        "Position de la pastille : 'inset' (rentrée dans le coin) ou 'corner' (centrée sur le coin, déborde de moitié).",
      control: { type: 'select' },
      options: ['inset', 'corner'],
      table: { type: { summary: 'string' }, defaultValue: { summary: "'inset'" } },
    },
    size: {
      description: 'Taille de la pastille (default, sm, dot).',
      control: { type: 'select' },
      options: ['default', 'sm', 'dot'],
      table: { type: { summary: 'string' }, defaultValue: { summary: "'default'" } },
    },
    variant: {
      description: "Statut ou couleur d'accentuation DSFR de la pastille.",
      control: { type: 'select' },
      table: { type: { summary: 'string' }, defaultValue: { summary: "'default'" } },
      options: [
        'default',
        'success',
        'warning',
        'info',
        'green-tilleul-verveine',
        'green-bourgeon',
        'green-emeraude',
        'green-menthe',
        'green-archipel',
        'blue-ecume',
        'blue-cumulus',
        'purple-glycine',
        'pink-macaron',
        'pink-tuile',
        'yellow-tournesol',
        'yellow-moutarde',
        'orange-terre-battue',
        'brown-cafe-creme',
        'brown-caramel',
        'brown-opera',
        'beige-gris-galet',
      ],
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Indicator>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    count: 3,
    children: (
      <Box className="p-2 border border-border rounded">
        <RiNotification3LineIcon size={24} />
      </Box>
    ),
  },
}

export const Dot: Story = {
  args: {
    size: 'dot',
    children: (
      <Box className="p-2 border border-border rounded">
        <RiMailLineIcon size={24} />
      </Box>
    ),
  },
}

export const Overflow: Story = {
  args: {
    count: 150,
    max: 99,
    children: (
      <Box className="p-2 border border-border rounded">
        <RiShoppingCartLineIcon size={24} />
      </Box>
    ),
  },
}

export const Variants = (args: any) => (
  <Flex className="gap-6">
    <Indicator count={1} variant="default" {...args}>
      <Box className="p-2 border border-border rounded">
        <RiNotification3LineIcon size={24} />
      </Box>
    </Indicator>
    <Indicator count={2} variant="success" {...args}>
      <Box className="p-2 border border-border rounded">
        <RiNotification3LineIcon size={24} />
      </Box>
    </Indicator>
    <Indicator count={3} variant="warning" {...args}>
      <Box className="p-2 border border-border rounded">
        <RiNotification3LineIcon size={24} />
      </Box>
    </Indicator>
    <Indicator count={4} variant="info" {...args}>
      <Box className="p-2 border border-border rounded">
        <RiNotification3LineIcon size={24} />
      </Box>
    </Indicator>
  </Flex>
)

const ACCENT_COLORS = [
  'green-tilleul-verveine',
  'green-bourgeon',
  'green-emeraude',
  'green-menthe',
  'green-archipel',
  'blue-ecume',
  'blue-cumulus',
  'purple-glycine',
  'pink-macaron',
  'pink-tuile',
  'yellow-tournesol',
  'yellow-moutarde',
  'orange-terre-battue',
  'brown-cafe-creme',
  'brown-caramel',
  'brown-opera',
  'beige-gris-galet',
] as const

export const Accents = (args: any) => (
  <Grid columns="4" className="gap-8">
    {ACCENT_COLORS.map((accent) => (
      <Flex key={accent} direction="col" align="center" className="gap-2">
        <Indicator count={1} variant={accent} {...args}>
          <Box className="p-2 border border-border rounded">
            <RiNotification3LineIcon size={24} />
          </Box>
        </Indicator>
        <Text as="span" size="1" className="text-foreground-muted truncate w-full text-center">
          {accent}
        </Text>
      </Flex>
    ))}
  </Grid>
)

export const OnAvatar: Story = {
  args: {
    size: 'dot',
    variant: 'success',
    children: (
      <Avatar>
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
    ),
  },
}

/** Sur un bouton à libellé : la pastille enveloppe le bouton, pas son texte, centrée sur son coin. */
export const OnButton: Story = {
  args: {
    count: 4,
    placement: 'corner',
    'aria-hidden': true,
    children: (
      <Button variant="tertiary" aria-label="Messages, 4 non lus">
        Messages
      </Button>
    ),
  },
}
