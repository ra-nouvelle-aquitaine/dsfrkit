# Composant Tag

> Tag DSFR : étiquette de mot-clé ou de catégorie, statique, lien, sélectionnable comme filtre ou supprimable.

## Import
```tsx
import { Tag } from '@dsfrkit/react'
import type { TagProps } from '@dsfrkit/react'
```

## Usage recommandé
Tag DSFR : étiquette de mot-clé ou de catégorie, statique, lien, sélectionnable comme filtre ou supprimable.

**Aussi appelé :** chip, pill, étiquette, mot-clé, filtre (MUI `Chip`, react-dsfr `Tag`, DSFR `fr-tag`).

**Quand l'utiliser ?**
- Catégories ou mots-clés d'un contenu : statique, ou `clickable` avec `href` vers la liste filtrée.
- Filtres activables d'une liste : `pressable` (bouton à état, `aria-pressed`).
- Filtres actifs ou valeurs choisies qu'on peut retirer : `dismissible` avec `onDismiss`.

**Ne pas l'utiliser pour :**
- le statut d'un élément, non cliquable (Brouillon, Validé, En retard) : `Badge` ;
- un compteur ou un élément non lu : `Indicator` ;
- un choix de formulaire : `Checkbox`, `RadioGroup` ou `Autocomplete` (`multiple`) ;
- une action : `Button`.

**Bonnes pratiques :**
- Les modes `clickable`, `pressable` et `dismissible` sont exclusifs.
- `pressable` n'est pas contrôlé : `defaultSelected` donne l'état initial, `onSelectedChange` remonte chaque changement. Pour réinitialiser des filtres, changer la `key` des tags.
- `dismissible` masque le tag de lui-même puis appelle `onDismiss` ; le bouton s'annonce « Supprimer » suivi du libellé quand le contenu est un texte.
- Grouper plusieurs tags dans une liste (`ul`). `variant` : `default`, `info`, `success`, `warning`, `error`, `new` et les accents DSFR ; `size` : `sm`, `md`, `lg` ; `icon` pour une icône.

## Documentation et exemples
Tag DSFR — catégoriser, filtrer ou sélectionner du contenu.

@example
// Statique
<Tag>Catégorie</Tag>
<Tag variant="info">Info</Tag>

// Lien cliquable
<Tag clickable href="/page">Voir plus</Tag>

// Sélectionnable (checkbox)
<Tag pressable onSelectedChange={(v) => console.log(v)}>Filtre</Tag>

// Supprimable
<Tag dismissible onDismiss={() => setVisible(false)}>Actif</Tag>

## Props et types
```ts
export type TagProps = {
  variant?: TagVariant
  size?: 'sm' | 'md' | 'lg'
  icon?: React.ReactNode
  className?: string
  children?: React.ReactNode
} & TagMode &
  Omit<React.HTMLAttributes<HTMLElement>, 'onClick'>
```

## Storybook
Rubrique : `Data Display/Tag`
