# Composant Command

> Boîte de recherche avancée filtrable (type Palette de commandes / Spotlight), navigable intégralement au clavier.

## Import
```tsx
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from '@dsfrkit/react'
import type { CommandDialogProps } from '@dsfrkit/react'
```

## Usage recommandé
Boîte de recherche avancée filtrable (type Palette de commandes / Spotlight), navigable intégralement au clavier.

**Quand l'utiliser ?** Pour rechercher très rapidement dans de grandes listes d'éléments (ex: une très longue liste de pays, un référentiel métier complet), ou pour offrir une arborescence de navigation rapide au clavier entre toutes les pages de l'application.

**Alternative :** Pour une simple liste de quelques dizaines d'options maximum au sein d'un formulaire strict, privilégiez le `Select`.

**Bonnes pratiques :**
- `CommandDialog` reçoit un `title` (par défaut « Palette de commandes ») et une `description` facultative : ils sont masqués à l'écran mais lus à l'ouverture, et donnent son nom accessible au dialogue. Nommez-le d'après ce qu'il cherche (« Rechercher une page »).
- Ne passez pas de `ModalTitle` en enfant en plus de `title` : le dialogue aurait deux titres.
- Le bouton « Fermer » reste en haut à droite, centré dans la bande du champ de recherche, qui lui réserve sa place.

## Documentation et exemples
Palette de commandes dans une modale (raccourci ⌘K / Ctrl+K le plus souvent).

Le titre et la description sont rendus en `sr-only` : la palette garde son allure compacte
tout en ayant un nom accessible. Un `ModalTitle` ou un `ModalDescription` passé en enfant
remplace le titre ou la description par défaut ; ne le combinez pas avec `title` ou
`description`, le dialogue en aurait deux.

Le bouton « Fermer » de la modale reste en haut à droite, centré dans la bande du champ
de recherche, qui lui réserve sa place pour que le texte saisi ne passe pas dessous.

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
