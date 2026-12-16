import { RiArrowLeftLineIcon, RiArrowRightLineIcon } from '@dsfrkit/icons'
import {
  Alert,
  Artwork,
  Autocomplete,
  Button,
  Checkbox,
  DataList,
  DatePicker,
  type DatePickerChangeDetails,
  Heading,
  Input,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Stepper,
  Text,
  Upload,
} from '@dsfrkit/react'
import { type FormEvent, useEffect, useRef, useState } from 'react'
import { type AideId, aides } from '../lib/aides'
import { createDemande, type Demande } from '../lib/demandes'
import { etablissementOptions, findEtablissement } from '../lib/etablissements'
import { formatLongDate } from '../lib/format'
import { FieldError } from './FieldError'

/**
 * Formulaire en plusieurs étapes, partagé par le site public (demande d'une
 * famille) et l'espace de gestion (demande reçue par courrier).
 *
 * - `Stepper` n'est qu'un indicateur : une étape par écran, « Étape précédente »
 *   et récapitulatif modifiable avant l'envoi ;
 * - validation à l'envoi de chaque étape, erreurs portées par les champs,
 *   nombre d'erreurs dans un `Alert` et focus sur le premier champ en erreur ;
 * - focus sur l'indicateur à chaque changement d'étape, pour l'annoncer.
 */

type DateValue = DatePickerChangeDetails & { value?: Date }

type Values = {
  prenom: string
  nom: string
  naissance: DateValue
  classe: string
  etablissement: string
  aide: AideId | ''
  responsable: string
  email: string
  telephone: string
  documents: File[]
  certifie: boolean
}
type Field = keyof Values
type Errors = Partial<Record<Field, string>>

const classes = ['6e', '5e', '4e', '3e', '2de', '1re', 'Terminale']

const steps: { title: string; fields: Field[] }[] = [
  { title: 'L’élève', fields: ['prenom', 'nom', 'naissance', 'classe', 'etablissement'] },
  {
    title: 'L’aide et le responsable légal',
    fields: ['aide', 'responsable', 'email', 'telephone'],
  },
  { title: 'Pièces justificatives', fields: ['documents'] },
  { title: 'Récapitulatif', fields: ['certifie'] },
]

const MIN_BIRTH_DATE = new Date(2005, 0, 1)

const dateMessages = {
  invalid: 'La date doit respecter le format JJ/MM/AAAA. Exemple : 14/07/2013',
  beforeMin: 'La date de naissance doit être postérieure au 01/01/2005.',
  afterMax: 'La date de naissance ne peut pas être dans le futur.',
}

const validators: Record<Field, (v: Values) => string | undefined> = {
  prenom: (v) => (v.prenom.trim() ? undefined : 'Renseignez le prénom de l’élève.'),
  nom: (v) => (v.nom.trim() ? undefined : 'Renseignez le nom de l’élève.'),
  naissance: ({ naissance }) => {
    if (!naissance.inputValue.trim()) return 'Renseignez la date de naissance de l’élève.'
    if (naissance.error === 'beforeMin' || naissance.error === 'afterMax') {
      return dateMessages[naissance.error]
    }
    if (!naissance.value) return dateMessages.invalid
  },
  classe: (v) => (v.classe ? undefined : 'Sélectionnez la classe de l’élève.'),
  etablissement: (v) =>
    v.etablissement ? undefined : 'Sélectionnez l’établissement dans la liste proposée.',
  aide: (v) => (v.aide ? undefined : 'Sélectionnez l’aide demandée.'),
  responsable: (v) =>
    v.responsable.trim() ? undefined : 'Renseignez le nom du responsable légal.',
  email: (v) => {
    if (!v.email.trim()) return 'Renseignez l’adresse électronique du responsable légal.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email))
      return 'Le format de l’adresse électronique est incorrect. Exemple : nom@domaine.fr'
  },
  telephone: (v) =>
    !v.telephone || /^(?:\+33\s?|0)[1-9](?:[\s.-]?\d{2}){4}$/.test(v.telephone)
      ? undefined
      : 'Le format du numéro est incorrect. Exemple : 06 12 34 56 78',
  documents: (v) => {
    if (v.documents.length === 0) return 'Ajoutez au moins une pièce justificative.'
    if (v.documents.some((file) => file.size > 5 * 1024 * 1024))
      return 'Chaque fichier doit peser moins de 5 Mo.'
  },
  certifie: (v) => (v.certifie ? undefined : 'Vous devez certifier l’exactitude des informations.'),
}

