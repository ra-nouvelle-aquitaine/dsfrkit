import { Badge } from '@dsfrkit/react'
import { type Statut, statuts } from '../lib/demandes'

/** Statut d'une demande : non cliquable, donc un `Badge` (un `Tag` servirait de filtre). */
export function StatutBadge({ statut, size = 'sm' }: { statut: Statut; size?: 'sm' | 'md' }) {
  const { label, variant } = statuts[statut]
  return (
    <Badge variant={variant} size={size}>
      {label}
    </Badge>
  )
}
