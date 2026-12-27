import { describe, expect, it } from 'vitest'
import { cn } from './utils'

describe('cn', () => {
  it('garde la taille de titre et la couleur ensemble', () => {
    expect(cn('text-h4 font-bold text-foreground-title')).toBe(
      'text-h4 font-bold text-foreground-title'
    )
    expect(cn('text-foreground-title', 'text-h1 md:text-h1-desktop')).toBe(
      'text-foreground-title text-h1 md:text-h1-desktop'
    )
  })

  it('remplace une taille de titre par une autre taille', () => {
    expect(cn('text-h4 text-foreground-title', 'text-xl')).toBe('text-foreground-title text-xl')
    expect(cn('text-sm', 'text-h2')).toBe('text-h2')
  })

  it('remplace une couleur sans toucher à la taille', () => {
    expect(cn('text-h4 text-foreground-title', 'text-primary')).toBe('text-h4 text-primary')
  })
})
