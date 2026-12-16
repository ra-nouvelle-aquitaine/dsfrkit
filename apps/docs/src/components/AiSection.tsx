import {
  RiArrowRightLineIcon,
  RiFileCodeLineIcon,
  RiFileTextLineIcon,
  RiShieldCheckLineIcon,
} from '@dsfrkit/icons'
import {
  Box,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Code,
  Heading,
  Link,
  Text,
} from '@dsfrkit/react'
import { CodeBlock } from './CodeBlock'
import { IconLink } from './IconLink'

const SITE_URL = 'https://ra-nouvelle-aquitaine.github.io/dsfrkit'

const agentsMd = `## Interface

Ce projet utilise DSFRKit (@dsfrkit/react).
Avant d'écrire ou de modifier un écran :

- lire l'index des composants :
  ${SITE_URL}/llms.txt
- lire la fiche d'un composant avant de l'utiliser :
  ${SITE_URL}/llms/<module>.md
- ne jamais deviner une prop : les types publiés font foi ;
- toujours un composant DSFRKit, jamais de HTML
  ni de classes fr-* écrits à la main.`

const BASE = import.meta.env.BASE_URL

/**
 * Section « Construire avec une IA » : ressources lisibles par les agents de
 * code (llms.txt, fiches par composant, types publiés) et consigne à leur donner.
 */
export function AiSection() {
  return (
    <>
      <Heading as="h2" id="ia-titre">
        Construire avec une IA
      </Heading>
      <Text size="4" className="mb-8 max-w-3xl">
        Les assistants de code devinent volontiers une prop ou un composant qui n'existe pas.
        DSFRKit publie une documentation pensée pour eux, générée depuis le code à chaque version,
        pour qu'ils écrivent du premier coup une interface conforme.
      </Text>

      <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 lg:grid-cols-3">
        <li data-reveal-item className="flex">
          <Card className="w-full">
            <CardHeader>
              <span
                aria-hidden="true"
                className="mb-4 inline-flex h-10 w-10 items-center justify-center bg-background-alt-blue-france text-primary"
              >
                <RiFileTextLineIcon className="h-5 w-5" />
              </span>
              <CardTitle as="h3">Le fichier llms.txt</CardTitle>
            </CardHeader>
            <CardBody>
              <Text className="mb-4">
                L'index de tous les exports publics de <Code>@dsfrkit/react</Code>, au format{' '}
                <Link href="https://llmstxt.org/" external showExternalIcon>
                  llms.txt
                </Link>
                &nbsp;: un point d'entrée unique que l'agent lit avant de coder.
              </Text>
              <IconLink href={`${BASE}llms.txt`} iconEnd={<RiArrowRightLineIcon />}>
                Consulter llms.txt
              </IconLink>
            </CardBody>
          </Card>
        </li>
        <li data-reveal-item className="flex">
          <Card className="w-full">
            <CardHeader>
              <span
                aria-hidden="true"
                className="mb-4 inline-flex h-10 w-10 items-center justify-center bg-background-alt-blue-france text-primary"
              >
                <RiFileCodeLineIcon className="h-5 w-5" />
              </span>
              <CardTitle as="h3">Une fiche par composant</CardTitle>
            </CardHeader>
            <CardBody>
              <Text className="mb-4">
                Pour chaque module, <Code>llms/&lt;module&gt;.md</Code> donne l'import exact, les
                recommandations d'usage, des exemples et l'interface des props.
              </Text>
              <IconLink href={`${BASE}llms/modal.md`} iconEnd={<RiArrowRightLineIcon />}>
                Exemple&nbsp;: la fiche de la modale
              </IconLink>
            </CardBody>
          </Card>
        </li>
        <li data-reveal-item className="flex">
          <Card className="w-full">
            <CardHeader>
              <span
                aria-hidden="true"
                className="mb-4 inline-flex h-10 w-10 items-center justify-center bg-background-alt-blue-france text-primary"
              >
                <RiShieldCheckLineIcon className="h-5 w-5" />
              </span>
              <CardTitle as="h3">Les types publiés font foi</CardTitle>
            </CardHeader>
            <CardBody>
              <Text>
                <Code className="break-all">node_modules/@dsfrkit/react/dist/index.d.ts</Code>{' '}
                décrit chaque prop exportée. En cas de doute, l'agent le lit plutôt que de
                deviner&nbsp;: une prop absente des types n'existe pas.
              </Text>
            </CardBody>
          </Card>
        </li>
      </ul>

      {/* La consigne à donner à l'agent, en pleine largeur : explication à gauche, code à droite */}
      <div className="mt-12 grid gap-x-10 gap-y-2 border-t border-border pt-8 lg:grid-cols-12">
        <Box className="lg:col-span-4">
          <Heading as="h3" className="mb-2">
            Le signaler à votre agent
          </Heading>
          <Text className="text-foreground-muted">
            Ajoutez ces lignes à l'<Code>AGENTS.md</Code> de votre projet, ou au fichier
            d'instructions de votre outil (Copilot, Claude Code, Cursor, Windsurf, Codex).
          </Text>
          <Text className="text-foreground-muted">
            <Code>dsfrkit init</Code> peut l'écrire pour vous.
          </Text>
        </Box>
        <Box className="min-w-0 lg:col-span-8">
          <CodeBlock language="markdown" title="AGENTS.md" code={agentsMd} className="mt-0" />
        </Box>
      </div>
    </>
  )
}
