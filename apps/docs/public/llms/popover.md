# Composant Popover

> Bulle interactive ancrée à un bouton et ouverte au clic, pour un petit contenu à manipuler sans quitter la page.

## Import
```tsx
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from '@dsfrkit/react'
```

## Usage recommandé
Bulle interactive ancrée à un bouton et ouverte au clic, pour un petit contenu à manipuler sans quitter la page.

**Aussi appelé :** popover, popup, bulle flottante (shadcn `Popover`, MUI `Popover`).

**Quand l'utiliser ?**
- Choisir les colonnes affichées d'un tableau, régler un affichage.
- Mini-formulaire d'un ou deux champs lié à un bouton : modifier une limite, renommer rapidement.
- Petit contenu interactif qui doit rester ancré à son déclencheur.

**Ne pas l'utiliser pour :**
- une liste d'actions sur un élément (Modifier, Dupliquer, Supprimer) : `DropdownMenu` ;
- un aperçu non interactif au survol d'un lien ou d'un avatar : `HoverCard` ;
- le libellé d'un bouton à icône seule ou une précision courte : `Tooltip` ;
- une tâche de plus de deux champs ou une confirmation : `Modal` ; un panneau long (filtres, détail d'un élément) : `Sheet` ;
- choisir une valeur de formulaire : `Select`, `Autocomplete` ou `DatePicker`.

**Bonnes pratiques :**
- Déclencheur : `PopoverTrigger asChild` autour d'un `Button`.
- Le contenu est rendu dans un portail, large de 18 rem (`w-72`) : ajuster par `className`. Placement par les props Radix `side`, `align` (`center` par défaut) et `sideOffset`.
- Il n'y a pas de `PopoverClose` : pour fermer après « Appliquer » ou « Enregistrer », piloter `open` / `onOpenChange` sur `Popover`.
- Nommer le contenu, qui s'annonce comme une boîte de dialogue : un titre visible relié par `aria-labelledby`, ou `aria-label` sur `PopoverContent`.

## Storybook
Rubrique : `Utils/Popover`
