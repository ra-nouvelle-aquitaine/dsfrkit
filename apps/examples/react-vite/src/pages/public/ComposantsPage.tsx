import {
  RiFileCopyLineIcon,
  RiMore2FillIcon,
  RiQuestionLineIcon,
  RiShareLineIcon,
} from '@dsfrkit/icons'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  Artwork,
  Badge,
  Button,
  Callout,
  Checkbox,
  ConsentBanner,
  ConsentBannerActions,
  ConsentBannerContent,
  ConsentBannerTitle,
  Container,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Grid,
  Heading,
  Highlight,
  Indicator,
  Input,
  Link,
  Modal,
  ModalClose,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Quote,
  RadioGroup,
  RadioGroupItem,
  Range,
  Section,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Stepper,
  Summary,
  Tag,
  Text,
  Textarea,
  Toggle,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  toast,
} from '@dsfrkit/react'
import { type FormEvent, type ReactNode, useState } from 'react'
import { PageBreadcrumb } from '../../components/PageBreadcrumb'
import { usePageTitle } from '../../lib/page'
import { to } from '../../lib/router'
import { SERVICE } from '../../lib/service'

/** Un exemple : titre h3, règle d'usage, rendu. */
function Demo({
  title,
  usage,
  children,
}: {
  title: string
  usage: ReactNode
  children: ReactNode
}) {
  return (
    <div className="border border-border bg-background p-6">
      <Heading as="h3" size="3" className="mb-1">
        {title}
      </Heading>
      <Text size="2" className="mb-6 text-foreground-muted">
        {usage}
      </Text>
      {children}
    </div>
  )
}

function DemoSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="space-y-6">
      <Heading as="h2" size="5" id={id} className="scroll-mt-4">
        {title}
      </Heading>
      {children}
    </section>
  )
}

/**
 * Démonstration des composants, hors du parcours réaliste du site : chaque
 * exemple rappelle quand utiliser le composant. Une page longue qu'on lit en
 * entier : sections avec titres et sommaire, pas d'onglets.
 */
export function ComposantsPage() {
  usePageTitle('Démonstration des composants')

  return (
    <>
      <Container size="xl">
        <PageBreadcrumb
          className="pt-4"
          items={[{ label: 'Accueil', href: to('/') }, { label: 'Démonstration des composants' }]}
        />
      </Container>
      <Section size="sm" className="pt-0 md:pt-0">
        <Container size="xl">
          <Heading as="h1" size="6" className="mb-4">
            Démonstration des composants
          </Heading>
          <Text size="5" className="mb-0 max-w-3xl text-foreground-muted">
            Les composants de DSFRKit, chacun avec la règle qui dit quand l’utiliser. Pour les voir
            dans un vrai parcours, ouvrez l’
            <a href={to('/gestion/demandes')} className="fr-link">
              espace de gestion
            </a>
            .
          </Text>
        </Container>
      </Section>

      <Section size="sm" className="bg-background-alt">
        <Container size="xl">
          <Grid columns="1" className="gap-8 md:grid-cols-12">
            <div className="md:col-span-3">
              <div className="md:sticky md:top-4">
                <Summary
                  title="Sur cette page"
                  items={[
                    { label: 'Formulaires', href: '#formulaires' },
                    { label: 'Superpositions', href: '#superpositions' },
                    { label: 'Messages', href: '#messages' },
                    { label: 'Statuts et étiquettes', href: '#statuts' },
                    { label: 'Contenu', href: '#contenu' },
                    { label: 'Navigation', href: '#navigation' },
                  ]}
                />
              </div>
            </div>
            <div className="space-y-12 md:col-span-9">
              <FormulairesSection />
              <SuperpositionsSection />
              <MessagesSection />
              <StatutsSection />
              <ContenuSection />
              <NavigationSection />
            </div>
          </Grid>
        </Container>
      </Section>
    </>
  )
}

