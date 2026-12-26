'use client'

import * as React from 'react'
import { RouterAnchor } from '../../lib/router-anchor'
import { keepEntryVisible, useCurrentSection } from '../../lib/use-current-section'
import { cn } from '../../lib/utils'

export interface SummaryItem {
  /** Intitulé du lien, en général le titre de la section visée. */
  label: React.ReactNode
  /** Ancre de la section (`#identifiant`) ou adresse d'une page. */
  href: string
  /** Sous-sections, numérotées à la suite du parent (1.1, 1.2…). */
  items?: SummaryItem[]
}

export interface SummaryProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** Entrées du sommaire, sur un ou plusieurs niveaux. */
  items: SummaryItem[]
  /** Titre du sommaire. @default 'Sommaire' */
  title?: React.ReactNode
  /** Niveau du titre, à adapter à la hiérarchie de la page. @default 'h2' */
  titleAs?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'
  /**
   * Suit la lecture : la section en cours est mise en évidence au défilement
   * (`aria-current="location"`) et un filet se remplit jusqu'à elle. @default false
   */
  trackSection?: boolean
  /**
   * `href` de l'entrée en cours, quand c'est l'application qui la connaît (route, étape).
   * Remplace le suivi automatique de `trackSection`.
   */
  currentHref?: string
}

/** Ancres du sommaire dans l'ordre de lecture, sous-sections comprises. */
function flattenHrefs(items: SummaryItem[]): string[] {
  return items.flatMap((item) => [item.href, ...flattenHrefs(item.items ?? [])])
}

/** Repère de lecture : ordre des ancres et rang de la section en cours. */
interface Progress {
  hrefs: string[]
  current: number
}

interface SummaryRowProps {
  href: string
  depth: number
  progress: Progress
  children: React.ReactNode
}

/**
 * Ligne d'un sommaire suivi. Elle reprend toute la largeur, quel que soit son niveau,
 * pour que les filets s'enchaînent en une seule ligne.
 */
function SummaryRow({ href, depth, progress, children }: SummaryRowProps) {
  const index = progress.hrefs.indexOf(href)
  const isCurrent = index === progress.current

  return (
    <div
      data-state={isCurrent ? 'current' : index < progress.current ? 'read' : 'unread'}
      style={{
        marginInlineStart: `${-1.5 * depth}rem`,
        paddingInlineStart: `${1.5 * depth + 0.75}rem`,
      }}
      className={cn(
        'relative py-2 pe-2 transition-colors motion-reduce:transition-none',
        "before:absolute before:inset-y-0 before:start-0 before:w-[3px] before:content-['']",
        'before:transition-colors motion-reduce:before:transition-none',
        index <= progress.current
          ? 'before:bg-[var(--border-action-high-blue-france)]'
          : 'before:bg-[var(--border-default-grey)]',
        isCurrent && 'bg-[var(--background-open-blue-france)]'
      )}
    >
      {children}
    </div>
  )
}

interface SummaryListProps {
  items: SummaryItem[]
  prefix: string
  depth: number
  /** Absent : sommaire sans repère de lecture. */
  progress?: Progress
}

function SummaryList({ items, prefix, depth, progress }: SummaryListProps) {
  return (
    <ol className={cn('m-0 list-none ps-6', (!progress || depth === 1) && 'my-2')}>
      {items.map((item, index) => {
        const number = `${prefix}${index + 1}.`
        const isCurrent = progress !== undefined && progress.hrefs[progress.current] === item.href
        const link = (
          <RouterAnchor
            href={item.href}
            aria-current={isCurrent ? 'location' : undefined}
            className={cn(
              'relative inline text-xs leading-5 text-[var(--text-action-high-grey)] no-underline underline-offset-2',
              'hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
              isCurrent && 'font-bold text-[var(--text-action-high-blue-france)]'
            )}
          >
            {/*
             * Numéro suspendu dans le retrait de la liste, comme le `::before`
             * du DSFR. La liste ordonnée porte déjà la position pour les
             * technologies d'assistance : le numéro visuel leur est masqué.
             */}
            <span aria-hidden="true" className="absolute right-full whitespace-nowrap font-bold">
              {number}
              {'\u00a0\u00a0'}
            </span>
            {item.label}
          </RouterAnchor>
        )

        return (
          <li key={`${number}${item.href}`} className={progress ? undefined : 'py-2'}>
            {progress ? (
              <SummaryRow href={item.href} depth={depth} progress={progress}>
                {link}
              </SummaryRow>
            ) : (
              link
            )}
            {item.items && item.items.length > 0 && (
              <SummaryList
                items={item.items}
                prefix={number}
                depth={depth + 1}
                progress={progress}
              />
            )}
          </li>
        )
      })}
    </ol>
  )
}

/**
 * Composant Summary (Sommaire) DSFR — `fr-summary`
 * Conforme : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/sommaire
 *
 * Liste numérotée des sections d'une page longue, placée en haut du contenu.
 * Fond `--background-contrast-grey`, texte 12px, titre en capitales, sous-sections
 * numérotées à la suite de leur parent (1., 1.1., 1.2.). Les liens pointent vers les
 * ancres des titres de la page ; une adresse interne (`/…`) passe par le routeur.
 *
 * `trackSection` ajoute un repère de lecture, hors DSFR : utile quand le sommaire reste
 * visible à côté du contenu (`sticky`). S'il défile de lui-même (`overflow-y-auto`),
 * l'entrée en cours y reste visible.
 *
 * @example
 * ```tsx
 * <Summary
 *   items={[
 *     { label: 'Conditions', href: '#conditions' },
 *     {
 *       label: 'Démarche',
 *       href: '#demarche',
 *       items: [
 *         { label: 'Documents à fournir', href: '#documents' },
 *         { label: 'Délais', href: '#delais' },
 *       ],
 *     },
 *     { label: 'Recours', href: '#recours' },
 *   ]}
 * />
 * ```
 *
 * @example Sommaire qui suit la lecture
 * ```tsx
 * <div className="lg:sticky lg:top-6">
 *   <Summary items={items} trackSection />
 * </div>
 * ```
 */
const Summary = React.forwardRef<HTMLElement, SummaryProps>(
  (
    {
      className,
      items,
      title = 'Sommaire',
      titleAs: Title = 'h2',
      trackSection = false,
      currentHref,
      ...props
    },
    ref
  ) => {
    const titleId = `${React.useId()}-summary-title`
    const hrefs = flattenHrefs(items)
    const isControlled = currentHref !== undefined
    const trackedHref = useCurrentSection(hrefs, trackSection && !isControlled)
    const activeHref = currentHref ?? trackedHref
    const progress =
      trackSection || isControlled ? { hrefs, current: hrefs.indexOf(activeHref ?? '') } : undefined

    const navRef = React.useRef<HTMLElement>(null)
    React.useImperativeHandle(ref, () => navRef.current as HTMLElement, [])
    React.useEffect(() => {
      if (navRef.current && activeHref) keepEntryVisible(navRef.current, activeHref)
    }, [activeHref])

    return (
      <nav
        ref={navRef}
        aria-labelledby={titleId}
        className={cn(
          'bg-[var(--background-contrast-grey)] p-6 text-xs leading-5 md:p-8',
          className
        )}
        {...props}
      >
        <Title
          id={titleId}
          className="m-0 mb-2 ps-2 text-xs font-bold uppercase leading-5 text-foreground-title"
        >
          {title}
        </Title>
        <SummaryList items={items} prefix="" depth={1} progress={progress} />
      </nav>
    )
  }
)
Summary.displayName = 'Summary'

export { Summary }
