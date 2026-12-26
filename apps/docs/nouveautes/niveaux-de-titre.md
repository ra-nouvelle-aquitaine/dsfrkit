---
titre: Des titres au bon niveau dans la page
type: ameliore
composants: Notice, Accordion, Stepper
version: 1.8.0
---

`titleAs` choisit le niveau de titre rendu par `Notice`, `AccordionTrigger` et `Stepper`, sans changer leur apparence. Le plan de la page reste ainsi cohérent pour les lecteurs d’écran.

```tsx
<Notice title="Maintenance prévue" titleAs="h2" />
```
