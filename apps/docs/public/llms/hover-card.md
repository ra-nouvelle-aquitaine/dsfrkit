# Composant HoverCard

> Carte d'aperçu (Radix UI HoverCard) qui s'affiche au survol d'un lien ou d'un avatar pour prévisualiser un contenu sans quitter la page.

## Import
```tsx
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@dsfrkit/react'
```

## Usage recommandé
Carte d'aperçu (Radix UI HoverCard) qui s'affiche au survol d'un lien ou d'un avatar pour prévisualiser un contenu sans quitter la page.

**Aussi appelé :** carte de survol, aperçu de lien, preview card, profile card, `HoverCard` (shadcn).

**Quand l'utiliser ?** Pour un aperçu non interactif et facultatif au survol : fiche résumée d'une personne derrière son nom ou son avatar, aperçu d'un document derrière un lien.

**Ne pas l'utiliser pour :**
- une information indispensable : rien ne s'affiche au tactile ni au clavier seul → l'afficher dans la page (`DataList`, texte) ;
- un contenu interactif (liens, boutons, champs) ou déclenché au clic → `Popover` ;
- le libellé d'un bouton à icône seule → `Tooltip` (et le même texte dans `aria-label`) ;
- le détail complet d'un élément → `Sheet` ou une page.

**Bonnes pratiques :**
- Le déclencheur est un vrai lien qui mène au même contenu (`HoverCardTrigger asChild` + `Link`) : l'aperçu n'est qu'un raccourci.
- `openDelay` (700 ms par défaut) et `closeDelay` (300 ms) se règlent sur `HoverCard` ; `HoverCardContent` mesure 16rem de large par défaut (`className` pour la changer), `align` et `sideOffset` le positionnent.

## Storybook
Rubrique : `Utils/HoverCard`
