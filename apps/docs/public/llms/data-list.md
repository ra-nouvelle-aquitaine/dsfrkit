# Composant DataList

> Liste de paires libellé / valeur (balises dl, dt, dd) pour présenter le détail d'un élément.

## Import
```tsx
import { DataList } from '@dsfrkit/react'
import type { DataListItemProps } from '@dsfrkit/react'
```

## Usage recommandé
Liste de paires libellé / valeur (balises `dl`, `dt`, `dd`) pour présenter le détail d'un élément.

**Aussi appelé :** description list, liste de définitions, fiche clé / valeur, key-value list, récapitulatif.

**Quand l'utiliser ?**
- Le détail d'un dossier, d'un usager, d'un établissement.
- Le récapitulatif avant validation d'un formulaire en plusieurs étapes.
- Le contenu d'un `Sheet` qui affiche le détail d'une ligne de tableau.

**Ne pas l'utiliser pour :**
- Plusieurs éléments à comparer selon les mêmes colonnes : `Table`.
- Une saisie : des champs de formulaire.

**Composition :** un objet de sous-composants, `DataList.Root` > `DataList.Item` (`align`) > `DataList.Label` + `DataList.Value`.

```tsx
<DataList.Root>
  <DataList.Item>
    <DataList.Label>Statut</DataList.Label>
    <DataList.Value><Badge variant="success">Validé</Badge></DataList.Value>
  </DataList.Item>
</DataList.Root>
```

**Bonnes pratiques :**
- Le libellé et la valeur s'empilent sur mobile et se placent côte à côte à partir de la largeur `sm`.
- Une valeur peut contenir un `Badge`, un `Link` ou du `Code`.
- Une valeur absente s'écrit (« Non renseigné ») plutôt que de laisser une ligne vide.

## Props et types
```ts
export interface DataListItemProps extends React.HTMLAttributes<HTMLDivElement> {
  align?: 'start' | 'center' | 'end' | 'baseline' | 'stretch'
}
```

## Storybook
Rubrique : `Data Display/DataList`
