import {
  RiAccessibilityLineIcon,
  RiCodeSSlashLineIcon,
  RiLightbulbLineIcon,
  RiMoonLineIcon,
  RiNpmjsLineIcon,
  RiReactjsLineIcon,
  RiRouteLineIcon,
  RiSendPlaneLineIcon,
  RiSpeedUpLineIcon,
} from '@dsfrkit/icons'
import {
  Box,
  Button,
  ButtonGroup,
  ButtonGroupItem,
  Code,
  Heading,
  Link,
  Text,
  usePrefersReducedMotion,
} from '@dsfrkit/react'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import { CodeBlock } from './CodeBlock'

/*
 * « Votre code, pas une boîte noire » : l'approche à la shadcn/ui (code copié
 * par la CLI, composants composables, personnalisation Tailwind) et une
 * démonstration « code → rendu » sur un vrai Button DSFRKit.
 */

interface Preset {
  id: string
  label: string
  code: string
  /** Lignes qui changent par rapport à l'étape précédente. */
  changed: Record<number, string>
  /** Ce qui a changé, en une phrase. */
  caption: ReactNode
  render: () => ReactNode
}

const presets: Preset[] = [
  {
    id: 'defaut',
    label: 'Par défaut',
    code: `<Button>
  Déposer une demande
</Button>`,
    changed: {},
    caption: <>Sans aucune prop&nbsp;: le bouton principal du DSFR.</>,
    render: () => <Button type="button">Déposer une demande</Button>,
  },
  {
    id: 'variante',
    label: 'Variante',
    code: `<Button
  variant="secondary"
  icon={<RiSendPlaneLineIcon />}
>
  Déposer une demande
</Button>`,
    changed: { 2: 'modifié', 3: 'modifié' },
    caption: (
      <>
        <Code>variant="secondary"</Code>&nbsp;: le bouton secondaire du DSFR, ici avec une icône.
      </>
    ),
    render: () => (
      <Button type="button" variant="secondary" icon={<RiSendPlaneLineIcon />}>
        Déposer une demande
      </Button>
    ),
  },
  {
    id: 'tailwind',
    label: 'Tailwind',
    code: `<Button
  size="lg"
  icon={<RiSendPlaneLineIcon />}
  className="bg-success text-success-foreground hover:bg-success-hover"
>
  Déposer une demande
</Button>`,
    changed: { 2: 'modifié', 4: 'modifié' },
    caption: (
      <>
        <Code>size="lg"</Code> agrandit le bouton, et <Code>className</Code> est fusionné par{' '}
        <Code>cn()</Code>&nbsp;: <Code>bg-success</Code> remplace le <Code>bg-primary</Code> de la
        variante, avec les couleurs du DSFR.
      </>
    ),
    render: () => (
      <Button
        type="button"
        size="lg"
        icon={<RiSendPlaneLineIcon />}
        className="bg-success text-success-foreground hover:bg-success-hover"
      >
        Déposer une demande
      </Button>
    ),
  },
]

/** Durée d'une étape en lecture automatique. */
const STEP_MS = 3200

/**
 * Démonstration « code → rendu » : à chaque étape, le code complet s'affiche
 * avec les lignes modifiées surlignées, et le vrai composant se met à jour au
 * même instant. Lecture automatique lente tant que la démonstration est
 * visible, arrêtée au premier clic ; aucune lecture automatique avec
 * « réduire les animations ».
 */
