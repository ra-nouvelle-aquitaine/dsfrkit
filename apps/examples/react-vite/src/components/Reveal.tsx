import { type ReactNode, useEffect, useRef, useState } from 'react'
import { cn } from '../lib/utils'

/**
 * Fait apparaître son contenu (fondu et légère montée) quand il entre à l'écran.
 * L'animation est entièrement en CSS (index.css) et coupée par
 * `prefers-reduced-motion` : sans elle, le contenu est simplement affiché.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  /** Décalage en millisecondes, pour enchaîner les éléments d'une même rangée. */
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-reveal={visible ? 'visible' : 'hidden'}
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
      className={cn(className)}
    >
      {children}
    </div>
  )
}
