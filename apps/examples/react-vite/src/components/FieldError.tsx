import { RiErrorWarningFillIcon } from '@dsfrkit/icons'
import type { ReactNode } from 'react'

/**
 * Message d'erreur d'un groupe de radios ou d'un `Select`, qui n'ont pas de prop
 * `error`. Pour `Input`, `Textarea`, `Checkbox`, `DatePicker`, `Autocomplete` et
 * `Upload`, utiliser leur prop `error` : jamais ce composant ni un `<p>` à côté.
 */
export function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="m-0 mt-2 flex items-start gap-1 text-xs leading-5 text-error">
      <RiErrorWarningFillIcon aria-hidden className="mt-0.5 size-4 shrink-0" />
      <span>{children}</span>
    </p>
  )
}
