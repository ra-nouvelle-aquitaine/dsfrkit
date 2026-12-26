import {
  Box,
  Button,
  Input,
  Modal,
  ModalClose,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
  Text,
  Textarea,
} from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { type FormEvent, useState } from 'react'

const meta: Meta = {
  title: 'Utils/Modal',
  component: Modal,
  parameters: {
    docs: {
      description: {
        component: `Fenêtre de dialogue modale (Radix UI Dialog) qui se superpose à la page, bloque l'interaction avec le reste et concentre l'attention sur une confirmation ou une tâche courte.

**Aussi appelé :** Dialog, AlertDialog, boîte de dialogue, fenêtre modale, pop-up, lightbox, boîte de confirmation, \`Dialog\` / \`AlertDialog\` (shadcn), \`Dialog\` (MUI), \`createModal\` (react-dsfr), \`fr-modal\`. Il n'y a pas d'\`AlertDialog\` dans DSFRKit : une confirmation est une \`Modal\` avec \`ModalContent size="sm"\`.

**Quand l'utiliser ?**
- Confirmer une action destructive ou irréversible (supprimer, révoquer, envoyer définitivement) : \`ModalContent size="sm"\`, titre sous forme de question, conséquence dans \`ModalDescription\`, deux boutons dans \`ModalFooter\`.
- Une tâche courte et ciblée sans quitter la page : créer ou renommer un élément, formulaire de 1 à 5 champs, choix à valider : \`size="md"\` (défaut), \`lg\` si le formulaire a deux colonnes.

La première question n'est pas « quelle superposition ? » mais « faut-il une superposition ? ».

**Ne pas l'utiliser pour :**
- un contenu qu'on veut partager par une adresse, retrouver avec « Précédent », ou de plus de deux écrans de défilement → une page (ou une route imbriquée) ;
- consulter ou modifier un élément d'une liste en gardant la liste visible (détail d'une ligne de tableau, édition rapide) → \`Sheet side="right"\` ;
- des filtres de liste ou un panneau secondaire long (historique, commentaires, aide contextuelle, panier) → \`Sheet\` ;
- un petit contenu interactif ancré à un bouton (choix de colonnes, mini-formulaire d'un ou deux champs) → \`Popover\` ;
- une liste d'actions sur un élément → \`DropdownMenu\` ;
- un parcours en plusieurs étapes → une page par étape avec \`Stepper\` ;
- annoncer une information, à l'ouverture de la page ou après une action → \`Notice\`, \`Alert\` ou \`toast()\` (un message au chargement, comme des droits insuffisants, est un \`Alert\`) ;
- le menu mobile → déjà intégré à \`Header\` ;
- une palette de recherche et d'actions (Ctrl+K) → \`CommandDialog\`.

**Composition :**
- \`Modal\` — racine : \`open\`, \`defaultOpen\`, \`onOpenChange\` ;
- \`ModalTrigger\` — bouton d'ouverture (\`asChild\` + \`Button\`) ;
- \`ModalContent\` — fenêtre, avec \`size\` (\`sm\` 400 px, \`md\` 600 px par défaut, \`lg\` 800 px, comme les modales du DSFR ; \`xl\` et \`full\` au-delà). Elle inclut déjà le portail, le voile (\`ModalPortal\`, \`ModalOverlay\` : ne pas les ajouter) et le bouton « Fermer » en haut à droite ;
- \`ModalHeader\` > \`ModalTitle\` + \`ModalDescription\` ; contenu libre ; \`ModalFooter\` pour les actions ; \`ModalClose\` pour un bouton qui ferme.

**Bonnes pratiques :**
- **Un titre toujours** : \`ModalTitle\` donne son nom accessible à la fenêtre ; \`ModalDescription\` porte la conséquence ou la consigne. Ne pas ajouter de second bouton « Fermer » en haut : \`ModalContent\` le fournit.
- **Déclencheur** : \`ModalTrigger asChild\` + \`Button\` ; le focus revient au déclencheur à la fermeture.
- **Ouverture par programme** (depuis un \`DropdownMenuItem\`, une ligne de tableau, après un appel d'API) : \`const [open, setOpen] = useState(false)\` puis \`<Modal open={open} onOpenChange={setOpen}>\`, la \`Modal\` étant déclarée hors du menu. Depuis un \`DropdownMenu\`, passer \`modal={false}\` à ce dernier. Le rendu conditionnel (\`{open && <Modal open …>}\`) est aussi pris en charge : le focus revient à l'élément actif d'avant l'ouverture.
- **Pied** : \`ModalFooter\`, « Annuler » d'abord dans le code, en \`variant="secondary"\` dans \`ModalClose asChild\`, puis le bouton principal, qui s'affiche à droite sur grand écran et au-dessus sur mobile, où les boutons s'empilent.
- **Confirmation destructive** : bouton principal en \`variant="danger"\`, libellé qui reprend le verbe (« Supprimer le dossier »), jamais « OK » ni « Oui ». \`onInteractOutside={(e) => e.preventDefault()}\` sur \`ModalContent\` évite une fermeture accidentelle par un clic sur le voile.
- **Formulaire** : un \`form\` placé dans \`ModalContent\` englobe les champs **et** \`ModalFooter\` ; le bouton d'envoi est \`type="submit"\` (\`loading\` pendant l'appel), « Annuler » \`type="button"\`. Fermer après succès en passant \`open\` à \`false\`, pas avant la réponse ; les erreurs restent dans la modale, sur les champs (\`error\`), ou dans un \`Alert\` pour une erreur d'envoi. Les champs sont des \`Input\`, \`Select\`… avec leur \`label\`, sans \`<label>\` ajouté à côté. Une confirmation de succès peut suivre par \`toast()\`.
- **Jamais de superposition dans une superposition** : pas de \`Modal\` ouverte depuis une \`Modal\` ou un \`Sheet\`. Une confirmation depuis un \`Sheet\` se fait dans le pied du tiroir, ou après avoir fermé le tiroir.
- **Jamais à l'ouverture de la page.**
- **Dans une zone de la page** (aperçu, maquette, panneau d'application intégré) : \`ModalContent container={element}\` ouvre la modale dans cet élément au lieu de la fenêtre. Le conteneur doit être \`relative overflow-hidden\` ; le garder dans un état (\`const [zone, setZone] = useState<HTMLElement | null>(null)\` et \`ref={setZone}\`) pour qu'un nouveau rendu suive l'attache de la ref. La modale reste modale : le défilement de la page est bloqué et le reste de la page masqué aux lecteurs d'écran pendant l'ouverture. Sur petit écran, préférer le rendu par défaut, sur tout l'écran.
- **Taille et mobile** : en dessous de \`md\`, la fenêtre s'affiche en bas de l'écran, sur toute la largeur. Au-delà de 80 % de la hauteur de l'écran, le contenu défile : c'est le signe qu'une page ou un \`Sheet\` conviendrait mieux. \`xl\` et \`full\` sont à réserver aux cas rares.
`,
      },
    },
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    defaultOpen: { description: "État d'ouverture par défaut de la modale.", control: 'boolean' },
    open: { description: "État d'ouverture contrôlé de la modale.", control: 'boolean' },
    onOpenChange: {
      description:
        "Fonction appelée lors du changement d'état d'ouverture (croix, clic extérieur).",
    },
  },
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <Modal>
      <ModalTrigger asChild>
        <Button>Ouvrir la modale</Button>
      </ModalTrigger>
      <ModalContent>
        <ModalHeader>
          <ModalTitle>Titre de la modale</ModalTitle>
          <ModalDescription>
            Description de la modale avec des informations supplémentaires.
          </ModalDescription>
        </ModalHeader>
        <Box className="py-4">
          <Text as="p">Contenu de la modale. Vous pouvez ajouter n'importe quel contenu ici.</Text>
        </Box>
        <ModalFooter>
          <ModalClose asChild>
            <Button variant="secondary">Annuler</Button>
          </ModalClose>
          <Button>Confirmer</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  ),
}

