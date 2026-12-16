# Composant Header

> En-tête DSFR (fr-header) : bloc-marque, nom et devise du service, navigation principale et menu burger en mobile.

## Import
```tsx
import { Header, HeaderActions, HeaderBody, HeaderBrand, HeaderMenuButton, HeaderNav } from '@dsfrkit/react'
import type { HeaderBrandProps, HeaderMenuButtonProps, HeaderProps } from '@dsfrkit/react'
```

## Usage recommandé
En-tête DSFR (`fr-header`) : bloc-marque, nom et devise du service, navigation principale et menu burger en mobile.

La marque se compose avec `HeaderBrand` (`logo`, `serviceTitle`, `serviceTagline`, `href`) dans `HeaderBody`. Les props homonymes de `Header` sont **dépréciées** : elles n'affichent rien, ne sont plus transmises au DOM et déclenchent un avertissement en développement.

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
