import {
  RiAddLineIcon,
  RiCursorLineIcon,
  RiDeleteBinLineIcon,
  RiFilter3LineIcon,
} from '@dsfrkit/icons'
import {
  Alert,
  Badge,
  Box,
  Button,
  Checkbox,
  DataList,
  Heading,
  Input,
  Modal,
  ModalClose,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  Navigation,
  NavigationItem,
  Notice,
  RadioGroup,
  RadioGroupItem,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tag,
  Text,
  toast,
  useMediaQuery,
} from '@dsfrkit/react'
import { type FormEvent, useEffect, useRef, useState } from 'react'
import { DSFRKitLogo } from './DSFRKitLogo'

/*
 * Aperçu interactif : un mini-service fictif de transport scolaire, construit
 * uniquement avec des composants DSFRKit. Tout fonctionne : ouvrir un dossier
 * (Sheet), filtrer (Sheet de filtres et Tag), supprimer (Modal de confirmation
 * puis toast), changer un statut, remplir et envoyer une demande.
 */

type Statut = 'Validé' | 'À compléter' | 'En instruction' | 'Refusé'

const statuts: Statut[] = ['Validé', 'À compléter', 'En instruction', 'Refusé']

const badgeVariant: Record<Statut, 'success' | 'warning' | 'info' | 'error'> = {
  Validé: 'success',
  'À compléter': 'warning',
  'En instruction': 'info',
  Refusé: 'error',
}

interface Dossier {
  numero: string
  eleve: string
  classe: string
  etablissement: string
  trajet: string
  depot: string
  statut: Statut
}

const dossiersInitiaux: Dossier[] = [
  {
    numero: 'TS-2026-0142',
    eleve: 'Camille Martin',
    classe: 'Seconde générale',
    etablissement: 'Lycée Montesquieu, Bordeaux',
    trajet: 'Saint-Médard-en-Jalles → Bordeaux',
    depot: '2026-08-28',
    statut: 'En instruction',
  },
  {
    numero: 'TS-2026-0157',
    eleve: 'Yanis Bernard',
    classe: 'Quatrième',
    etablissement: 'Collège Jean-Moulin, Poitiers',
    trajet: 'Buxerolles → Poitiers',
    depot: '2026-09-02',
    statut: 'À compléter',
  },
  {
    numero: 'TS-2026-0163',
    eleve: 'Inès Dubois',
    classe: 'Première technologique',
    etablissement: 'Lycée Gay-Lussac, Limoges',
    trajet: 'Panazol → Limoges',
    depot: '2026-09-04',
    statut: 'Validé',
  },
  {
    numero: 'TS-2026-0171',
    eleve: 'Lucas Petit',
    classe: 'Sixième',
    etablissement: 'Collège Albert-Camus, Pau',
    trajet: 'Lons → Pau',
    depot: '2026-09-05',
    statut: 'Refusé',
  },
  {
    numero: 'TS-2026-0178',
    eleve: 'Léa Moreau',
    classe: 'Terminale générale',
    etablissement: 'Lycée Camille-Jullian, Bordeaux',
    trajet: 'Bègles → Bordeaux',
    depot: '2026-09-06',
    statut: 'En instruction',
  },
]

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

type Ecran = 'liste' | 'fiche' | 'formulaire'

/* Liste des dossiers ------------------------------------------------------ */

