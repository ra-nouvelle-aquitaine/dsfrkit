import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/**
 * Tailles de titre du DSFR. Sans cette déclaration, tailwind-merge prend `text-h4` pour une
 * couleur : il retirait la taille ou la couleur du titre quand les deux étaient présentes.
 */
const titres = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].flatMap((titre) => [titre, `${titre}-desktop`])

const twMerge = extendTailwindMerge({
  extend: { classGroups: { 'font-size': [{ text: titres }] } },
})

/**
 * Fusionne les classes Tailwind de manière intelligente
 * Combine clsx pour la logique conditionnelle et tailwind-merge pour éviter les conflits
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
