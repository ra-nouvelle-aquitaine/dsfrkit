# Composant Table

> Tableau de données DSFR (fr-table) pour comparer des éléments selon les mêmes colonnes, avec légende, lignes alternées et défilement horizontal sur petit écran.

## Import
```tsx
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@dsfrkit/react'
```

## Usage recommandé
Tableau de données DSFR (`fr-table`) pour comparer des éléments selon les mêmes colonnes, avec légende, lignes alternées et défilement horizontal sur petit écran.

**Aussi appelé :** table, tableau, data table, datagrid (shadcn `Table`, MUI `Table`, react-dsfr `Table`).

**Quand l'utiliser ?** Éléments à comparer selon les mêmes colonnes, à trier ou à sélectionner : dossiers, demandes, utilisateurs, résultats chiffrés.

**Ne pas l'utiliser pour :**
- le détail d'un seul élément (paires libellé / valeur) : `DataList` ;
- des éléments hétérogènes avec image, résumé et lien (actualités, ressources) : `Card` dans une `Grid` ;
- de la mise en page : `Grid` ou `Flex` ;
- une liste vide : un texte explicatif et l'action utile (`Button`), pas un tableau vide ;
- un chargement : `Skeleton` à la forme des lignes attendues.

**Composition :** `Table` > `TableHeader` > `TableRow` > `TableHead`, puis `TableBody` > `TableRow` > `TableCell` ; `TableFooter` pour les totaux.

**Bonnes pratiques :**
- Toujours une légende : prop `caption` (ou `TableCaption` en premier enfant). `captionHidden` la masque visuellement quand un titre la précède déjà, en la gardant pour les lecteurs d'écran.
- `TableHead` porte `scope="col"` ; pour un en-tête de ligne dans `TableBody`, `TableHead scope="row"`.
- `striped` pour des lignes alternées, `noBorder` sans bordures ; `tableProps` transmet des attributs à l'élément `table`.
- Tri, pagination et sélection ne sont pas intégrés : un `Button` dans le `TableHead` triable avec `aria-sort` sur ce `TableHead` ; une `Checkbox` par ligne dont l'`aria-label` cite la ligne ; `Pagination` sous le tableau.
- Actions d'une ligne : une ou deux en `Button variant="tertiary"` avec icône et `aria-label` ; au-delà, un `DropdownMenu`.
- Détail d'une ligne : un `Sheet` si on reste dans la liste, une page si le détail est riche ou doit être partageable.

## Storybook
Rubrique : `Data Display/Table`
