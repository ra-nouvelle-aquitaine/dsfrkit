# Composant Accordion

> Permet de condenser le contenu en masquant des sections qui peuvent être affichées au clic.

## Import
```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@dsfrkit/react'
import type { AccordionTriggerProps } from '@dsfrkit/react'
```

## Usage recommandé
Permet de condenser le contenu en masquant des sections qui peuvent être affichées au clic. Idéal pour les FAQ ou les formulaires longs.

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
