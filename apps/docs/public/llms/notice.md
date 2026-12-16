# Composant Notice

> Bandeau d'information importante (fr-notice), affiché en pleine largeur sous l'en-tête.

## Import
```tsx
import { Notice, noticeVariants } from '@dsfrkit/react'
import type { NoticeLink, NoticeProps, NoticeVariant } from '@dsfrkit/react'
```

## Usage recommandé
Bandeau d'information importante (`fr-notice`), affiché en pleine largeur sous l'en-tête. Son contenu s'aligne sur le conteneur de la page.

**Aussi appelé :** bandeau d'information importante, bannière de site, bandeau d'alerte, announcement bar, site-wide banner, `fr-notice`, `Notice` (react-dsfr).

**Quand l'utiliser ?** Pour une information importante et temporaire qui concerne tout le site : maintenance programmée, vigilance météo, alerte Vigipirate…

**Ne pas l'utiliser pour :**
- un message lié à une action de l'utilisateur ou à un contenu (erreur d'envoi, succès, droits insuffisants au chargement d'une page) → `Alert` ;
- une confirmation brève (enregistré, copié) → `toast()` ;
- un encadré éditorial dans un contenu → `Callout` ;
- le recueil du consentement aux cookies → `ConsentBanner`.

**Structure :** un titre en gras (obligatoire), une description facultative (`children`) et un lien de consultation facultatif (`link`). Le bouton « Masquer le message » s'affiche avec `closable`.

**Niveau de titre :** depuis le DSFR 1.15.3, le titre du bandeau est un titre de section. Passez `titleAs="h2"` (ou le niveau adapté au plan de la page) pour suivre le DSFR ; sans cette prop, le titre reste un `<div>` pour ne pas modifier le plan des pages existantes.

**Types :**
- génériques : `info` (défaut), `warning`, `alert`, et `neutral` ;
- vigilance météo : `weather-orange`, `weather-red`, `weather-purple` ;
- alertes : `witness` (appel à témoins), `kidnapping` (alerte enlèvement), `attack` (attentat), `cyberattack` (cyberattaque).

Les anciens noms `error` (devenu `alert`), `weather` (devenu `weather-orange`) et `success` sont dépréciés : le DSFR ne propose pas de bandeau de succès, utiliser `Alert`.

**Bonnes pratiques :**
- Placement : directement sous `Header`, hors de tout `Container` et hors du `main`, puisqu'il aligne lui-même son contenu.
- Un titre court ; `link={{ label, href, external }}` pour renvoyer vers le détail.
- `closable` masque le bandeau pour la page affichée seulement : pour s'en souvenir d'une visite à l'autre, enregistrer le choix dans `onClose` et ne plus rendre le bandeau. `closeLabel` change le libellé du bouton.
- Un seul bandeau à la fois.

## Documentation et exemples
Variants du bandeau d'information DSFR (`fr-notice`)
Conforme au design system : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/bandeau-d-information

- Bandeaux « génériques » (info, warning, alert) : fond contrasté, texte coloré.
- Vigilance météo (weather-*) : orange sur fond contrasté, rouge et violet en aplat.
- Alertes « Vigipirate » (witness, kidnapping, attack, cyberattack) : aplat
  avec liseré supérieur de 6px et titre en capitales.

Composant Notice (Bandeau d'information importante) DSFR

Bandeau pleine largeur affiché sous l'en-tête pour une information
importante et temporaire. Le contenu est aligné sur le conteneur de page.

@example
```tsx
<Notice title="Maintenance prévue" titleAs="h2">
  Le service sera indisponible dimanche de 2h à 6h.
</Notice>

<Notice
  variant="weather-red"
  title="Vigilance rouge"
  link={{ label: 'Voir la carte de vigilance', href: 'https://vigilance.meteofrance.fr', external: true }}
  closable
>
  Orages violents attendus sur le département.
</Notice>
```

## Props et types
```ts
export interface NoticeLink {
  /** Intitulé du lien de consultation */
  label: React.ReactNode
  /** Destination du lien */
  href: string
  /**
   * Ouvre le lien dans un nouvel onglet (`target="_blank"`, `rel="noopener external"`)
   * et annonce « nouvelle fenêtre » dans l'attribut `title`, comme le DSFR.
   */
  external?: boolean
}

export interface NoticeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /**
   * Type de bandeau. Sans type, le bandeau est neutre (fond gris, sans icône).
   * @default 'info'
   */
  variant?: NoticeVariant
  /** Titre du bandeau, en gras. Obligatoire dans le DSFR. */
  title?: React.ReactNode
  /**
   * Balise du titre (`fr-notice__title`). Depuis le DSFR 1.15.3, le titre du
   * bandeau est un titre de section (`h2` par défaut côté DSFR) dont le niveau
   * s'adapte au contexte de la page : passez `titleAs="h2"` (ou le niveau
   * adapté) pour suivre le DSFR. Le défaut `div` conserve le rendu historique.
   * @default 'div'
   */
  titleAs?: 'div' | 'p' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  /** Description (`fr-notice__desc`), affichée à la suite du titre. */
  children?: React.ReactNode
  /** Lien de consultation (`fr-notice__link`), affiché après la description. */
  link?: NoticeLink
  /** Affiche le bouton « Masquer le message ». */
  closable?: boolean
  /** Callback appelé lors de la fermeture. */
  onClose?: () => void
  /** Libellé du bouton de fermeture. @default 'Masquer le message' */
  closeLabel?: string
  /** Icône personnalisée, à la place de l'icône du type. */
  icon?: React.ReactNode
  /** Masque l'icône (`fr-notice--no-icon`). */
  hideIcon?: boolean
}

export type NoticeVariant =
  | 'neutral'
  | 'info'
  | 'warning'
  | 'alert'
  | 'weather-orange'
  | 'weather-red'
  | 'weather-purple'
  | 'witness'
  | 'kidnapping'
  | 'attack'
  | 'cyberattack'
  /** @deprecated Utiliser `alert`, nom DSFR du bandeau d'alerte. */
  | 'error'
  /** @deprecated Utiliser `weather-orange` (ou `weather-red` / `weather-purple`). */
  | 'weather'
  /** @deprecated Le DSFR ne propose pas de bandeau de succès : préférer `Alert`. */
  | 'success'
```

## Storybook
Rubrique : `Feedback/Notice`
