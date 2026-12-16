import { MailIcon, SettingsIcon, UserIcon } from '@dsfrkit/icons'
import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  Flex,
  Text,
} from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

const meta: Meta<typeof DropdownMenu> = {
  title: 'Utils/DropdownMenu',
  component: DropdownMenu,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `Menu d'actions déroulant (Radix UI) qui s'ouvre au clic sur un bouton et liste les commandes applicables à un élément ou à la page.

**Aussi appelé :** menu d'actions, menu contextuel, menu kebab « … », menu « Plus d'actions », overflow menu, \`DropdownMenu\` (shadcn), \`Menu\` (MUI).

**Quand l'utiliser ?**
- Liste d'actions sur un élément : Modifier, Dupliquer, Archiver, Supprimer.
- Actions d'une ligne de tableau dès qu'il y en a plus de deux.
- Réglages d'affichage qui prennent effet immédiatement : cases (\`DropdownMenuCheckboxItem\`) ou choix exclusif (\`DropdownMenuRadioGroup\` + \`DropdownMenuRadioItem\`).

**Ne pas l'utiliser pour :**
- choisir une valeur dans un formulaire : \`DropdownMenu\` déclenche des actions, il ne remplit pas un champ → \`Select\`, \`RadioGroup\` ou \`Autocomplete\` ;
- la navigation du site → \`Navigation\` (\`NavigationMenu\`, \`NavigationMegaMenu\`) ;
- une ou deux actions seulement → des \`Button\` visibles (\`variant="tertiary"\`, icône + \`aria-label\`) ;
- un contenu interactif (mini-formulaire, choix de colonnes avec champs) → \`Popover\` ;
- une palette de recherche et d'actions (Ctrl+K) → \`CommandDialog\`.

**Bonnes pratiques :**
- Déclencheur : \`DropdownMenuTrigger asChild\` + \`Button\`. Un bouton à icône seule (« … ») porte un \`aria-label\` qui nomme l'élément concerné (« Actions pour le dossier 2024-118 »).
- L'action se branche sur \`onSelect\` de \`DropdownMenuItem\` ; \`disabled\` grise une action indisponible.
- Ouvrir une \`Modal\` ou un \`Sheet\` depuis une entrée : déclarer la superposition hors du \`DropdownMenuContent\`, la piloter par \`open\` / \`onOpenChange\` (l'entrée fait \`setOpen(true)\`), et passer \`modal={false}\` au \`DropdownMenu\`. Sans cela, le menu et la modale se disputent le focus et la page peut rester inerte après la fermeture.
- Action destructive : la placer en dernier, après un \`DropdownMenuSeparator\`, et la faire confirmer par une \`Modal\` (\`ModalContent size="sm"\`).
- Structurer les menus longs avec \`DropdownMenuLabel\`, \`DropdownMenuGroup\` et \`DropdownMenuSeparator\` ; \`inset\` (sur \`DropdownMenuItem\`, \`DropdownMenuLabel\`, \`DropdownMenuSubTrigger\`) aligne un libellé sur des entrées cochables.
- \`DropdownMenuShortcut\` affiche un raccourci sans le créer : le raccourci clavier reste à programmer.
- Sous-menus (\`DropdownMenuSub\`, \`DropdownMenuSubTrigger\`, \`DropdownMenuSubContent\`) : un seul niveau, et seulement si le menu principal devient trop long.
`,
      },
    },
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof DropdownMenu>

export const Default: Story = {
  render: () => (
    <Flex justify="center" className="p-12">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary">Mon Compte</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          <DropdownMenuLabel>Mon Compte</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <UserIcon className="mr-2 h-4 w-4" />
              <Text as="span">Profil</Text>
              <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <SettingsIcon className="mr-2 h-4 w-4" />
              <Text as="span">Facturation</Text>
              <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <SettingsIcon className="mr-2 h-4 w-4" />
              <Text as="span">Paramètres</Text>
              <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-destructive hover:bg-destructive-background focus:bg-destructive-background focus:text-destructive">
            Se déconnecter
            <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </Flex>
  ),
}

export const Checkboxes: Story = {
  render: () => {
    const [showStatusBar, setShowStatusBar] = useState(true)
    const [showActivityBar, setShowActivityBar] = useState(false)
    const [showPanel, setShowPanel] = useState(false)

    return (
      <Flex justify="center" className="p-12">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary">Affichage (Checkboxes)</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            <DropdownMenuLabel>Panneaux visibles</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem checked={showStatusBar} onCheckedChange={setShowStatusBar}>
              Barre d'état
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={showActivityBar}
              onCheckedChange={setShowActivityBar}
              disabled
            >
              Barre d'activité
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked={showPanel} onCheckedChange={setShowPanel}>
              Panneau latéral
            </DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Flex>
    )
  },
}

export const RadioGroup: Story = {
  render: () => {
    const [position, setPosition] = useState('bottom')

    return (
      <Flex justify="center" className="p-12">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary">Position (Radios)</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            <DropdownMenuLabel>Position du panneau</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
              <DropdownMenuRadioItem value="top">Haut</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="bottom">Bas</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="right">Droite</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </Flex>
    )
  },
}

export const WithSubMenu: Story = {
  render: () => (
    <Flex justify="center" className="p-12">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary">Inviter (Sous-menu)</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          <DropdownMenuGroup>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <UserIcon className="mr-2 h-4 w-4" />
                <Text as="span">Inviter des membres</Text>
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>
                    <MailIcon className="mr-2 h-4 w-4" />
                    <Text as="span">Email</Text>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <MailIcon className="mr-2 h-4 w-4" />
                    <Text as="span">Message</Text>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <UserIcon className="mr-2 h-4 w-4" />
                    <Text as="span">Nouveau...</Text>
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <SettingsIcon className="mr-2 h-4 w-4" />
            <Text as="span">Paramètres avancés</Text>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </Flex>
  ),
}
