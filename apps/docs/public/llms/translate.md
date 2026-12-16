# Composant Translate

> Sélecteur de langue DSFR : bouton qui affiche la langue courante et ouvre la liste des langues du site.

## Import
```tsx
import { Translate } from '@dsfrkit/react'
import type { TranslateLanguage, TranslateProps } from '@dsfrkit/react'
```

## Usage recommandé
Sélecteur de langue DSFR : bouton qui affiche la langue courante et ouvre la liste des langues du site.

**Aussi appelé :** language switcher, sélecteur de langue, choix de la langue (react-dsfr `LanguageSelect`, DSFR `fr-translate`).

**Quand l'utiliser ?** Site proposé en plusieurs langues, dans les accès rapides de l'en-tête (`HeaderActions`).

**Ne pas l'utiliser pour :**
- choisir une langue comme valeur de formulaire : `Select` ou `Autocomplete` ;
- un menu d'actions : `DropdownMenu`.

**Bonnes pratiques :**
- `languages` : tableau de `{ code, label, nativeLabel, href? }`. `currentLanguage` doit valoir exactement l'un des `code` (même casse), sinon aucune langue n'est marquée comme courante.
- Avec `href`, chaque langue est un lien (avec `hrefLang` et `lang`, via le routeur) : à préférer quand chaque langue a sa propre adresse. Sans `href`, le choix appelle `onLanguageChange(code)`.
- Après un changement, mettre à jour l'attribut `lang` de l'élément `html`.

## Props et types
```ts
/**
 * Composant Translate (Sélection de langue) DSFR — fr-translate
 * Conforme : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/selecteur-de-langue
 *
 * @example
 * ```tsx
 * <Translate
 *   currentLanguage="fr"
 *   languages={[
 *     { code: 'fr', label: 'Français', nativeLabel: 'FR' },
 *     { code: 'en', label: 'English', nativeLabel: 'EN' },
 *     { code: 'de', label: 'Deutsch', nativeLabel: 'DE' },
 *   ]}
 *   onLanguageChange={(code) => console.log(code)}
 * />
 * ```
 */

export interface TranslateLanguage {
  code: string
  label: string
  nativeLabel: string
  href?: string
}

export interface TranslateProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Code de la langue courante */
  currentLanguage: string
  /** Liste des langues disponibles */
  languages: TranslateLanguage[]
  /** Callback lors du changement de langue */
  onLanguageChange?: (code: string) => void
}
```

## Storybook
Rubrique : `Branding/Translate`
