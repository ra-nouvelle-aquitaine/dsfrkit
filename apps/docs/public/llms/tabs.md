# Composant Tabs

> Onglets DSFR qui affichent une à une, dans le même espace, plusieurs vues parallèles d'un même objet.

## Import
```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@dsfrkit/react'
```

## Usage recommandé
Onglets DSFR qui affichent une à une, dans le même espace, plusieurs vues parallèles d'un même objet.

**Aussi appelé :** tabs, onglets, tab bar (shadcn `Tabs`, MUI `Tabs`, react-dsfr `Tabs`, DSFR `fr-tabs`).

**Quand l'utiliser ?** Vues parallèles d'un même objet qu'on consulte une à une : Informations, Documents, Historique d'un dossier ; réglages regroupés par thème.

**Ne pas l'utiliser pour :**
- des vues qui doivent avoir leur propre adresse (partage, bouton « Précédent ») : des routes avec une navigation secondaire ;
- des contenus facultatifs à déplier (FAQ, détails techniques) : `Accordion` ;
- une page longue dont on lit toutes les sections : sections avec `Heading` et `Summary` en tête ;
- une suite d'étapes : `Stepper` ;
- répartir un formulaire envoyé en une fois : des informations obligatoires ne doivent jamais être cachées dans un onglet non affiché.

**Composition :** `Tabs defaultValue="infos"` > `TabsList` > `TabsTrigger value="infos"`, puis un `TabsContent value="infos"` par onglet.

**Comportement :** comme `fr-tabs`, la liste défile horizontalement quand les onglets ne tiennent pas (mobile) : une ombre signale le côté où il reste des onglets, et l'onglet actif, ou focalisé au clavier, est ramené dans la vue sans faire défiler la page. Le panneau et l'onglet actif partagent le fond par défaut (`--background-default-grey`), ce qui les raccorde aussi sur une section `bg-background-alt`.

**Bonnes pratiques :**
- Nommer la liste d'onglets avec `aria-label` sur `TabsList`.
- Des libellés courts ; `orientation="vertical"` sur `Tabs` pour des onglets latéraux.
- `value` / `onValueChange` pour piloter l'onglet actif (par exemple depuis l'adresse).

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
