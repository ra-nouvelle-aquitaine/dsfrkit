import {
  ButtonGroup,
  ButtonGroupItem,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@dsfrkit/react'
import { useState } from 'react'
import { formatDayMonth, plural } from '../lib/format'
import type { Semaine } from '../lib/suivi'
import { cn } from '../lib/utils'

const series = [
  { key: 'depots', label: 'Dépôts', color: 'bg-[var(--artwork-minor-blue-france)]' },
  { key: 'decisions', label: 'Décisions', color: 'bg-[var(--background-flat-success)]' },
] as const

const moisCourt = (date: Date) => date.toLocaleDateString('fr-FR', { month: 'short' })

/**
 * Dépôts et décisions par semaine, en CSS : aucune bibliothèque de graphiques. Les
 * mêmes chiffres se lisent dans un tableau, choisi par le contrôle segmenté.
 */
export function DepotsGraphique({ semaines }: { semaines: Semaine[] }) {
  const [vue, setVue] = useState('graphique')

  const maximum = Math.max(1, ...semaines.flatMap((s) => [s.depots, s.decisions]))
  const pas = maximum > 20 ? 10 : maximum > 8 ? 5 : 2
  const sommet = Math.ceil(maximum / pas) * pas
  const graduations = Array.from({ length: sommet / pas + 1 }, (_, index) => sommet - index * pas)
  const total = (key: 'depots' | 'decisions') =>
    semaines.reduce((somme, semaine) => somme + semaine[key], 0)

  return (
    <div className="flex flex-1 flex-col px-4 sm:px-5 pb-5">
      {vue === 'graphique' ? (
        <>
          <ul className="m-0 mb-4 flex list-none flex-wrap gap-x-5 gap-y-1 p-0 text-sm leading-6">
            {series.map((serie) => (
              <li key={serie.key} className="flex items-center gap-2">
                <span className={cn('size-2.5 rounded-sm', serie.color)} aria-hidden="true" />
                {serie.label}
                <span className="font-bold tabular-nums text-foreground-title">
                  {total(serie.key)}
                </span>
              </li>
            ))}
          </ul>

          <div
            role="img"
            aria-label={`Sur ${semaines.length} semaines, ${plural(total('depots'), 'dépôt')} et ${plural(total('decisions'), 'décision')}. Le détail par semaine est dans la vue Tableau.`}
            className="flex gap-2 text-xs text-foreground-muted"
          >
            <div className="flex h-40 flex-col justify-between text-right tabular-nums">
              {graduations.map((graduation) => (
                <span key={graduation} className="-my-2 leading-4">
                  {graduation}
                </span>
              ))}
            </div>
            <div className="min-w-0 flex-1">
              <div className="relative h-40">
                <div className="absolute inset-0 flex flex-col justify-between">
                  {graduations.map((graduation) => (
                    <span
                      key={graduation}
                      className={cn(
                        'h-px',
                        graduation === 0 ? 'bg-[var(--border-contrast-grey)]' : 'bg-border'
                      )}
                    />
                  ))}
                </div>
                <div className="absolute inset-0 flex">
                  {semaines.map((semaine) => (
                    <Tooltip key={semaine.lundi.toISOString()}>
                      <TooltipTrigger asChild>
                        <div className="flex h-full flex-1 items-end justify-center gap-0.5 hover:bg-[var(--background-raised-grey-hover)]">
                          {series.map((serie) => (
                            <span
                              key={serie.key}
                              className={cn('w-2.5 rounded-t-sm', serie.color)}
                              style={{ height: `${(semaine[serie.key] / sommet) * 100}%` }}
                            />
                          ))}
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        <strong className="block">
                          Semaine du {formatDayMonth(semaine.lundi)}
                          {semaine.enCours && ' (en cours)'}
                        </strong>
                        {plural(semaine.depots, 'dépôt')}, {plural(semaine.decisions, 'décision')}
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </div>
              </div>
              {/* Jour du lundi, et le mois seulement quand il change */}
              <div className="mt-2 flex tabular-nums">
                {semaines.map((semaine, index) => (
                  <span
                    key={semaine.lundi.toISOString()}
                    className={cn(
                      'flex-1 text-center leading-4',
                      semaine.enCours && 'font-bold text-foreground-title'
                    )}
                  >
                    {semaine.lundi.getDate()}
                    <span className="block">
                      {semaine.lundi.getMonth() !== semaines[index - 1]?.lundi.getMonth() &&
                        moisCourt(semaine.lundi)}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </>
      ) : (
        <Table caption="Dépôts et décisions par semaine" captionHidden>
          <TableHeader>
            <TableRow>
              <TableHead className="px-2 py-1">Semaine</TableHead>
              <TableHead className="px-2 py-1 text-right">Dépôts</TableHead>
              <TableHead className="px-2 py-1 text-right">Décisions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {semaines.map((semaine) => (
              <TableRow key={semaine.lundi.toISOString()}>
                <TableHead scope="row" className="px-2 py-1 font-normal">
                  <span className="sr-only">Du </span>
                  {semaine.lundi.getDate()} {moisCourt(semaine.lundi)}
                </TableHead>
                <TableCell className="px-2 py-1 text-right tabular-nums">
                  {semaine.depots}
                </TableCell>
                <TableCell className="px-2 py-1 text-right tabular-nums">
                  {semaine.decisions}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      <ButtonGroup
        type="single"
        required
        size="sm"
        value={vue}
        onValueChange={setVue}
        aria-label="Affichage des dépôts et des décisions"
        className="mt-4 self-start"
      >
        <ButtonGroupItem value="graphique">Graphique</ButtonGroupItem>
        <ButtonGroupItem value="tableau">Tableau</ButtonGroupItem>
      </ButtonGroup>
    </div>
  )
}
