# Composant Accordion

> Accordéon : liste de sections repliables dont le contenu s'affiche au clic sur leur titre.

## Import
```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@dsfrkit/react'
import type { AccordionTriggerProps } from '@dsfrkit/react'
```

## Usage recommandé
Accordéon : liste de sections repliables dont le contenu s'affiche au clic sur leur titre.

**Aussi appelé :** accordion, collapse, disclosure, expansion panel (MUI), « FAQ dépliable », `fr-accordion`.

**Quand l'utiliser ?**
- Une FAQ : une question par section.
- Des contenus facultatifs qu'on déplie à la demande : détails techniques, informations complémentaires, conditions particulières.

**Ne pas l'utiliser pour :**
- Des informations obligatoires pour remplir un formulaire ou des consignes indispensables : les afficher directement (texte, `hint` du champ).
- Découper un formulaire long : `Stepper` (indicateur) et une étape par écran.
- Des vues parallèles d'un même objet (Informations, Documents, Historique) : `Tabs`.
- Une page longue dont on lit toutes les sections : des sections avec `Heading` et un `Summary` en tête.

**Composition :** `Accordion` > `AccordionItem value="…"` > `AccordionTrigger` (titre) + `AccordionContent` (contenu).

**Comportement :**
- `type="single"` (par défaut) : une seule section ouverte à la fois, refermable (`collapsible` vaut `true` par défaut).
- `type="multiple"` : plusieurs sections ouvertes en même temps.
- `defaultValue` ouvre une ou des sections au chargement (chaîne en `single`, tableau en `multiple`) ; `value` / `onValueChange` pour piloter l'ouverture.

**Bonnes pratiques :**
- Une `value` unique et stable par `AccordionItem`.
- Un libellé de déclencheur explicite, qui dit ce que contient la section (la question elle-même pour une FAQ).
- Le déclencheur est rendu dans un titre `h3` : placer l'accordéon sous un titre de niveau 2.
- Ni lien ni bouton dans `AccordionTrigger` : il est déjà le bouton.

## Props et types
```ts
export interface AccordionTriggerProps
  extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger> {
  /**
   * Balise du titre qui porte le bouton (`fr-accordion__title`). Le DSFR
   * (1.15.4) la rend ajustable pour suivre le plan de la page.
   * @default 'h3'
   */
  titleAs?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}
```

## Storybook
Rubrique : `Data Display/Accordion`