function FormulairesSection() {
  const [urgence, setUrgence] = useState([50])
  const [errors, setErrors] = useState<{ nom?: string; email?: string }>({})

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const next = {
      nom: String(data.get('nom') ?? '').trim() ? undefined : 'Renseignez votre nom.',
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get('email') ?? ''))
        ? undefined
        : 'Le format de l’adresse électronique est incorrect. Exemple : nom@domaine.fr',
    }
    setErrors(next)
    if (next.nom || next.email) return
    toast({
      title: 'Message envoyé',
      description: 'Nous vous répondrons sous 48 heures.',
      variant: 'success',
    })
  }

  return (
    <DemoSection id="formulaires" title="Formulaires">
      <Demo
        title="Formulaire de contact"
        usage="Libellé, aide et erreur passent par les props label, hint et error des champs. Select pour 5 à 15 options courtes, RadioGroup pour 2 à 4 options, Range pour une valeur approximative."
      >
        <form noValidate className="space-y-6" onSubmit={handleSubmit}>
          <Input name="nom" label="Nom" autoComplete="family-name" error={errors.nom} />
          <Input
            name="email"
            label="Adresse électronique"
            hint="Format attendu&nbsp;: nom@domaine.fr"
            type="email"
            autoComplete="email"
            error={errors.email}
          />
          <div>
            <label htmlFor="contact-motif" className="mb-2 block text-base leading-6">
              Motif de la demande
            </label>
            <Select name="motif" defaultValue="demarche">
              <SelectTrigger id="contact-motif">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="demarche">Question sur une aide</SelectItem>
                <SelectItem value="suivi">Suivi d’une demande</SelectItem>
                <SelectItem value="piece">Envoi d’une pièce</SelectItem>
                <SelectItem value="technique">Problème technique</SelectItem>
                <SelectItem value="autre">Autre motif</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Textarea name="message" label="Message" rows={4} />
          <fieldset className="m-0 border-0 p-0">
            <legend id="contact-profil" className="mb-3 text-base leading-6">
              Vous êtes
            </legend>
            <RadioGroup
              name="profil"
              aria-labelledby="contact-profil"
              defaultValue="parent"
              className="flex flex-row flex-wrap gap-6"
            >
              <RadioGroupItem value="parent" label="Parent d’élève" />
              <RadioGroupItem value="eleve" label="Élève" />
              <RadioGroupItem value="etablissement" label="Personnel d’établissement" />
            </RadioGroup>
          </fieldset>
          <fieldset className="m-0 border-0 p-0">
            <legend id="contact-rappel" className="mb-3 text-base leading-6">
              Comment souhaitez-vous être recontacté&nbsp;?
            </legend>
            {/* Radio riche : pictogramme quand l'option mérite une illustration */}
            <RadioGroup
              name="rappel"
              aria-labelledby="contact-rappel"
              defaultValue="courriel"
              className="grid gap-4 md:grid-cols-2"
            >
              <RadioGroupItem
                value="courriel"
                label="Par courriel"
                pictogram={<Artwork name="digital/mail-send" size={56} />}
              />
              <RadioGroupItem
                value="rendez-vous"
                label="En rendez-vous"
                hint="Au guichet du service"
                pictogram={<Artwork name="digital/calendar" size={56} />}
              />
            </RadioGroup>
          </fieldset>
          <Range
            label="Degré d’urgence"
            hint="Une estimation suffit"
            value={urgence}
            onValueChange={setUrgence}
            min={0}
            max={100}
            step={10}
            showValue
            formatValue={(value) => `${value} %`}
          />
          {/* Oui / non enregistré avec le formulaire : Checkbox (pas Toggle) */}
          <Checkbox name="copie" label="Recevoir une copie du message" />
          <Button type="submit">Envoyer</Button>
        </form>
      </Demo>

      <Demo
        title="Réglage immédiat"
        usage={
          'Toggle active un réglage qui prend effet tout de suite, sans bouton «\u00a0Enregistrer\u00a0». Dans un formulaire envoyé, préférer Checkbox.'
        }
      >
        <Toggle
          label="Recevoir une alerte avant la date limite de dépôt"
          onCheckedChange={(checked) =>
            toast({ title: checked ? 'Alerte activée' : 'Alerte désactivée' })
          }
        />
      </Demo>
    </DemoSection>
  )
}

