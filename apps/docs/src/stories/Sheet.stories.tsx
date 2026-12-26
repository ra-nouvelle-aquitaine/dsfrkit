import {
  Box,
  Button,
  FormGrid,
  Input,
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@dsfrkit/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

const meta = {
  title: 'Utils/Sheet',
  component: Sheet,
  parameters: {
    docs: {
      description: {
        component: `Tiroir (drawer) qui glisse depuis un bord de l'écran, à droite par défaut, pour consulter ou modifier un élément, filtrer une liste ou afficher un contenu secondaire sans quitter la page.

**Aussi appelé :** drawer, tiroir, offcanvas, panneau latéral, side panel, slide-over (shadcn \`Sheet\` ou \`Drawer\`, MUI \`Drawer\`, Bootstrap \`Offcanvas\`). Il n'y a pas de composant \`Drawer\` dans DSFRKit : c'est \`Sheet\`.

**Quand l'utiliser ?**
- **Détail d'une ligne de tableau** ou d'un élément de liste, en gardant la liste visible derrière.
- **Édition rapide** d'un élément d'une liste, sans perdre sa place dans la liste.
- **Filtres d'une liste ou d'une recherche**, surtout sur mobile, ou dès qu'il y a plus de quatre filtres : \`side="right"\`, ou \`left\` si les filtres sont à gauche sur grand écran.
- **Panneau secondaire long** : historique, commentaires, aide contextuelle, panier.

**Ne pas l'utiliser pour :**
- confirmer une action destructive ou irréversible : \`Modal\` avec \`ModalContent size="sm"\` ;
- une tâche courte et ciblée sans lien avec une liste (créer ou renommer, formulaire de 1 à 5 champs) : \`Modal\` ;
- un contenu qu'on veut partager par une adresse, retrouver avec « Précédent », ou de plus de deux écrans de défilement : une page ;
- le menu mobile : \`Header\` gère déjà le bouton burger et la navigation, aucun \`Sheet\` à ajouter ;
- un menu latéral : \`Navigation orientation="vertical"\` ;
- un petit réglage ancré à un bouton : \`Popover\` ;
- annoncer une information : \`Alert\`, \`Notice\` ou \`toast()\`.

Sur grand écran, des filtres toujours visibles dans une colonne à côté de la liste valent mieux qu'un tiroir.

**Composition :**

\`\`\`tsx
<Sheet>
  <SheetTrigger asChild>
    <Button variant="secondary">Filtrer</Button>
  </SheetTrigger>
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Filtres</SheetTitle>
      <SheetDescription>Affinez la liste des dossiers.</SheetDescription>
    </SheetHeader>
    {/* champs */}
    <SheetFooter>
      <SheetClose asChild>
        <Button variant="secondary">Annuler</Button>
      </SheetClose>
      <Button type="submit">Appliquer</Button>
    </SheetFooter>
  </SheetContent>
</Sheet>
\`\`\`

**Bonnes pratiques :**
- **\`SheetTitle\` obligatoire** : c'est le nom accessible du tiroir. \`SheetDescription\` est recommandée ; sans elle, passer \`aria-describedby={undefined}\` à \`SheetContent\` pour éviter l'avertissement de Radix.
- **Le bouton « Fermer » est déjà inclus** en haut à droite de \`SheetContent\`, avec la fermeture par Échap et par clic sur le fond : ne pas en ajouter un autre en haut. Lui laisser la place dans l'en-tête (par exemple \`className="pr-24"\` sur \`SheetHeader\`).
- **Les actions vont dans \`SheetFooter\`** : bouton principal à droite, « Annuler » en \`variant="secondary"\` dans un \`SheetClose asChild\`.
- **\`side="right"\` par défaut** ; \`left\` pour des filtres placés à gauche sur grand écran ; \`top\` et \`bottom\` restent exceptionnels.
- **Déclencheur** : \`SheetTrigger asChild\` autour d'un vrai \`Button\`. Pour le détail d'une ligne de tableau, un seul \`Sheet\` hors du tableau, ouvert par programme : garder l'élément choisi dans un état et piloter \`open\` / \`onOpenChange\`. Depuis un \`DropdownMenu\`, lui passer \`modal={false}\`.
- **Formulaire** : le \`form\` englobe les champs et \`SheetFooter\`, le bouton d'envoi est \`type="submit"\` ; fermer (\`open\` à \`false\`) après la réponse réussie, pas avant. Les erreurs s'affichent dans le tiroir, sur les champs (\`error\`).
- **Jamais de superposition dans une superposition** : pas de \`Modal\` ouverte depuis un \`Sheet\`. Une confirmation se fait dans le pied du tiroir, ou après avoir fermé le tiroir.
- **Jamais à l'ouverture de la page.**
- Largeur : \`size="sm"\` par défaut (trois quarts de l'écran sur mobile, 24 rem au plus au-delà) ; \`md\` (600 px) pour un détail, \`lg\` (704 px) pour un formulaire, tous deux en pleine largeur sur mobile.
- **Formulaire long** : \`SheetContent size="lg" fixedActions\`, champs dans \`SheetBody\`. L'en-tête et le pied restent visibles, seul le corps défile. Le \`form\` qui englobe \`SheetBody\` et \`SheetFooter\` prend \`className="flex min-h-0 flex-1 flex-col"\`. Sans \`fixedActions\`, le contenu ne défile pas de lui-même : ajouter \`overflow-y-auto\` à \`SheetContent\`.
- **Dans une zone de la page** (aperçu, maquette, panneau d'application intégré) : \`SheetContent container={element}\` ouvre le tiroir dans cet élément au lieu de la fenêtre ; il prend la hauteur du conteneur et ne dépasse pas sa largeur. Le conteneur doit être \`relative overflow-hidden\` ; le garder dans un état (\`const [zone, setZone] = useState<HTMLElement | null>(null)\` et \`ref={setZone}\`) pour qu'un nouveau rendu suive l'attache de la ref. Le tiroir reste modal : le défilement de la page est bloqué et le reste de la page masqué aux lecteurs d'écran pendant l'ouverture. Sur petit écran, préférer le rendu par défaut, sur tout l'écran.
- Détail d'un élément : présenter les paires libellé / valeur avec \`DataList\`.
`,
      },
    },
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    defaultOpen: {
      table: { type: { summary: 'boolean' } },
      control: 'boolean',
      description: 'Ouverture libre par défaut',
    },
    open: {
      table: { type: { summary: 'boolean' } },
      control: 'boolean',
      description: 'État contrôlé de la sheet',
    },
  },
} satisfies Meta<typeof Sheet>

export default meta
type Story = StoryObj<typeof meta>

export const Right: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="secondary">Ouvrir le panneau (Droite)</Button>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Édition du profil</SheetTitle>
          <SheetDescription>
            Apportez des modifications à votre profil ici. Cliquez sur enregistrer lorsque vous avez
            terminé.
          </SheetDescription>
        </SheetHeader>
        <Box className="pt-4">
          <Input id="name" label="Nom" defaultValue="Jean Dupont" />
        </Box>
      </SheetContent>
    </Sheet>
  ),
}

