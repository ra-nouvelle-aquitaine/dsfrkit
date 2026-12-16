import * as TabsPrimitive from '@radix-ui/react-tabs'
import * as React from 'react'
import { cn } from '../../lib/utils'

/**
 * Composant Tabs DSFR
 * Utilise Radix UI Tabs pour l'accessibilité
 * Conforme au design system : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/onglet
 *
 * Les onglets DSFR ont une bordure inférieure (horizontal) ou latérale (vertical) et un style spécifique pour l'onglet actif.
 * Radix UI place `data-orientation="horizontal|vertical"` sur chaque élément – les classes Tailwind
 * `data-[orientation=*]:` permettent d'adapter le layout sans JS supplémentaire.
 */

const Tabs = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root>
>(({ className, ...props }, ref) => (
  // `min-w-0` autorise la racine à se réduire dans un parent flex : sans lui,
  // la largeur minimale des onglets se propage vers le haut et provoque un
  // débordement horizontal en mobile, malgré le défilement de la liste.
  <TabsPrimitive.Root ref={ref} className={cn('min-w-0', className)} {...props} />
))
Tabs.displayName = TabsPrimitive.Root.displayName

/**
 * Marge (px) laissée entre l'onglet ramené dans la vue et le bord de la liste,
 * reprise de `FOCALIZE_OFFSET` du JavaScript DSFR (`fr-tabs__list`).
 */
const FOCALIZE_OFFSET = 16
/** Défilement (px) en deçà duquel l'ombre de bord est masquée (`SCROLL_OFFSET` DSFR). */
const SCROLL_OFFSET = 16

/**
 * Fait défiler la liste (et elle seule, jamais la page) pour que `tab` soit
 * entièrement visible, avec la marge DSFR. Équivalent de `TabsList.focalize`
 * du DSFR ; `scrollIntoView` est écarté car il ferait aussi défiler la page
 * verticalement au montage.
 */
