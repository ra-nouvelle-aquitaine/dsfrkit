import { RiFileTextLineIcon } from '@dsfrkit/icons'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Artwork,
  Button,
  Callout,
  Container,
  DataList,
  Grid,
  Heading,
  Highlight,
  Section,
  Summary,
  Text,
} from '@dsfrkit/react'
import { PageBreadcrumb } from '../../components/PageBreadcrumb'
import type { Aide } from '../../lib/aides'
import { usePageTitle } from '../../lib/page'
import { to } from '../../lib/router'
import { SERVICE } from '../../lib/service'

/**
 * Page de contenu d'une aide : fil d'Ariane, h1, sommaire puis sections qu'on lit
 * toutes (Summary + Heading), encadré éditorial (Callout) et FAQ (Accordion).
 */
export function AidePage({ aide }: { aide: Aide }) {
  usePageTitle(aide.title)

  return (
    <>
      <Container size="xl">
        <PageBreadcrumb
          className="mb-6 pt-4"
          items={[{ label: 'Accueil', href: to('/') }, { label: 'Aides' }, { label: aide.title }]}
        />
      </Container>

      <Section size="sm" className="pt-0 md:pt-0">
        <Container size="xl">
          <div className="max-w-3xl">
            <Heading as="h1" size="6" className="mb-4">
              {aide.title}
            </Heading>
            <Text size="5" className="mb-6 text-foreground-muted">
              {aide.summary}
            </Text>
            <Button asChild size="lg">
              <a href={to(`/aides/${aide.id}/demande`)}>Faire une demande en ligne</a>
            </Button>
          </div>
        </Container>
      </Section>

      <Section size="sm" className="bg-background-alt">
        <Container size="xl">
          <Grid columns="1" className="gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <Summary
                title="Sur cette page"
                items={[
                  { label: 'En bref', href: '#en-bref' },
                  { label: 'Comment ça marche ?', href: '#comment-ca-marche' },
                  { label: 'Pièces à fournir', href: '#pieces' },
                  { label: 'Questions fréquentes', href: '#faq' },
                ]}
              />
            </div>

            <div className="space-y-12 md:col-span-8">
              <section aria-labelledby="en-bref" className="space-y-4">
                <Heading as="h2" size="5" id="en-bref" className="scroll-mt-4">
                  En bref
                </Heading>
                {/* Paires libellé / valeur : DataList */}
                <DataList.Root>
                  <DataList.Item>
                    <DataList.Label>Montant</DataList.Label>
                    <DataList.Value>{aide.amount}</DataList.Value>
                  </DataList.Item>
                  <DataList.Item>
                    <DataList.Label>Pour qui</DataList.Label>
                    <DataList.Value>{aide.audience}</DataList.Value>
                  </DataList.Item>
                  <DataList.Item>
                    <DataList.Label>Délai de traitement</DataList.Label>
                    <DataList.Value>{aide.delay}</DataList.Value>
                  </DataList.Item>
                </DataList.Root>
                {/* Phrase courte mise en valeur dans un texte : Highlight */}
                <Highlight>
                  La demande est gratuite. Aucun intermédiaire ne peut vous demander de paiement.
                </Highlight>
              </section>

              <section aria-labelledby="comment-ca-marche" className="space-y-6">
                <Heading as="h2" size="5" id="comment-ca-marche" className="scroll-mt-4">
                  Comment ça marche&nbsp;?
                </Heading>
                <ol className="m-0 list-none space-y-6 p-0">
                  {aide.steps.map((step, index) => (
                    <li key={step.title} className="flex items-start gap-4">
                      <Artwork name={step.pictogram} size={64} className="shrink-0" />
                      <div>
                        <Heading as="h3" size="3" className="m-0">
                          {index + 1}. {step.title}
                        </Heading>
                        <Text className="m-0 text-foreground-muted">{step.description}</Text>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              <section aria-labelledby="pieces" className="space-y-6">
                <Heading as="h2" size="5" id="pieces" className="scroll-mt-4">
                  Pièces à fournir
                </Heading>
                <ul className="m-0 list-none divide-y divide-[var(--border-default-grey)] border-y border-[var(--border-default-grey)] p-0">
                  {aide.documents.map((document) => (
                    <li key={document} className="flex items-start gap-3 py-3">
                      <RiFileTextLineIcon
                        aria-hidden
                        className="mt-0.5 size-5 shrink-0 text-[var(--text-title-blue-france)]"
                      />
                      {document}
                    </li>
                  ))}
                </ul>
                {/* Encadré éditorial avec titre : Callout (pas un Alert, qui rend compte d'une action) */}
                <Callout
                  accent="info"
                  title="Besoin d’aide pour votre demande&nbsp;?"
                  titleMarkup="h3"
                >
                  Appelez le {SERVICE.phone} (numéro fictif), du lundi au vendredi de 9&nbsp;h à
                  17&nbsp;h, ou écrivez à {SERVICE.email}.
                </Callout>
              </section>

              <section aria-labelledby="faq" className="space-y-6">
                <Heading as="h2" size="5" id="faq" className="scroll-mt-4">
                  Questions fréquentes
                </Heading>
                {/* Contenus facultatifs qu'on déplie à la demande : Accordion */}
                <Accordion type="single" collapsible>
                  {aide.faq.map((item) => (
                    <AccordionItem key={item.question} value={item.question}>
                      <AccordionTrigger>{item.question}</AccordionTrigger>
                      <AccordionContent>{item.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>
            </div>
          </Grid>
        </Container>
      </Section>
    </>
  )
}
