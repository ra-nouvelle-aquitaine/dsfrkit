# Composant Tabs

> Système d'onglets pour alterner l'affichage de plusieurs vues ou catégories de contenu sur le même espace.

## Import
```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@dsfrkit/react'
```

## Usage recommandé
Système d'onglets pour alterner l'affichage de plusieurs vues ou catégories de contenu sur le même espace.

Comme `fr-tabs`, la liste défile horizontalement quand les onglets ne tiennent pas (mobile) : une ombre signale le côté où il reste des onglets, et l'onglet actif, ou focalisé au clavier, est ramené dans la vue sans faire défiler la page. Le panneau et l'onglet actif partagent le fond par défaut (`--background-default-grey`), ce qui les raccorde aussi sur une section `bg-background-alt`.

## Documentation et exemples
Composant Tabs DSFR
Utilise Radix UI Tabs pour l'accessibilité
Conforme au design system : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/onglet

Les onglets DSFR ont une bordure inférieure (horizontal) ou latérale (vertical) et un style spécifique pour l'onglet actif.
Radix UI place `data-orientation="horizontal|vertical"` sur chaque élément – les classes Tailwind
`data-[orientation=*]:` permettent d'adapter le layout sans JS supplémentaire.

Liste des onglets.

En horizontal, la liste défile quand les onglets dépassent (comme `fr-tabs__list`) :
- l'onglet actif est ramené dans la vue au montage et à chaque changement
  d'onglet (contrôlé ou non), l'onglet focalisé au clavier aussi ;
- une ombre apparaît du côté où il reste des onglets masqués
  (`data-overflow-start` / `data-overflow-end`, équivalent de `fr-tabs__shadow--left/right`).

La liste ne peint aucun fond : elle prend celui de son conteneur.

## Storybook
Rubrique : `Navigation/Tabs`
