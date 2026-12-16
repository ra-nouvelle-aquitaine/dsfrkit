# Composant Command

> Palette de commandes : champ de recherche suivi d'une liste filtrée d'actions et de destinations, navigable au clavier.

## Import
```tsx
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from '@dsfrkit/react'
import type { CommandDialogProps } from '@dsfrkit/react'
```

## Usage recommandé
Palette de commandes : champ de recherche suivi d'une liste filtrée d'actions et de destinations, navigable au clavier.

**Aussi appelé :** command palette, Spotlight, Ctrl+K / ⌘K, cmdk, lanceur rapide.

**Quand l'utiliser ?**
- Une recherche globale d'actions et de pages dans une application métier : `CommandDialog`, ouverte par Ctrl+K et par un bouton visible.
- Une liste d'actions filtrable intégrée à un panneau : `Command`.

**Ne pas l'utiliser pour :**
- Remplir un champ de formulaire (pays, département, personne) : `Autocomplete`.
- Choisir une option parmi une quinzaine : `Select`.
- Proposer des actions sur un élément : `DropdownMenu`.
- Une barre de recherche de contenu : `Input type="search"` dans un `form role="search"`.

**Composition :** `Command` (ou `CommandDialog` avec `open` / `onOpenChange`, `title` et `description`) > `CommandInput` + `CommandList` > `CommandEmpty` + `CommandGroup heading="…"` > `CommandItem` (`onSelect`) ; `CommandSeparator` entre deux groupes, `CommandShortcut` pour afficher un raccourci.

**Bonnes pratiques :**
- Donner un `title` à `CommandDialog`, nommé d'après ce qu'il cherche (« Rechercher une page ») : masqué à l'écran mais lu à l'ouverture, il donne son nom accessible au dialogue (« Palette de commandes » par défaut). `description` facultative, lue elle aussi.
- Pas de `ModalTitle` en enfant en plus de `title` : le dialogue aurait deux titres.
- Le raccourci Ctrl+K n'est pas fourni : écouter `keydown` sur le document et piloter `open`. Un bouton visible doit aussi ouvrir la palette.
- Toujours un `CommandEmpty` (« Aucun résultat »).
- Comme dans une modale DSFR, le bouton « Fermer » a sa propre bande en haut à droite, au-dessus du champ de recherche.
- L'élément surligné (fond gris) est celui que valide Entrée ; le bleu reste réservé à la page courante d'un menu.

## Documentation et exemples
Palette de commandes dans une modale (raccourci ⌘K / Ctrl+K le plus souvent).

Le titre et la description sont rendus en `sr-only` : la palette garde son allure compacte
tout en ayant un nom accessible. Un `ModalTitle` ou un `ModalDescription` passé en enfant
remplace le titre ou la description par défaut ; ne le combinez pas avec `title` ou
`description`, le dialogue en aurait deux.

Comme dans une modale DSFR (`fr-modal__header`), le bouton « Fermer » a sa propre bande
en haut à droite, au-dessus du champ de recherche : il ne se mêle plus à la saisie et le
champ garde toute la largeur.

@example
```tsx
<CommandDialog open={open} onOpenChange={setOpen} title="Rechercher une page">
  <CommandInput placeholder="Tapez une commande ou effectuez une recherche..." />
  <CommandList>...</CommandList>
</CommandDialog>
```

## Props et types
```ts
export interface CommandDialogProps extends DialogProps {
  /**
   * Titre du dialogue, lu par les lecteurs d'écran à l'ouverture (nom accessible) et masqué
   * à l'écran. Radix exige un titre : il avertit dans la console quand il manque.
   * @default 'Palette de commandes'
   */
  title?: React.ReactNode
  /**
   * Description facultative du dialogue, lue après le titre (par exemple le raccourci clavier
   * qui l'ouvre ou ce que la recherche couvre). Masquée à l'écran, comme le titre.
   */
  description?: React.ReactNode
}
```

## Storybook
Rubrique : `Utils/Command`
