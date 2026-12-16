import { Artwork, Box, ButtonGroup, ButtonGroupItem, Code, Heading, Text } from '@dsfrkit/react'
import { useState } from 'react'
import { CodeBlock } from './components/CodeBlock'

type PackageManager = 'npm' | 'pnpm' | 'yarn' | 'bun'

const runner: Record<PackageManager, string> = {
  npm: 'npx',
  pnpm: 'pnpm dlx',
  yarn: 'yarn dlx',
  bun: 'bunx',
}

const globalCss = `/* src/index.css */
@import '@dsfrkit/tokens/theme.css';
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground font-marianne antialiased;
  }
}`

const usageExample = `import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <Button variant="primary">
      Soumettre
    </Button>
  )
}`

const providersExample = `// src/main.tsx ou src/App.tsx
import { ThemeProvider, Toaster } from '@dsfrkit/react'

function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <MyApp />
      <Toaster />
    </ThemeProvider>
  )
}`

const principes = [
  {
    title: 'La CLI ou le paquet npm',
    picto: 'document/document-download',
    text: (
      <>
        La CLI copie le code des composants dans votre projet (
        <Code variant="outline">src/components/ui</Code>)&nbsp;: vous en êtes propriétaire. Le
        paquet <Code variant="outline">@dsfrkit/react</Code> reste idéal pour prototyper.
      </>
    ),
  },
  {
    title: 'L’accessibilité avec Radix UI',
    picto: 'accessibility/accessibility',
    text: (
      <>
        Les composants complexes reposent sur les primitives Radix&nbsp;: motifs WAI-ARIA,
        navigation au clavier native et gestion du focus, sans toucher au rendu.
      </>
    ),
  },
  {
    title: 'Le style Tailwind et DSFR',
    picto: 'digital/coding',
    text: (
      <>
        Le preset <Code variant="outline">@dsfrkit/config</Code> traduit les tokens officiels du
        DSFR en classes utilitaires qui suivent le thème clair ou sombre.
      </>
    ),
  },
]

/** Étape numérotée de la mise en route : titre h4 et contenu. */
function Step({
  number,
  title,
  children,
}: {
  number: number
  title: string
  children: React.ReactNode
}) {
  return (
    <li className="border-l-2 border-primary pl-6">
      <Heading as="h4" className="mb-2">
        <span className="text-primary">{number}.</span> {title}
      </Heading>
      {children}
    </li>
  )
}

export function InstallationGuide() {
  const [pkgManager, setPkgManager] = useState<PackageManager>('npm')
  const run = runner[pkgManager]

  return (
    <Box className="space-y-12">
      {/* Les principes : trois cartes de même hauteur, textes de longueur comparable */}
      <ul className="m-0 grid list-none gap-6 p-0 lg:grid-cols-3">
        {principes.map((principe) => (
          <li key={principe.title} className="flex">
            <Box className="flex w-full flex-col border border-border bg-background-alt p-6">
              <Artwork name={principe.picto} size={56} className="mb-4" />
              <Heading as="h3" size="3" className="mb-2">
                {principe.title}
              </Heading>
              <Text className="mb-0 text-foreground-muted">{principe.text}</Text>
            </Box>
          </li>
        ))}
      </ul>

      {/* Mise en route avec la CLI */}
      <Box>
        <Box className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Heading as="h3" className="mb-0">
            Mise en route avec la CLI
          </Heading>
          <ButtonGroup
            type="single"
            value={pkgManager}
            onValueChange={(v) => v && setPkgManager(v as PackageManager)}
            aria-label="Gestionnaire de paquets"
          >
            <ButtonGroupItem value="npm">npm</ButtonGroupItem>
            <ButtonGroupItem value="pnpm">pnpm</ButtonGroupItem>
            <ButtonGroupItem value="yarn">yarn</ButtonGroupItem>
            <ButtonGroupItem value="bun">bun</ButtonGroupItem>
          </ButtonGroup>
        </Box>
        <ol className="m-0 list-none space-y-8 p-0">
          <Step number={1} title="Initialisez votre projet (Tailwind et tokens)">
            <CodeBlock language="bash" title="Terminal" code={`${run} @dsfrkit/cli init`} />
          </Step>
          <Step number={2} title="Ajoutez le composant de votre choix">
            <CodeBlock
              language="bash"
              title="Terminal"
              code={`${run} @dsfrkit/cli add button alert`}
            />
          </Step>
          <Step number={3} title="Configurez votre CSS global">
            <CodeBlock language="css" title="src/index.css" code={globalCss} />
          </Step>
          <Step number={4} title="Importez et utilisez depuis votre propre dossier">
            <CodeBlock language="tsx" title="src/pages/Page.tsx" code={usageExample} />
          </Step>
        </ol>
      </Box>

      {/* Fournisseurs */}
      <Box className="border-t border-border pt-8">
        <Heading as="h3">Dernière étape&nbsp;: ajouter les fournisseurs</Heading>
        <Text className="mb-4 text-foreground-muted">
          Puisque DSFRKit délègue l'exécution à Tailwind et Radix, un seul point d'entrée contextuel
          est nécessaire au sommet de votre arbre React pour synchroniser les thèmes (clair et
          sombre) du DSFR.
        </Text>
        <Text className="text-foreground-muted">
          Si l'application affiche des notifications éphémères, montez aussi <Code>Toaster</Code>{' '}
          une seule fois à cet endroit&nbsp;: <Code>toast()</Code> et <Code>useToast()</Code> ne
          font qu'ajouter la notification à une file, et rien ne s'affiche sans lui.
        </Text>
        <CodeBlock title="src/main.tsx" code={providersExample} />
      </Box>
    </Box>
  )
}

