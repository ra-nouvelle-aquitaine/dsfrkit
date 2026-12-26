---
titre: Trois props de Header disparaîtront
type: a-adapter
composants: Header
version: 1.8.0
---

`logo`, `serviceTitle` et `serviceTagline` n’avaient aucun effet sur `Header`. Elles affichent maintenant un avertissement en développement et seront retirées à la prochaine version majeure.

## À faire

Passez-les à `HeaderBrand`, qui les affiche :

```tsx
<Header>
  <HeaderBody>
    <HeaderBrand logo={<Logo />} serviceTitle="Mon service" serviceTagline="Précision" />
  </HeaderBody>
</Header>
```
