---
titre: Des champs toujours alignés avec FormGrid
type: nouveau
composants: FormGrid
version: 1.11.0
---

`FormGrid` aligne le libellé, l’aide, la saisie et le message des champs d’une même ligne, même quand une aide passe sur deux lignes ou qu’un seul champ est en erreur. `FormGridItem` étend un champ sur plusieurs colonnes.

```tsx
<FormGrid className="sm:grid-cols-2">
  <Input label="Code postal" hint="5 chiffres" />
  <Input label="Commune" />
  <FormGridItem className="sm:col-span-2">
    <Input label="Adresse" />
  </FormGridItem>
</FormGrid>
```
