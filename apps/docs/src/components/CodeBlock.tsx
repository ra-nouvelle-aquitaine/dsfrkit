import { RiCheckLineIcon, RiFileCopyLineIcon } from '@dsfrkit/icons'
import { Box, Button, cn, Text, useThemeOptional } from '@dsfrkit/react'
import { Highlight, type Language, type PrismTheme, themes } from 'prism-react-renderer'
import { useEffect, useRef, useState } from 'react'

/**
 * Thèmes de coloration choisis pour leur contraste sur les fonds du DSFR :
 * `vsLight` sur le gris clair (couleurs au-dessus de 4,5:1, contrairement à
 * `github` dont les commentaires sont trop pâles) et `vsDark` sur le gris foncé.
 * Le fond du thème est ignoré : le bloc garde le fond sémantique du site.
 */
const codeThemes: Record<'light' | 'dark', PrismTheme> = {
  light: themes.vsLight,
  dark: themes.vsDark,
}

/**
 * Le texte « brut » (prose d'un AGENTS.md, arguments d'une commande) garde la
 * couleur de texte du DSFR au lieu de la teinte du thème de coloration.
 */
function tokenProps<T extends { style?: React.CSSProperties }>(props: T, types: string[]): T {
  if (types.every((type) => type === 'plain')) {
    const { style: _style, ...rest } = props
    return rest as T
  }
  return props
}

export interface CodeBlockProps {
  code: string
  language?: Language
  /** Nom du fichier ou nature du bloc, affiché au-dessus du code. */
  title?: string
  className?: string
  /**
   * Lignes mises en évidence (numérotées à partir de 1), avec l'étiquette
   * affichée en bout de ligne, par exemple `{ 2: 'modifié' }`.
   */
  highlight?: Record<number, string>
}

export function CodeBlock({ code, language = 'tsx', title, className, highlight }: CodeBlockProps) {
  // useThemeOptional : ce bloc sert aussi dans les pages MDX de Storybook, sans ThemeProvider.
  const { resolvedTheme } = useThemeOptional()
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      // Presse-papiers indisponible (contexte non sécurisé) : rien à faire.
    }
  }

  return (
    <Box
      className={cn('my-4 flex min-w-0 flex-col border border-border bg-background-alt', className)}
    >
      <Box className="flex items-center justify-between gap-4 border-b border-border px-4 py-1">
        <Text as="span" size="2" className="min-w-0 truncate font-mono text-foreground-muted">
          {title ?? language}
        </Text>
        <Button
          type="button"
          variant="tertiary"
          size="sm"
          onClick={copy}
          icon={copied ? <RiCheckLineIcon className="icon-pop" /> : <RiFileCopyLineIcon />}
          className="shrink-0 border-0 shadow-none"
        >
          {copied ? 'Copié' : 'Copier'}
          <span className="sr-only">{title ? ` le code ${title}` : ' le code'}</span>
        </Button>
      </Box>
      <Highlight theme={codeThemes[resolvedTheme]} code={code.trim()} language={language}>
        {({ className: hlClass, style, tokens, getLineProps, getTokenProps }) => (
          <pre
            className={cn(
              hlClass,
              'm-0 flex-1 overflow-x-auto py-4 font-mono text-sm leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring'
            )}
            style={{ ...style, backgroundColor: 'transparent', color: 'var(--text-default-grey)' }}
            // biome-ignore lint/a11y/noNoninteractiveTabindex: un bloc qui défile doit être atteignable au clavier
            tabIndex={0}
          >
            <code>
              {tokens.map((line, i) => (
                <div
                  // biome-ignore lint/suspicious/noArrayIndexKey: lignes d'un texte figé, jamais réordonnées
                  key={i}
                  {...tokenProps(getLineProps({ line }), ['plain'])}
                  className={cn(
                    'px-4',
                    highlight?.[i + 1] !== undefined &&
                      'code-line-hl flex items-baseline gap-3 border-l-4 border-primary bg-background-alt-blue-france pl-3'
                  )}
                >
                  <span className="min-w-0">
                    {line.map((token, key) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: jetons d'une ligne figée
                      <span key={key} {...tokenProps(getTokenProps({ token }), token.types)} />
                    ))}
                  </span>
                  {highlight?.[i + 1] && (
                    <span className="ml-auto hidden shrink-0 select-none bg-primary sm:inline px-1.5 font-sans text-xs font-bold leading-5 text-primary-foreground">
                      {highlight[i + 1]}
                    </span>
                  )}
                </div>
              ))}
            </code>
          </pre>
        )}
      </Highlight>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Code copié dans le presse-papiers' : ''}
      </span>
    </Box>
  )
}
