---
titre: Un contrôle segmenté qui garde toujours un choix
type: nouveau
composants: ButtonGroup
---

Avec `required`, un second clic sur le segment actif de `ButtonGroup` ne le désélectionne plus. Plus besoin d’ignorer la valeur vide dans `onValueChange`.

```tsx
<ButtonGroup type="single" required value={vue} onValueChange={setVue} aria-label="Affichage">
  <ButtonGroupItem value="liste">Liste</ButtonGroupItem>
  <ButtonGroupItem value="carte">Carte</ButtonGroupItem>
</ButtonGroup>
```
