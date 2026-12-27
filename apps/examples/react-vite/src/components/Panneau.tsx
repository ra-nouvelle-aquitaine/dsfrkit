import { Card, Heading } from '@dsfrkit/react'
import { type ReactNode, useId } from 'react'
import { cn } from '../lib/utils'

/** Bloc titré d'un tableau de bord : surface relevée, titre de section et outils à droite. */
export function Panneau({
  title,
  description,
  tools,
  children,
  className,
}: {
  title: string
  description?: ReactNode
  /** Réglage ou lien propre au bloc, aligné à droite du titre. */
  tools?: ReactNode
  children: ReactNode
  className?: string
}) {
  const id = useId()
  return (
    <Card className={cn('min-w-0 bg-[var(--background-raised-grey)]', className)}>
      <section aria-labelledby={id} className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3 px-4 sm:px-5 pb-4 pt-5">
          <div className="min-w-0">
            <Heading as="h2" size="1" id={id} className="mb-0">
              {title}
            </Heading>
            {description && (
              <p className="m-0 mt-1 text-sm leading-6 text-foreground-muted">{description}</p>
            )}
          </div>
          {tools}
        </div>
        {children}
      </section>
    </Card>
  )
}
