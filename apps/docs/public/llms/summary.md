# Composant Summary

> Sommaire (fr-summary) : liste numérotée des sections d'une page longue, placée en haut du contenu pour y accéder directement.

## Import
```tsx
import { Summary } from '@dsfrkit/react'
import type { SummaryItem, SummaryProps } from '@dsfrkit/react'
```

## Usage recommandé
Sommaire (`fr-summary`) : liste numérotée des sections d'une page longue, placée en haut du contenu pour y accéder directement.

**Aussi appelé :** table des matières, table of contents, TOC (react-dsfr `Summary`).

**Quand l'utiliser ?** Sur une page de contenu dense (fiche pratique, article, mentions légales) comportant plusieurs sections titrées qu'on lit toutes. Les liens pointent vers les ancres des titres (`id`) ; une adresse interne (`/…`) passe par le routeur configuré avec `RouterProvider`.

**Ne pas l'utiliser pour :**
- la navigation entre les pages du site : `Navigation` (menu latéral avec `orientation="vertical"`) ;
- des vues parallèles qu'on consulte une à une : `Tabs` ;
- des contenus facultatifs à déplier : `Accordion`.

**Structure :** `items` décrit les entrées ; chaque entrée peut porter des `items` numérotés à sa suite (1.1, 1.2…). Le titre est un `h2` par défaut (`titleAs` pour l'adapter à la hiérarchie de la page).

**Bonnes pratiques :** chaque titre de section visé porte un `id` égal à l'ancre de son `href`, sans le `#`. Les libellés reprennent les titres des sections.

**Suivre la lecture :** quand le sommaire reste visible à côté du contenu (`sticky`), `trackSection` met en évidence la section en cours au défilement. Si l'application connaît déjà l'entrée en cours, passer plutôt son `href` à `currentHref`. Ce repère n'existe pas dans le DSFR : il est désactivé par défaut.

## Documentation et exemples
Composant Summary (Sommaire) DSFR — `fr-summary`
Conforme : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/sommaire

Liste numérotée des sections d'une page longue, placée en haut du contenu.
Fond `--background-contrast-grey`, texte 12px, titre en capitales, sous-sections
numérotées à la suite de leur parent (1., 1.1., 1.2.). Les liens pointent vers les
ancres des titres de la page ; une adresse interne (`/…`) passe par le routeur.

`trackSection` ajoute un repère de lecture, hors DSFR : utile quand le sommaire reste
visible à côté du contenu (`sticky`). S'il défile de lui-même (`overflow-y-auto`),
l'entrée en cours y reste visible.

@example
```tsx
<Summary
  items={[
    { label: 'Conditions', href: '#conditions' },
    {
      label: 'Démarche',
      href: '#demarche',
      items: [
        { label: 'Documents à fournir', href: '#documents' },
        { label: 'Délais', href: '#delais' },
      ],
    },
    { label: 'Recours', href: '#recours' },
  ]}
/>
```

@example Sommaire qui suit la lecture
```tsx
<div className="lg:sticky lg:top-6">
  <Summary items={items} trackSection />
</div>
```

## Props et types
```ts
export interface SummaryItem {
  /** Intitulé du lien, en général le titre de la section visée. */
  label: React.ReactNode
  /** Ancre de la section (`#identifiant`) ou adresse d'une page. */
  href: string
  /** Sous-sections, numérotées à la suite du parent (1.1, 1.2…). */
  items?: SummaryItem[]
}

export interface SummaryProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** Entrées du sommaire, sur un ou plusieurs niveaux. */
  items: SummaryItem[]
  /** Titre du sommaire. @default 'Sommaire' */
  title?: React.ReactNode
  /** Niveau du titre, à adapter à la hiérarchie de la page. @default 'h2' */
  titleAs?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'
  /**
   * Suit la lecture : la section en cours est mise en évidence au défilement
   * (`aria-current="location"`) et un filet se remplit jusqu'à elle. @default false
   */
  trackSection?: boolean
  /**
   * `href` de l'entrée en cours, quand c'est l'application qui la connaît (route, étape).
   * Remplace le suivi automatique de `trackSection`.
   */
  currentHref?: string
}
```

## Storybook
Rubrique : `Navigation/Summary`
