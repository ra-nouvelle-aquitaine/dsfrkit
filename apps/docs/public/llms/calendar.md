# Composant Calendar

> Calendrier mensuel affiché en permanence dans la page, pour sélectionner une date ou une plage de dates.

## Import
```tsx
import { Calendar } from '@dsfrkit/react'
import type { CalendarProps } from '@dsfrkit/react'
```

## Usage recommandé
Calendrier mensuel affiché en permanence dans la page, pour sélectionner une date ou une plage de dates.

**Aussi appelé :** calendar, DayPicker (react-day-picker), vue mensuelle.

**Quand l'utiliser ?** Quand le calendrier doit rester visible : choisir un créneau parmi des disponibilités, consulter des dates, filtre de date dans un panneau.

**Ne pas l'utiliser pour :** un champ de date dans un formulaire : `DatePicker`, qui associe ce calendrier à un champ JJ/MM/AAAA avec saisie complétée et validation.

**Bonnes pratiques :**
- Le composant reprend les props de `DayPicker` (react-day-picker) : `mode="single"` ou `mode="range"`, `selected` / `onSelect`, `disabled` pour les dates non sélectionnables, `captionLayout="dropdown"`, `numberOfMonths`.
- Passer `locale={fr}` (`import { fr } from 'react-day-picker/locale'`) : le calendrier n'est pas en français par défaut, contrairement à `DatePicker`.

## Documentation et exemples
Composant de calendrier interactif basé sur react-day-picker v9.
Conçu pour s'intégrer harmonieusement avec le DSFR et les DatePickers complexes.

## Props et types
```ts
export type CalendarProps = React.ComponentProps<typeof DayPicker>
```

## Storybook
Rubrique : `Inputs/Calendar`
