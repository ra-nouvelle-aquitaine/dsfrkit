---
titre: Un tiroir pour les longs formulaires
type: nouveau
composants: Sheet
version: 1.11.0
---

Avec `fixedActions`, le titre et les boutons du tiroir restent visibles : seul le contenu de `SheetBody` défile. La prop `size` règle la largeur (`sm`, `md` ou `lg`).

```tsx
<SheetContent size="lg" fixedActions>
  <SheetHeader>
    <SheetTitle>Nouvelle règle</SheetTitle>
  </SheetHeader>
  <SheetBody>{/* champs */}</SheetBody>
  <SheetFooter>
    <Button>Enregistrer</Button>
  </SheetFooter>
</SheetContent>
```