function SuperpositionsSection() {
  const [renameOpen, setRenameOpen] = useState(false)

  return (
    <DemoSection id="superpositions" title="Superpositions">
      <Grid columns="1" className="gap-6 lg:grid-cols-2">
        <Demo
          title="Confirmation"
          usage="Action destructive ou irréversible&nbsp;: Modal size=&quot;sm&quot;, titre en question, conséquence en description, deux boutons."
        >
          <Modal>
            <ModalTrigger asChild>
              <Button variant="secondary">Supprimer le brouillon</Button>
            </ModalTrigger>
            <ModalContent size="sm">
              <ModalHeader>
                <ModalTitle>Supprimer le brouillon&nbsp;?</ModalTitle>
                <ModalDescription>Votre saisie sera définitivement perdue.</ModalDescription>
              </ModalHeader>
              <ModalFooter>
                <ModalClose asChild>
                  <Button variant="secondary">Annuler</Button>
                </ModalClose>
                <ModalClose asChild>
                  <Button
                    variant="destructive"
                    onClick={() => toast({ title: 'Brouillon supprimé', variant: 'success' })}
                  >
                    Supprimer
                  </Button>
                </ModalClose>
              </ModalFooter>
            </ModalContent>
          </Modal>
        </Demo>

        <Demo
          title="Tâche courte"
          usage="Formulaire de 1 à 5 champs sans quitter la page&nbsp;: Modal size=&quot;md&quot;, le form englobe champs et pied."
        >
          <Modal open={renameOpen} onOpenChange={setRenameOpen}>
            <ModalTrigger asChild>
              <Button variant="secondary">Renommer le dossier</Button>
            </ModalTrigger>
            <ModalContent size="md">
              <form
                className="grid gap-6"
                onSubmit={(event) => {
                  event.preventDefault()
                  toast({ title: 'Dossier renommé', variant: 'success' })
                  setRenameOpen(false)
                }}
              >
                <ModalHeader>
                  <ModalTitle>Renommer le dossier</ModalTitle>
                  <ModalDescription>Le nouveau nom est visible par la famille.</ModalDescription>
                </ModalHeader>
                <Input label="Nom du dossier" defaultValue="Rentrée 2026" />
                <ModalFooter>
                  <ModalClose asChild>
                    <Button type="button" variant="secondary">
                      Annuler
                    </Button>
                  </ModalClose>
                  <Button type="submit">Renommer</Button>
                </ModalFooter>
              </form>
            </ModalContent>
          </Modal>
        </Demo>

        <Demo
          title="Panneau secondaire"
          usage="Aide contextuelle, historique, détail d’une ligne ou filtres&nbsp;: Sheet, la page reste visible derrière."
        >
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="secondary" icon={<RiQuestionLineIcon />}>
                Aide sur les pièces
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-md">
              <SheetHeader className="pr-24">
                <SheetTitle>Pièces justificatives</SheetTitle>
                <SheetDescription>Ce qui est accepté et ce qui ne l’est pas.</SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-4 text-sm">
                <Text>Formats acceptés&nbsp;: PDF, JPG et PNG, 5&nbsp;Mo au plus par fichier.</Text>
                <Text>
                  Un justificatif de domicile doit dater de moins de 3 mois et porter le nom du
                  responsable légal.
                </Text>
                <Text>Une photo lisible prise avec un téléphone est acceptée.</Text>
              </div>
            </SheetContent>
          </Sheet>
        </Demo>

        <Demo
          title="Petit contenu ancré"
          usage="Réglage ou mini-formulaire d’un ou deux champs, ancré à un bouton&nbsp;: Popover."
        >
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="secondary" icon={<RiShareLineIcon />}>
                Partager
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-80">
              <Input
                label="Lien de la page"
                readOnly
                defaultValue={`https://ecoliance.example/composants`}
                action={
                  <Button
                    type="button"
                    icon={<RiFileCopyLineIcon />}
                    aria-label="Copier le lien"
                    onClick={() => toast({ title: 'Lien copié' })}
                  />
                }
              />
            </PopoverContent>
          </Popover>
        </Demo>

        <Demo
          title="Infobulle"
          usage="Libellé d’un bouton à icône seule (aussi dans aria-label). Jamais de lien ni de bouton dans une infobulle."
        >
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="tertiary"
                icon={<RiFileCopyLineIcon />}
                aria-label="Copier la référence"
                onClick={() => toast({ title: 'Référence copiée' })}
              />
            </TooltipTrigger>
            <TooltipContent>Copier la référence</TooltipContent>
          </Tooltip>
        </Demo>

        <Demo
          title="Menu d’actions"
          usage="Liste d’actions sur un élément&nbsp;: DropdownMenu. Jamais pour la navigation du site ni pour choisir une valeur."
        >
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="tertiary"
                icon={<RiMore2FillIcon />}
                aria-label="Actions sur le dossier"
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem onSelect={() => toast({ title: 'Dossier dupliqué' })}>
                Dupliquer
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => toast({ title: 'Dossier archivé' })}>
                Archiver
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-error"
                onSelect={() => toast({ title: 'Il faudrait confirmer dans une Modal sm.' })}
              >
                Supprimer
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </Demo>
      </Grid>
    </DemoSection>
  )
}