function focalize(list: HTMLElement, tab: HTMLElement, behavior: ScrollBehavior) {
  const listRect = list.getBoundingClientRect()
  const tabRect = tab.getBoundingClientRect()
  let delta = 0
  if (tabRect.left < listRect.left) delta = tabRect.left - listRect.left - FOCALIZE_OFFSET
  else if (tabRect.right > listRect.right) delta = tabRect.right - listRect.right + FOCALIZE_OFFSET
  if (delta === 0) return
  const left = list.scrollLeft + delta
  if (typeof list.scrollTo === 'function') list.scrollTo({ left, behavior })
  else list.scrollLeft = left
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Liste des onglets.
 *
 * En horizontal, la liste défile quand les onglets dépassent (comme `fr-tabs__list`) :
 * - l'onglet actif est ramené dans la vue au montage et à chaque changement
 *   d'onglet (contrôlé ou non), l'onglet focalisé au clavier aussi ;
 * - une ombre apparaît du côté où il reste des onglets masqués
 *   (`data-overflow-start` / `data-overflow-end`, équivalent de `fr-tabs__shadow--left/right`).
 *
 * La liste ne peint aucun fond : elle prend celui de son conteneur.
 */
const TabsList = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, onFocus, ...props }, forwardedRef) => {
  const listRef = React.useRef<HTMLDivElement | null>(null)
  const [overflow, setOverflow] = React.useState({ start: false, end: false })

  const setRefs = React.useCallback(
    (node: HTMLDivElement | null) => {
      listRef.current = node
      if (typeof forwardedRef === 'function') forwardedRef(node)
      else if (forwardedRef) forwardedRef.current = node
    },
    [forwardedRef]
  )

  // Ombres de bord : recalculées au défilement, au redimensionnement de la liste
  // ou d'un onglet (chargement des polices, libellé modifié), à l'ajout ou au
  // retrait d'un onglet et une fois les polices chargées.
  React.useEffect(() => {
    const list = listRef.current
    if (!list) return
    let active = true
    const update = () => {
      if (!active) return
      const max = list.scrollWidth - list.clientWidth
      const scrolled = Math.abs(list.scrollLeft)
      const isRtl = getComputedStyle(list).direction === 'rtl'
      const before = max > SCROLL_OFFSET && scrolled > SCROLL_OFFSET
      const after = max > SCROLL_OFFSET && scrolled < max - SCROLL_OFFSET
      const next = isRtl ? { start: after, end: before } : { start: before, end: after }
      setOverflow((prev) => (prev.start === next.start && prev.end === next.end ? prev : next))
    }
    update()
    list.addEventListener('scroll', update, { passive: true })

    const resizeObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(update) : null
    const observeChildren = () => {
      if (!resizeObserver) return
      // Observer deux fois le même élément est sans effet ; un onglet retiré du
      // DOM ne déclenche plus rien et sera libéré au `disconnect`.
      for (const child of Array.from(list.children)) resizeObserver.observe(child)
    }
    resizeObserver?.observe(list)
    observeChildren()

    const mutationObserver =
      typeof MutationObserver === 'function'
        ? new MutationObserver(() => {
            observeChildren()
            update()
          })
        : null
    mutationObserver?.observe(list, { childList: true })

    // Les polices web changent la largeur des onglets après le premier rendu.
    // `document.fonts` est absent côté serveur et dans jsdom.
    if (typeof document !== 'undefined') document.fonts?.ready?.then(update, () => {})

    return () => {
      active = false
      list.removeEventListener('scroll', update)
      resizeObserver?.disconnect()
      mutationObserver?.disconnect()
    }
  }, [])

  // Onglet actif ramené dans la vue : au montage (sans animation), une fois les
  // polices chargées, à l'ajout ou au retrait d'un onglet, puis à chaque
  // changement d'onglet. L'observation du DOM couvre les modes contrôlé et non contrôlé.
  React.useEffect(() => {
    const list = listRef.current
    if (!list || list.getAttribute('data-orientation') === 'vertical') return
    let mounted = true
    const active = () => list.querySelector<HTMLElement>('[role="tab"][data-state="active"]')
    const focalizeActive = () => {
      const tab = mounted ? active() : null
      if (tab) focalize(list, tab, 'auto')
    }
    focalizeActive()
    if (typeof document !== 'undefined') document.fonts?.ready?.then(focalizeActive, () => {})
    if (typeof MutationObserver !== 'function') {
      return () => {
        mounted = false
      }
    }
    const observer = new MutationObserver((records) => {
      const selected = records.some(
        (r) =>
          r.type === 'attributes' &&
          (r.target as HTMLElement).getAttribute?.('data-state') === 'active'
      )
      if (selected) {
        const tab = active()
        if (tab) focalize(list, tab, prefersReducedMotion() ? 'auto' : 'smooth')
      } else if (records.some((r) => r.type === 'childList' && r.target === list)) {
        focalizeActive()
      }
    })
    observer.observe(list, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['data-state'],
    })
    return () => {
      mounted = false
      observer.disconnect()
    }
  }, [])

  const handleFocus = (event: React.FocusEvent<HTMLDivElement>) => {
    onFocus?.(event)
    const list = listRef.current
    const target = event.target as HTMLElement
    // Navigation au clavier (flèches, Début, Fin) : l'onglet focalisé reste visible,
    // y compris en activation manuelle où le focus précède la sélection. Aucun
    // gestionnaire de touches ici : celui de Radix (RovingFocusGroup) ignore déjà
    // les combinaisons avec Alt, Ctrl, Meta et Maj, comme le correctif DSFR 1.15.4 (#1545).
    if (list && target !== list && list.getAttribute('data-orientation') !== 'vertical') {
      focalize(list, target, prefersReducedMotion() ? 'auto' : 'smooth')
    }
  }

  return (
    <TabsPrimitive.List
      ref={setRefs}
      onFocus={handleFocus}
      data-overflow-start={overflow.start ? '' : undefined}
      data-overflow-end={overflow.end ? '' : undefined}
      className={cn(
        'flex gap-1 p-0',
        // ── Horizontal (défaut) ──────────────────────────────────────────────
        'data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:flex-nowrap data-[orientation=horizontal]:items-end data-[orientation=horizontal]:justify-start',
        'data-[orientation=horizontal]:w-full data-[orientation=horizontal]:overflow-x-auto data-[orientation=horizontal]:overscroll-x-contain',
        'data-[orientation=horizontal]:px-3',
        'data-[orientation=horizontal]:shadow-[inset_0_-1px_0_0_var(--border-default-grey)]',
        // Ombres de bord (fr-tabs__shadow) : pseudo-éléments collants aux deux
        // extrémités de la zone défilante, décalés de `px-3` pour coller aux bords
        // visibles (le collage respecte le padding). Leur marge négative compense leur
        // largeur et l'espacement `gap-1`, ils n'occupent donc aucune place.
        'data-[orientation=horizontal]:before:sticky data-[orientation=horizontal]:before:-left-3 data-[orientation=horizontal]:before:z-[2]',
        'data-[orientation=horizontal]:before:w-6 data-[orientation=horizontal]:before:-mr-7 data-[orientation=horizontal]:before:shrink-0 data-[orientation=horizontal]:before:self-stretch',
        'data-[orientation=horizontal]:after:sticky data-[orientation=horizontal]:after:-right-3 data-[orientation=horizontal]:after:z-[2]',
        'data-[orientation=horizontal]:after:w-6 data-[orientation=horizontal]:after:-ml-7 data-[orientation=horizontal]:after:shrink-0 data-[orientation=horizontal]:after:self-stretch',
        'data-[orientation=horizontal]:before:pointer-events-none data-[orientation=horizontal]:after:pointer-events-none data-[orientation=horizontal]:before:opacity-0 data-[orientation=horizontal]:after:opacity-0',
        'data-[orientation=horizontal]:before:transition-opacity data-[orientation=horizontal]:after:transition-opacity motion-reduce:before:transition-none motion-reduce:after:transition-none',
        'data-[orientation=horizontal]:before:bg-[linear-gradient(to_right,rgb(22_22_22/0.32),transparent)] data-[orientation=horizontal]:after:bg-[linear-gradient(to_left,rgb(22_22_22/0.32),transparent)]',
        // Thème sombre : ombre plus dense, comme `:root[data-fr-theme=dark] .fr-tabs__shadow`.
        '[:is(.dark,[data-theme=dark],[data-fr-theme=dark])_&]:before:bg-[linear-gradient(to_right,rgb(0_0_0/0.85),transparent)] [:is(.dark,[data-theme=dark],[data-fr-theme=dark])_&]:after:bg-[linear-gradient(to_left,rgb(0_0_0/0.85),transparent)]',
        'data-[overflow-start]:before:opacity-100 data-[overflow-end]:after:opacity-100',
        // ── Vertical ────────────────────────────────────────────────────────
        'data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-[orientation=vertical]:justify-start',
        'data-[orientation=vertical]:py-4 data-[orientation=vertical]:border-r data-[orientation=vertical]:border-[var(--border-default-grey)]',
        // Scrollbar fine et discrète, en complément des ombres de bord.
        '[scrollbar-width:thin] [scrollbar-color:var(--border-default-grey)_transparent]',
        '[&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:bg-transparent',
        '[&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[var(--border-default-grey)]',
        className
      )}
      {...props}
    />
  )
})
TabsList.displayName = TabsPrimitive.List.displayName

