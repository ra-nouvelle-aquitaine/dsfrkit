import { MailIcon, SearchIcon, SettingsIcon, UserIcon } from '@dsfrkit/icons'
import {
  Box,
  Button,
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  Kbd,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Text,
} from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useEffect, useState } from 'react'

const meta = {
  title: 'Utils/Command',
  component: Command,
  parameters: {
    docs: {
      description: {
        component: `Palette de commandes : champ de recherche suivi d'une liste filtrée d'actions et de destinations, navigable au clavier.

**Aussi appelé :** command palette, Spotlight, Ctrl+K / ⌘K, cmdk, lanceur rapide.

**Quand l'utiliser ?**
- Une recherche globale d'actions et de pages dans une application métier : \`CommandDialog\`, ouverte par Ctrl+K et par un bouton visible.
- Une liste d'actions filtrable intégrée à un panneau : \`Command\`.

**Ne pas l'utiliser pour :**
- Remplir un champ de formulaire (pays, département, personne) : \`Autocomplete\`.
- Choisir une option parmi une quinzaine : \`Select\`.
- Proposer des actions sur un élément : \`DropdownMenu\`.
- Une barre de recherche de contenu : \`Input type="search"\` dans un \`form role="search"\`.

**Composition :** \`Command\` (ou \`CommandDialog\` avec \`open\` / \`onOpenChange\`, \`title\` et \`description\`) > \`CommandInput\` + \`CommandList\` > \`CommandEmpty\` + \`CommandGroup heading="…"\` > \`CommandItem\` (\`onSelect\`) ; \`CommandSeparator\` entre deux groupes, \`CommandShortcut\` pour afficher un raccourci.

**Bonnes pratiques :**
- Donner un \`title\` à \`CommandDialog\`, nommé d'après ce qu'il cherche (« Rechercher une page ») : masqué à l'écran mais lu à l'ouverture, il donne son nom accessible au dialogue (« Palette de commandes » par défaut). \`description\` facultative, lue elle aussi.
- Pas de \`ModalTitle\` en enfant en plus de \`title\` : le dialogue aurait deux titres.
- Le raccourci Ctrl+K n'est pas fourni : écouter \`keydown\` sur le document et piloter \`open\`. Un bouton visible doit aussi ouvrir la palette.
- Toujours un \`CommandEmpty\` (« Aucun résultat »).
- Comme dans une modale DSFR, le bouton « Fermer » a sa propre bande en haut à droite, au-dessus du champ de recherche.
- L'élément surligné (fond gris) est celui que valide Entrée ; le bleu reste réservé à la page courante d'un menu.
`,
      },
    },
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    shouldFilter: {
      control: 'boolean',
      description: 'Filtre automatiquement les CommandItem selon la saisie (true par défaut)',
      table: { type: { summary: 'boolean' } },
    },
    label: {
      control: 'text',
      description: 'Attribut aria-label global',
      table: { type: { summary: 'string' } },
    },
    loop: {
      control: 'boolean',
      description: 'Boucle la navigation au clavier (haut/bas)',
      table: { type: { summary: 'boolean' } },
    },
  },
} satisfies Meta<typeof Command>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    const [value, setValue] = useState('')

    return (
      <Box className="w-full max-w-[400px]">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="secondary"
              role="combobox"
              aria-expanded={open}
              className="w-full justify-between bg-background-elevated border border-border text-foreground font-normal hover:bg-background-contrast"
            >
              {value || 'Rechercher une action ou un paramètre...'}
              <SearchIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className="w-[calc(100vw-2rem)] max-w-[400px] p-0 shadow-xl"
            align="start"
          >
            <Command>
              <CommandInput placeholder="Lancer la recherche..." />
              <CommandList>
                <CommandEmpty>Aucun résultat trouvé.</CommandEmpty>
                <CommandGroup heading="Suggestions">
                  <CommandItem
                    onSelect={(currentValue) => {
                      setValue(currentValue)
                      setOpen(false)
                    }}
                  >
                    <SearchIcon className="mr-2 h-4 w-4" />
                    <Text as="span">Calendrier</Text>
                  </CommandItem>
                  <CommandItem
                    onSelect={(currentValue) => {
                      setValue(currentValue)
                      setOpen(false)
                    }}
                  >
                    <UserIcon className="mr-2 h-4 w-4" />
                    <Text as="span">Recherche d'utilisateurs</Text>
                  </CommandItem>
                  <CommandItem
                    onSelect={(currentValue) => {
                      setValue(currentValue)
                      setOpen(false)
                    }}
                  >
                    <MailIcon className="mr-2 h-4 w-4" />
                    <Text as="span">Boîte de réception</Text>
                  </CommandItem>
                </CommandGroup>
                <CommandSeparator />
                <CommandGroup heading="Paramètres">
                  <CommandItem
                    onSelect={(currentValue) => {
                      setValue(currentValue)
                      setOpen(false)
                    }}
                  >
                    <UserIcon className="mr-2 h-4 w-4" />
                    <Text as="span">Profil personnel</Text>
                    <CommandShortcut>⌘P</CommandShortcut>
                  </CommandItem>
                  <CommandItem
                    onSelect={(currentValue) => {
                      setValue(currentValue)
                      setOpen(false)
                    }}
                  >
                    <SettingsIcon className="mr-2 h-4 w-4" />
                    <Text as="span">Paramètres du compte</Text>
                    <CommandShortcut>⌘S</CommandShortcut>
                  </CommandItem>
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </Box>
    )
  },
}

