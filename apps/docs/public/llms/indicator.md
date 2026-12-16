# Composant Indicator

> Pastille posée sur le coin d'un élément (icône, avatar, bouton) pour signaler un nombre de notifications ou un élément non lu.

## Import
```tsx
import { Indicator, indicatorVariants } from '@dsfrkit/react'
import type { IndicatorProps } from '@dsfrkit/react'
```

## Usage recommandé
Pastille posée sur le coin d'un élément (icône, avatar, bouton) pour signaler un nombre de notifications ou un élément non lu.

**Aussi appelé :** badge de notification, compteur, dot, pastille, `Badge` (MUI, Ant Design).

**Quand l'utiliser ?**
- Nombre de notifications ou de messages non lus sur une icône ou un avatar (`count`).
- Simple présence d'une nouveauté, sans nombre (`size="dot"`).

**Ne pas l'utiliser pour :**
- le statut d'un élément (Brouillon, Validé, En retard) → `Badge` ;
- une catégorie ou un filtre → `Tag`.

**Bonnes pratiques :**
- `Indicator` enveloppe l'élément : `<Indicator count={3}><Button … /></Indicator>`. Sur un bouton à libellé, envelopper le bouton entier, jamais son texte : la pastille recouvrirait les lettres.
- Par défaut, la pastille est rentrée dans le coin de l'élément. `placement="corner"` la centre sur le coin haut droit : elle ne couvre plus qu'un quart d'une icône ou d'un bouton, mais déborde de moitié (laisser de l'espace, pas de parent `overflow-hidden` trop proche). Garder le défaut pour le point d'un avatar rond.
- La pastille n'a pas de texte accessible : porter l'information dans le nom de l'élément (`aria-label="Notifications, 3 non lues"`).
- `show={count > 0}` masque la pastille sans retirer l'élément ; `max` (99 par défaut) tronque l'affichage en « 99+ ».
- `variant` : `default` (rouge), `success`, `warning`, `info` ou une couleur d'accentuation ; `size` : `default`, `sm`, `dot`.

## Documentation et exemples
Composant générique permettant d'ajouter une pastille (notification, badge numérique)
sur n'importe quel élément (souvent une icône).

Par défaut, la pastille est posée sur le coin, rentrée dans l'élément. `placement="corner"`
la centre sur le coin haut droit : elle ne couvre plus qu'un quart de l'icône, mais déborde
de moitié (prévoir de l'espace, et pas de parent `overflow-hidden` trop proche). Sur un
bouton à libellé, envelopper le bouton entier, pas son texte.

@example
```tsx
<Indicator count={5}>
  <NotificationIcon />
</Indicator>
```

## Props et types
```ts
export interface IndicatorProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof indicatorVariants> {
  /** The element to wrap with the indicator */
  children: React.ReactNode
  /** Number to display inside the indicator (if size is not 'dot') */
  count?: number
  /** Maximum number to display before showing a plus sign (e.g. 99+) */
  max?: number
  /** Whether the indicator is visible */
  show?: boolean
}
```

## Storybook
Rubrique : `Data Display/Indicator`
