# Composant Artwork

> Pictogramme illustratif officiel du DSFR, en SVG à trois couches de couleurs personnalisables.

## Import
```tsx
import { Artwork, allPictograms, artworkByName, artworkDark, artworkLight, artworkSystem, artworks, pictogramsByCategory } from '@dsfrkit/react'
import type { ArtworkData, ArtworkLayer, ArtworkPath, ArtworkProps } from '@dsfrkit/react'
```

## Usage recommandé
Pictogramme illustratif officiel du DSFR, en SVG à trois couches de couleurs personnalisables.

**Aussi appelé :** pictogramme, illustration, artwork, `fr-artwork`.

**Quand l'utiliser ?**
- Illustrer une rubrique, une `Tile` (prop `icon`), un radio riche (`pictogram`), une page d'erreur ou un état vide.

**Ne pas l'utiliser pour :**
- Une icône d'interface dans un bouton, un lien ou un champ : les icônes de `@dsfrkit/icons`.
- Une photographie : `CardImage` dans une `Card`.
- Le logo de l'État ou du service : `Logo` et `ServiceLogo`.

**Les trois couches :**

- **Major** — élément principal de l'illustration (couleur bleu France par défaut : `var(--artwork-major-blue-france)`)
- **Minor** — éléments secondaires (rouge Marianne par défaut : `var(--artwork-minor-red-marianne)`)
- **Decorative** — points décoratifs (`var(--artwork-decorative-blue-france)` par défaut)

Utilisation simple via la prop `name` :

```tsx
<Artwork name="environment/sun" size={80} />
<Artwork name="system/error" majorColor="red" />
<Artwork name="light" />
```

**${allPictograms.length} pictogrammes DSFR** (version ${PICTOGRAMS_DSFR_VERSION}) répartis en ${Object.keys(pictogramsByCategory).length} catégories. Une couche peut compter plusieurs chemins, chacun avec sa règle de remplissage (`fill-rule`), comme dans les SVG officiels.

**Bonnes pratiques :**
- Le pictogramme est décoratif (`aria-hidden="true"` par défaut) : le sens doit être porté par le texte voisin.
- `size` en pixels (80 par défaut) ; couleurs via `majorColor`, `minorColor` et `decorativeColor`, de préférence avec des variables CSS du DSFR pour suivre le thème clair ou sombre.
- Un `name` inconnu ne rend rien : vérifier le nom dans la galerie de pictogrammes de Storybook.

## Documentation et exemples
Composant Artwork / Pictogramme DSFR

Affiche un pictogramme officiel du DSFR avec ses 3 couches :
- **decorative** : petits points décoratifs en arrière-plan
- **minor** : éléments secondaires de l'illustration
- **major** : élément principal de l'illustration

@example
```tsx
<Artwork name="environment/sun" size={80} />
<Artwork name="system/error" majorColor="red" />
<Artwork name="health/doctor" size={120} />
```

 Pictogramme Soleil (thème clair)

 Pictogramme Lune (thème sombre)

 Pictogramme Système (engrenage)

 Liste des pictogrammes de thème

## Props et types
```ts
/**
 * Données SVG d'un pictogramme DSFR.
 * Chaque couche (decorative, minor, major) contient un chemin SVG (path `d`).
 * Quand une couche compte plusieurs chemins ou un remplissage `evenodd`, son
 * détail figure dans `paths`, qui prime alors sur la chaîne pour le rendu.
 */
export interface ArtworkData {
  /** Nom du pictogramme */
  name: string
  /** Catégorie du pictogramme */
  category: string
  /** Couche décorative (petits points d'arrière-plan) */
  decorative: string
  /** Couche mineure (éléments secondaires) */
  minor: string
  /** Couche majeure (élément principal) */
  major: string
  /**
   * Détail des chemins par couche, avec leur règle de remplissage. Facultatif :
   * une couche absente est rendue à partir de sa chaîne.
   */
  paths?: Partial<Record<ArtworkLayer, ArtworkPath[]>>
}

/** Couche d'un pictogramme DSFR */
export type ArtworkLayer = 'decorative' | 'minor' | 'major'

/** Chemin SVG d'une couche de pictogramme */
export interface ArtworkPath {
  /** Données du chemin (attribut `d`) */
  d: string
  /** Règle de remplissage (`fill-rule`) du chemin. @default 'nonzero' */
  fillRule?: 'nonzero' | 'evenodd'
}

export interface ArtworkProps extends React.SVGAttributes<SVGElement> {
  /**
   * Nom du pictogramme au format "catégorie/nom".
   * Ex: "environment/sun", "system/error", "health/doctor"
   */
  name?: string
  /**
   * Données brutes du pictogramme (alternative à `name`).
   * @deprecated Préférer la prop `name` pour une API plus simple.
   */
  artwork?: ArtworkData
  /** Couleur de la couche décorative */
  decorativeColor?: string
  /** Couleur de la couche mineure */
  minorColor?: string
  /** Couleur de la couche majeure */
  majorColor?: string
  /** Opacité de la couche décorative (0-1) */
  decorativeOpacity?: number
  /** Opacité de la couche mineure (0-1) */
  minorOpacity?: number
  /** Taille du pictogramme */
  size?: number | string
  className?: string
}
```

## Storybook
Rubrique : `Branding/Artwork`
