import { Artwork, Box, Button, RadioGroup, RadioGroupItem } from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import * as React from 'react'

const meta: Meta = {
  title: 'Inputs/Radio',
  component: RadioGroup,
  parameters: {
    docs: {
      description: {
        component: `Groupe de boutons radio (\`RadioGroup\` et \`RadioGroupItem\`) pour choisir une seule option parmi quelques-unes, toutes visibles.

**Aussi appelé :** radio button, bouton radio, choix unique (shadcn \`RadioGroup\`, MUI \`RadioGroup\`, react-dsfr \`RadioButtons\`) ; radio riche (DSFR \`fr-radio-rich\`) avec la prop \`pictogram\`.

**Quand l'utiliser ?**
- Une option parmi deux à quatre, à voir d'un coup d'œil : civilité, Oui / Non, Particulier / Professionnel, mode de retrait.
- Options qui méritent une précision (\`hint\`) ou une illustration (\`pictogram\`, présentation riche en carte).

**Ne pas l'utiliser pour :**
- une option parmi cinq à une quinzaine, aux libellés courts : \`Select\` ;
- une liste longue (départements, communes, établissements, personnes), chargée depuis une API, ou des options qui se ressemblent : \`Autocomplete\` ;
- plusieurs choix possibles : une \`Checkbox\` par option dans un \`fieldset\` ;
- un réglage qui s'applique immédiatement, sans bouton « Enregistrer » : \`Toggle\`.

**Bonnes pratiques :**
- Nommer le groupe avec \`legend\` : \`RadioGroup\` rend alors un groupe DSFR complet (\`fr-fieldset\`), un \`<fieldset role="radiogroup">\` nommé par sa légende. Pas de \`fieldset\` ni de \`legend\` écrits à la main ; sans \`legend\`, nommer le groupe avec \`aria-labelledby\` ou \`aria-label\`.
- Aide et validation sur le groupe avec \`hint\`, \`error\` et \`success\` : le message porte l'icône DSFR, il est relié par \`aria-describedby\`, \`error\` passe le groupe en \`aria-invalid\` et colore les options. Pas de \`<p>\` d'erreur écrit à la main.
- Chaque \`RadioGroupItem\` porte son \`value\` et son \`label\` ; \`hint\` ajoute une aide sous le libellé.
- \`name\` et \`required\` sur \`RadioGroup\` pour un envoi de formulaire natif (\`required\` ajoute aussi l'astérisque à la légende et \`aria-required\`) ; \`value\` / \`onValueChange\` pour un état contrôlé.
- En ligne : \`className="flex flex-row gap-6"\` sur \`RadioGroup\`. Radio riche : \`pictogram={<Artwork name="…" />}\` sur chaque option.
`,
      },
    },
    layout: 'centered',
  },
  argTypes: {
    legend: {
      control: 'text',
      description:
        'Légende du groupe : rend un `<fieldset role="radiogroup">` nommé par cette `<legend>` (`fr-fieldset`).',
    },
    hint: {
      control: 'text',
      description: "Texte d'aide sous la légende, relié par `aria-describedby`.",
    },
    error: {
      control: 'text',
      description:
        'Message d\'erreur relié au groupe : `aria-invalid`, annonce `role="alert"`, options en rouge.',
    },
    success: {
      control: 'text',
      description: 'Message de succès (ignoré si `error` est renseigné) : options en vert.',
    },
    required: {
      control: 'boolean',
      description:
        'Champ obligatoire : astérisque dans la légende, `aria-required` et validation native.',
    },
    disabled: {
      control: 'boolean',
      description: "Désactive l'ensemble du groupe de boutons radio.",
    },
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <RadioGroup defaultValue="option1">
      <RadioGroupItem value="option1" label="Option 1" />
      <RadioGroupItem value="option2" label="Option 2" />
      <RadioGroupItem value="option3" label="Option 3" />
    </RadioGroup>
  ),
}

export const WithHints: Story = {
  render: () => (
    <RadioGroup defaultValue="email">
      <RadioGroupItem value="email" label="Par email" hint="Recevoir les notifications par email" />
      <RadioGroupItem value="sms" label="Par SMS" hint="Recevoir les notifications par SMS" />
      <RadioGroupItem
        value="none"
        label="Aucune notification"
        hint="Ne pas recevoir de notifications"
      />
    </RadioGroup>
  ),
}

export const Horizontal: Story = {
  render: () => (
    <RadioGroup defaultValue="mme" className="flex flex-row gap-6">
      <RadioGroupItem value="mme" label="Madame" />
      <RadioGroupItem value="m" label="Monsieur" />
    </RadioGroup>
  ),
}

export const Small: Story = {
  render: () => (
    <RadioGroup defaultValue="option1">
      <RadioGroupItem value="option1" label="Petite option 1" size="sm" />
      <RadioGroupItem value="option2" label="Petite option 2" size="sm" />
    </RadioGroup>
  ),
}

export const Medium: Story = {
  render: () => (
    <RadioGroup defaultValue="option1">
      <RadioGroupItem value="option1" label="Option moyenne 1" size="md" />
      <RadioGroupItem value="option2" label="Option moyenne 2" size="md" />
    </RadioGroup>
  ),
}

export const Disabled: Story = {
  render: () => (
    <RadioGroup defaultValue="option1">
      <RadioGroupItem value="option1" label="Option active" />
      <RadioGroupItem value="option2" label="Option désactivée" disabled />
      <RadioGroupItem value="option3" label="Autre option active" />
    </RadioGroup>
  ),
}