export function RoutingGuide() {
  return (
    <Box className="space-y-4">
      <Heading as="h3">RouterProvider (recommandé)</Heading>
      <Text className="text-foreground-muted">
        Pour un confort de développement maximal et éviter de répéter des balises, enregistrez votre
        bibliothèque de routage de façon globale, directement à la racine de l'arbre React. Tous les
        composants DSFRKit qui portent une adresse interne s'y branchent alors seuls&nbsp;:{' '}
        <Code>Link</Code>, <Code>NavLink</Code>, <Code>BreadcrumbLink</Code>,{' '}
        <Code>Pagination</Code>, <Code>Tag</Code>, <Code>Tile</Code>, <Code>HeaderBrand</Code>, les
        liens du <Code>Footer</Code>, <Code>NavigationItem</Code> (menus et méga-menus compris),{' '}
        <Code>Summary</Code>, le lien de <Code>Notice</Code> et <Code>Translate</Code>.
      </Text>
      <Text className="text-foreground-muted">
        Restent confiées au navigateur les adresses que le routeur ne sait pas suivre&nbsp;: URL
        absolue, protocole (<Code>mailto:</Code>, <Code>tel:</Code>), ancre de fragment, et tout
        lien portant un <Code>target</Code>. Les liens d'évitement (<Code>SkipLinks</Code>) visent
        une ancre du document courant&nbsp;: ils restent natifs eux aussi.
      </Text>

      <Heading as="h4" className="mb-2 pt-4">
        Exemple 1&nbsp;: React Router
      </Heading>
      <Text className="text-foreground-muted">
        Fournissez le convertisseur <Code>linkPropsAdapter</Code> pour traduire la prop interne{' '}
        <Code>href</Code> en <Code>to</Code>.
      </Text>
      <CodeBlock
        title="src/App.tsx"
        code={`import { RouterProvider, ThemeProvider } from '@dsfrkit/react'\nimport { Link as RouterLink } from 'react-router-dom'\n\nfunction App() {\n  return (\n    <RouterProvider\n      Link={RouterLink}\n      linkPropsAdapter={({ href, ...rest }) => ({ to: href, ...rest })}\n    >\n      <ThemeProvider>\n        <MyApp />\n      </ThemeProvider>\n    </RouterProvider>\n  )\n}`}
      />

      <Heading as="h4" className="mb-2 pt-4">
        Exemple 2&nbsp;: TanStack Router
      </Heading>
      <CodeBlock
        title="src/App.tsx"
        code={`import { RouterProvider as DSFRRouterProvider } from '@dsfrkit/react'\nimport { Link as TanStackLink } from '@tanstack/react-router'\n\nfunction App() {\n  return (\n    <DSFRRouterProvider\n      Link={TanStackLink}\n      linkPropsAdapter={({ href, ...rest }) => ({ to: href, ...rest })}\n    >\n      {/* ... */}\n    </DSFRRouterProvider>\n  )\n}`}
      />

      <Heading as="h4" className="mb-2 pt-4">
        Exemple 3&nbsp;: Next.js
      </Heading>
      <Text className="text-foreground-muted">
        Next.js utilise la prop <Code>href</Code> par défaut&nbsp;: vous n'avez donc pas besoin
        d'adaptateur.
      </Text>
      <CodeBlock
        title="app/providers.tsx"
        code={`'use client'\nimport { RouterProvider } from '@dsfrkit/react'\nimport NextLink from 'next/link'\n\nexport function Providers({ children }) {\n  return (\n    <RouterProvider Link={NextLink}>\n      {/* ... */}\n    </RouterProvider>\n  )\n}`}
      />

      <Heading as="h3" className="pt-8">
        Alternative locale&nbsp;: le motif <Code>asChild</Code>
      </Heading>
      <Text className="text-foreground-muted">
        Si vous ne souhaitez pas de configuration globale, les composants <Code>Link</Code>,{' '}
        <Code>NavLink</Code>, <Code>BreadcrumbLink</Code> et <Code>Pagination</Code> acceptent la
        prop <Code>asChild</Code>, qui délègue explicitement le rendu au composant enfant&nbsp;:
      </Text>
      <CodeBlock
        code={`import { Link } from '@dsfrkit/react'\nimport { Link as RouterLink } from 'react-router-dom'\n\n<Link asChild>\n  <RouterLink to="/about">À propos</RouterLink>\n</Link>`}
      />
    </Box>
  )
}

