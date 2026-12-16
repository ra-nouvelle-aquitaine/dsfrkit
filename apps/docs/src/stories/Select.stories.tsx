import {
  Box,
  Button,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import * as React from 'react'

const meta: Meta = {
  title: 'Inputs/Select',
  component: Select,
  parameters: {
    docs: {
      description: {
        component: `Liste déroulante DSFR pour choisir une seule valeur dans une liste fermée et courte, de cinq à une quinzaine d'options.

**Aussi appelé :** liste déroulante, select, dropdown de formulaire (shadcn \`Select\`, MUI \`Select\`, react-dsfr \`Select\`, DSFR \`fr-select\`).

**Quand l'utiliser ?** Une option parmi cinq à une quinzaine, aux libellés courts et distincts : mois, type de demande, statut, niveau, catégorie.

**Ne pas l'utiliser pour :**
- deux à quatre options à voir d'un coup d'œil : \`RadioGroup\` ;
- une liste longue (départements, communes, établissements, personnes), chargée depuis une API, ou des options qui se ressemblent : \`Autocomplete\` ;
- plusieurs valeurs : \`Autocomplete\` avec \`multiple\`, ou une \`Checkbox\` par option dans un \`fieldset\` ;
- déclencher des actions (Dupliquer, Supprimer) : \`DropdownMenu\` ;
- une date : \`DatePicker\`.

**Composition :** \`Select\` > \`SelectTrigger\` (qui contient \`SelectValue placeholder="…"\`) et \`SelectContent\` > \`SelectItem value="…"\`. \`SelectGroup\`, \`SelectLabel\` et \`SelectSeparator\` regroupent les options.

**Bonnes pratiques :**
- Libellé, aide et validation sur \`SelectTrigger\` avec \`label\`, \`hint\`, \`error\` et \`success\`, comme sur \`Input\` : le libellé est relié au déclencheur, l'aide et le message par \`aria-describedby\`, et \`error\` passe le champ en \`aria-invalid\`. Pas de \`<label>\` ni de \`<p>\` d'erreur écrits à la main.
- Sans ces props, \`SelectTrigger\` reste un simple déclencheur, à nommer soi-même (\`<label htmlFor>\` et le même \`id\` sur \`SelectTrigger\`).
- \`name\` et \`required\` sur \`Select\` pour un envoi de formulaire natif (\`required\` ajoute aussi \`aria-required\` et l'astérisque du libellé) ; \`value\` / \`onValueChange\` pour un état contrôlé, \`defaultValue\` pour une valeur préremplie.
- Le \`value\` d'un \`SelectItem\` ne peut pas être une chaîne vide (contrainte Radix) : l'absence de choix passe par le \`placeholder\` de \`SelectValue\`.
`,
      },
    },
    // `padded` plutôt que `centered` : ce composant occupe toute la largeur
    // disponible. La mise en page centrée de Storybook place la story dans un
    // élément flex ajusté au contenu, ce qui faisait varier sa largeur selon
    // le contenu affiché au lieu de rester stable.
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    defaultValue: { description: 'Valeur sélectionnée par défaut', control: 'text' },
    value: { description: 'Valeur sélectionnée (contrôlé)', control: 'text' },
    onValueChange: { description: 'Événement déclenché au changement de valeur' },
    disabled: { description: 'Désactive le menu déroulant complet', control: 'boolean' },
    dir: {
      description: 'Direction de lecture (ltr ou rtl)',
      control: 'radio',
      options: ['ltr', 'rtl'],
    },
    name: { description: "Nom de l'input caché généré", control: 'text' },
    required: {
      description:
        'Champ obligatoire : validation native, `aria-required` et astérisque du libellé de `SelectTrigger`',
      control: 'boolean',
    },
    label: {
      description: '(`SelectTrigger`) Libellé relié au déclencheur',
      control: 'text',
      table: { category: 'SelectTrigger' },
    },
    hint: {
      description: "(`SelectTrigger`) Texte d'aide relié par `aria-describedby`",
      control: 'text',
      table: { category: 'SelectTrigger' },
    },
    error: {
      description:
        '(`SelectTrigger`) Message d\'erreur : `aria-invalid`, annonce `role="alert"`, bordure rouge',
      control: 'text',
      table: { category: 'SelectTrigger' },
    },
    success: {
      description: '(`SelectTrigger`) Message de succès (ignoré si `error` est renseigné)',
      control: 'text',
      table: { category: 'SelectTrigger' },
    },
  },
  decorators: [
    (Story) => (
      <Box className="w-full max-w-[320px]">
        <Story />
      </Box>
    ),
  ],
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <Select>
      <SelectTrigger>
        <SelectValue placeholder="Sélectionnez une option" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="option1">Option 1</SelectItem>
        <SelectItem value="option2">Option 2</SelectItem>
        <SelectItem value="option3">Option 3</SelectItem>
      </SelectContent>
    </Select>
  ),
}

