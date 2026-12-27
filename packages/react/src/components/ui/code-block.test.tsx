import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CodeBlock } from './code-block'

describe('Component: CodeBlock', () => {
  const writeText = vi.fn()

  beforeEach(() => {
    vi.useFakeTimers()
    writeText.mockReset().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } })
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  const clickCopy = () =>
    act(async () => {
      fireEvent.click(screen.getByRole('button'))
    })

  it('should copy the code, confirm it, then return to the initial state', async () => {
    render(<CodeBlock title="Terminal" code="pnpm install" />)
    expect(screen.getByRole('button')).toHaveAccessibleName('Copier : Terminal')

    await clickCopy()
    expect(writeText).toHaveBeenCalledWith('pnpm install')
    expect(screen.getByRole('button')).toHaveAccessibleName('Copié : Terminal')
    expect(screen.getByRole('status')).toHaveTextContent('Code copié dans le presse-papiers')

    act(() => vi.advanceTimersByTime(2000))
    expect(screen.getByRole('button')).toHaveAccessibleName('Copier : Terminal')
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  it('should select the code when the clipboard is refused', async () => {
    writeText.mockRejectedValue(new Error('refusé'))
    render(<CodeBlock code="pnpm install" />)

    await clickCopy()
    expect(screen.getByRole('status')).toHaveTextContent('Copie impossible')
    expect(window.getSelection()?.toString()).toBe('pnpm install')
  })

  it('should drop blank lines around the code but keep its indentation', async () => {
    const { container } = render(<CodeBlock code={'\n  a:\n    b: 1\n\n  c: 2\n'} />)
    const expected = '  a:\n    b: 1\n\n  c: 2'

    expect(container.querySelector('code')?.textContent).toBe(expected)
    await clickCopy()
    expect(writeText).toHaveBeenCalledWith(expected)
  })

  it('should copy the raw code when the rendering is customised', async () => {
    render(
      <CodeBlock code="const a = 1">
        <strong>const</strong> a = 1
      </CodeBlock>
    )
    expect(screen.getByText('const').tagName).toBe('STRONG')
    await clickCopy()
    expect(writeText).toHaveBeenCalledWith('const a = 1')
  })

  it('should name the scrollable area and allow removing the button', () => {
    render(<CodeBlock code="a" label="Clé publique" copyable={false} />)
    expect(screen.getByRole('group', { name: 'Clé publique' })).toHaveAttribute('tabindex', '0')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('should keep the accessible name when only the icon shows on small screens', () => {
    render(<CodeBlock code="a" label="Clé publique" />)
    expect(screen.getByRole('button')).toHaveAccessibleName('Copier : Clé publique')
    expect(screen.getByText('Copier')).toHaveClass('sr-only', 'sm:not-sr-only')
  })
})