export const Small: Story = {
  render: () => (
    <Modal>
      <ModalTrigger asChild>
        <Button>Modale petite</Button>
      </ModalTrigger>
      <ModalContent size="sm">
        <ModalHeader>
          <ModalTitle>Continuer sans enregistrer ?</ModalTitle>
        </ModalHeader>
        <Box className="py-4">
          <Text as="p">Les modifications non enregistrées seront perdues.</Text>
        </Box>
        <ModalFooter>
          <ModalClose asChild>
            <Button variant="secondary">Annuler</Button>
          </ModalClose>
          <Button>Continuer</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  ),
}

export const Large: Story = {
  render: () => (
    <Modal>
      <ModalTrigger asChild>
        <Button>Modale grande</Button>
      </ModalTrigger>
      <ModalContent size="lg">
        <ModalHeader>
          <ModalTitle>Conditions d'utilisation</ModalTitle>
          <ModalDescription>Veuillez lire attentivement les conditions suivantes.</ModalDescription>
        </ModalHeader>
        <Box className="py-4 max-h-[400px] overflow-y-auto">
          <Text as="p" className="mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </Text>
          <Text as="p" className="mb-4">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
            nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
            officia deserunt mollit anim id est laborum.
          </Text>
          <Text as="p">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
            laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi
            architecto beatae vitae dicta sunt explicabo.
          </Text>
        </Box>
        <ModalFooter>
          <ModalClose asChild>
            <Button variant="secondary">Refuser</Button>
          </ModalClose>
          <Button>Accepter</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  ),
}

