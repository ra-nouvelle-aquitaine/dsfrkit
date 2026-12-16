# Composant Navigation

> Navigation principale du site (fr-nav : liens, menus déroulants, méga-menus) et menu latéral (fr-sidemenu), avec gestion du clavier et de l'affichage mobile.

## Import
```tsx
import { Navigation, NavigationItem, NavigationMegaMenu, NavigationMegaMenuCategory, NavigationMenu, NavigationSection } from '@dsfrkit/react'
import type { NavigationItemProps, NavigationMegaMenuCategoryProps, NavigationMegaMenuLeader, NavigationMegaMenuProps, NavigationMenuProps, NavigationProps, NavigationSectionProps } from '@dsfrkit/react'
```

## Usage recommandé
Navigation principale du site (`fr-nav` : liens, menus déroulants, méga-menus) et menu latéral (`fr-sidemenu`), avec gestion du clavier et de l'affichage mobile.

**Aussi appelé :** navbar, menu principal, main navigation, mega menu, sidebar, side menu, menu latéral, `MainNavigation` et `SideMenu` (react-dsfr).

**Quand l'utiliser ?**
- Menu principal du site, dans `HeaderNav` (`orientation="horizontal"`, par défaut).
- Menu latéral d'une rubrique ou d'un espace de gestion : `orientation="vertical"` + `NavigationSection`.

**Ne pas l'utiliser pour :**
- les actions sur un élément → `DropdownMenu` (jamais pour la navigation) ;
- le menu burger mobile → déjà géré par `Header` (aucun `Sheet` à ajouter) ;
- un fil d'Ariane → `Breadcrumb` ; le sommaire d'une page longue → `Summary` ;
- des vues d'un même objet sur une seule page → `Tabs` ;
- les liens du pied de page → `Footer` (`FooterLinks`, `FooterLegalLinks`).

**Navigation principale** (`orientation="horizontal"`, par défaut) :
- `NavigationItem` — lien direct ; `isActive` pose `aria-current="page"` et le soulignement bleu. Un `aria-current` passé l'emporte toujours sur celui d'`isActive` : pour un menu d'ancres vers les sections d'une même page, passez `aria-current={actif ? 'location' : undefined}` avec `isActive={actif}` ;
- `NavigationMenu` — bouton qui déroule une liste de liens (menu) ;
- `NavigationMegaMenu` — bouton qui ouvre un panneau pleine largeur avec bouton « Fermer », accroche éditoriale facultative (`leader`) et colonnes `NavigationMegaMenuCategory`.

Un seul menu est ouvert à la fois. Il se referme avec **Échap** (le focus revient sur son bouton), au clic en dehors, quand le focus quitte la navigation ou quand un lien est activé. Sous le point de rupture `lg` (992px), les entrées s'empilent et les menus se déroulent sous leur bouton ; dans un `Header`, c'est le bouton burger de l'en-tête qui ouvre la navigation.

**Menu latéral** (`orientation="vertical"`) : `NavigationSection` regroupe des liens dans une section repliable.

**Bonnes pratiques :**
- `isActive` se calcule depuis la route courante : sur le `NavigationItem` de la page, et sur le `NavigationMenu`, `NavigationMegaMenu` ou `NavigationSection` qui la contient.
- En menu latéral, comme `fr-sidemenu` : la `NavigationSection` qui contient la page (`isActive`) reçoit `aria-current="true"`. Ouverte, seul le `NavigationItem` courant porte le trait et le fond, la section n'a que son titre en bleu ; fermée, la section garde aussi le trait, pour ne pas reposer sur la seule couleur.
- Liens internes par `href="/…"` : avec `RouterProvider`, ils passent par le routeur.
- `aria-label` vaut « Menu principal » ou « Menu latéral » par défaut ; le changer si la page compte plusieurs navigations du même type.
- Dans `Header`, la navigation reçoit `id="main-navigation"`, cible de « Aller à la navigation » dans `SkipLinks`, et n'affiche pas de bouton mobile à elle. Hors `Header`, une navigation horizontale affiche sous `lg` un bouton « Menu » (ou `title`).
- Menu latéral : `title` titre le menu et devient, sous `md`, un bouton qui le replie. `NavigationSection` prend `title` (obligatoire), `defaultOpen` (à poser sur la section de la page courante), `isActive` et `collapsible={false}` pour une section toujours ouverte.
- Méga-menu : `leader={{ title, description, link }}`, `closeLabel` ; `NavigationMegaMenuCategory` prend `title`, `href` facultatif et `titleAs`.

