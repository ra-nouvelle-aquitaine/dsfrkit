# Composant CodeBlock

> Bloc de code sur plusieurs lignes, avec un bouton qui le copie et confirme la copie.

## Import
```tsx
import { CodeBlock } from '@dsfrkit/react'
import type { CodeBlockProps } from '@dsfrkit/react'
```

## Usage recommandé
Bloc de code sur plusieurs lignes, avec un bouton qui le copie et confirme la copie.

**Aussi appelé :** snippet, code snippet, bloc de commande, `pre`.

**Quand l'utiliser ?** Une commande à recopier dans un terminal, un extrait de configuration, une réponse d'API, une clé publique.

**Ne pas l'utiliser pour :**
- Un nom de fichier ou une valeur dans une phrase : `Code`.
- Un raccourci clavier : `Kbd`.
- Un mot de passe ou un jeton secret : ne pas l'afficher en clair.

**Comportement :**
- `code` est affiché et copié tel quel, sans les lignes vides du début et de la fin.
- `title` affiche un bandeau (nom du fichier, « Terminal »). Sans titre, le bouton se place à côté du code.
- Si le navigateur refuse la copie, le code est sélectionné : il ne reste qu'à le copier au clavier.
- Pour du code long, une hauteur maximale sur le bloc (`className="max-h-80"`) : le code défile, le titre et le bouton restent visibles.

**Bonnes pratiques :**
- Sans `title`, un `label` qui dit ce que contient le bloc : les lecteurs d'écran l'annoncent, ainsi que le bouton « Copier ».
- Coloration syntaxique : aucune n'est embarquée. Passer le rendu de l'outil de son choix en `children` ; le bouton copie toujours `code`.

## Documentation et exemples
Bloc de code sur plusieurs lignes, avec un bouton qui le copie et confirme la copie.

Le code défile dans son cadre, à la souris comme au clavier. Une hauteur maximale
se donne au bloc (`className="max-h-80"`) : le titre et le bouton restent visibles.

@example
```tsx
<CodeBlock title="Terminal" code="pnpm add @dsfrkit/react" />
```

## Props et types
```ts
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
```

## Storybook
Rubrique : `Typography/CodeBlock`
