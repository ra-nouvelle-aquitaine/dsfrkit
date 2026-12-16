import {
  Button,
  Flex,
  Grid,
  Text,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

/**
 * L'infobulle (tooltip) affiche une information contextuelle au survol ou au focus d'un élément.
 * Elle utilise Radix UI pour l'accessibilité et respecte les conventions DSFR.
 */
const meta = {
  title: 'Utils/Tooltip',
  // On cible TooltipContent car c'est là que vivent les props intéressantes (showArrow, size, side…)
  component: TooltipContent,
  parameters: {
    docs: {
      description: {
        component: `Infobulle DSFR : courte précision affichée au survol ou au focus d'un élément, sans contenu interactif.

**Aussi appelé :** tooltip, infobulle, bulle d'aide (shadcn \`Tooltip\`, MUI \`Tooltip\`, DSFR \`fr-tooltip\`).

**Quand l'utiliser ?** Libellé d'un bouton à icône seule, précision courte sur un terme ou une abréviation.

**Ne pas l'utiliser pour :**
- un lien, un bouton ou tout contenu interactif : \`Popover\` ;
- un aperçu au survol d'un lien ou d'un avatar : \`HoverCard\` ;
- une information indispensable, puisque rien ne s'affiche au tactile : un texte visible, la prop \`hint\` du champ ou un \`Alert\`.

**Mise en place :** un \`TooltipProvider\` doit englober les infobulles ; un seul à la racine de l'application suffit. Il règle le délai d'apparition (\`delayDuration\`, 300 ms par défaut).

**Composition :** \`Tooltip\` > \`TooltipTrigger asChild\` (autour d'un \`Button\`) et \`TooltipContent\`.

**Bonnes pratiques :**
- Le texte de l'infobulle figure aussi dans l'\`aria-label\` du bouton à icône seule.
- La flèche est incluse (\`showArrow\`, vrai par défaut) : ne pas ajouter de \`TooltipArrow\` dans \`TooltipContent\`, elle serait doublée.
- \`size\` (\`sm\`, \`md\`, \`lg\`) et \`side\` (\`top\` par défaut) ajustent la bulle.
`,
      },
    },
    layout: 'centered',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
  ],
  argTypes: {
    showArrow: {
      control: 'boolean',
      description: "Affiche ou masque la flèche pointeur de l'infobulle.",
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'true' } },
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Taille du tooltip.',
      table: { type: { summary: 'string' }, defaultValue: { summary: 'md' } },
    },
    side: {
      control: 'select',
      options: ['top', 'right', 'bottom', 'left'],
      description: 'Côté sur lequel le tooltip apparaît.',
      table: { type: { summary: 'string' }, defaultValue: { summary: 'top' } },
    },
  },
} satisfies Meta<typeof TooltipContent>

export default meta
type Story = StoryObj<typeof TooltipContent>

export const Default: Story = {
  args: {
    showArrow: true,
    size: 'md',
    side: 'top',
  },
  render: (args) => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="tertiary">Survolez-moi</Button>
      </TooltipTrigger>
      <TooltipContent {...args}>
        <Text>Information contextuelle</Text>
      </TooltipContent>
    </Tooltip>
  ),
}

export const SansFlèche: Story = {
  args: {
    showArrow: false,
    size: 'md',
  },
  render: (args) => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="tertiary">Sans flèche</Button>
      </TooltipTrigger>
      <TooltipContent {...args}>
        <Text>Tooltip sans flèche</Text>
      </TooltipContent>
    </Tooltip>
  ),
}

export const Tailles: Story = {
  render: () => (
    <Flex align="center" className="gap-8">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="tertiary" size="sm">
            SM
          </Button>
        </TooltipTrigger>
        <TooltipContent size="sm">
          <Text>Petit tooltip</Text>
        </TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="tertiary">MD</Button>
        </TooltipTrigger>
        <TooltipContent size="md">
          <Text>Tooltip medium (défaut)</Text>
        </TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="tertiary" size="lg">
            LG
          </Button>
        </TooltipTrigger>
        <TooltipContent size="lg">
          <Text>Grand tooltip avec plus de texte disponible</Text>
        </TooltipContent>
      </Tooltip>
    </Flex>
  ),
}

export const Positions: Story = {
  render: () => (
    <Grid columns="2" className="gap-8 p-12">
      {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger asChild>
            <Button variant="tertiary">{side}</Button>
          </TooltipTrigger>
          <TooltipContent side={side}>
            <Text>Tooltip en position {side}</Text>
          </TooltipContent>
        </Tooltip>
      ))}
    </Grid>
  ),
}
