# Composant Tile

> Tuile DSFR : surface entièrement cliquable, avec titre, description et pictogramme ou image, qui mène à une rubrique, une démarche ou un fichier.

## Import
```tsx
import { Tile, TileGrid } from '@dsfrkit/react'
import type { TileProps } from '@dsfrkit/react'
```

## Usage recommandé
Tuile DSFR : surface entièrement cliquable, avec titre, description et pictogramme ou image, qui mène à une rubrique, une démarche ou un fichier.

**Aussi appelé :** tile, tuile, raccourci, carte de navigation (react-dsfr `Tile`, DSFR `fr-tile`).

**Quand l'utiliser ?**
- Accès aux rubriques ou aux démarches d'un service, en grille (`TileGrid`), par exemple sur une page d'accueil.
- Téléchargement d'un document : `variant="download"` avec `detail` (format et poids).

**Ne pas l'utiliser pour :**
- une liste de contenus avec image, résumé et date (actualités, ressources) : `Card` dans une `Grid` ;
- une action (envoyer, ouvrir une superposition) : `Button` ;
- un choix de formulaire illustré : `RadioGroupItem` avec `pictogram` (radio riche) ;
- comparer des éléments selon des colonnes : `Table`.

**Bonnes pratiques :**
- `title` est rendu en `h3` : placer les tuiles sous un titre de niveau 2. C'est aussi le nom du lien, donc court et explicite.
- `href` rend toute la tuile cliquable (une adresse interne passe par le routeur) ; sans `href`, la tuile est statique. `target="_blank"` ajoute `rel="noopener noreferrer"` et la mention « nouvelle fenêtre » pour les lecteurs d'écran.
- `icon` pour un pictogramme (`<Artwork name="…" />`), `imageSrc` et `imageAlt` pour une photo, `badge` pour un `Badge` ou un `Tag` ; `variant="horizontal"` pour une présentation en ligne ; `size` : `sm`, `md`, `lg`.
- `TileGrid columns={3}` (2, 3 ou 4) aligne les tuiles, une seule colonne sur mobile.

## Documentation et exemples
Tuile DSFR

@example
// Tuile simple
<Tile title="Démarches en ligne" description="Effectuez vos démarches" href="/demarches" />

// Tuile avec icône
<Tile title="Contact" icon={<MailIcon />} href="/contact" />

// Tuile horizontale
<Tile variant="horizontal" title="Document" description="Consulter le document" href="#" />

// Tuile téléchargement
<Tile variant="download" title="Formulaire CERFA" detail="PDF – 120 Ko" href="/doc.pdf" />

Grille de tuiles DSFR

## Props et types
```ts
export interface TileProps {
  /** Titre principal de la tuile */
  title: string
  /** Description sous le titre */
  description?: string
  /** Lien de la tuile (rend la tuile cliquable) */
  href?: string
  /** Icône ou image affichée dans la zone supérieure */
  icon?: React.ReactNode
  /** Image affichée dans la zone image (src) */
  imageSrc?: string
  /** Alt de l'image */
  imageAlt?: string
  /** Variante de la tuile */
  variant?: 'default' | 'horizontal' | 'download'
  /** Taille */
  size?: 'sm' | 'md' | 'lg'
  /** Désactiver l'état hover/focus */
  disabled?: boolean
  /** Badge/tag à afficher dans la tuile */
  badge?: React.ReactNode
  /** Détail supplémentaire (type de fichier, poids…) */
  detail?: string
  /** Classes CSS supplémentaires */
  className?: string
  /** Attribut target du lien */
  target?: React.AnchorHTMLAttributes<HTMLAnchorElement>['target']
  /** Attribut rel du lien */
  rel?: string
}
```

## Storybook
Rubrique : `Data Display/Tile`
