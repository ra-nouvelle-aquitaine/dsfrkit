import { Link, type LinkProps } from '@dsfrkit/react'
import type * as React from 'react'

export interface IconLinkProps extends LinkProps {
  /** Icône décorative, placée avant le texte (masquée aux lecteurs d'écran). */
  icon?: React.ReactElement
  /** Icône placée après le texte (une flèche, par exemple), qui avance au survol. */
  iconEnd?: React.ReactElement
}

/**
 * Lien DSFRKit accompagné d'une petite icône Remix, alignée sur le texte.
 * Link n'a pas de prop `icon` : l'icône est posée ici, `aria-hidden`, le nom
 * accessible reste le texte du lien.
 */
export function IconLink({ icon, iconEnd, children, className, ...props }: IconLinkProps) {
  return (
    <Link
      className={['icon-link inline-flex items-center gap-1.5', className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {icon && (
        <span
          aria-hidden="true"
          className="icon-link-start inline-flex shrink-0 [&>svg]:h-4 [&>svg]:w-4"
        >
          {icon}
        </span>
      )}
      <span>{children}</span>
      {iconEnd && (
        <span
          aria-hidden="true"
          className="icon-link-end inline-flex shrink-0 [&>svg]:h-4 [&>svg]:w-4"
        >
          {iconEnd}
        </span>
      )}
    </Link>
  )
}
