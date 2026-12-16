# Composant Header

> En-tête DSFR (fr-header) : bloc-marque, nom du service, actions et navigation principale, avec le bouton burger et le panneau mobile déjà intégrés.

## Import
```tsx
import { Header, HeaderActions, HeaderBody, HeaderBrand, HeaderMenuButton, HeaderNav } from '@dsfrkit/react'
import type { HeaderBrandProps, HeaderMenuButtonProps, HeaderProps } from '@dsfrkit/react'
```

## Usage recommandé
En-tête DSFR (`fr-header`) : bloc-marque, nom du service, actions et navigation principale, avec le bouton burger et le panneau mobile déjà intégrés.

**Aussi appelé :** header, en-tête, navbar, top bar, app bar, `AppBar` (MUI), `Header` (react-dsfr), `fr-header`.

**Quand l'utiliser ?** En haut de toutes les pages, une seule fois, juste après `SkipLinks` et avant le contenu principal (et avant un éventuel `Notice`).

**Ne pas l'utiliser pour :**
- un menu mobile fait à la main : le bouton burger et son panneau sont fournis dès qu'il y a un `HeaderNav` → aucun `Sheet`, `DropdownMenu` ni bouton à ajouter (`HeaderMenuButton` n'est gardé que pour compatibilité) ;
- un bandeau d'information sous l'en-tête → `Notice`, placé après `Header` ;
- un fil d'Ariane → `Breadcrumb`, dans le contenu de la page.

**Composition :**
- `Header` — conteneur (`<header>`), `size` règle la largeur du contenu : `lg` (défaut, `fr-container`), `sm`, `md`, `xl`, `2xl`, `full` ;
- `HeaderBody` — enfant unique de `Header`, qui répartit ses enfants entre la barre du haut et la zone de navigation ;
- `HeaderBrand` — `logo={<Logo />}`, `serviceTitle`, `serviceTagline` (masquée sur petit écran) et `href` (`/` par défaut) ;
- `HeaderActions` — liens ou boutons d'accès rapide (espace personnel, aide, `ThemeToggle`), qui restent dans la barre du haut sur mobile ;
- `HeaderNav` — navigation principale : une `Navigation` complète (menus et méga-menus) ou une liste simple de `NavLink`.

**Comportement :** à partir de `lg` (992px), la navigation s'affiche sous la barre du haut. En dessous, elle est rendue dans un panneau ouvert par le bouton burger, qui se referme avec **Échap** (le focus revient sur le bouton) ou quand un lien est activé. La navigation reçoit `id="main-navigation"`, cible de « Aller à la navigation » dans `SkipLinks`.

**Bonnes pratiques :**
- Le nom du service et le logo passent par `HeaderBrand`. Les props `logo`, `serviceTitle` et `serviceTagline` de `Header` sont **dépréciées** : elles n'affichent rien, ne sont plus transmises au DOM et déclenchent un avertissement en développement.
- `isActive` des entrées de navigation se calcule depuis la route courante.
- Liens internes par `href="/…"` : avec `RouterProvider`, le bloc-marque et la navigation passent par le routeur.
- Peu d'actions dans `HeaderActions` : le reste va dans la navigation ou dans la page.

## Documentation et exemples
Conteneur principal du Header DSFR.
Gère automatiquement le menu burger responsive.

La marque (logo, nom et devise du service) se compose avec `HeaderBrand`
dans `HeaderBody` ; les props `logo`, `serviceTitle` et `serviceTagline` de
`Header` sont dépréciées et ignorées.

@example
<Header>
  <HeaderBody>
    <HeaderBrand logo={<Logo />} serviceTitle="Nom du service" serviceTagline="Devise" />
    <HeaderNav>…</HeaderNav>
  </HeaderBody>
</Header>

Zone de navigation principale du Header.
À partir de `lg` : affichée en ligne. En dessous : rendue dans le panneau
ouvert par le bouton burger du Header (point de rupture du DSFR).
Accepte des `NavLink`, des entrées de `Navigation` ou une `Navigation` complète
(menus et méga-menus).

## Props et types
```ts
export interface HeaderBrandProps extends React.HTMLAttributes<HTMLDivElement> {
  logo?: React.ReactNode
  serviceTitle?: string
  serviceTagline?: string
  href?: string
}

export interface HeaderMenuButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isOpen?: boolean
  onToggle?: () => void
}

export interface HeaderProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * @deprecated Sans effet sur `Header` : passer le logo à `HeaderBrand`
   * (`<HeaderBrand logo={…} />`, dans `HeaderBody`). Conservée pour ne pas casser
   * le typage existant ; elle n'est plus transmise au DOM et sera retirée à la
   * prochaine version majeure.
   */
  logo?: React.ReactNode
  /**
   * @deprecated Sans effet sur `Header` : utiliser `HeaderBrand serviceTitle`.
   * Sera retirée à la prochaine version majeure.
   */
  serviceTitle?: string
  /**
   * @deprecated Sans effet sur `Header` : utiliser `HeaderBrand serviceTagline`.
   * Sera retirée à la prochaine version majeure.
   */
  serviceTagline?: string
  /** Largeur du conteneur, transmise aux `HeaderBody` enfants qui n'en précisent pas. */
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'
}
```

## Storybook
Rubrique : `Navigation/Header`