function MessagesSection() {
  const [showConsent, setShowConsent] = useState(false)

  return (
    <DemoSection id="messages" title="Messages">
      <Demo
        title="Alertes"
        usage="Résultat d’une action qui doit rester visible, près de ce qu’il concerne. Une erreur sur un champ passe par sa prop error."
      >
        <div className="space-y-4">
          <Alert variant="success" title="Demande envoyée">
            Conservez la référence ECO-2026-0042.
          </Alert>
          <Alert variant="error" title="L’envoi a échoué">
            Votre saisie est conservée. Réessayez dans quelques instants.
          </Alert>
          <Alert variant="warning" size="sm" title="Votre session expire dans 5 minutes." />
          <Alert variant="info" size="sm" title="Cette demande est clôturée." />
        </div>
      </Demo>

      <Grid columns="1" className="gap-6 lg:grid-cols-2">
        <Demo
          title="Notification (toast)"
          usage="Confirmation brève d’une action réussie, sans suite à donner. Jamais pour une erreur qui demande une action."
        >
          <Button
            variant="secondary"
            onClick={() => toast({ title: 'Brouillon enregistré', variant: 'success' })}
          >
            Enregistrer le brouillon
          </Button>
        </Demo>

        <Demo
          title="Bannière de consentement"
          usage="Gestion des cookies&nbsp;: affichée au premier chargement d’un site qui dépose des traceurs."
        >
          <Button variant="secondary" onClick={() => setShowConsent(true)}>
            Afficher la bannière
          </Button>
        </Demo>
      </Grid>

      {showConsent && (
        <ConsentBanner>
          <ConsentBannerTitle>À propos des cookies sur {SERVICE.name}</ConsentBannerTitle>
          <ConsentBannerContent>
            Ce site de démonstration ne dépose aucun cookie&nbsp;: cette bannière n’est qu’un
            exemple.
          </ConsentBannerContent>
          <ConsentBannerActions>
            <Button onClick={() => setShowConsent(false)}>Tout accepter</Button>
            <Button onClick={() => setShowConsent(false)}>Tout refuser</Button>
            <Button onClick={() => setShowConsent(false)} variant="secondary">
              Personnaliser
            </Button>
          </ConsentBannerActions>
        </ConsentBanner>
      )}

      <Demo
        title="Encadré et mise en exergue"
        usage="Callout pour un point clé avec titre (et éventuellement un bouton)&nbsp;; Highlight pour une phrase courte dans un texte."
      >
        <Callout
          accent="info"
          title="Date limite de dépôt"
          titleMarkup="p"
          action={
            <Button asChild variant="secondary">
              <a href={to('/aides/pass-cartable/demande')}>Faire une demande</a>
            </Button>
          }
        >
          Les demandes de Pass Cartable sont reçues jusqu’au 31 octobre.
        </Callout>
        <Highlight>La demande est gratuite et se fait entièrement en ligne.</Highlight>
      </Demo>
    </DemoSection>
  )
}

