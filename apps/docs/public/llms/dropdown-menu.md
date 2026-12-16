# Composant DropdownMenu

> Menu d'actions déroulant (Radix UI) qui s'ouvre au clic sur un bouton et liste les commandes applicables à un élément ou à la page.

## Import
```tsx
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuPortal, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from '@dsfrkit/react'
```

## Usage recommandé
Menu d'actions déroulant (Radix UI) qui s'ouvre au clic sur un bouton et liste les commandes applicables à un élément ou à la page.

**Aussi appelé :** menu d'actions, menu contextuel, menu kebab « … », menu « Plus d'actions », overflow menu, `DropdownMenu` (shadcn), `Menu` (MUI).

**Quand l'utiliser ?**
- Liste d'actions sur un élément : Modifier, Dupliquer, Archiver, Supprimer.
- Actions d'une ligne de tableau dès qu'il y en a plus de deux.
- Réglages d'affichage qui prennent effet immédiatement : cases (`DropdownMenuCheckboxItem`) ou choix exclusif (`DropdownMenuRadioGroup` + `DropdownMenuRadioItem`).

**Ne pas l'utiliser pour :**
- choisir une valeur dans un formulaire : `DropdownMenu` déclenche des actions, il ne remplit pas un champ → `Select`, `RadioGroup` ou `Autocomplete` ;
- la navigation du site → `Navigation` (`NavigationMenu`, `NavigationMegaMenu`) ;
- une ou deux actions seulement → des `Button` visibles (`variant="tertiary"`, icône + `aria-label`) ;
- un contenu interactif (mini-formulaire, choix de colonnes avec champs) → `Popover` ;
- une palette de recherche et d'actions (Ctrl+K) → `CommandDialog`.

**Bonnes pratiques :**
- Déclencheur : `DropdownMenuTrigger asChild` + `Button`. Un bouton à icône seule (« … ») porte un `aria-label` qui nomme l'élément concerné (« Actions pour le dossier 2024-118 »).
- L'action se branche sur `onSelect` de `DropdownMenuItem` ; `disabled` grise une action indisponible.
- Ouvrir une `Modal` ou un `Sheet` depuis une entrée : déclarer la superposition hors du `DropdownMenuContent`, la piloter par `open` / `onOpenChange` (l'entrée fait `setOpen(true)`), et passer `modal={false}` au `DropdownMenu`. Sans cela, le menu et la modale se disputent le focus et la page peut rester inerte après la fermeture.
- Action destructive : la placer en dernier, après un `DropdownMenuSeparator`, et la faire confirmer par une `Modal` (`ModalContent size="sm"`).
- Structurer les menus longs avec `DropdownMenuLabel`, `DropdownMenuGroup` et `DropdownMenuSeparator` ; `inset` (sur `DropdownMenuItem`, `DropdownMenuLabel`, `DropdownMenuSubTrigger`) aligne un libellé sur des entrées cochables.
- `DropdownMenuShortcut` affiche un raccourci sans le créer : le raccourci clavier reste à programmer.
- Sous-menus (`DropdownMenuSub`, `DropdownMenuSubTrigger`, `DropdownMenuSubContent`) : un seul niveau, et seulement si le menu principal devient trop long.

## Storybook
Rubrique : `Utils/DropdownMenu`
