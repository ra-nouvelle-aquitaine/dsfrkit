---
titre: Une étape en cours qui montre son état
type: nouveau
composants: Stepper
version: 1.8.0
---

`animated` fait passer un reflet sur l’étape en cours, pour signaler un traitement. `currentStepVariant` change sa couleur, par exemple quand elle a échoué. L’animation se coupe d’elle-même pour les personnes qui ont demandé moins d’animations.

```tsx
<Stepper steps={steps} currentStep={2} animated />
<Stepper steps={steps} currentStep={2} currentStepVariant="error" />
```