export const WithLabel: Story = {
  render: () => (
    <Select>
      <SelectTrigger label="Civilité" hint="Telle qu'indiquée sur votre pièce d'identité">
        <SelectValue placeholder="Sélectionnez votre civilité" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="mme">Madame</SelectItem>
        <SelectItem value="m">Monsieur</SelectItem>
      </SelectContent>
    </Select>
  ),
}

export const WithGroups: Story = {
  render: () => (
    <Select>
      <SelectTrigger>
        <SelectValue placeholder="Choisissez un département" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Île-de-France</SelectLabel>
          <SelectItem value="75">Paris (75)</SelectItem>
          <SelectItem value="92">Hauts-de-Seine (92)</SelectItem>
          <SelectItem value="93">Seine-Saint-Denis (93)</SelectItem>
          <SelectItem value="94">Val-de-Marne (94)</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Provence-Alpes-Côte d'Azur</SelectLabel>
          <SelectItem value="13">Bouches-du-Rhône (13)</SelectItem>
          <SelectItem value="83">Var (83)</SelectItem>
          <SelectItem value="06">Alpes-Maritimes (06)</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
}

export const WithError: Story = {
  render: () => (
    <Select required>
      <SelectTrigger label="Région" error="Veuillez sélectionner une région">
        <SelectValue placeholder="Sélectionnez une région" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="idf">Île-de-France</SelectItem>
        <SelectItem value="paca">Provence-Alpes-Côte d'Azur</SelectItem>
        <SelectItem value="ara">Auvergne-Rhône-Alpes</SelectItem>
      </SelectContent>
    </Select>
  ),
}

export const WithSuccess: Story = {
  render: () => (
    <Select defaultValue="na">
      <SelectTrigger label="Région" success="Région enregistrée">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="idf">Île-de-France</SelectItem>
        <SelectItem value="na">Nouvelle-Aquitaine</SelectItem>
        <SelectItem value="ara">Auvergne-Rhône-Alpes</SelectItem>
      </SelectContent>
    </Select>
  ),
}

export const FormExample: Story = {
  render: function FormExampleRender() {
    const [departement, setDepartement] = React.useState('')
    const [submitted, setSubmitted] = React.useState(false)

    return (
      <form
        className="space-y-6"
        noValidate
        onSubmit={(event) => {
          event.preventDefault()
          setSubmitted(true)
        }}
      >
        <Select required value={departement} onValueChange={setDepartement}>
          <SelectTrigger
            label="Département"
            hint="Département de votre établissement"
            error={submitted && !departement ? 'Veuillez sélectionner un département' : undefined}
          >
            <SelectValue placeholder="Sélectionnez un département" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="33">Gironde (33)</SelectItem>
            <SelectItem value="64">Pyrénées-Atlantiques (64)</SelectItem>
            <SelectItem value="87">Haute-Vienne (87)</SelectItem>
          </SelectContent>
        </Select>
        <Button type="submit">Valider</Button>
      </form>
    )
  },
}

export const Disabled: Story = {
  render: () => (
    <Select disabled>
      <SelectTrigger>
        <SelectValue placeholder="Sélection désactivée" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="option1">Option 1</SelectItem>
      </SelectContent>
    </Select>
  ),
}

export const WithDisabledItems: Story = {
  render: () => (
    <Select>
      <SelectTrigger>
        <SelectValue placeholder="Choisissez un statut" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="actif">Actif</SelectItem>
        <SelectItem value="inactif">Inactif</SelectItem>
        <SelectItem value="archive" disabled>
          Archivé (non disponible)
        </SelectItem>
        <SelectItem value="supprime" disabled>
          Supprimé (non disponible)
        </SelectItem>
      </SelectContent>
    </Select>
  ),
}

export const Prefilled: Story = {
  render: () => (
    <Select defaultValue="fr">
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="fr">France</SelectItem>
        <SelectItem value="be">Belgique</SelectItem>
        <SelectItem value="ch">Suisse</SelectItem>
        <SelectItem value="lu">Luxembourg</SelectItem>
        <SelectItem value="mc">Monaco</SelectItem>
      </SelectContent>
    </Select>
  ),
}

export const LongList: Story = {
  render: () => (
    <Select>
      <SelectTrigger>
        <SelectValue placeholder="Sélectionnez un mois" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="01">Janvier</SelectItem>
        <SelectItem value="02">Février</SelectItem>
        <SelectItem value="03">Mars</SelectItem>
        <SelectItem value="04">Avril</SelectItem>
        <SelectItem value="05">Mai</SelectItem>
        <SelectItem value="06">Juin</SelectItem>
        <SelectItem value="07">Juillet</SelectItem>
        <SelectItem value="08">Août</SelectItem>
        <SelectItem value="09">Septembre</SelectItem>
        <SelectItem value="10">Octobre</SelectItem>
        <SelectItem value="11">Novembre</SelectItem>
        <SelectItem value="12">Décembre</SelectItem>
      </SelectContent>
    </Select>
  ),
}