export const WithError: Story = {
  render: () => (
    <RadioGroup legend="Civilité" error="Veuillez sélectionner une civilité" required>
      <RadioGroupItem value="mme" label="Madame" />
      <RadioGroupItem value="m" label="Monsieur" />
    </RadioGroup>
  ),
}

export const WithSuccess: Story = {
  render: () => (
    <RadioGroup
      legend="Mode de contact"
      hint="Nous ne l'utiliserons que pour le suivi de votre demande"
      success="Votre choix a bien été enregistré"
      defaultValue="courriel"
    >
      <RadioGroupItem value="courriel" label="Courriel" />
      <RadioGroupItem value="telephone" label="Téléphone" />
    </RadioGroup>
  ),
}

export const FormExample: Story = {
  render: function FormExampleRender() {
    const [deliveryMethod, setDeliveryMethod] = React.useState('')
    const [paymentMethod, setPaymentMethod] = React.useState('card')
    const [submitted, setSubmitted] = React.useState(false)

    return (
      <form
        className="max-w-md space-y-8"
        noValidate
        onSubmit={(event) => {
          event.preventDefault()
          setSubmitted(true)
        }}
      >
        <RadioGroup
          legend="Mode de livraison"
          hint="Les délais courent à partir de la validation de la commande"
          error={submitted && !deliveryMethod ? 'Veuillez choisir un mode de livraison' : undefined}
          required
          value={deliveryMethod}
          onValueChange={setDeliveryMethod}
        >
          <RadioGroupItem
            value="standard"
            label="Livraison standard"
            hint="5-7 jours ouvrés - Gratuit"
          />
          <RadioGroupItem
            value="express"
            label="Livraison express"
            hint="2-3 jours ouvrés - 9,90€"
          />
          <RadioGroupItem value="relay" label="Point relais" hint="3-5 jours ouvrés - 4,90€" />
        </RadioGroup>

        <RadioGroup
          legend="Mode de paiement"
          value={paymentMethod}
          onValueChange={setPaymentMethod}
        >
          <RadioGroupItem value="card" label="Carte bancaire" hint="Visa, Mastercard, CB" />
          <RadioGroupItem value="paypal" label="PayPal" hint="Paiement sécurisé" />
          <RadioGroupItem
            value="transfer"
            label="Virement bancaire"
            hint="Délai de traitement supplémentaire"
          />
        </RadioGroup>

        <Button type="submit">Valider la commande</Button>

        <Box className="text-sm text-grey-500">
          Sélection : Livraison = {deliveryMethod || 'non sélectionnée'}, Paiement = {paymentMethod}
        </Box>
      </form>
    )
  },
}

export const SurveyExample: Story = {
  render: function SurveyExampleRender() {
    const [satisfaction, setSatisfaction] = React.useState('')

    const options = [
      { value: '5', label: 'Très satisfait', emoji: '😄' },
      { value: '4', label: 'Satisfait', emoji: '🙂' },
      { value: '3', label: 'Neutre', emoji: '😐' },
      { value: '2', label: 'Insatisfait', emoji: '😕' },
      { value: '1', label: 'Très insatisfait', emoji: '😞' },
    ]

    return (
      <RadioGroup
        legend="Comment évaluez-vous notre service ?"
        success={satisfaction ? 'Merci pour votre retour !' : undefined}
        value={satisfaction}
        onValueChange={setSatisfaction}
        className="max-w-md"
      >
        {options.map((option) => (
          <RadioGroupItem
            key={option.value}
            value={option.value}
            label={`${option.emoji} ${option.label}`}
          />
        ))}
      </RadioGroup>
    )
  },
}

export const RichWithPictogram: Story = {
  name: 'Radio riche avec pictogramme',
  parameters: {
    docs: {
      description: {
        story:
          "Équivalent du `fr-radio-rich` DSFR : passez un `pictogram` (généralement un `Artwork`) pour afficher l'option sous forme de carte bordée. Toute la carte est cliquable, la bordure passe en bleu à la sélection et le pictogramme reste décoratif.",
      },
    },
  },
  render: function RichWithPictogramRender() {
    const [value, setValue] = React.useState('mairie')

    return (
      <RadioGroup
        legend="Où souhaitez-vous récupérer votre titre d’identité ?"
        value={value}
        onValueChange={setValue}
        className="w-full max-w-md gap-4"
      >
        <RadioGroupItem
          value="mairie"
          label="En mairie"
          hint="Sur rendez-vous, sous 3 semaines"
          pictogram={<Artwork name="buildings/city-hall" size={56} />}
        />
        <RadioGroupItem
          value="domicile"
          label="À domicile"
          hint="Envoi sécurisé en lettre recommandée"
          pictogram={<Artwork name="buildings/house" size={56} />}
        />
        <RadioGroupItem
          value="prefecture"
          label="En préfecture"
          hint="Service momentanément indisponible"
          pictogram={<Artwork name="institutions/justice" size={56} />}
          disabled
        />
      </RadioGroup>
    )
  },
}

export const RichHorizontal: Story = {
  name: 'Radio riche en ligne',
  render: () => (
    <RadioGroup
      legend="Mode de contact préféré"
      defaultValue="courriel"
      className="flex flex-col gap-4 sm:flex-row"
    >
      <RadioGroupItem
        value="courriel"
        label="Courriel"
        pictogram={<Artwork name="digital/mail-send" size={56} />}
      />
      <RadioGroupItem
        value="application"
        label="Application"
        pictogram={<Artwork name="digital/application" size={56} />}
      />
      <RadioGroupItem
        value="calendrier"
        label="Rendez-vous"
        pictogram={<Artwork name="digital/calendar" size={56} />}
      />
    </RadioGroup>
  ),
}
