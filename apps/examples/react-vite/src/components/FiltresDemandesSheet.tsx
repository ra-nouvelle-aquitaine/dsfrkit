import { RiFilter3LineIcon } from '@dsfrkit/icons'
import {
  Autocomplete,
  Button,
  Checkbox,
  DatePicker,
  type DateRange,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@dsfrkit/react'
import { type FormEvent, useState } from 'react'
import { type AideId, aides } from '../lib/aides'
import { type Statut, statuts } from '../lib/demandes'
import { etablissementOptions } from '../lib/etablissements'

export type Filtres = {
  statuts: Statut[]
  aides: AideId[]
  etablissement: string
  periode?: DateRange
}

export const filtresVides: Filtres = { statuts: [], aides: [], etablissement: '' }

export const countFiltres = (filtres: Filtres) =>
  filtres.statuts.length +
  filtres.aides.length +
  (filtres.etablissement ? 1 : 0) +
  (filtres.periode ? 1 : 0)

const toggle = <T,>(list: T[], value: T, checked: boolean) =>
  checked ? [...list, value] : list.filter((item) => item !== value)

/**
 * Filtres de la liste dans un tiroir (`Sheet`) : plus de quatre filtres, et la
 * liste reste visible derrière. Les choix sont appliqués à l'envoi du formulaire,
 * le tiroir se ferme ensuite.
 */
export function FiltresDemandesSheet({
  value,
  onApply,
}: {
  value: Filtres
  onApply: (filtres: Filtres) => void
}) {
  const [open, setOpen] = useState(false)
  // Brouillon : les filtres ne s'appliquent qu'à la validation
  const [draft, setDraft] = useState(value)
  // Nouvelle clé pour vider le texte du DatePicker à la réinitialisation
  const [resetKey, setResetKey] = useState(0)
  const active = countFiltres(value)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onApply(draft)
    setOpen(false)
  }

  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        if (next) setDraft(value)
        setOpen(next)
      }}
    >
      <SheetTrigger asChild>
        <Button type="button" variant="secondary" icon={<RiFilter3LineIcon />}>
          Filtres{active > 0 && ` (${active})`}
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <SheetHeader className="border-b border-border p-6 pr-28">
            <SheetTitle>Filtrer les demandes</SheetTitle>
            <SheetDescription>Les filtres s’ajoutent à la recherche par mot-clé.</SheetDescription>
          </SheetHeader>

          <div className="flex-1 space-y-8 overflow-y-auto p-6">
            {/* Plusieurs options parmi une liste courte : une Checkbox par option dans un fieldset */}
            <fieldset className="m-0 space-y-3 border-0 p-0">
              <legend className="mb-3 text-base font-bold leading-6">Statut</legend>
              {(Object.keys(statuts) as Statut[]).map((statut) => (
                <Checkbox
                  key={statut}
                  label={statuts[statut].label}
                  checked={draft.statuts.includes(statut)}
                  onCheckedChange={(checked) =>
                    setDraft((d) => ({
                      ...d,
                      statuts: toggle(d.statuts, statut, checked === true),
                    }))
                  }
                />
              ))}
            </fieldset>

            <fieldset className="m-0 space-y-3 border-0 p-0">
              <legend className="mb-3 text-base font-bold leading-6">Aide</legend>
              {aides.map((aide) => (
                <Checkbox
                  key={aide.id}
                  label={aide.title}
                  checked={draft.aides.includes(aide.id)}
                  onCheckedChange={(checked) =>
                    setDraft((d) => ({ ...d, aides: toggle(d.aides, aide.id, checked === true) }))
                  }
                />
              ))}
            </fieldset>

            {/* Liste longue aux libellés qui se répètent : Autocomplete avec description */}
            <Autocomplete
              label="Établissement"
              hint="Nom, commune ou code UAI"
              options={etablissementOptions}
              value={draft.etablissement}
              onValueChange={(etablissement) => setDraft((d) => ({ ...d, etablissement }))}
              emptyMessage="Aucun établissement ne correspond."
              clearable
            />

            <DatePicker
              key={resetKey}
              mode="range"
              label="Période de dépôt"
              hint="Format attendu&nbsp;: JJ/MM/AAAA – JJ/MM/AAAA"
              value={draft.periode}
              onValueChange={(periode) => setDraft((d) => ({ ...d, periode }))}
            />
          </div>

          <SheetFooter className="gap-3 border-t border-border p-6">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setDraft(filtresVides)
                setResetKey((key) => key + 1)
              }}
            >
              Réinitialiser
            </Button>
            <Button type="submit">Appliquer les filtres</Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  )
}
