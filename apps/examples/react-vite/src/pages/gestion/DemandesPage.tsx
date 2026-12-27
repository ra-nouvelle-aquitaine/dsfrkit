import {
  RiAddLineIcon,
  RiDeleteBinLineIcon,
  RiEyeLineIcon,
  RiLayoutColumnLineIcon,
  RiSearchLineIcon,
} from '@dsfrkit/icons'
import {
  Button,
  Checkbox,
  Input,
  Link,
  Modal,
  ModalClose,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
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
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tag,
  Text,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  toast,
} from '@dsfrkit/react'
import { type MouseEvent, useEffect, useMemo, useRef, useState } from 'react'
import { DemandeApercuSheet } from '../../components/DemandeApercuSheet'
import { FiltresDemandesSheet } from '../../components/FiltresDemandesSheet'
import { StatutBadge } from '../../components/StatutBadge'
import { GestionLayout } from '../../layouts/GestionLayout'
import { aides } from '../../lib/aides'
import {
  aideLabel,
  type Demande,
  deleteDemandes,
  instructeurName,
  loadDemandes,
  statuts,
  useDemandes,
} from '../../lib/demandes'
import { findEtablissement } from '../../lib/etablissements'
import { type Filtres, filtresDepuisRoute, filtresVides, routeDesFiltres } from '../../lib/filtres'
import { formatDate, plural } from '../../lib/format'
import { usePageTitle } from '../../lib/page'
import { navigate, to } from '../../lib/router'
import { findAgent } from '../../lib/service'
import { estEnRetard } from '../../lib/suivi'

const PAGE_SIZE = 10

/** Colonnes facultatives, choisies dans un Popover. */
const optionalColumns = {
  aide: 'Aide',
  etablissement: 'Établissement',
  depot: 'Date de dépôt',
  instructeur: 'Instruction par',
} as const
type OptionalColumn = keyof typeof optionalColumns

/** Pages à afficher : 1 … 4 5 6 … 12 */
function pageList(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const pages = [...new Set([1, total, current - 1, current, current + 1])]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b)
  const result: (number | 'ellipsis')[] = []
  pages.forEach((page, index) => {
    if (index > 0 && page - pages[index - 1] > 1) result.push('ellipsis')
    result.push(page)
  })
  return result
}

const matchesFiltres = (demande: Demande, filtres: Filtres) => {
  if (filtres.statuts.length && !filtres.statuts.includes(demande.statut)) return false
  if (filtres.aides.length && !filtres.aides.includes(demande.aide)) return false
  if (filtres.instructeur && demande.instructeur !== filtres.instructeur) return false
  if (filtres.retard && !estEnRetard(demande)) return false
  if (filtres.etablissement && demande.etablissement !== filtres.etablissement) return false
  const { periode } = filtres
  if (periode?.from && periode.to) {
    const depot = new Date(demande.depot)
    const end = new Date(periode.to)
    end.setHours(23, 59, 59)
    if (depot < periode.from || depot > end) return false
  }
  return true
}

/**
 * Liste des demandes : recherche, filtres dans un tiroir, colonnes au choix,
 * sélection, aperçu dans un tiroir, suppression confirmée, pagination, état
 * vide et squelette de chargement.
 */