export const Left: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="secondary">Ouvrir le panneau (Gauche)</Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Filtres</SheetTitle>
          <SheetDescription>
            Un tiroir à gauche, quand les filtres sont à gauche de la liste sur grand écran.
          </SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  ),
}

function SheetDansUnConteneur() {
  const [zone, setZone] = useState<HTMLDivElement | null>(null)
  return (
    <div
      ref={setZone}
      className="relative flex h-[28rem] w-[40rem] max-w-full items-center justify-center overflow-hidden border border-border bg-background-alt"
    >
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="secondary">Ouvrir les filtres</Button>
        </SheetTrigger>
        <SheetContent container={zone} side="right" className="overflow-y-auto">
          <div className="flex h-full flex-col">
            <SheetHeader className="pr-24">
              <SheetTitle>Filtres</SheetTitle>
              <SheetDescription>
                Le tiroir et son voile restent dans le cadre grisé, pas sur toute la page.
              </SheetDescription>
            </SheetHeader>
            <Box className="flex-1 py-6">
              <Input id="filtre-nom" label="Nom de l'élève" />
            </Box>
            <SheetFooter>
              <SheetClose asChild>
                <Button variant="secondary">Annuler</Button>
              </SheetClose>
              <Button>Appliquer</Button>
            </SheetFooter>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

/** Tiroir ouvert dans un élément de la page (`container`), et non sur toute la fenêtre. */
export const DansUnConteneur: Story = {
  name: 'Dans un conteneur',
  render: () => <SheetDansUnConteneur />,
}

/** Formulaire long : titre et actions fixes, seuls les champs défilent. */
export const LongForm: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button>Nouvelle règle</Button>
      </SheetTrigger>
      <SheetContent size="lg" fixedActions>
        <SheetHeader>
          <SheetTitle>Nouvelle règle</SheetTitle>
          <SheetDescription>Les champs marqués d'un astérisque sont obligatoires.</SheetDescription>
        </SheetHeader>
        <form
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={(event) => event.preventDefault()}
          noValidate
        >
          <SheetBody>
            <FormGrid className="sm:grid-cols-2">
              {['Nom', 'Serveur', 'Port', 'Seuil', 'Destinataire', 'Équipe', 'Délai', 'Rappel'].map(
                (label) => (
                  <Input
                    key={label}
                    label={label}
                    hint={label === 'Port' ? 'Entre 1 et 65535' : undefined}
                  />
                )
              )}
            </FormGrid>
          </SheetBody>
          <SheetFooter>
            <SheetClose asChild>
              <Button variant="secondary">Annuler</Button>
            </SheetClose>
            <Button type="submit">Créer la règle</Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  ),
}