function StatutsSection() {
  return (
    <DemoSection id="statuts" title="Statuts et étiquettes">
      <Grid columns="1" className="gap-6 lg:grid-cols-3">
        <Demo title="Badge" usage="Statut d’un élément, non cliquable.">
          <div className="flex flex-wrap gap-2">
            <Badge variant="new">À instruire</Badge>
            <Badge variant="info">En cours</Badge>
            <Badge variant="warning">Pièce manquante</Badge>
            <Badge variant="success">Acceptée</Badge>
            <Badge variant="error">Refusée</Badge>
          </div>
        </Demo>
        <Demo title="Tag" usage="Catégorie ou filtre, activable ou supprimable.">
          <div className="flex flex-wrap gap-2">
            <Tag pressable>Collège</Tag>
            <Tag pressable defaultSelected>
              Lycée
            </Tag>
            <Tag dismissible>Exempleville</Tag>
          </div>
        </Demo>
        <Demo title="Indicateur" usage="Nombre de notifications ou élément non lu.">
          {/* La pastille se pose sur le coin du bouton, pas sur son libellé */}
          <Indicator count={4} placement="corner" aria-hidden="true">
            <Button variant="tertiary" aria-label="Messages, 4 non lus">
              Messages
            </Button>
          </Indicator>
        </Demo>
      </Grid>
    </DemoSection>
  )
}

function ContenuSection() {
  return (
    <DemoSection id="contenu" title="Contenu">
      <Demo
        title="Questions fréquentes"
        usage="Contenus facultatifs qu’on déplie à la demande&nbsp;: Accordion. Jamais pour une information obligatoire."
      >
        <Accordion type="single" collapsible>
          <AccordionItem value="delai">
            <AccordionTrigger>Quel est le délai de traitement&nbsp;?</AccordionTrigger>
            <AccordionContent>Trois semaines en moyenne après le dépôt complet.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="recours">
            <AccordionTrigger>Que faire en cas de refus&nbsp;?</AccordionTrigger>
            <AccordionContent>
              Vous pouvez déposer un recours dans un délai de deux mois.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Demo>

      <Grid columns="1" className="gap-6 lg:grid-cols-2">
        <Demo
          title="Indicateur d’étapes"
          usage="Stepper n’est qu’un indicateur&nbsp;: une étape par écran, voir le formulaire de demande."
        >
          {/* Stepper rend toujours son titre en h2 (pas de prop titleAs) : à placer
              directement sous le h1 d'un écran de formulaire, comme dans DemandeForm. */}
          <Stepper
            currentStep={2}
            steps={[{ title: 'L’élève' }, { title: 'L’aide' }, { title: 'Pièces' }]}
          />
        </Demo>
        <Demo title="Citation" usage="Citation d’une personne, avec sa source.">
          <Quote author="Une famille d’Exempleville" sourceItems={[{ label: 'Enquête fictive' }]}>
            La demande m’a pris cinq minutes, pièces comprises.
          </Quote>
        </Demo>
      </Grid>
    </DemoSection>
  )
}

function NavigationSection() {
  return (
    <DemoSection id="navigation" title="Navigation">
      <Grid columns="1" className="gap-6 lg:grid-cols-2">
        <Demo
          title="Liens"
          usage="Aller vers une page&nbsp;: Link. Faire une action&nbsp;: Button. Un lien qui ressemble à un bouton&nbsp;: Button asChild."
        >
          <div className="flex flex-col items-start gap-3">
            <Link href={to('/aides/pass-cartable')}>Conditions du Pass Cartable</Link>
            <Link href="https://ra-nouvelle-aquitaine.github.io/dsfrkit/" external>
              Documentation de DSFRKit
            </Link>
            <Button asChild variant="secondary">
              <a href={to('/aides/pass-cartable/demande')}>Faire une demande</a>
            </Button>
          </div>
        </Demo>
        <Demo title="Pagination" usage="Sous un tableau ou une liste de résultats.">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href={to('/composants')} />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href={to('/composants')}>1</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href={to('/composants')} isActive>
                  2
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href={to('/composants')}>9</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href={to('/composants')} />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </Demo>
      </Grid>
    </DemoSection>
  )
}