const TabsTrigger = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      // ── Base commune ────────────────────────────────────────────────────
      'inline-flex shrink-0 items-center whitespace-nowrap px-4 py-2 text-base font-bold transition-colors motion-reduce:transition-none',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:z-10',
      'disabled:pointer-events-none disabled:opacity-50',

      // ── Horizontal ──────────────────────────────────────────────────────
      'data-[orientation=horizontal]:min-h-10 data-[orientation=horizontal]:justify-center',
      'data-[orientation=horizontal]:border-x data-[orientation=horizontal]:border-t-2 data-[orientation=horizontal]:border-b-0 data-[orientation=horizontal]:border-transparent',
      'data-[orientation=horizontal]:bg-[var(--background-action-low-blue-france)]',
      'data-[orientation=horizontal]:text-[var(--text-action-high-grey)]',
      'data-[orientation=horizontal]:hover:bg-[var(--background-action-low-blue-france-hover)]',
      // Actif horizontal
      'data-[orientation=horizontal]:data-[state=active]:bg-background',
      'data-[orientation=horizontal]:data-[state=active]:text-[var(--text-active-blue-france)]',
      'data-[orientation=horizontal]:data-[state=active]:border-x-[var(--border-default-grey)]',
      'data-[orientation=horizontal]:data-[state=active]:border-t-[var(--border-active-blue-france)]',
      // Le shadow de bg-background masque la bordure de TabsList
      'data-[orientation=horizontal]:data-[state=active]:shadow-[0_1px_0_0_var(--background-default-grey)]',

      // ── Vertical ────────────────────────────────────────────────────────
      'data-[orientation=vertical]:justify-start data-[orientation=vertical]:min-h-[44px]',
      'data-[orientation=vertical]:border-y data-[orientation=vertical]:border-l-2 data-[orientation=vertical]:border-r-0 data-[orientation=vertical]:border-transparent',
      'data-[orientation=vertical]:bg-[var(--background-action-low-blue-france)]',
      'data-[orientation=vertical]:text-[var(--text-action-high-grey)]',
      'data-[orientation=vertical]:hover:bg-[var(--background-action-low-blue-france-hover)]',
      // Actif vertical
      'data-[orientation=vertical]:data-[state=active]:-mr-[1px]',
      'data-[orientation=vertical]:data-[state=active]:bg-background',
      'data-[orientation=vertical]:data-[state=active]:text-[var(--text-active-blue-france)]',
      'data-[orientation=vertical]:data-[state=active]:border-y-[var(--border-default-grey)]',
      'data-[orientation=vertical]:data-[state=active]:border-l-[var(--border-active-blue-france)]',
      'data-[orientation=vertical]:data-[state=active]:shadow-[1px_0_0_0_var(--background-default-grey)]',

      className
    )}
    {...props}
  />
))
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName

const TabsContent = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
      'border-x border-b border-border p-4',
      // Fond du panneau = fond de l'onglet actif (comme `.fr-tabs::before` du DSFR) :
      // posés sur un fond alternatif, onglet actif et panneau forment un bloc continu.
      'bg-background',
      'data-[orientation=vertical]:border data-[orientation=vertical]:border-l-0 data-[orientation=vertical]:border-[var(--border-default-grey)]',
      className
    )}
    {...props}
  />
))
TabsContent.displayName = TabsPrimitive.Content.displayName

export { Tabs, TabsContent, TabsList, TabsTrigger }