function ListePreview({
  dossiers,
  onOpen,
  onDelete,
  onNew,
  fenetre,
}: {
  dossiers: Dossier[]
  onOpen: (dossier: Dossier) => void
  onDelete: (dossier: Dossier) => void
  onNew: () => void
  /** Corps de la fenêtre où ouvrir le tiroir de filtres, ou plein écran si absent. */
  fenetre?: HTMLElement | null
}) {
  const [filtres, setFiltres] = useState<Statut[]>([])
  const [brouillon, setBrouillon] = useState<Statut[]>([])
  const [filtresOuverts, setFiltresOuverts] = useState(false)
  // Le tiroir s'ouvre par programme, sans SheetTrigger : on rend le focus au bouton à la main.
  const boutonFiltres = useRef<HTMLButtonElement>(null)
  const visibles = filtres.length
    ? dossiers.filter((dossier) => filtres.includes(dossier.statut))
    : dossiers

  const appliquer = (event: FormEvent) => {
    event.preventDefault()
    setFiltres(brouillon)
    setFiltresOuverts(false)
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Heading as="h3" className="mb-1">
            Dossiers déposés
          </Heading>
          <Text size="2" className="mb-0 text-foreground-muted" aria-live="polite">
            {visibles.length} dossier{visibles.length > 1 ? 's' : ''} affiché
            {visibles.length > 1 ? 's' : ''} · rentrée 2026
          </Text>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            ref={boutonFiltres}
            type="button"
            variant="secondary"
            size="sm"
            icon={<RiFilter3LineIcon />}
            onClick={() => {
              setBrouillon(filtres)
              setFiltresOuverts(true)
            }}
          >
            Filtres{filtres.length ? ` (${filtres.length})` : ''}
          </Button>
          <Button type="button" size="sm" icon={<RiAddLineIcon />} onClick={onNew}>
            Nouvelle demande
          </Button>
        </div>
      </div>

      {filtres.length > 0 && (
        <ul className="m-0 mb-4 flex list-none flex-wrap gap-2 p-0" aria-label="Filtres actifs">
          {filtres.map((statut) => (
            <li key={statut}>
              <Tag
                dismissible
                onDismiss={() => setFiltres((current) => current.filter((s) => s !== statut))}
              >
                {statut}
              </Tag>
            </li>
          ))}
        </ul>
      )}

      <Table caption="Dossiers de transport scolaire déposés en septembre 2026" captionHidden>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Élève</TableHead>
            <TableHead scope="col" className="hidden sm:table-cell">
              Dossier
            </TableHead>
            <TableHead scope="col" className="hidden md:table-cell">
              Établissement
            </TableHead>
            <TableHead scope="col" className="hidden xl:table-cell">
              Dépôt
            </TableHead>
            <TableHead scope="col">Statut</TableHead>
            <TableHead scope="col">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {visibles.map((dossier) => (
            <TableRow
              key={dossier.numero}
              className="preview-row cursor-pointer"
              // Confort à la souris : toute la ligne ouvre le dossier ; au clavier, le bouton du numéro.
              onClick={(event) => {
                if ((event.target as HTMLElement).closest('button')) return
                onOpen(dossier)
              }}
            >
              <TableCell>
                <Button
                  type="button"
                  variant="link"
                  className="min-h-0 whitespace-nowrap p-0 text-left"
                  data-numero={dossier.numero}
                  onClick={() => onOpen(dossier)}
                >
                  {dossier.eleve}
                </Button>
              </TableCell>
              <TableCell className="hidden whitespace-nowrap font-mono sm:table-cell">
                {dossier.numero}
              </TableCell>
              <TableCell className="hidden md:table-cell">{dossier.etablissement}</TableCell>
              <TableCell className="hidden xl:table-cell">
                <time dateTime={dossier.depot}>{formatDate(dossier.depot)}</time>
              </TableCell>
              <TableCell>
                <Badge variant={badgeVariant[dossier.statut]} size="sm">
                  {dossier.statut}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <Button
                  type="button"
                  variant="tertiary"
                  size="sm"
                  icon={<RiDeleteBinLineIcon />}
                  className="text-destructive"
                  aria-label={`Supprimer le dossier ${dossier.numero}`}
                  onClick={() => onDelete(dossier)}
                />
              </TableCell>
            </TableRow>
          ))}
          {visibles.length === 0 && (
            <TableRow>
              <TableCell colSpan={6} className="text-center text-foreground-muted">
                Aucun dossier ne correspond aux filtres.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <Sheet open={filtresOuverts} onOpenChange={setFiltresOuverts}>
        <SheetContent
          container={fenetre}
          side="right"
          className={`scroll-mt-20 overflow-y-auto ${fenetre ? 'max-h-[calc(100dvh-5rem)]' : ''}`}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            boutonFiltres.current?.focus()
          }}
        >
          <form onSubmit={appliquer} className="flex h-full flex-col">
            <SheetHeader className="pr-24">
              <SheetTitle>Filtres</SheetTitle>
              <SheetDescription>Affinez la liste des dossiers par statut.</SheetDescription>
            </SheetHeader>
            <fieldset className="m-0 flex-1 space-y-4 border-0 p-0 py-6">
              <legend className="mb-4 font-bold text-foreground">Statut du dossier</legend>
              {statuts.map((statut) => (
                <Checkbox
                  key={statut}
                  label={statut}
                  checked={brouillon.includes(statut)}
                  onCheckedChange={(checked) =>
                    setBrouillon((current) =>
                      checked ? [...current, statut] : current.filter((s) => s !== statut)
                    )
                  }
                />
              ))}
            </fieldset>
            <SheetFooter>
              <SheetClose asChild>
                <Button type="button" variant="secondary">
                  Annuler
                </Button>
              </SheetClose>
              <Button type="submit">Appliquer</Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>
    </div>
  )
}

