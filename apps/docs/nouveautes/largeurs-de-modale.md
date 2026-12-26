---
titre: Les modales prennent les largeurs du DSFR
type: a-adapter
composants: Modal
version: 1.11.0
---

Les tailles `sm`, `md` et `lg` de `ModalContent` mesurent désormais 400, 600 et 800 px, comme dans le DSFR. Elles étaient plus étroites : 384, 512 et 672 px.

## À faire

Aucun code à changer, mais vos modales s’élargissent. Vérifiez celles dont la mise en page dépend de la largeur ; pour en garder une plus étroite, passez `className="max-w-lg"`.