## Documentation et exemples
Entrée de navigation qui déroule une liste de liens (`fr-menu`).
Placez des `NavigationItem` en enfants.

Entrée de navigation qui ouvre un méga-menu : panneau pleine largeur avec
bouton « Fermer », accroche facultative et `NavigationMegaMenuCategory`.

Colonne de liens d'un méga-menu (`fr-mega-menu__category` + `fr-mega-menu__list`).

Groupe de liens. En orientation verticale (menu latéral), section repliable ;
en orientation horizontale, équivalent de `NavigationMenu`.

## Props et types
```ts
export interface NavigationItemProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Lien de la page (ou de la section) courante : soulignement bleu et `aria-current`. */
  isActive?: boolean
  /**
   * `aria-current` passé par le consommateur : il l'emporte toujours sur la valeur
   * posée par `isActive` (`"page"`), y compris `undefined` ou `false` s'il est écrit.
   * Un menu d'ancres de la même page passe `"location"` sur l'élément actif :
   * `aria-current={actif ? 'location' : undefined}`.
   */
  'aria-current'?: React.AriaAttributes['aria-current']
  /**
   * L'icône à afficher dans l'élément (ex: `<RemixIcon />`)
   */
  icon?: React.ReactNode
  /**
   * La position de l'icône ('start' ou 'end'). Par défaut: 'start'
   */
  iconPosition?: 'start' | 'end'
}

export interface NavigationMegaMenuCategoryProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Nom de la catégorie. */
  title: React.ReactNode
  /** Lien de la catégorie. Sans lien, le nom est affiché en texte. */
  href?: string
  /** Niveau du titre de catégorie. @default 'h5' */
  titleAs?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'
}

export interface NavigationMegaMenuLeader {
  /** Titre éditorialisé de la rubrique. */
  title: React.ReactNode
  /** Niveau du titre. @default 'h4' */
  titleAs?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'
  /** Texte d'accroche. */
  description?: React.ReactNode
  /** Lien vers la rubrique, ex. « Voir toute la rubrique ». */
  link?: { label: React.ReactNode; href: string }
}

export interface NavigationMegaMenuProps
  extends Omit<React.HTMLAttributes<HTMLLIElement>, 'title'> {
  /** Intitulé du bouton d'ouverture. */
  title: React.ReactNode
  /** La page courante appartient à ce méga-menu. */
  isActive?: boolean
  /** Accroche éditoriale affichée au-dessus des catégories. */
  leader?: NavigationMegaMenuLeader
  /** Libellé du bouton de fermeture. @default 'Fermer' */
  closeLabel?: string
}

export interface NavigationMenuProps extends Omit<React.HTMLAttributes<HTMLLIElement>, 'title'> {
  /** Intitulé du bouton d'ouverture. */
  title: React.ReactNode
  /** La page courante appartient à ce menu (`aria-current` sur le bouton). */
  isActive?: boolean
}

export interface NavigationProps extends React.HTMLAttributes<HTMLElement> {
  orientation?: 'horizontal' | 'vertical'
  title?: string
  'aria-label'?: string
}

export interface NavigationSectionProps extends React.HTMLAttributes<HTMLLIElement> {
  title: string
  defaultOpen?: boolean
  /**
   * La page courante est dans cette section : `aria-current="true"` sur son bouton.
   * En vertical, section ouverte, le titre passe en bleu sans trait ni fond (réservés au
   * `NavigationItem` courant) ; section fermée, elle garde aussi le trait à gauche.
   */
  isActive?: boolean
  /**
   * Si faux, la section est toujours ouverte et n'a pas de chevron de repli.
   * @default true
   */
  collapsible?: boolean
}
```

## Storybook
Rubrique : `Navigation/Navigation`
