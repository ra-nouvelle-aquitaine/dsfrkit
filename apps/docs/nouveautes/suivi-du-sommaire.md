---
titre: Le sommaire suit la lecture
type: nouveau
composants: Summary
version: 1.12.0
---

Avec `trackSection`, `Summary` met en évidence la section en cours de lecture, sous-sections comprises. Plus besoin d’observer le défilement vous-même.

```tsx
<Summary
  trackSection
  items={[
    { label: 'Conditions', href: '#conditions' },
    { label: 'Démarche', href: '#demarche' },
  ]}
/>
```

Quand c’est votre application qui connaît l’entrée en cours (route, étape), indiquez-la avec `currentHref`.