export const DialogExample: StoryObj<typeof CommandDialog> = {
  args: {
    title: 'Rechercher une action',
    description:
      'Saisissez quelques lettres puis choisissez une action avec les flèches et Entrée.',
  },
  argTypes: {
    title: {
      control: 'text',
      description: "Titre du dialogue, masqué à l'écran mais lu à l'ouverture (nom accessible).",
      table: { type: { summary: 'ReactNode' }, defaultValue: { summary: 'Palette de commandes' } },
    },
    description: {
      control: 'text',
      description: "Description facultative du dialogue, masquée à l'écran et lue après le titre.",
      table: { type: { summary: 'ReactNode' } },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "`CommandDialog` ouvre la palette dans une modale (⌘K / Ctrl+K). `title` et `description` sont lus par les lecteurs d'écran à l'ouverture sans encombrer l'affichage.",
      },
    },
  },
  render: ({ title, description }) => {
    const [open, setOpen] = useState(false)

    useEffect(() => {
      const down = (e: KeyboardEvent) => {
        if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
          e.preventDefault()
          setOpen((open) => !open)
        }
      }

      document.addEventListener('keydown', down)
      return () => document.removeEventListener('keydown', down)
    }, [])

    return (
      <Box className="w-full min-w-[300px] max-w-[400px]">
        <Button
          variant="secondary"
          className="relative w-full justify-start text-sm text-foreground-muted bg-background-elevated border border-border pr-12 h-10 px-4 py-2 hover:bg-background-contrast font-normal"
          onClick={() => setOpen(true)}
        >
          <SearchIcon className="mr-2 h-4 w-4 shrink-0" />
          <Text as="span">Rechercher...</Text>
          <Box className="pointer-events-none absolute right-2 top-2.5 hidden h-5 select-none items-center gap-1 sm:flex">
            <Kbd>⌘K</Kbd>
          </Box>
        </Button>
        <CommandDialog open={open} onOpenChange={setOpen} title={title} description={description}>
          <CommandInput placeholder="Tapez une commande ou effectuez une recherche..." />
          <CommandList>
            <CommandEmpty>Aucun résultat trouvé.</CommandEmpty>
            <CommandGroup heading="Actions Rapides">
              <CommandItem>
                <UserIcon className="mr-2 h-4 w-4" />
                <Text as="span">Nouveau compte</Text>
              </CommandItem>
              <CommandItem>
                <MailIcon className="mr-2 h-4 w-4" />
                <Text as="span">Envoyer un message</Text>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </CommandDialog>
      </Box>
    )
  },
}