const fieldId = (field: Field) => `demande-${field}`

export function DemandeForm({
  defaultAide,
  submitLabel = 'Envoyer la demande',
  onCreated,
}: {
  defaultAide?: AideId
  submitLabel?: string
  /** Appelé après l'enregistrement : le parent choisit la suite (Alert, toast, navigation). */
  onCreated: (demande: Demande) => void
}) {
  const [step, setStep] = useState(1)
  const [values, setValues] = useState<Values>({
    prenom: '',
    nom: '',
    naissance: { inputValue: '' },
    classe: '',
    etablissement: '',
    aide: defaultAide ?? '',
    responsable: '',
    email: '',
    telephone: '',
    documents: [],
    certifie: false,
  })
  const [errors, setErrors] = useState<Errors>({})
  // Après une première tentative, les erreurs de l'étape se corrigent pendant la saisie
  const [attempted, setAttempted] = useState<Set<number>>(new Set())
  const [status, setStatus] = useState<'editing' | 'sending' | 'failed'>('editing')
  const topRef = useRef<HTMLDivElement>(null)
  const previousStep = useRef(step)

  const current = steps[step - 1]
  const isLastStep = step === steps.length

  // Focus sur l'indicateur à chaque changement d'étape (pas au premier affichage)
  useEffect(() => {
    if (previousStep.current === step) return
    previousStep.current = step
    topRef.current?.focus()
  }, [step])

  const update = <K extends Field>(field: K, value: Values[K]) => {
    const next = { ...values, [field]: value }
    setValues(next)
    if (attempted.has(step)) {
      setErrors((previous) => ({ ...previous, [field]: validators[field](next) }))
    }
  }

  const goTo = (target: number) => {
    setErrors({})
    setStatus('editing')
    setStep(target)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const stepErrors: Errors = {}
    for (const field of current.fields) stepErrors[field] = validators[field](values)
    setAttempted((previous) => new Set(previous).add(step))
    setErrors(stepErrors)

    const firstInvalid = current.fields.find((field) => stepErrors[field])
    if (firstInvalid) {
      document.getElementById(fieldId(firstInvalid))?.focus()
      return
    }
    if (!isLastStep) {
      goTo(step + 1)
      return
    }

    setStatus('sending')
    try {
      const demande = await createDemande({
        aide: values.aide as AideId,
        eleve: {
          prenom: values.prenom.trim(),
          nom: values.nom.trim(),
          naissance: values.naissance.value?.toISOString() ?? '',
          classe: values.classe,
        },
        etablissement: values.etablissement,
        responsable: {
          nom: values.responsable.trim(),
          email: values.email.trim(),
          telephone: values.telephone.trim(),
        },
        documents: values.documents,
      })
      onCreated(demande)
    } catch {
      // Erreur qui demande une action : un Alert qui reste visible, jamais un toast
      setStatus('failed')
      topRef.current?.focus()
    }
  }

  const errorCount = Object.values(errors).filter(Boolean).length
  const etablissement = findEtablissement(values.etablissement)
  const aide = aides.find((item) => item.id === values.aide)

  return (
    <form noValidate onSubmit={handleSubmit} className="w-full max-w-3xl">
      <div ref={topRef} tabIndex={-1} className="outline-none">
        {/* Stepper rend un titre h2 : l'écran porte le h1 */}
        <Stepper steps={steps} currentStep={step} />
      </div>

      {errorCount > 0 && (
        <Alert variant="error" size="sm" className="mb-6">
          {errorCount === 1
            ? 'Le formulaire contient 1 erreur.'
            : `Le formulaire contient ${errorCount} erreurs.`}
        </Alert>
      )}
      {status === 'failed' && (
        <Alert variant="error" className="mb-6" title="L’enregistrement a échoué">
          Votre saisie est conservée. Réessayez dans quelques instants.
        </Alert>
      )}

      <Text size="2" className="mb-6 text-foreground-muted">
        Sauf mention contraire, tous les champs sont obligatoires.
      </Text>

      {step === 1 && (
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-6 sm:flex-row">
            <Input
              id={fieldId('prenom')}
              label="Prénom de l’élève"
              value={values.prenom}
              onChange={(event) => update('prenom', event.target.value)}
              error={errors.prenom}
            />
            <Input
              id={fieldId('nom')}
              label="Nom de l’élève"
              value={values.nom}
              onChange={(event) => update('nom', event.target.value)}
              error={errors.nom}
            />
          </div>

          <div className="w-full sm:max-w-xs">
            {/* Toute saisie de date passe par DatePicker, jamais type="date" */}
            <DatePicker
              id={fieldId('naissance')}
              label="Date de naissance"
              captionLayout="dropdown"
              minDate={MIN_BIRTH_DATE}
              maxDate={new Date()}
              errorMessages={dateMessages}
              value={values.naissance.value}
              onValueChange={(date, details) => update('naissance', { ...details, value: date })}
              error={errors.naissance}
            />
          </div>

          {/* Sept options courtes et distinctes : Select (Select n'a pas de prop label) */}
          <div className="w-full sm:max-w-xs">
            <label htmlFor={fieldId('classe')} className="mb-2 block text-base leading-6">
              Classe
            </label>
            <Select value={values.classe} onValueChange={(value) => update('classe', value)}>
              <SelectTrigger
                id={fieldId('classe')}
                variant={errors.classe ? 'error' : 'default'}
                aria-invalid={errors.classe ? true : undefined}
                aria-describedby={errors.classe ? 'demande-classe-error' : undefined}
              >
                <SelectValue placeholder="Sélectionnez une classe" />
              </SelectTrigger>
              <SelectContent>
                {classes.map((classe) => (
                  <SelectItem key={classe} value={classe}>
                    {classe}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.classe && <FieldError id="demande-classe-error">{errors.classe}</FieldError>}
          </div>

          {/* 64 établissements aux noms qui se répètent : Autocomplete avec la commune
              et l'UAI en description (prise en compte par le filtrage) */}
          <Autocomplete
            id={fieldId('etablissement')}
            label="Établissement"
            hint="Saisissez le nom, la commune ou le code UAI"
            options={etablissementOptions}
            value={values.etablissement}
            onValueChange={(value) => update('etablissement', value)}
            emptyMessage="Aucun établissement ne correspond."
            clearable
            error={errors.etablissement}
          />
        </div>
      )}

      {step === 2 && (
        <div className="flex flex-col gap-8">
          {/* Trois options à voir d'un coup d'œil : RadioGroup, radios riches avec pictogramme */}
          <fieldset
            className="m-0 border-0 p-0"
            aria-describedby={errors.aide ? 'demande-aide-error' : undefined}
          >
            <legend id="demande-aide-legend" className="mb-3 text-base leading-6">
              Aide demandée
            </legend>
            <RadioGroup
              aria-labelledby="demande-aide-legend"
              value={values.aide}
              onValueChange={(value) => update('aide', value as AideId)}
              className="grid gap-4 md:grid-cols-3"
            >
              {aides.map((item, index) => (
                <RadioGroupItem
                  key={item.id}
                  // L'id sur le premier bouton permet d'y placer le focus en cas d'erreur
                  id={index === 0 ? fieldId('aide') : undefined}
                  value={item.id}
                  label={item.title}
                  hint={item.amount}
                  variant={errors.aide ? 'error' : 'default'}
                  pictogram={<Artwork name={item.pictogram} size={56} />}
                />
              ))}
            </RadioGroup>
            {errors.aide && <FieldError id="demande-aide-error">{errors.aide}</FieldError>}
          </fieldset>

          <fieldset className="m-0 flex flex-col gap-6 border-0 p-0">
            <legend className="mb-2 text-lg font-bold leading-7">Responsable légal</legend>
            <Input
              id={fieldId('responsable')}
              label="Nom et prénom"
              autoComplete="name"
              value={values.responsable}
              onChange={(event) => update('responsable', event.target.value)}
              error={errors.responsable}
            />
            <Input
              id={fieldId('email')}
              label="Adresse électronique"
              hint="Format attendu&nbsp;: nom@domaine.fr"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(event) => update('email', event.target.value)}
              error={errors.email}
            />
            <Input
              id={fieldId('telephone')}
              label="Téléphone (facultatif)"
              hint="Format attendu&nbsp;: 06 12 34 56 78"
              type="tel"
              autoComplete="tel"
              value={values.telephone}
              onChange={(event) => update('telephone', event.target.value)}
              error={errors.telephone}
            />
          </fieldset>
        </div>
      )}

      {step === 3 && (
        <div className="flex flex-col gap-6">
          {aide && (
            <div>
              <Text weight="bold" className="mb-2">
                Pièces attendues pour {aide.title}
              </Text>
              <ul className="m-0 space-y-1 pl-6 text-sm">
                {aide.documents.map((document) => (
                  <li key={document}>{document}</li>
                ))}
              </ul>
            </div>
          )}
          <Upload
            id={fieldId('documents')}
            label="Ajouter les pièces justificatives"
            hint="Formats acceptés&nbsp;: PDF, JPG, PNG. Taille maximale&nbsp;: 5 Mo par fichier. Plusieurs fichiers possibles."
            accept=".pdf,.jpg,.jpeg,.png"
            multiple
            onChange={(event) => update('documents', Array.from(event.target.files ?? []))}
            error={errors.documents}
            success={
              !errors.documents && values.documents.length > 0
                ? `Fichiers retenus : ${values.documents.map((file) => file.name).join(', ')}`
                : undefined
            }
          />
        </div>
      )}

      {step === 4 && (
        <div className="flex flex-col gap-8">
          {[
            {
              title: 'L’élève',
              target: 1,
              items: [
                ['Prénom et nom', `${values.prenom} ${values.nom}`],
                [
                  'Date de naissance',
                  values.naissance.value
                    ? formatLongDate(values.naissance.value.toISOString())
                    : '',
                ],
                ['Classe', values.classe],
                [
                  'Établissement',
                  etablissement ? `${etablissement.name}, ${etablissement.commune}` : '',
                ],
              ],
            },
            {
              title: 'L’aide et le responsable légal',
              target: 2,
              items: [
                ['Aide demandée', aide?.title ?? ''],
                ['Responsable légal', values.responsable],
                ['Adresse électronique', values.email],
                ['Téléphone', values.telephone || 'Non renseigné'],
              ],
            },
            {
              title: 'Pièces justificatives',
              target: 3,
              items: [['Fichiers', values.documents.map((file) => file.name).join(', ')]],
            },
          ].map((section) => (
            <section key={section.title} className="border border-border p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <Heading as="h3" size="2" className="mb-0">
                  {section.title}
                </Heading>
                <Button
                  type="button"
                  variant="tertiary"
                  size="sm"
                  onClick={() => goTo(section.target)}
                >
                  Modifier<span className="sr-only">&nbsp;: {section.title}</span>
                </Button>
              </div>
              <DataList.Root>
                {section.items.map(([label, value]) => (
                  <DataList.Item key={label}>
                    <DataList.Label>{label}</DataList.Label>
                    <DataList.Value>{value}</DataList.Value>
                  </DataList.Item>
                ))}
              </DataList.Root>
            </section>
          ))}

          <Checkbox
            id={fieldId('certifie')}
            label="Je certifie l’exactitude des informations renseignées"
            checked={values.certifie}
            onCheckedChange={(checked) => update('certifie', checked === true)}
            error={errors.certifie}
          />
        </div>
      )}

      <div className="mt-10 flex flex-col-reverse gap-4 sm:flex-row sm:justify-between">
        {step > 1 ? (
          <Button
            type="button"
            variant="secondary"
            icon={<RiArrowLeftLineIcon />}
            onClick={() => goTo(step - 1)}
          >
            Étape précédente
          </Button>
        ) : (
          <span />
        )}
        <Button
          type="submit"
          icon={isLastStep ? undefined : <RiArrowRightLineIcon />}
          iconPosition="end"
          loading={status === 'sending'}
        >
          {isLastStep ? submitLabel : 'Étape suivante'}
        </Button>
      </div>
    </form>
  )
}
