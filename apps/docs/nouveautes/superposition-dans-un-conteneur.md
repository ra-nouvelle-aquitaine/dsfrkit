---
titre: Ouvrir une modale ou un tiroir dans une zone de la page
type: nouveau
composants: Modal, Sheet
version: 1.9.0
---

La prop `container` ouvre la superposition dans un élément de la page plutôt que sur toute la fenêtre : pratique pour un aperçu, une maquette ou un panneau intégré.

```tsx
const [zone, setZone] = useState<HTMLElement | null>(null)

<div ref={setZone} className="relative overflow-hidden">
  <Sheet>
    <SheetTrigger>Filtrer</SheetTrigger>
    <SheetContent container={zone}>…</SheetContent>
  </Sheet>
</div>
```
