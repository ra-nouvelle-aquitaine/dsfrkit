import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@dsfrkit/react'
import { Fragment } from 'react'

export type Crumb = { label: string; href?: string }

/** Fil d'Ariane, du plus général au plus précis ; le dernier élément est la page courante. */
export function PageBreadcrumb({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <Breadcrumb className={className}>
      <BreadcrumbList>
        {items.map((crumb, index) => {
          const isLast = index === items.length - 1
          // BreadcrumbSeparator est un <li> : frère de l'élément, jamais à l'intérieur
          return (
            <Fragment key={crumb.label}>
              <BreadcrumbItem>
                {isLast || !crumb.href ? (
                  <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href={crumb.href}>{crumb.label}</BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {!isLast && <BreadcrumbSeparator />}
            </Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
