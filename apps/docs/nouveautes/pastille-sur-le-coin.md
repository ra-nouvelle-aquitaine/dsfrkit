---
titre: Une pastille centrée sur le coin
type: nouveau
composants: Indicator
version: 1.10.0
---

`placement="corner"` centre la pastille d’`Indicator` sur le coin haut droit : elle couvre beaucoup moins l’icône ou le bouton. Sans cette prop, rien ne change.

```tsx
<Indicator count={3} placement="corner">
  <Button variant="secondary">Messages</Button>
</Indicator>
```
