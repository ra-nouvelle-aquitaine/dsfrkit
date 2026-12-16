# Composant RadioGroup

> Bouton radio de sélection unique.

## Import
```tsx
import { RadioGroup, RadioGroupItem, radioVariants } from '@dsfrkit/react'
import type { RadioGroupItemProps, RadioGroupProps } from '@dsfrkit/react'
```

## Usage recommandé
Bouton radio de sélection unique. L'utilisateur doit choisir une et une seule option parmi plusieurs.

**Quand l'utiliser ?** Pour des choix mutuellement exclusifs ayant peu d'options (ex: "Oui / Non", "Particulier / Professionnel").

**Alternatives :** Pour de très nombreuses options exclusives, préférez une liste déroulante (`Select`). Pour permettre des choix multiples, utilisez `Checkbox`.

**Bonnes pratiques :**
- Donnez une `legend` au groupe : `RadioGroup` rend alors un groupe DSFR complet (`fr-fieldset`), un `<fieldset role="radiogroup">` nommé par sa légende.
- Passez l'aide et la validation au groupe avec `hint`, `error` et `success` : le message porte l'icône DSFR, il est relié par `aria-describedby`, `error` passe le groupe en `aria-invalid` et colore les options. N'écrivez pas de `<p>` d'erreur à la main.
- `required` ajoute l'astérisque à la légende, `aria-required` et la validation native.
- `className` règle la disposition des options (ex. `flex flex-row gap-6` pour un groupe en ligne).

## Documentation et exemples
Composant Radio DSFR
Utilise Radix UI Radio Group pour l'accessibilité
Conforme au design system : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/bouton-radio

@example
```tsx
<RadioGroup defaultValue="1">
  <RadioGroupItem value="1" label="Option 1" hint="Détails" />
  <RadioGroupItem value="2" label="Option 2" />
</RadioGroup>

// Radio riche avec pictogramme (fr-radio-rich)
<RadioGroup defaultValue="mairie">
  <RadioGroupItem
    value="mairie"
    label="En mairie"
    pictogram={<Artwork name="buildings/city-hall" size={56} />}
  />
</RadioGroup>
```

Groupe de boutons radio.

Avec `legend` ou `hint`, il rend un groupe DSFR complet (`fr-fieldset`) :
`<fieldset role="radiogroup">`, légende, aide et message d'état reliés. La
structure ne dépend que de ces deux props : ajouter ou retirer `error` ou
`success` ne remonte pas le groupe (valeur et focus conservés). `required`
ajoute l'astérisque à la légende. `className` s'applique toujours au
conteneur des options (disposition), et la `ref` pointe alors sur le
`<fieldset>`.

## Props et types
```ts
export interface RadioGroupItemProps
  extends React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>,
    VariantProps<typeof radioVariants> {
  /** Label du radio */
  label?: string
  /** Texte d'aide */
  hint?: string
  /**
   * Pictogramme décoratif (ex. `<Artwork name="buildings/city-hall" />`).
   * Active la présentation « riche » du DSFR (`fr-radio-rich`) : l'option
   * devient une carte bordée, pictogramme à droite. Le pictogramme est masqué
   * des technologies d'assistance ; le libellé reste le nom accessible.
   */
  pictogram?: React.ReactNode
}

export interface RadioGroupProps
  extends React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root> {
  /**
   * Légende du groupe (`fr-fieldset`). Le groupe est alors rendu dans un
   * `<fieldset>` qui porte le rôle `radiogroup`, nommé par cette `<legend>`
   * via `aria-labelledby`. Sans `legend` ni `hint`, le rendu reste un simple
   * conteneur : à vous de le nommer (`aria-label`, `aria-labelledby`) ; un
   * message `error` ou `success` s'affiche alors juste après lui.
   */
  legend?: React.ReactNode
  /** Texte d'aide sous la légende, relié au groupe par `aria-describedby`. */
  hint?: React.ReactNode
  /**
   * Message d'erreur : affiché sous les options avec l'icône DSFR, annoncé
   * (`role="alert"`), relié par `aria-describedby`. Passe le groupe en
   * `aria-invalid` et ses options en rouge.
   */
  error?: React.ReactNode
  /** Message de succès (ignoré si `error` est renseigné). Passe les options en vert. */
  success?: React.ReactNode
}
```

## Storybook
Rubrique : `Inputs/Radio`
