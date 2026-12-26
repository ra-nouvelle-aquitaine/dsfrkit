---
titre: Select et boutons radio gèrent libellé, aide et erreurs
type: nouveau
composants: Select, Radio
version: 1.8.0
---

Comme `Input`, `SelectTrigger` et `RadioGroup` affichent eux-mêmes leur aide et leurs messages, et les relient au champ pour les lecteurs d’écran.

```tsx
<Select required>
  <SelectTrigger label="Académie" error="Choisissez une académie.">
    <SelectValue placeholder="Choisir…" />
  </SelectTrigger>
  <SelectContent>…</SelectContent>
</Select>

<RadioGroup legend="Mode de contact" hint="Une seule réponse">…</RadioGroup>
```
