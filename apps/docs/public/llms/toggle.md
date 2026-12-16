# Composant Toggle

> Interrupteur DSFR pour activer ou désactiver un réglage qui prend effet immédiatement, sans bouton « Enregistrer ».

## Import
```tsx
import { Toggle, toggleVariants } from '@dsfrkit/react'
import type { ToggleProps } from '@dsfrkit/react'
```

## Usage recommandé
Interrupteur DSFR pour activer ou désactiver un réglage qui prend effet immédiatement, sans bouton « Enregistrer ».

**Aussi appelé :** switch, interrupteur, commutateur (shadcn `Switch`, MUI `Switch`, react-dsfr `ToggleSwitch`, DSFR `fr-toggle`). Attention : le `Toggle` de shadcn est un bouton à deux états, ce n'est pas ce composant.

**Quand l'utiliser ?** Réglage qui s'applique dès le changement : recevoir les notifications, afficher une option, activer une fonctionnalité, dans une page de paramètres.

**Ne pas l'utiliser pour :**
- un oui / non enregistré avec un formulaire (bouton « Envoyer » ou « Enregistrer »), ou un consentement : `Checkbox` ;
- un choix entre plusieurs options : `RadioGroup` ;
- le thème clair ou sombre : `ThemeToggle`.

**Bonnes pratiques :**
- Toujours un `label` qui décrit le réglage, pas l'action ; `hint` pour l'aide, `labelPosition="left"` pour un libellé à gauche.
- `checked` / `onCheckedChange` (ou `defaultChecked`) : enregistrer le réglage au changement, éventuellement confirmé par `toast()`.
- `error` et `success` affichent un message relié à l'interrupteur ; `size` : `sm`, `md` (par défaut), `lg`.

## Documentation et exemples
Composant Toggle (Interrupteur) DSFR
Utilise Radix UI Switch pour l'accessibilité
Conforme au design system : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/interrupteur

Toggle (Interrupteur) accessible avec label et gestion d'erreurs

@example
```tsx
<Toggle label="Notifications" />
<Toggle label="Mode sombre" hint="Activer le thème sombre" />
<Toggle label="Bluetooth" error="Impossible d'activer le Bluetooth" />
```

## Props et types
```ts
export interface ToggleProps
  extends React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>,
    VariantProps<typeof toggleVariants> {
  /** Label du toggle */
  label?: string
  /** Texte d'aide */
  hint?: string
  /** Message d'erreur DSFR */
  error?: string
  /** Message de succès DSFR */
  success?: string
  /** Afficher le label à gauche ou à droite du toggle (défaut: right) */
  labelPosition?: 'left' | 'right'
}
```

## Storybook
Rubrique : `Inputs/Toggle`