export const ExtraLarge: Story = {
  render: () => (
    <Modal>
      <ModalTrigger asChild>
        <Button>Modale très grande</Button>
      </ModalTrigger>
      <ModalContent size="xl">
        <ModalHeader>
          <ModalTitle>Aperçu du document</ModalTitle>
          <ModalDescription>Visualisez le document avant de le télécharger.</ModalDescription>
        </ModalHeader>
        <Box className="py-4 bg-grey-50 rounded-lg min-h-[300px] flex items-center justify-center">
          <Text as="p" className="text-grey-500">
            Zone d'aperçu du document
          </Text>
        </Box>
        <ModalFooter>
          <ModalClose asChild>
            <Button variant="secondary">Fermer</Button>
          </ModalClose>
          <Button>Télécharger</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  ),
}

export const ConfirmationDestructive: Story = {
  render: () => (
    <Modal>
      <ModalTrigger asChild>
        <Button variant="danger">Supprimer le dossier</Button>
      </ModalTrigger>
      <ModalContent size="sm" onInteractOutside={(event) => event.preventDefault()}>
        <ModalHeader>
          <ModalTitle>Supprimer le dossier 2024-118 ?</ModalTitle>
          <ModalDescription>
            Le dossier et ses pièces jointes seront supprimés définitivement. Cette action ne peut
            pas être annulée.
          </ModalDescription>
        </ModalHeader>
        <ModalFooter>
          <ModalClose asChild>
            <Button variant="secondary">Annuler</Button>
          </ModalClose>
          <Button variant="danger">Supprimer le dossier</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  ),
}

function ModalAvecFormulaire() {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const email = String(new FormData(event.currentTarget).get('email') ?? '')
    if (!email.includes('@')) {
      setError('Saisissez une adresse électronique valide, par exemple jean.dupont@exemple.fr.')
      return
    }
    setError(undefined)
    setLoading(true)
    // Appel d'API simulé : la modale ne se ferme qu'après la réponse.
    window.setTimeout(() => {
      setLoading(false)
      setOpen(false)
    }, 800)
  }

  return (
    <Modal open={open} onOpenChange={setOpen}>
      <ModalTrigger asChild>
        <Button>Nouveau contact</Button>
      </ModalTrigger>
      <ModalContent>
        <form onSubmit={handleSubmit} noValidate className="grid gap-4">
          <ModalHeader>
            <ModalTitle>Ajouter un contact</ModalTitle>
            <ModalDescription>
              Les champs marqués d'un astérisque sont obligatoires.
            </ModalDescription>
          </ModalHeader>
          <Input name="nom" label="Nom" autoComplete="family-name" required />
          <Input name="prenom" label="Prénom" autoComplete="given-name" required />
          <Input
            name="email"
            type="email"
            label="Adresse électronique"
            hint="Format attendu : nom@domaine.fr"
            autoComplete="email"
            required
            error={error}
          />
          <Textarea name="note" label="Note" rows={3} />
          <ModalFooter>
            <ModalClose asChild>
              <Button type="button" variant="secondary">
                Annuler
              </Button>
            </ModalClose>
            <Button type="submit" loading={loading}>
              Enregistrer
            </Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  )
}

export const WithForm: Story = {
  render: () => <ModalAvecFormulaire />,
}

function ModalDansUnConteneur() {
  const [zone, setZone] = useState<HTMLDivElement | null>(null)
  return (
    <div
      ref={setZone}
      className="relative flex h-[28rem] w-[40rem] max-w-full items-center justify-center overflow-hidden border border-border bg-background-alt"
    >
      <Modal>
        <ModalTrigger asChild>
          <Button variant="danger">Supprimer le dossier</Button>
        </ModalTrigger>
        <ModalContent container={zone} size="sm">
          <ModalHeader>
            <ModalTitle>Supprimer le dossier 2024-118 ?</ModalTitle>
            <ModalDescription>
              La modale et son voile restent dans le cadre grisé, pas sur toute la page.
            </ModalDescription>
          </ModalHeader>
          <ModalFooter>
            <ModalClose asChild>
              <Button variant="secondary">Annuler</Button>
            </ModalClose>
            <Button variant="danger">Supprimer le dossier</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  )
}

/** Modale ouverte dans un élément de la page (`container`), et non sur toute la fenêtre. */
export const DansUnConteneur: Story = {
  name: 'Dans un conteneur',
  render: () => <ModalDansUnConteneur />,
}