export function DemandesPage({ route }: { route: string }) {
  usePageTitle('Demandes')
  const demandes = useDemandes()
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  // Les filtres vivent dans l'adresse : une liste filtrée se partage, et le menu y mène
  const filtres = useMemo(() => filtresDepuisRoute(route), [route])
  const [columns, setColumns] = useState<Set<OptionalColumn>>(
    new Set(['aide', 'etablissement', 'depot'])
  )
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [apercu, setApercu] = useState<{ id: string; open: boolean } | null>(null)
  const [pendingDelete, setPendingDelete] = useState<Demande[] | null>(null)
  const resultsRef = useRef<HTMLParagraphElement>(null)
  // Après une suppression, la ligne (et son bouton) n'existe plus : le focus ira au compteur
  const deletedRef = useRef(false)
  // Superpositions ouvertes par programme : on mémorise le bouton pour y rendre le focus
  const triggerRef = useRef<HTMLElement | null>(null)

  // biome-ignore lint/correctness/useExhaustiveDependencies: nouveaux filtres, première page
  useEffect(() => setPage(1), [route])

  useEffect(() => {
    let active = true
    loadDemandes().then(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return demandes.filter(
      (demande) =>
        matchesFiltres(demande, filtres) &&
        (!q ||
          demande.reference.toLowerCase().includes(q) ||
          `${demande.eleve.prenom} ${demande.eleve.nom}`.toLowerCase().includes(q))
    )
  }, [demandes, query, filtres])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount)
  const pageRows = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const selectedOnPage = pageRows.filter((row) => selected.has(row.id)).length
  const headerChecked =
    selectedOnPage === 0 ? false : selectedOnPage === pageRows.length ? true : 'indeterminate'
  // Case à cocher, référence, élève, statut, actions + colonnes facultatives
  const columnCount = 5 + columns.size

  const toggleRow = (id: string, checked: boolean) =>
    setSelected((current) => {
      const next = new Set(current)
      if (checked) next.add(id)
      else next.delete(id)
      return next
    })

  const togglePage = (checked: boolean) =>
    setSelected((current) => {
      const next = new Set(current)
      for (const row of pageRows) {
        if (checked) next.add(row.id)
        else next.delete(row.id)
      }
      return next
    })

  const applyFiltres = (next: Filtres) => {
    navigate(routeDesFiltres(next))
    setPage(1)
  }

  const resetAll = () => {
    setQuery('')
    applyFiltres(filtresVides)
    resultsRef.current?.focus()
  }

  const confirmDelete = () => {
    if (!pendingDelete) return
    const ids = pendingDelete.map((demande) => demande.id)
    deleteDemandes(ids)
    deletedRef.current = true
    setSelected((current) => new Set([...current].filter((id) => !ids.includes(id))))
    // Confirmation brève d'une action réussie : toast
    toast({
      title:
        ids.length === 1
          ? `Demande ${pendingDelete[0].reference} supprimée`
          : `${plural(ids.length, 'demande')} supprimées`,
      variant: 'success',
    })
    setPendingDelete(null)
  }

  const goToPage = (target: number) => (event: MouseEvent) => {
    event.preventDefault()
    setPage(target)
    resultsRef.current?.focus()
  }

  // Étiquettes des filtres actifs, supprimables une à une (Tag dismissible)
  const activeTags = [
    ...filtres.statuts.map((statut) => ({
      key: `statut-${statut}`,
      label: `Statut : ${statuts[statut].label}`,
      remove: () =>
        applyFiltres({ ...filtres, statuts: filtres.statuts.filter((s) => s !== statut) }),
    })),
    ...filtres.aides.map((aide) => ({
      key: `aide-${aide}`,
      label: `Aide : ${aideLabel(aide)}`,
      remove: () => applyFiltres({ ...filtres, aides: filtres.aides.filter((a) => a !== aide) }),
    })),
    ...(filtres.retard
      ? [
          {
            key: 'retard',
            label: 'En retard',
            remove: () => applyFiltres({ ...filtres, retard: false }),
          },
        ]
      : []),
    ...(filtres.instructeur
      ? [
          {
            key: 'instructeur',
            label: `Instruction : ${findAgent(filtres.instructeur)?.name ?? ''}`,
            remove: () => applyFiltres({ ...filtres, instructeur: '' }),
          },
        ]
      : []),
    ...(filtres.etablissement
      ? [
          {
            key: 'etablissement',
            label: `Établissement : ${findEtablissement(filtres.etablissement)?.name ?? ''}`,
            remove: () => applyFiltres({ ...filtres, etablissement: '' }),
          },
        ]
      : []),
    ...(filtres.periode?.from && filtres.periode.to
      ? [
          {
            key: 'periode',
            label: `Dépôt : du ${formatDate(filtres.periode.from.toISOString())} au ${formatDate(filtres.periode.to.toISOString())}`,
            remove: () => applyFiltres({ ...filtres, periode: undefined }),
          },
        ]
      : []),
  ]

  const apercuDemande = apercu ? demandes.find((demande) => demande.id === apercu.id) : undefined

  return (
    <GestionLayout
      route={route}
      title="Demandes"
      description={`Campagne 2026-2027 · ${aides.map((aide) => aide.title).join(', ')}`}
      breadcrumb={[{ label: 'Espace de gestion', href: to('/gestion') }, { label: 'Demandes' }]}
      actions={
        <Button asChild icon={<RiAddLineIcon />}>
          <a href={to('/gestion/demandes/nouvelle')}>Enregistrer une demande</a>
        </Button>
      }
    >
      {/* ── Recherche et filtres ── */}
      <div className="mb-4 flex flex-col gap-4 md:flex-row md:items-end">
        {/* biome-ignore lint/a11y/useSemanticElements: <search> n'est pas typé par React 18 */}
        <form role="search" className="flex-1" onSubmit={(event) => event.preventDefault()}>
          <Input
            type="search"
            label="Rechercher une demande"
            hint="Référence ou nom de l’élève"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(1)
            }}
            icon={<RiSearchLineIcon aria-hidden />}
            position="start"
          />
        </form>
        <div className="flex flex-wrap gap-3">
          <FiltresDemandesSheet value={filtres} onApply={applyFiltres} />

          {/* Petit réglage ancré à un bouton : Popover */}
          <Popover>
            <PopoverTrigger asChild>
              <Button type="button" variant="tertiary" icon={<RiLayoutColumnLineIcon />}>
                Colonnes
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-64">
              <fieldset className="m-0 space-y-3 border-0 p-0">
                <legend className="mb-2 text-sm font-bold">Colonnes affichées</legend>
                {(Object.keys(optionalColumns) as OptionalColumn[]).map((column) => (
                  <Checkbox
                    key={column}
                    size="sm"
                    label={optionalColumns[column]}
                    checked={columns.has(column)}
                    onCheckedChange={(checked) =>
                      setColumns((current) => {
                        const next = new Set(current)
                        if (checked === true) next.add(column)
                        else next.delete(column)
                        return next
                      })
                    }
                  />
                ))}
              </fieldset>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {activeTags.length > 0 && (
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Text as="span" size="2" className="text-foreground-muted">
            Filtres actifs&nbsp;:
          </Text>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {activeTags.map((tag) => (
              <li key={tag.key}>
                <Tag size="sm" dismissible onDismiss={tag.remove}>
                  {tag.label}
                </Tag>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* ── Nombre de résultats (annoncé) et actions groupées ── */}
      <div className="mb-4 flex min-h-10 flex-wrap items-center justify-between gap-4">
        <p ref={resultsRef} tabIndex={-1} role="status" className="m-0 text-sm outline-none">
          {loading
            ? 'Chargement des demandes…'
            : filtered.length === 0
              ? 'Aucune demande ne correspond'
              : plural(filtered.length, 'demande')}
          {selected.size > 0 && ` · ${plural(selected.size, 'sélectionnée', 'sélectionnées')}`}
        </p>
        {selected.size > 0 && (
          <Button
            type="button"
            variant="secondary"
            size="sm"
            icon={<RiDeleteBinLineIcon />}
            className="text-destructive hover:bg-background-contrast"
            onClick={(event) => {
              triggerRef.current = event.currentTarget
              setPendingDelete(demandes.filter((d) => selected.has(d.id)))
            }}
          >
            Supprimer la sélection
          </Button>
        )}
      </div>

      {/* ── Tableau, squelette ou état vide ── */}
      {!loading && filtered.length === 0 ? (
        // Liste vide : un texte explicatif et l'action utile, pas un tableau vide
        <div className="border border-border p-8 text-center">
          <Text weight="bold">Aucune demande ne correspond à votre recherche.</Text>
          <Text className="text-foreground-muted">
            Modifiez les mots-clés ou retirez des filtres.
          </Text>
          <Button type="button" variant="secondary" onClick={resetAll}>
            Effacer la recherche et les filtres
          </Button>
        </div>
      ) : (
        <Table caption="Demandes d’aide" captionHidden aria-busy={loading || undefined}>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox
                  aria-label="Sélectionner toutes les demandes de la page"
                  size="sm"
                  checked={headerChecked}
                  disabled={loading || pageRows.length === 0}
                  onCheckedChange={(checked) => togglePage(checked === true)}
                />
              </TableHead>
              <TableHead>Référence</TableHead>
              <TableHead>Élève</TableHead>
              {columns.has('aide') && <TableHead>Aide</TableHead>}
              {columns.has('etablissement') && <TableHead>Établissement</TableHead>}
              {columns.has('depot') && <TableHead>Dépôt</TableHead>}
              {columns.has('instructeur') && <TableHead>Instruction par</TableHead>}
              <TableHead>Statut</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading
              ? // Chargement : Skeleton à la forme du contenu attendu
                Array.from({ length: 5 }, (_, index) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: lignes factices sans identité
                  <TableRow key={index} aria-hidden="true">
                    {Array.from({ length: columnCount }, (_, cell) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: cellules factices sans identité
                      <TableCell key={cell}>
                        <Skeleton className="h-5 w-full min-w-8" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              : pageRows.map((demande) => {
                  const etablissement = findEtablissement(demande.etablissement)
                  return (
                    <TableRow key={demande.id}>
                      <TableCell>
                        <Checkbox
                          aria-label={`Sélectionner la demande ${demande.reference}`}
                          size="sm"
                          checked={selected.has(demande.id)}
                          onCheckedChange={(checked) => toggleRow(demande.id, checked === true)}
                        />
                      </TableCell>
                      <TableHead scope="row" className="whitespace-nowrap">
                        {/* Détail riche et partageable : un lien vers la page de la demande */}
                        <Link href={to(`/gestion/demandes/${demande.id}`)}>
                          {demande.reference}
                        </Link>
                      </TableHead>
                      <TableCell>
                        {demande.eleve.prenom} {demande.eleve.nom}
                      </TableCell>
                      {columns.has('aide') && <TableCell>{aideLabel(demande.aide)}</TableCell>}
                      {columns.has('etablissement') && (
                        <TableCell>
                          {etablissement?.name}
                          <span className="block text-xs text-foreground-muted">
                            {etablissement?.commune}
                          </span>
                        </TableCell>
                      )}
                      {columns.has('depot') && (
                        <TableCell className="whitespace-nowrap">
                          <time dateTime={demande.depot}>{formatDate(demande.depot)}</time>
                        </TableCell>
                      )}
                      {columns.has('instructeur') && (
                        <TableCell className="whitespace-nowrap">
                          {instructeurName(demande)}
                        </TableCell>
                      )}
                      <TableCell className="whitespace-nowrap">
                        <StatutBadge statut={demande.statut} />
                      </TableCell>
                      <TableCell>
                        {/* Deux actions : boutons tertiaires à icône seule, aria-label + Tooltip */}
                        <div className="flex justify-end gap-2">
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                type="button"
                                variant="tertiary"
                                size="sm"
                                icon={<RiEyeLineIcon />}
                                aria-label={`Aperçu de la demande ${demande.reference}`}
                                onClick={(event) => {
                                  triggerRef.current = event.currentTarget
                                  setApercu({ id: demande.id, open: true })
                                }}
                              />
                            </TooltipTrigger>
                            <TooltipContent>Aperçu</TooltipContent>
                          </Tooltip>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                type="button"
                                variant="tertiary"
                                size="sm"
                                icon={<RiDeleteBinLineIcon />}
                                className="text-destructive"
                                aria-label={`Supprimer la demande ${demande.reference}`}
                                onClick={(event) => {
                                  triggerRef.current = event.currentTarget
                                  setPendingDelete([demande])
                                }}
                              />
                            </TooltipTrigger>
                            <TooltipContent>Supprimer</TooltipContent>
                          </Tooltip>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
          </TableBody>
        </Table>
      )}

      {/* ── Pagination : liens interceptés côté client ── */}
      {!loading && pageCount > 1 && (
        <Pagination className="mt-6">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href={to(`/gestion/demandes?page=${currentPage - 1}`)}
                disabled={currentPage === 1}
                onClick={goToPage(currentPage - 1)}
              />
            </PaginationItem>
            {pageList(currentPage, pageCount).map((item, index) =>
              item === 'ellipsis' ? (
                // biome-ignore lint/suspicious/noArrayIndexKey: les ellipses n'ont pas d'identité propre
                <PaginationItem key={`ellipsis-${index}`}>
                  <PaginationEllipsis />
                </PaginationItem>
              ) : (
                <PaginationItem key={item}>
                  <PaginationLink
                    href={to(`/gestion/demandes?page=${item}`)}
                    isActive={item === currentPage}
                    aria-label={`Page ${item}`}
                    onClick={goToPage(item)}
                  >
                    {item}
                  </PaginationLink>
                </PaginationItem>
              )
            )}
            <PaginationItem>
              <PaginationNext
                href={to(`/gestion/demandes?page=${currentPage + 1}`)}
                disabled={currentPage === pageCount}
                onClick={goToPage(currentPage + 1)}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}

      <DemandeApercuSheet
        demande={apercuDemande}
        open={apercu?.open ?? false}
        onOpenChange={(open) => setApercu((current) => (current ? { ...current, open } : null))}
        returnFocusTo={triggerRef.current}
      />

      {/* ── Confirmation d'une action destructive : Modal size="sm" ── */}
      <Modal open={pendingDelete !== null} onOpenChange={(open) => !open && setPendingDelete(null)}>
        <ModalContent
          size="sm"
          // La ligne supprimée n'existe plus : le focus revient sur le nombre de résultats
          // Ouverte par programme : rendre le focus au bouton d'origine, ou au nombre de
          // résultats si la ligne a été supprimée
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            if (deletedRef.current || !triggerRef.current?.isConnected) {
              deletedRef.current = false
              resultsRef.current?.focus()
            } else {
              triggerRef.current.focus()
            }
          }}
        >
          <ModalHeader>
            <ModalTitle>
              {pendingDelete?.length === 1
                ? `Supprimer la demande ${pendingDelete[0].reference} ?`
                : `Supprimer ${plural(pendingDelete?.length ?? 0, 'demande')} ?`}
            </ModalTitle>
            <ModalDescription>
              La demande et ses pièces jointes seront définitivement supprimées.
            </ModalDescription>
          </ModalHeader>
          <ModalFooter>
            <ModalClose asChild>
              <Button type="button" variant="secondary">
                Annuler
              </Button>
            </ModalClose>
            <Button type="button" variant="destructive" onClick={confirmDelete}>
              Supprimer
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </GestionLayout>
  )
}