/* Fiche d'un dossier ------------------------------------------------------ */

const pieces = [
  { nom: 'Certificat de scolarité', detail: 'PDF · 182 Ko', statut: 'Validé' },
  { nom: 'Justificatif de domicile', detail: 'PDF · 240 Ko', statut: 'Validé' },
  { nom: 'Photo d’identité', detail: 'JPG · 96 Ko', statut: 'En instruction' },
] as const

function FichePreview({
  dossier,
  onStatut,
}: {
  dossier: Dossier
  onStatut: (statut: Statut) => void
}) {
  // Identifiant unique par événement : deux actions identiques restent distinctes.
  const prochainId = useRef(3)
  const [historique, setHistorique] = useState([
    { id: 1, date: '2026-09-02', texte: 'Pièce « Photo d’identité » ajoutée' },
    { id: 2, date: dossier.depot, texte: `Dossier déposé par ${dossier.eleve}` },
  ])

  const changer = (statut: Statut, texte: string) => {
    onStatut(statut)
    setHistorique((current) => [
      { id: prochainId.current++, date: '2026-09-08', texte },
      ...current,
    ])
    toast({
      title: `Dossier ${dossier.numero}`,
      description: texte,
      variant: statut === 'Validé' ? 'success' : 'info',
    })
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
        <div>
          <Text size="2" className="mb-1 font-mono text-foreground-muted">
            {dossier.numero}
          </Text>
          <div className="flex flex-wrap items-center gap-3">
            <Heading as="h3" className="mb-0">
              {dossier.eleve}
            </Heading>
            <span key={dossier.statut} className="swap-in inline-flex">
              <Badge variant={badgeVariant[dossier.statut]}>{dossier.statut}</Badge>
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={dossier.statut === 'À compléter'}
            onClick={() => changer('À compléter', 'Pièce complémentaire demandée à la famille')}
          >
            Demander une pièce
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={dossier.statut === 'Validé'}
            onClick={() => changer('Validé', 'Dossier validé par le service transport')}
          >
            Valider le dossier
          </Button>
        </div>
      </div>
      <div className="grid gap-8 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <Heading as="h4" className="mb-4">
            Informations
          </Heading>
          <DataList.Root className="grid gap-4 sm:grid-cols-2">
            {[
              ['Classe', dossier.classe],
              ['Établissement', dossier.etablissement],
              ['Trajet', dossier.trajet],
              ['Ligne', 'Car scolaire 702'],
              ['Responsable légal', 'Sophie Martin'],
              ['Date de dépôt', formatDate(dossier.depot)],
            ].map(([label, value]) => (
              <DataList.Item key={label} className="sm:flex-col sm:gap-1">
                <DataList.Label className="min-w-0">{label}</DataList.Label>
                <DataList.Value>{value}</DataList.Value>
              </DataList.Item>
            ))}
          </DataList.Root>
          <Heading as="h4" className="mb-4 mt-8">
            Pièces justificatives
          </Heading>
          <ul className="m-0 list-none divide-y divide-border border-y border-border p-0">
            {pieces.map((piece) => (
              <li key={piece.nom} className="flex items-center justify-between gap-4 py-3">
                <span>
                  <span className="block text-foreground">{piece.nom}</span>
                  <span className="text-sm text-foreground-muted">{piece.detail}</span>
                </span>
                <Badge size="sm" variant={badgeVariant[piece.statut]}>
                  {piece.statut}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
        <div className="xl:col-span-5">
          <Heading as="h4" className="mb-4">
            Historique
          </Heading>
          <ol className="m-0 list-none border-l-2 border-border p-0">
            {historique.map((evenement, index) => (
              <li key={evenement.id} className="swap-in relative pb-6 pl-6 last:pb-0">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[7px] top-1.5 h-3 w-3 rounded-full ${
                    index === 0 ? 'bg-primary' : 'bg-border-contrast'
                  }`}
                />
                <time dateTime={evenement.date} className="block text-sm text-foreground-muted">
                  {formatDate(evenement.date)}
                </time>
                <span className="text-foreground">{evenement.texte}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

/* Formulaire de demande --------------------------------------------------- */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const INE_PATTERN = /^[0-9A-Za-z]{11}$/

const modes = {
  car: 'Car scolaire',
  train: 'Train express régional',
  urbain: 'Réseau de transport urbain',
} as const

/**
 * Formulaire validé à l'envoi : erreurs sur les champs, focus sur le premier
 * champ en erreur, puis récapitulatif et confirmation par une Alert.
 */
function FormulairePreview() {
  const [etape, setEtape] = useState<'saisie' | 'recap' | 'envoye'>('saisie')
  const [ine, setIne] = useState('')
  const [email, setEmail] = useState('')
  const [mode, setMode] = useState<keyof typeof modes>('car')
  const [tente, setTente] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const premierRendu = useRef(true)

  const erreurIne = INE_PATTERN.test(ine)
    ? undefined
    : "L'identifiant national élève compte 11 caractères, par exemple 070123456AB."
  const erreurEmail = EMAIL_PATTERN.test(email)
    ? undefined
    : "L'adresse électronique doit contenir un nom de domaine, par exemple nom@domaine.fr."

  // À chaque étape, le focus va au titre pour que le lecteur d'écran l'annonce.
  // biome-ignore lint/correctness/useExhaustiveDependencies: l'effet suit le changement d'étape
  useEffect(() => {
    if (premierRendu.current) {
      premierRendu.current = false
      return
    }
    headingRef.current?.focus()
  }, [etape])

  const envoyer = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setTente(true)
    if (erreurIne || erreurEmail) {
      const champ = event.currentTarget.querySelector<HTMLInputElement>(
        erreurIne ? 'input[name="ine"]' : 'input[name="email"]'
      )
      champ?.focus()
      return
    }
    setEtape('recap')
  }

  const numeroEtape = etape === 'saisie' ? 1 : 2

  return (
    <div className="grid gap-8 xl:grid-cols-12">
      <div className="xl:col-span-7">
        <Heading as="h3" ref={headingRef} tabIndex={-1} className="mb-2 outline-none">
          Demande de carte de transport scolaire
        </Heading>
        <Text className="text-foreground-muted">
          Étape {numeroEtape} sur 2&nbsp;:{' '}
          {etape === 'saisie' ? "informations sur l'élève" : 'récapitulatif et envoi'}.
        </Text>
        <div className="mb-6 mt-2 h-1 bg-background-contrast" aria-hidden="true">
          <div
            className="h-full origin-left bg-primary transition-transform duration-300 ease-out motion-reduce:transition-none"
            style={{ transform: `scaleX(${etape === 'saisie' ? 0.5 : 1})` }}
          />
        </div>

        {etape === 'saisie' ? (
          <form key="saisie" noValidate className="swap-in space-y-6" onSubmit={envoyer}>
            <Input
              name="ine"
              label="Identifiant national élève (INE)"
              hint="11 caractères, indiqués sur le certificat de scolarité"
              autoComplete="off"
              value={ine}
              onChange={(event) => setIne(event.target.value)}
              error={tente ? erreurIne : undefined}
            />
            <Input
              name="email"
              label="Adresse électronique du responsable légal"
              hint={'Format attendu : nom@domaine.fr'}
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              error={tente ? erreurEmail : undefined}
            />
            <fieldset className="m-0 border-0 p-0">
              <legend id="mode-transport" className="mb-4 text-base text-foreground">
                Mode de transport principal
              </legend>
              <RadioGroup
                value={mode}
                onValueChange={(value) => setMode(value as keyof typeof modes)}
                aria-labelledby="mode-transport"
              >
                <RadioGroupItem
                  value="car"
                  label={modes.car}
                  hint="Ligne régionale ou départementale"
                />
                <RadioGroupItem value="train" label={modes.train} />
                <RadioGroupItem value="urbain" label={modes.urbain} />
              </RadioGroup>
            </fieldset>
            <Box className="flex flex-wrap items-center justify-between gap-4">
              <Button
                type="button"
                variant="tertiary"
                size="sm"
                onClick={() => {
                  setIne('070123456AB')
                  setEmail('sophie.martin@example.org')
                }}
              >
                Remplir avec un exemple
              </Button>
              <Button type="submit">Étape suivante</Button>
            </Box>
          </form>
        ) : (
          <div key="recap" className="swap-in space-y-6">
            {etape === 'envoye' && (
              <div className="swap-in">
                <Alert variant="success" title="Demande envoyée">
                  La carte sera envoyée au responsable légal sous 15&nbsp;jours.
                </Alert>
              </div>
            )}
            <DataList.Root>
              <DataList.Item>
                <DataList.Label>Identifiant national élève</DataList.Label>
                <DataList.Value>{ine}</DataList.Value>
              </DataList.Item>
              <DataList.Item>
                <DataList.Label>Responsable légal</DataList.Label>
                <DataList.Value>{email}</DataList.Value>
              </DataList.Item>
              <DataList.Item>
                <DataList.Label>Mode de transport</DataList.Label>
                <DataList.Value>{modes[mode]}</DataList.Value>
              </DataList.Item>
            </DataList.Root>
            <Box className="flex flex-wrap justify-end gap-4">
              {etape === 'recap' ? (
                <>
                  <Button type="button" variant="secondary" onClick={() => setEtape('saisie')}>
                    Étape précédente
                  </Button>
                  <Button type="button" onClick={() => setEtape('envoye')}>
                    Envoyer la demande
                  </Button>
                </>
              ) : (
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    setIne('')
                    setEmail('')
                    setTente(false)
                    setEtape('saisie')
                  }}
                >
                  Nouvelle demande
                </Button>
              )}
            </Box>
          </div>
        )}
      </div>
      <aside className="xl:col-span-5" aria-labelledby="aide-titre">
        <div className="border-l-4 border-primary bg-background-alt p-6">
          <Heading as="h4" id="aide-titre" className="mb-3">
            Pièces à préparer
          </Heading>
          <ul className="m-0 list-disc space-y-2 pl-5 text-foreground">
            <li>Certificat de scolarité de l'année en cours</li>
            <li>Justificatif de domicile de moins de 3&nbsp;mois</li>
            <li>Photo d'identité récente</li>
          </ul>
          <Text size="2" className="mb-0 mt-4 text-foreground-muted">
            Votre saisie est enregistrée à chaque étape&nbsp;: vous pouvez reprendre plus tard.
          </Text>
        </div>
      </aside>
    </div>
  )
}

/* Fenêtre d'application --------------------------------------------------- */

const ecrans: { id: Ecran; label: string; chemin: string }[] = [
  { id: 'liste', label: 'Dossiers', chemin: 'dossiers' },
  { id: 'fiche', label: 'Fiche d’un dossier', chemin: 'dossiers/fiche' },
  { id: 'formulaire', label: 'Nouvelle demande', chemin: 'demande' },
]

/**
 * Aperçu interactif dans une fenêtre d'application : barre d'adresse fictive,
 * en-tête du service, bandeau d'information, menu latéral et écran courant.
 */
export function ComponentPreview() {
  const [ecran, setEcran] = useState<Ecran>('liste')
  const [dossiers, setDossiers] = useState(dossiersInitiaux)
  const [ouvert, setOuvert] = useState<Dossier | null>(null)
  const [aSupprimer, setASupprimer] = useState<Dossier | null>(null)
  const [ficheId, setFicheId] = useState(dossiersInitiaux[0].numero)
  const ecranRef = useRef<HTMLDivElement>(null)
  const supprime = useRef(false)
  // Corbeille qui a ouvert la confirmation : elle reprend le focus si on annule.
  const corbeille = useRef<HTMLElement | null>(null)
  // Élément qui a ouvert le tiroir : il reprend le focus à la fermeture.
  const declencheur = useRef<HTMLElement | null>(null)
  // Tiroirs et modale s'ouvrent dans le corps de la fenêtre sur grand écran ; sur mobile,
  // la fenêtre est trop étroite et trop haute : ils gardent tout l'écran.
  const [corps, setCorps] = useState<HTMLDivElement | null>(null)
  const dansLaFenetre = useMediaQuery('(min-width: 48em)')
  const fenetre = dansLaFenetre ? corps : undefined

  const ouvrir = (dossier: Dossier) => {
    const actif = document.activeElement
    declencheur.current =
      actif instanceof HTMLElement && actif !== document.body
        ? actif
        : (ecranRef.current?.querySelector<HTMLElement>(`[data-numero="${dossier.numero}"]`) ??
          null)
    setOuvert(dossier)
  }

  const fiche = dossiers.find((dossier) => dossier.numero === ficheId) ?? dossiers[0]
  const ecranCourant = ecrans.find((item) => item.id === ecran) ?? ecrans[0]

  const aller = (cible: Ecran) => {
    setEcran(cible)
    // Le focus suit le changement d'écran, sur la zone de contenu.
    requestAnimationFrame(() => ecranRef.current?.focus({ preventScroll: true }))
  }

  const confirmerSuppression = () => {
    if (!aSupprimer) return
    const { numero, eleve } = aSupprimer
    supprime.current = true
    setDossiers((current) => current.filter((dossier) => dossier.numero !== numero))
    setASupprimer(null)
    toast({ title: 'Dossier supprimé', description: `${numero} · ${eleve}`, variant: 'success' })
  }

  return (
    <div>
      <Text size="2" className="mb-3 flex items-center gap-2 text-foreground-muted">
        <RiCursorLineIcon aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
        Essayez&nbsp;: ouvrez un dossier, filtrez la liste, supprimez une ligne, validez une fiche.
      </Text>
      <div className="border border-border bg-background elevation-raised">
        {/* Barre de fenêtre, purement décorative */}
        <div
          aria-hidden="true"
          className="flex items-center gap-3 border-b border-border bg-background-alt px-4 py-2"
        >
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-border-contrast" />
            <span className="h-2.5 w-2.5 rounded-full bg-border-contrast" />
            <span className="h-2.5 w-2.5 rounded-full bg-border-contrast" />
          </span>
          <span className="min-w-0 flex-1 truncate bg-background px-3 py-1 font-mono text-xs text-foreground-muted">
            transport-scolaire.example/gestion/{ecranCourant.chemin}
          </span>
        </div>
        {/* Corps de la fenêtre : tiroirs et modale s'y ouvrent */}
        <div ref={setCorps} className="relative overflow-hidden">
          {/* En-tête du service fictif */}
          <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 md:px-6">
            <span className="flex items-center gap-3">
              <DSFRKitLogo className="h-8 w-8" />
              <span className="font-bold text-foreground-title">Transport scolaire</span>
            </span>
            <span className="hidden text-sm text-foreground-muted sm:inline">
              Espace gestionnaire · Sophie Laurent
            </span>
          </div>
          <Notice variant="info" title="Maintenance samedi de 8 h à 12 h" closable>
            Le dépôt de dossiers sera indisponible pendant l'intervention.
          </Notice>

          <div className="grid md:grid-cols-[13rem_minmax(0,1fr)]">
            <div className="border-b border-border md:border-b-0 md:border-r">
              <Navigation
                orientation="vertical"
                title="Menu du service"
                aria-label="Menu du service fictif"
                className="md:py-4"
              >
                {ecrans.map((item) => (
                  <NavigationItem
                    key={item.id}
                    href={`#apercu-${item.id}`}
                    isActive={ecran === item.id}
                    onClick={(event) => {
                      event.preventDefault()
                      aller(item.id)
                    }}
                  >
                    {item.label}
                  </NavigationItem>
                ))}
              </Navigation>
            </div>
            <section
              ref={ecranRef}
              tabIndex={-1}
              aria-label={ecranCourant.label}
              className="min-w-0 p-4 outline-none md:p-8"
            >
              <div key={ecran} className="swap-in">
                {ecran === 'liste' && (
                  <ListePreview
                    dossiers={dossiers}
                    onOpen={ouvrir}
                    onDelete={(dossier) => {
                      const actif = document.activeElement
                      corbeille.current = actif instanceof HTMLElement ? actif : null
                      setASupprimer(dossier)
                    }}
                    onNew={() => aller('formulaire')}
                    fenetre={fenetre}
                  />
                )}
                {ecran === 'fiche' && fiche && (
                  <FichePreview
                    key={fiche.numero}
                    dossier={fiche}
                    onStatut={(statut) =>
                      setDossiers((current) =>
                        current.map((dossier) =>
                          dossier.numero === fiche.numero ? { ...dossier, statut } : dossier
                        )
                      )
                    }
                  />
                )}
                {ecran === 'formulaire' && <FormulairePreview />}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Aperçu d'un dossier : un seul tiroir, piloté par la ligne choisie */}
      <Sheet open={ouvert !== null} onOpenChange={(open) => !open && setOuvert(null)}>
        <SheetContent
          container={fenetre}
          side="right"
          className={`scroll-mt-20 overflow-y-auto sm:max-w-lg ${fenetre ? 'max-h-[calc(100dvh-5rem)]' : ''}`}
          onCloseAutoFocus={(event) => {
            // Retour sur l'élément déclencheur, ou sur l'écran s'il a changé.
            event.preventDefault()
            const cible = declencheur.current
            if (cible?.isConnected) cible.focus()
            else ecranRef.current?.focus({ preventScroll: true })
          }}
        >
          {ouvert && (
            <div className="flex h-full flex-col">
              <SheetHeader className="pr-24">
                <SheetTitle>{ouvert.eleve}</SheetTitle>
                <SheetDescription>Dossier {ouvert.numero}</SheetDescription>
              </SheetHeader>
              <div className="flex-1 space-y-6 py-6">
                <Badge variant={badgeVariant[ouvert.statut]}>{ouvert.statut}</Badge>
                <DataList.Root>
                  {[
                    ['Classe', ouvert.classe],
                    ['Établissement', ouvert.etablissement],
                    ['Trajet', ouvert.trajet],
                    ['Date de dépôt', formatDate(ouvert.depot)],
                  ].map(([label, value]) => (
                    <DataList.Item key={label}>
                      <DataList.Label>{label}</DataList.Label>
                      <DataList.Value>{value}</DataList.Value>
                    </DataList.Item>
                  ))}
                </DataList.Root>
              </div>
              <SheetFooter>
                <SheetClose asChild>
                  <Button type="button" variant="secondary">
                    Fermer
                  </Button>
                </SheetClose>
                <Button
                  type="button"
                  onClick={() => {
                    setFicheId(ouvert.numero)
                    declencheur.current = null
                    setOuvert(null)
                    aller('fiche')
                  }}
                >
                  Ouvrir la fiche
                </Button>
              </SheetFooter>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Confirmation de suppression */}
      <Modal open={aSupprimer !== null} onOpenChange={(open) => !open && setASupprimer(null)}>
        <ModalContent
          container={fenetre}
          size="sm"
          className="scroll-mt-20"
          onCloseAutoFocus={(event) => {
            // Annulation : retour sur la corbeille. Suppression : la ligne n'existe plus,
            // le focus revient sur l'écran.
            event.preventDefault()
            const cible = corbeille.current
            if (!supprime.current && cible?.isConnected) cible.focus()
            else ecranRef.current?.focus({ preventScroll: true })
            supprime.current = false
          }}
        >
          <ModalHeader>
            <ModalTitle>Supprimer le dossier {aSupprimer?.numero}&nbsp;?</ModalTitle>
            <ModalDescription>
              Le dossier de {aSupprimer?.eleve} sera retiré de la liste. Cette action est
              définitive.
            </ModalDescription>
          </ModalHeader>
          <ModalFooter>
            <ModalClose asChild>
              <Button type="button" variant="secondary">
                Annuler
              </Button>
            </ModalClose>
            <Button type="button" variant="danger" onClick={confirmerSuppression}>
              Supprimer
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  )
}
