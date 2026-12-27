'use client'

import * as React from 'react'
import { cn } from '../../lib/utils'
import { Button } from './button'

/** Durée d'affichage de la confirmation, en millisecondes. */
const FEEDBACK_DURATION = 2000

type CopyState = 'idle' | 'copied' | 'failed'

function CopyIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="size-4"
      aria-hidden="true"
    >
      <path d="M7 6V3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-3v3c0 .552-.45 1-1.007 1H4.007A1.001 1.001 0 0 1 3 21l.003-14c0-.552.45-1 1.007-1H7ZM5.002 8 5 20h10V8H5.002ZM9 6h8v10h2V4H9v2Z" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="size-4"
      aria-hidden="true"
    >
      <path d="m10 15.17 9.192-9.191 1.414 1.414L10 17.999l-6.364-6.364 1.414-1.414L10 15.17Z" />
    </svg>
  )
}

/** Retire les lignes vides du début et de la fin, fréquentes avec un gabarit de chaîne. */
function trimBlankLines(code: string): string {
  return code.replace(/^(?:[ \t]*\r?\n)+/, '').replace(/\s+$/, '')
}

export interface CodeBlockProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Texte affiché et copié. Les lignes vides du début et de la fin sont retirées. */
  code: string
  /** Nom du fichier ou nature du bloc (« Terminal »), affiché au-dessus du code. */
  title?: string
  /**
   * Nom accessible du code quand aucun `title` n'est affiché.
   * @default 'Code'
   */
  label?: string
  /**
   * Affiche le bouton « Copier ».
   * @default true
   */
  copyable?: boolean
  /**
   * Rendu du code, pour y ajouter une coloration syntaxique. Le bouton copie toujours `code`.
   */
  children?: React.ReactNode
}

/**
 * Bloc de code sur plusieurs lignes, avec un bouton qui le copie et confirme la copie.
 *
 * Le code défile dans son cadre, à la souris comme au clavier. Une hauteur maximale
 * se donne au bloc (`className="max-h-80"`) : le titre et le bouton restent visibles.
 *
 * @example
 * ```tsx
 * <CodeBlock title="Terminal" code="pnpm add @dsfrkit/react" />
 * ```
 */
const CodeBlock = React.forwardRef<HTMLDivElement, CodeBlockProps>(
  ({ code, title, label = 'Code', copyable = true, children, className, ...props }, ref) => {
    const [state, setState] = React.useState<CopyState>('idle')
    const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
    const content = React.useRef<HTMLElement>(null)
    const text = trimBlankLines(code)
    const name = title ?? label

    React.useEffect(() => () => clearTimeout(timer.current), [])

    const copy = async () => {
      let next: CopyState = 'copied'
      try {
        await navigator.clipboard.writeText(text)
      } catch {
        // Presse-papiers refusé ou absent (page sans HTTPS) : le code est sélectionné,
        // il ne reste qu'à le copier au clavier.
        next = 'failed'
        if (content.current) window.getSelection()?.selectAllChildren(content.current)
      }
      setState(next)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setState('idle'), FEEDBACK_DURATION)
    }

    const button = copyable ? (
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="shrink-0"
        icon={state === 'copied' ? <CheckIcon /> : <CopyIcon />}
        onClick={copy}
      >
        {/* Sans bandeau, le bouton prend sur la largeur du code : l'icône suffit sur petit écran. */}
        <span className={cn(!title && 'sr-only sm:not-sr-only')}>
          {state === 'copied' ? 'Copié' : 'Copier'}
        </span>
        <span className="sr-only">{` : ${name}`}</span>
      </Button>
    ) : null

    return (
      <div
        ref={ref}
        className={cn(
          'flex min-w-0 border border-border bg-background-alt text-foreground',
          title && 'flex-col',
          className
        )}
        {...props}
      >
        {title ? (
          <div className="flex min-h-10 shrink-0 items-center justify-between gap-4 border-b border-border py-1 pl-4 pr-1">
            <span className="min-w-0 truncate text-sm text-foreground-muted">{title}</span>
            {button}
          </div>
        ) : null}
        {/* biome-ignore lint/a11y/useSemanticElements: un `fieldset` regroupe des champs, pas du code */}
        <div
          role="group"
          aria-label={name}
          // biome-ignore lint/a11y/noNoninteractiveTabindex: un bloc qui défile doit être atteignable au clavier
          tabIndex={0}
          className={cn(
            'min-h-0 min-w-0 flex-1 overflow-auto px-4 py-3',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring'
          )}
        >
          <pre className="m-0 font-mono text-sm leading-6">
            <code ref={content}>{children ?? text}</code>
          </pre>
        </div>
        {title || !button ? null : <div className="shrink-0 py-2 pr-1">{button}</div>}
        {copyable ? (
          <span className="sr-only" role="status">
            {state === 'copied' && 'Code copié dans le presse-papiers'}
            {state === 'failed' && 'Copie impossible, le code est sélectionné'}
          </span>
        ) : null}
      </div>
    )
  }
)
CodeBlock.displayName = 'CodeBlock'

export { CodeBlock }
