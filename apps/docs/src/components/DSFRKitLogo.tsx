import { cn } from '@dsfrkit/react'
import type * as React from 'react'
import { useId } from 'react'

export interface DSFRKitLogoProps extends React.SVGProps<SVGSVGElement> {
  iconOnly?: boolean
  /**
   * Joue l'animation d'entrée (le D glisse, les chevrons se tracent, le point
   * se pose) et active la micro-animation au survol du bloc-marque parent
   * (`.brand`). Coupée par « réduire les animations » (voir index.css).
   */
  animated?: boolean
}

/**
 * Logo neutre de DSFRKit (sans Marianne), décoratif : le nom « DSFRKit » est
 * porté par le texte voisin. Les couleurs viennent des variables du DSFR et
 * suivent donc le thème clair ou sombre.
 */
export function DSFRKitLogo({
  iconOnly = true,
  animated = false,
  className,
  ...props
}: DSFRKitLogoProps) {
  // Identifiant unique : le logo figure plusieurs fois dans la page.
  const maskId = `dsfrkit-d-mask-${useId().replace(/:/g, '')}`

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={iconOnly ? '0 0 200 200' : '0 0 800 200'}
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn('h-auto', animated && 'logo-anim', className)}
      {...props}
    >
      <rect
        x="10"
        y="10"
        width="180"
        height="180"
        rx="48"
        className="fill-[var(--background-alt-blue-france)]"
      />
      <mask id={maskId}>
        <rect width="200" height="200" fill="white" />
        <circle cx="60" cy="100" r="12" fill="black" />
        <path d="M60 75H95C115 75 115 125 95 125H60Z" fill="black" />
      </mask>
      <path
        d="M60 45V155C60 155 120 155 140 120C155 90 140 45 60 45Z"
        className="logo-d fill-[var(--artwork-major-blue-france)]"
        mask={`url(#${maskId})`}
      />
      <path
        d="M95 100L145 45M95 100L145 155"
        className="logo-k stroke-foreground-title"
        pathLength={1}
        strokeWidth="24"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="145"
        cy="100"
        r="16"
        className="logo-dot fill-[var(--artwork-minor-red-marianne)]"
      />

      {!iconOnly && (
        <text
          x="220"
          y="145"
          className="fill-foreground-title font-marianne text-[110px] font-bold"
          style={{ letterSpacing: '-2px' }}
        >
          DSFR
          <tspan className="fill-[var(--artwork-major-blue-france)]">Kit</tspan>
        </text>
      )}
    </svg>
  )
}
