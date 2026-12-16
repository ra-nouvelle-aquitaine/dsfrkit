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
- La pastille chiffrée est centrée sur le coin haut droit et en déborde de moitié : laisser un peu d'espace autour. Le point (`size="dot"`) reste rentré dans le coin, pour toucher le cercle d'un avatar.
- La pastille n'a pas de texte accessible : porter l'information dans le nom de l'élément (`aria-label="Notifications, 3 non lues"`).
- `show={count > 0}` masque la pastille sans retirer l'élément ; `max` (99 par défaut) tronque l'affichage en « 99+ ».
- `variant` : `default` (rouge), `success`, `warning`, `info` ou une couleur d'accentuation ; `size` : `default`, `sm`, `dot`.

## Documentation et exemples
Composant générique permettant d'ajouter une pastille (notification, badge numérique)
sur n'importe quel élément (souvent une icône).

La pastille chiffrée est centrée sur le coin haut droit de l'élément enveloppé et en
déborde de moitié : prévoir un peu d'espace autour. Sur un bouton à libellé, envelopper
le bouton entier, pas son texte, pour que le nombre ne recouvre pas les lettres.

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
