# Composant RadioGroup

> Groupe de boutons radio (RadioGroup et RadioGroupItem) pour choisir une seule option parmi quelques-unes, toutes visibles.

## Import
```tsx
import { RadioGroup, RadioGroupItem, radioVariants } from '@dsfrkit/react'
import type { RadioGroupItemProps, RadioGroupProps } from '@dsfrkit/react'
```

## Usage recommandé
Groupe de boutons radio (`RadioGroup` et `RadioGroupItem`) pour choisir une seule option parmi quelques-unes, toutes visibles.

**Aussi appelé :** radio button, bouton radio, choix unique (shadcn `RadioGroup`, MUI `RadioGroup`, react-dsfr `RadioButtons`) ; radio riche (DSFR `fr-radio-rich`) avec la prop `pictogram`.

**Quand l'utiliser ?**
- Une option parmi deux à quatre, à voir d'un coup d'œil : civilité, Oui / Non, Particulier / Professionnel, mode de retrait.
- Options qui méritent une précision (`hint`) ou une illustration (`pictogram`, présentation riche en carte).

**Ne pas l'utiliser pour :**
- une option parmi cinq à une quinzaine, aux libellés courts : `Select` ;
- une liste longue (départements, communes, établissements, personnes), chargée depuis une API, ou des options qui se ressemblent : `Autocomplete` ;
- plusieurs choix possibles : une `Checkbox` par option dans un `fieldset` ;
- un réglage qui s'applique immédiatement, sans bouton « Enregistrer » : `Toggle`.

**Bonnes pratiques :**
- Nommer le groupe avec `legend` : `RadioGroup` rend alors un groupe DSFR complet (`fr-fieldset`), un `<fieldset role="radiogroup">` nommé par sa légende. Pas de `fieldset` ni de `legend` écrits à la main ; sans `legend`, nommer le groupe avec `aria-labelledby` ou `aria-label`.
- Aide et validation sur le groupe avec `hint`, `error` et `success` : le message porte l'icône DSFR, il est relié par `aria-describedby`, `error` passe le groupe en `aria-invalid` et colore les options. Pas de `<p>` d'erreur écrit à la main.
- Chaque `RadioGroupItem` porte son `value` et son `label` ; `hint` ajoute une aide sous le libellé.
- `name` et `required` sur `RadioGroup` pour un envoi de formulaire natif (`required` ajoute aussi l'astérisque à la légende et `aria-required`) ; `value` / `onValueChange` pour un état contrôlé.
- En ligne : `className="flex flex-row gap-6"` sur `RadioGroup`. Radio riche : `pictogram={<Artwork name="…" />}` sur chaque option.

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
