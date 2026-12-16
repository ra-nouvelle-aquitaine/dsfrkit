# Composant Autocomplete

> Champ de saisie avec suggestions filtrées au fil de la frappe, pour choisir une ou plusieurs valeurs dans une liste longue.

## Import
```tsx
import { Autocomplete } from '@dsfrkit/react'
import type { AutocompleteMultipleProps, AutocompleteOption, AutocompleteOptionFilterState, AutocompleteOptionGroup, AutocompleteOptionRenderState, AutocompleteProps, AutocompleteSingleProps } from '@dsfrkit/react'
```

## Usage recommandé
Champ de saisie avec suggestions filtrées au fil de la frappe, pour choisir une ou plusieurs valeurs dans une liste longue.

**Aussi appelé :** combobox, typeahead, autocomplete (MUI), select avec recherche, multi-select, liste déroulante riche, saisie prédictive.

**Quand l'utiliser ?**
- Une liste longue : départements, communes, pays, établissements, personnes.
- Des options chargées depuis une API au fil de la saisie.
- Des options qui se ressemblent : la seconde ligne `description` les distingue.
- Plusieurs valeurs à choisir dans une liste longue : `multiple` (la sélection s'affiche en tags).

**Ne pas l'utiliser pour :**
- Une option parmi deux à quatre : `RadioGroup`.
- Une option parmi cinq à une quinzaine, aux libellés courts et distincts : `Select`.
- Plusieurs options parmi une liste courte : une `Checkbox` par option dans un `fieldset`.
- Une palette de recherche d'actions et de pages (Ctrl+K) : `CommandDialog`.
- Une barre de recherche de contenu : `Input type="search"` dans un `form role="search"`.

**Comportement :**
- Filtrage local insensible aux accents et à la casse, portion trouvée surlignée (`highlightMatches`, actif par défaut). `keywords` sur une option permet de la trouver par d'autres mots ; `filterOption` remplace le filtrage.
- Options groupées : `groups` déclare les groupes, `option.group` y rattache chaque option.
- La liste s'ouvre à la saisie, au clic ou aux flèches ; `openOnFocus` l'ouvre dès le focus. Bouton « Effacer » affiché par défaut (`clearable`).
- Saisie libre en mode simple : `allowCustomValue`.

**Options chargées depuis une API :** écouter `onSearchChange`, passer `loading` pendant la requête et `minSearchLength` pour ne pas interroger dès la première lettre. Si l'API filtre déjà, passer `filterOption={() => true}` pour ne pas filtrer une seconde fois.

**Bonnes pratiques :**
- Toujours un `label` ; `hint` et `error` s'utilisent comme sur un `Input`.
- `name` pour l'envoi d'un formulaire : il transmet la `value` des options, pas leur libellé.
- Valeur contrôlée : `value` / `onValueChange` (chaîne, ou tableau en `multiple`).
- Pour ajouter une icône, un drapeau ou un avatar à une option, `renderOptionStart` plutôt que `renderOption`, qui remplace tout le rendu de la ligne.

Conforme aux recommandations d'ergonomie et d'accessibilité du Système de Design de l'État (DSFR).

## Props et types
```ts
export interface AutocompleteMultipleProps extends AutocompleteBaseProps {
  /** Mode sélection multiple : la valeur devient un tableau et les choix s'affichent en tags supprimables. */
  multiple: true
  /** Valeurs sélectionnées (mode contrôlé) */
  value?: string[]
  /** Valeurs initiales par défaut (mode non contrôlé) */
  defaultValue?: string[]
  /** Callback déclenché à chaque modification de la sélection */
  onValueChange?: (value: string[]) => void
}

export interface AutocompleteOption {
  value: string
  label: string
  disabled?: boolean
  description?: string
  /** Identifiant du groupe d'options auquel rattacher cette suggestion. */
  group?: string
  /** Termes additionnels pris en compte par le filtrage par défaut. */
  keywords?: string[]
  /**
   * Données libres attachées à l'option (ex: `avatarUrl`, `icon`, `email`...).
   * Exploitables dans `renderOption` pour personnaliser l'affichage d'une ligne.
   */
  [key: string]: unknown
}

/** État transmis à `filterOption` pour personnaliser le filtrage des suggestions. */
export interface AutocompleteOptionFilterState {
  /** Texte saisi par l'utilisateur, sans transformation. */
  query: string
  /** Texte de recherche normalisé (minuscules, sans accents, espaces compactés). */
  normalizedQuery: string
}

/** Groupe d'options affiché dans la liste de suggestions. */
export interface AutocompleteOptionGroup {
  /** Identifiant référencé par `AutocompleteOption.group`. */
  value: string
  /** Libellé affiché en en-tête de groupe. */
  label: React.ReactNode
}

/** État transmis à `renderOption` pour personnaliser l'affichage d'une suggestion. */
export interface AutocompleteOptionRenderState {
  /** L'option est-elle sélectionnée ? */
  selected: boolean
  /** Texte de recherche courant */
  query: string
  /** Libellé prêt à l'emploi, avec la portion recherchée surlignée (selon `highlightMatches`) */
  highlightedLabel: React.ReactNode
  /** Description surlignée comme le libellé ; `undefined` si l'option n'a pas de description */
  highlightedDescription?: React.ReactNode
}

export type AutocompleteProps = AutocompleteSingleProps | AutocompleteMultipleProps

export interface AutocompleteSingleProps extends AutocompleteBaseProps {
  /** Mode sélection simple (par défaut). */
  multiple?: false
  /** Valeur sélectionnée (mode contrôlé) */
  value?: string
  /** Valeur initiale par défaut (mode non contrôlé) */
  defaultValue?: string
  /** Callback déclenché à la sélection ou modification de la valeur */
  onValueChange?: (value: string) => void
  /**
   * Si vrai, autorise la saisie de valeurs personnalisées non présentes dans les options.
   * Si faux (par défaut), force la sélection d'une option de la liste.
   * Non disponible en mode `multiple`.
   */
  allowCustomValue?: boolean
}
```

## Storybook
Rubrique : `Inputs/Autocomplete`
