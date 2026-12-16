# Composant Input

> Champ de saisie DSFR avec libellé, texte d'aide et message de validation intégrés ; le module fournit aussi Textarea (texte sur plusieurs lignes) et PasswordInput (mot de passe avec case « Afficher »).

## Import
```tsx
import { Input, inputVariants, PasswordInput, Textarea, textareaVariants } from '@dsfrkit/react'
import type { InputProps, TextareaProps } from '@dsfrkit/react'
```

## Usage recommandé
Champ de saisie DSFR avec libellé, texte d'aide et message de validation intégrés ; le module fournit aussi `Textarea` (texte sur plusieurs lignes) et `PasswordInput` (mot de passe avec case « Afficher »).

**Aussi appelé :** champ de saisie, text field, `TextField` (MUI), `Input` (react-dsfr, shadcn), `fr-input-group`, zone de texte, textarea, champ mot de passe.

**Quand l'utiliser ?**
- Texte court et libre : nom, adresse électronique (`type="email"`), téléphone (`type="tel"`), nombre exact (`type="number"` ou `inputMode="numeric"`) → `Input`.
- Texte long sur plusieurs lignes : message, motif, commentaire → `Textarea` (`rows`).
- Mot de passe → `PasswordInput`.
- Barre de recherche → `Input type="search"` dans un `form role="search"`, avec un bouton par `action` (il n'y a pas de composant `Search`).

**Ne pas l'utiliser pour :**
- une date → `DatePicker` (jamais `type="date"`) ;
- un choix dans une liste → `Select`, `RadioGroup` ou `Autocomplete` ;
- un code à usage unique → `InputOTP` ;
- un fichier → `Upload` ;
- une valeur approximative dans une plage → `Range`.

**Bonnes pratiques :**
- Libellé par `label`, aide par `hint` (format attendu, exemple) : jamais de `<label>` ni de `<p>` ajouté à côté. `placeholder` ne remplace pas le libellé.
- Validation par `error` : le champ passe en erreur (`aria-invalid`) et le message est annoncé (`role="alert"`). `success`, `warning` et `info` fonctionnent de même ; un seul message s'affiche, dans cet ordre de priorité. Aide et message sont reliés au champ par `aria-describedby`, sans `id` à fournir (généré s'il manque).
- `required` ajoute l'astérisque et l'attribut natif.
- `autoComplete` adapté aux données personnelles (`email`, `given-name`, `family-name`, `tel`, `current-password`, `new-password`).
- `icon` (décorative) ou `addon` (élément interactif) s'affichent dans le champ, côté `position` (`end` par défaut, ou `start`) ; `action` accole un bouton au champ (Rechercher, Vérifier). `inputSize` : `sm`, `md` (défaut), `lg`.
- `Textarea` reprend `label`, `hint`, `error`, `success`, `info` et `warning`. `PasswordInput` aussi, mais n'accepte ni `type`, ni `icon`, ni `addon`, ni `action` : la case « Afficher » est intégrée.
- La ref est transmise au champ natif : compatible avec `{...register('email')}` de react-hook-form.

## Documentation et exemples
Variants de l'input DSFR
Conforme au design system : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/champ-de-saisie

L'input DSFR a un border-radius en haut seulement et une bordure inférieure épaisse

Composant Input DSFR

@example
```tsx
// Avec icône
<Input
  label="Rechercher un utilisateur"
  icon={<SearchIcon />}
  position="start"
/>

// Avec bouton d'action
<Input
  label="Nom de domaine"
  addon={<Button variant="ghost">Vérifier</Button>}
  position="end"
/>
```

Composant Textarea DSFR
Même style que l'input avec border-radius en haut et bordure inférieure

## Props et types
```ts
export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  label?: string
  error?: string
  success?: string
  info?: string
  warning?: string
  hint?: string
  /** Icône à afficher dans le champ */
  icon?: React.ReactNode
  /** Élément d'action (ex: bouton) à afficher dans le champ */
  addon?: React.ReactNode
  /** Bouton d'action à accoler au champ de saisie (supprime l'arrondi de jonction) */
  action?: React.ReactNode
  /** Position de l'icône ou de l'addon ('start' par défaut, 'end' inversera) */
  position?: 'start' | 'end'
  /** Élément décoratif absolu injecté dans la zone de saisie */
  inputOverlay?: React.ReactNode
}

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof textareaVariants> {
  label?: string
  error?: string
  success?: string
  info?: string
  warning?: string
  hint?: string
}
```

## Storybook
Rubrique : `Inputs/Input`