function LiveDemo() {
  const reduced = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const [autoplay, setAutoplay] = useState(true)
  const [visible, setVisible] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const preset = presets[index]

  useEffect(() => {
    const root = rootRef.current
    if (!root || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.5,
    })
    observer.observe(root)
    const onVisibility = () => {
      if (document.hidden) setVisible(false)
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  // biome-ignore lint/correctness/useExhaustiveDependencies: index relance le minuteur à chaque étape
  useEffect(() => {
    if (!autoplay || reduced || !visible) return
    const timer = window.setTimeout(
      () => setIndex((current) => (current + 1) % presets.length),
      STEP_MS
    )
    return () => window.clearTimeout(timer)
  }, [autoplay, reduced, visible, index])

  const choose = (id: string) => {
    const next = presets.findIndex((item) => item.id === id)
    if (next < 0) return
    setAutoplay(false)
    setIndex(next)
  }

  return (
    <div ref={rootRef} className="border border-border bg-background elevation-raised">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-4 py-3">
        <Text as="span" size="2" className="font-bold text-foreground-title">
          Modifiez le code, le composant suit
        </Text>
        <ButtonGroup
          type="single"
          aria-label="Étape de la démonstration"
          size="sm"
          value={preset.id}
          onValueChange={(value) => value && choose(value)}
        >
          {presets.map((item, i) => (
            <ButtonGroupItem key={item.id} value={item.id}>
              <span className="hidden sm:inline">{i + 1}.&nbsp;</span>
              {item.label}
            </ButtonGroupItem>
          ))}
        </ButtonGroup>
      </div>
      {/*
        Les trois étapes sont superposées dans la même cellule de grille : le
        bloc garde la hauteur de la plus grande, rien ne bouge entre deux étapes.
        Seule l'étape active est visible ; les autres sont inertes.
      */}
      <div className="grid grid-cols-1 border-b border-border">
        {presets.map((item) => (
          <div
            key={item.id}
            className="demo-layer min-w-0 [grid-area:1/1]"
            data-active={item.id === preset.id || undefined}
            aria-hidden={item.id !== preset.id || undefined}
            {...(item.id !== preset.id ? { inert: '' } : {})}
          >
            <CodeBlock
              language="tsx"
              title="App.tsx"
              code={item.code}
              highlight={item.changed}
              className="m-0 h-full border-0"
            />
          </div>
        ))}
      </div>
      {/* Le rendu : un vrai Button DSFRKit, mis à jour en même temps que le code. */}
      <div className="grid grid-cols-1 bg-background-alt-blue-france px-6 py-8">
        {presets.map((item) => (
          <div
            key={item.id}
            aria-hidden="true"
            {...(item.id !== preset.id ? { inert: '' } : {})}
            className="demo-layer flex min-w-0 flex-col items-center [grid-area:1/1]"
            data-active={item.id === preset.id || undefined}
          >
            <div className="flex w-full max-w-md justify-center whitespace-nowrap">
              {item.render()}
            </div>
            <Text size="2" className="mb-0 mt-6 text-center text-foreground-muted">
              {item.caption}
            </Text>
          </div>
        ))}
        {/* Annonce du rendu et de la légende actifs aux technologies d'assistance. */}
        <p className="sr-only" aria-live={autoplay ? 'off' : 'polite'}>
          Étape {index + 1}&nbsp;: {preset.label}. {preset.caption}
        </p>
      </div>
    </div>
  )
}

const cvaExtrait = `// src/components/ui/button.tsx (extrait)
const buttonVariants = cva('inline-flex items-center …', {
  variants: {
    variant: {
      primary: 'bg-primary text-primary-foreground …',
      secondary: 'bg-transparent text-primary …',
      valider:
        'bg-success text-success-foreground hover:bg-success-hover',
    },
  },
})`

const usage = '<Button variant="valider">Valider le dossier</Button>'

const piliers = [
  {
    title: 'Le code est chez vous',
    text: (
      <>
        <Code>npx @dsfrkit/cli add button</Code> copie <Code>button.tsx</Code> dans{' '}
        <Code>src/components/ui</Code>&nbsp;: vous le lisez, l’adaptez et le versionnez, sans
        attendre une nouvelle version.
      </>
    ),
  },
  {
    title: 'Des briques qui s’assemblent',
    text: (
      <>
        <Code>Modal</Code>, <Code>ModalContent</Code>, <Code>ModalHeader</Code>… chaque composant se
        décompose en sous-composants, et <Code>asChild</Code> passe son style au lien de votre
        routeur.
      </>
    ),
  },
  {
    title: 'Personnalisable avec Tailwind',
    text: (
      <>
        <Code>className</Code> est fusionné par <Code>cn()</Code> (clsx et tailwind-merge), et le
        preset <Code>@dsfrkit/config</Code> expose les tokens du DSFR&nbsp;:{' '}
        <Code>bg-background-alt</Code>, <Code>text-foreground-title</Code>, <Code>mt-4w</Code>.
      </>
    ),
  },
]

const atouts = [
  {
    title: 'Ou le paquet npm',
    icon: <RiNpmjsLineIcon />,
    text: (
      <>
        <Code>@dsfrkit/react</Code> fournit les mêmes composants sans copie, pour prototyper vite.
      </>
    ),
  },
  {
    title: 'Léger',
    icon: <RiSpeedUpLineIcon />,
    text: 'Importer Button seul ajoute 12 ko gzip, dix composants usuels 55 ko (mesuré avec Vite, webpack et esbuild, hors React).',
  },
  {
    title: 'TypeScript strict',
    icon: <RiCodeSSlashLineIcon />,
    text: 'Props typées et documentées, variantes cva comprises : l’éditeur complète pour vous.',
  },
  {
    title: 'React 18 et 19',
    icon: <RiReactjsLineIcon />,
    text: 'Testé en intégration continue sous les deux versions, en ESM comme en CommonJS.',
  },
  {
    title: 'Next.js, Vite, React Router',
    icon: <RiRouteLineIcon />,
    text: (
      <>
        <Code>RouterProvider</Code> branche le lien de votre routeur sur tous les composants de
        navigation.
      </>
    ),
  },
  {
    title: 'Thème sombre natif',
    icon: <RiMoonLineIcon />,
    text: 'Les couleurs passent par les variables CSS du DSFR : ThemeProvider bascule tout le site.',
  },
  {
    title: 'Radix UI dessous',
    icon: <RiAccessibilityLineIcon />,
    text: 'Focus, clavier et motifs WAI-ARIA viennent des primitives Radix UI.',
  },
  {
    title: 'Inspiré de shadcn/ui',
    icon: <RiLightbulbLineIcon />,
    text: (
      <>
        La même philosophie que <Link href="https://ui.shadcn.com/">shadcn/ui</Link>, appliquée au
        DSFR. DSFRKit est un projet indépendant.
      </>
    ),
  },
].map((atout) => ({
  ...atout,
  text: typeof atout.text === 'string' ? atout.text.replace(/ ([:;!?])/g, ' $1') : atout.text,
}))

export function VotreCode() {
  return (
    <>
      <Box className="mb-10 max-w-3xl">
        <Heading as="h2" id="code-titre" className="mb-4">
          Votre code, pas une boîte noire
        </Heading>
        <Text size="5" className="mb-0">
          Comme <Link href="https://ui.shadcn.com/">shadcn/ui</Link>, DSFRKit copie le code des
          composants dans votre projet. Vous gardez la conformité DSFR et l’accessibilité, et vous
          restez libre de tout adapter avec Tailwind CSS.
        </Text>
      </Box>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <ol data-reveal className="m-0 list-none space-y-8 p-0 lg:col-span-5">
          {piliers.map((pilier, index) => (
            <li key={pilier.title} data-reveal-item className="flex gap-4">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center bg-primary font-bold text-primary-foreground"
              >
                {index + 1}
              </span>
              <div>
                <Heading as="h3" size="3" className="mb-2">
                  {pilier.title}
                </Heading>
                <Text className="mb-0 text-foreground-muted">{pilier.text}</Text>
              </div>
            </li>
          ))}
        </ol>
        <div data-reveal className="min-w-0 lg:col-span-7">
          <LiveDemo />
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5">
          <Heading as="h3" className="mb-3">
            Des variantes typées avec cva
          </Heading>
          <Text className="mb-6 text-foreground-muted">
            Les variantes sont déclarées avec class-variance-authority, dans le fichier copié chez
            vous.
          </Text>
          <ol className="m-0 list-none space-y-6 p-0">
            <li>
              <Text className="mb-2 font-bold">1. Copier le composant</Text>
              <Code>npx @dsfrkit/cli add button</Code>
            </li>
            <li>
              <Text className="mb-0 font-bold">2. Ajouter la variante</Text>
              <Text className="mb-0 text-foreground-muted">
                Une entrée dans <Code>buttonVariants</Code>, avec les classes du preset&nbsp;:
                TypeScript la propose aussitôt dans <Code>variant</Code>.
              </Text>
            </li>
            <li>
              <Text className="mb-2 font-bold">3. L’utiliser</Text>
              <CodeBlock language="tsx" title="Utilisation" code={usage} className="m-0" />
              <div className="flex justify-center border border-t-0 border-border bg-background-alt-blue-france p-4">
                {/* Rendu réel : mêmes classes que la variante « valider » de l'extrait. */}
                <Button
                  type="button"
                  className="bg-success text-success-foreground hover:bg-success-hover"
                >
                  Valider le dossier
                </Button>
              </div>
            </li>
          </ol>
        </div>
        <div className="min-w-0 lg:col-span-7">
          <CodeBlock
            language="tsx"
            title="button.tsx"
            code={cvaExtrait}
            highlight={{ 7: 'ajouté', 8: '' }}
            className="m-0 h-full"
          />
        </div>
      </div>

      <ul
        data-reveal
        className="m-0 mt-16 grid list-none gap-px border border-border bg-border p-0 sm:grid-cols-2 lg:grid-cols-4"
      >
        {atouts.map((atout) => (
          <li key={atout.title} data-reveal-item className="bg-background p-6">
            <Heading as="h3" size="2" className="mb-2 flex items-center gap-2">
              <span aria-hidden="true" className="inline-flex text-primary [&>svg]:h-5 [&>svg]:w-5">
                {atout.icon}
              </span>
              {atout.title}
            </Heading>
            <Text size="2" className="mb-0 text-foreground-muted">
              {atout.text}
            </Text>
          </li>
        ))}
      </ul>
    </>
  )
}