const installCommands: Record<PackageManager, string> = {
  npm: `# Preset Tailwind et thème (variables CSS et polices)
npm install -D @dsfrkit/config tailwindcss@3
npm install @dsfrkit/tokens

# Tous les composants et les icônes
npm install @dsfrkit/react @dsfrkit/icons`,
  pnpm: `# Preset Tailwind et thème (variables CSS et polices)
pnpm add -D @dsfrkit/config tailwindcss@3
pnpm add @dsfrkit/tokens

# Tous les composants et les icônes
pnpm add @dsfrkit/react @dsfrkit/icons`,
  yarn: `# Preset Tailwind et thème (variables CSS et polices)
yarn add -D @dsfrkit/config tailwindcss@3
yarn add @dsfrkit/tokens

# Tous les composants et les icônes
yarn add @dsfrkit/react @dsfrkit/icons`,
  bun: `# Preset Tailwind et thème (variables CSS et polices)
bun add -d @dsfrkit/config tailwindcss@3
bun add @dsfrkit/tokens

# Tous les composants et les icônes
bun add @dsfrkit/react @dsfrkit/icons`,
}

const tailwindConfig = `// tailwind.config.js
import dsfrPreset from '@dsfrkit/config'

export default {
  presets: [dsfrPreset],
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    // Sans cette ligne, les composants perdent leurs styles
    './node_modules/@dsfrkit/react/dist/**/*.{js,mjs}',
  ],
}`

const npmUsage = `import { Alert, Button } from '@dsfrkit/react'

export function Confirmation() {
  return (
    <>
      <Alert variant="success" title="Demande envoyée">
        Vous recevrez une réponse sous 15 jours.
      </Alert>
      <Button type="button" variant="secondary">
        Revenir au tableau de bord
      </Button>
    </>
  )
}`

export function NpmGuide() {
  const [pkgManager, setPkgManager] = useState<PackageManager>('npm')

  return (
    <Box className="space-y-4">
      <Box className="flex flex-wrap items-center justify-between gap-4">
        <Heading as="h3" className="mb-0">
          Installer les paquets
        </Heading>
        <ButtonGroup
          type="single"
          value={pkgManager}
          onValueChange={(v) => v && setPkgManager(v as PackageManager)}
          aria-label="Gestionnaire de paquets"
        >
          <ButtonGroupItem value="npm">npm</ButtonGroupItem>
          <ButtonGroupItem value="pnpm">pnpm</ButtonGroupItem>
          <ButtonGroupItem value="yarn">yarn</ButtonGroupItem>
          <ButtonGroupItem value="bun">bun</ButtonGroupItem>
        </ButtonGroup>
      </Box>
      <Text className="text-foreground-muted">
        Les composants s'importent depuis <Code>@dsfrkit/react</Code>, sans copier de code dans le
        projet. Les deux approches se combinent&nbsp;: la CLI pour les composants à adapter, le
        paquet pour tous les autres.
      </Text>
      <CodeBlock language="bash" title="Terminal" code={installCommands[pkgManager]} />

      <Heading as="h3" className="pt-4">
        Configurer Tailwind et le CSS global
      </Heading>
      <CodeBlock language="javascript" title="tailwind.config.js" code={tailwindConfig} />
      <CodeBlock language="css" title="src/index.css" code={globalCss} />

      <Heading as="h3" className="pt-4">
        Utiliser les composants
      </Heading>
      <Text className="text-foreground-muted">
        Montez les fournisseurs (<Code>ThemeProvider</Code>, <Code>Toaster</Code>) comme indiqué
        dans l'onglet «&nbsp;Installation et mise en route&nbsp;», puis importez les composants là
        où vous en avez besoin&nbsp;:
      </Text>
      <CodeBlock title="src/pages/Confirmation.tsx" code={npmUsage} />
    </Box>
  )
}
