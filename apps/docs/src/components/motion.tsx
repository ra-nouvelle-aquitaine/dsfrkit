import { usePrefersReducedMotion } from '@dsfrkit/react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'

/** Décalage entre deux éléments d'un même groupe, et plafond du décalage cumulé. */
const STAGGER_MS = 60
const STAGGER_MAX_MS = 300

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Apparition au défilement, une seule fois.
 *
 * Les éléments `[data-reveal]` sont visibles par défaut : c'est le script qui
 * les masque (`data-reveal="pending"`) juste avant le premier rendu, puis les
 * révèle quand ils entrent dans la fenêtre. Sans JavaScript, sans
 * IntersectionObserver ou avec « réduire les animations », rien n'est masqué.
 * Les enfants `[data-reveal-item]` d'un groupe arrivent en cascade.
 */
export function useScrollReveal() {
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return

    const groups = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          el.dataset.reveal = 'shown'
          for (const item of el.querySelectorAll<HTMLElement>('[data-reveal-item]')) {
            item.dataset.revealItem = 'shown'
            // Le décalage ne sert qu'à l'entrée : il ne doit pas retarder les survols.
            item.addEventListener(
              'transitionend',
              () => {
                item.style.transitionDelay = ''
              },
              { once: true }
            )
          }
          observer.unobserve(el)
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 }
    )

    for (const group of groups) {
      group.dataset.reveal = 'pending'
      const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]')
      items.forEach((item, index) => {
        item.dataset.revealItem = 'pending'
        item.style.transitionDelay = `${Math.min(index * STAGGER_MS, STAGGER_MAX_MS)}ms`
      })
      observer.observe(group)
    }

    return () => observer.disconnect()
  }, [])
}

/**
 * Nombre qui monte jusqu'à sa valeur quand il devient visible (400 ms,
 * décélération). Le nombre final est toujours lu par les technologies
 * d'assistance ; seul l'affichage animé leur est masqué.
 */
export function CountUp({ value, duration = 400 }: { value: number; duration?: number }) {
  const reduce = usePrefersReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(value)

  useEffect(() => {
    const el = ref.current
    if (reduce || !el || !('IntersectionObserver' in window)) {
      setShown(value)
      return
    }
    setShown(0)
    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1)
          // Décélération marquée (easeOutCubic) : le chiffre se pose sans traîner.
          setShown(Math.round(value * (1 - (1 - t) ** 3)))
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.6 }
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value, duration, reduce])

  return (
    <>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {shown.toLocaleString('fr-FR')}
      </span>
      <span className="sr-only">{value.toLocaleString('fr-FR')}</span>
    </>
  )
}
