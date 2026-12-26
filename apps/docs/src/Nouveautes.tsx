import releases, { type Note, type NoteBlock, type Release } from 'virtual:nouveautes'
import { RiArrowRightLineIcon } from '@dsfrkit/icons'
import {
  Badge,
  type BadgeProps,
  Box,
  Code,
  Container,
  Heading,
  Link,
  Summary,
  Text,
} from '@dsfrkit/react'
import { CodeBlock } from './components/CodeBlock'
import { IconLink } from './components/IconLink'
import { useScrollReveal } from './components/motion'
import { links, SiteFooter, SiteHeader } from './components/SiteLayout'

const types: Record<Note['type'], { label: string; variant: BadgeProps['variant'] }> = {
  nouveau: { label: 'Nouveau', variant: 'success' },
  ameliore: { label: 'Amélioré', variant: 'info' },
  'a-adapter': { label: 'À adapter', variant: 'warning' },
}

const isReact = (release: Release) => release.package === 'react'
const anchor = (release: Release) =>
  release.version
    ? `${isReact(release) ? '' : `${release.package}-`}v${release.version.replace(/\./g, '-')}`
    : 'prochaine-version'
const label = (release: Release) => {
  if (!release.version) return 'Prochaine version'
  return `${isReact(release) ? 'Version' : `@dsfrkit/${release.package}`} ${release.version}`
}

const formatDate = (date: string) =>
  new Date(`${date}T12:00:00`).toLocaleDateString('fr-FR', { dateStyle: 'long' })

/** Texte d'une note : les passages entre accents graves deviennent du code. */
function Inline({ text }: { text: string }) {
  return text.split('`').map((part, index) =>
    index % 2 ? (
      // biome-ignore lint/suspicious/noArrayIndexKey: morceaux d'un texte figé
      <Code key={index} variant="outline">
        {part}
      </Code>
    ) : (
      part.replace(/ ([:;!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0')
    )
  )
}

function Blocks({ blocks }: { blocks: NoteBlock[] }) {
  return blocks.map((block, index) => {
    // biome-ignore-start lint/suspicious/noArrayIndexKey: blocs d'une note figée
    if (block.kind === 'code') {
      return <CodeBlock key={index} code={block.code} language={block.language} />
    }
    if (block.kind === 'list') {
      return (
        <ul key={index} className="mb-4 list-disc pl-6">
          {block.items.map((item) => (
            <li key={item}>
              <Inline text={item} />
            </li>
          ))}
        </ul>
      )
    }
    return (
      <Text key={index} className="mb-4">
        <Inline text={block.text} />
      </Text>
    )
    // biome-ignore-end lint/suspicious/noArrayIndexKey: blocs d'une note figée
  })
}

function NoteArticle({ note }: { note: Note }) {
  const type = types[note.type]
  return (
    <article id={note.id} data-reveal className="border-t border-border pt-6">
      <Badge variant={type.variant} noIcon size="sm" className="mb-3">
        {type.label}
      </Badge>
      <Heading as="h3" size="4" className="mb-3">
        {note.title}
      </Heading>
      <Blocks blocks={note.content} />
      {note.todo.length > 0 && (
        <Box className="mb-4 border-l-4 border-warning pl-4">
          <Heading as="h4" size="5" className="mb-2">
            À faire
          </Heading>
          <Blocks blocks={note.todo} />
        </Box>
      )}
      {note.components.length > 0 && (
        <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0">
          {note.components.map(({ name, story }) => (
            <li key={story}>
              <IconLink
                href={`${links.storybook}?path=/docs/${story}--docs`}
                iconEnd={<RiArrowRightLineIcon />}
              >
                {name} dans Storybook
              </IconLink>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}

export function Nouveautes() {
  useScrollReveal()

  return (
    <Box className="docs-site flex min-h-screen flex-col">
      <SiteHeader page="nouveautes" />

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <section className="bg-background-alt-blue-france">
          <Container className="py-10 lg:py-12">
            <Heading as="h1" className="hero-in mb-4">
              Nouveautés
            </Heading>
            <Text size="5" className="hero-in mb-0 max-w-3xl">
              Ce que chaque version de DSFRKit apporte à vos projets, et ce qu’elle vous demande de
              vérifier. Le détail des corrections est dans le{' '}
              <Link href={links.changelog} className="[font-size:inherit]">
                journal technique
              </Link>
              .
            </Text>
          </Container>
        </section>

        <Container className="grid gap-10 py-10 lg:grid-cols-12 lg:py-12">
          <aside className="lg:col-span-4 xl:col-span-3">
            <Summary
              trackSection
              title="Versions"
              items={releases.map((release) => ({
                label: label(release),
                href: `#${anchor(release)}`,
              }))}
              className="lg:sticky lg:top-[calc(var(--docs-header-h,0px)+1.5rem)]"
            />
          </aside>
          <div className="min-w-0 space-y-16 lg:col-span-8">
            {releases.map((release) => (
              <section
                key={anchor(release)}
                id={anchor(release)}
                aria-labelledby={`${anchor(release)}-titre`}
              >
                <Heading as="h2" id={`${anchor(release)}-titre`} className="mb-1">
                  {label(release)}
                </Heading>
                <Text className="mb-6 text-foreground-muted">
                  {release.date ? (
                    <time dateTime={release.date}>{formatDate(release.date)}</time>
                  ) : (
                    'Bientôt disponible'
                  )}
                </Text>
                <div className="space-y-10">
                  {release.notes.map((note) => (
                    <NoteArticle key={note.id} note={note} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </Container>
      </main>

      <SiteFooter />
    </Box>
  )
}
