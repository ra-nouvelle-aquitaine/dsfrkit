import { RiArrowRightLineIcon, RiCheckLineIcon, RiTimeLineIcon } from '@dsfrkit/icons'
import {
  Artwork,
  Badge,
  Button,
  Callout,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Container,
  DataList,
  Heading,
  Link,
  Progress,
  Section,
  Text,
  Tile,
} from '@dsfrkit/react'
import { Reveal } from '../../components/Reveal'
import { aides } from '../../lib/aides'
import { formatLongDate } from '../../lib/format'
import { usePageTitle } from '../../lib/page'
import { to } from '../../lib/router'
import { SERVICE } from '../../lib/service'

const actualites = [
  {
    date: '2026-09-02',
    title: 'Le Pass Cartable est ouvert pour la rentrée',
    description: 'Les demandes sont possibles jusqu’au 31 octobre pour tous les collégiens.',
    href: to('/aides/pass-cartable'),
  },
  {
    date: '2026-07-10',
    title: 'Une demande en ligne plus courte',
    description: 'Le formulaire passe de six à quatre étapes et garde votre saisie.',
    href: to('/aides/pass-cartable/demande'),
  },
  {
    date: '2026-06-18',
    title: 'Bourse Horizon numérique : nouveaux plafonds',
    description: 'Le montant maximal de la participation passe à 300 €.',
    href: to('/aides/horizon-numerique'),
  },
]

const chiffres = [
  { value: '5 min', label: 'pour déposer une demande' },
  { value: '3 sem.', label: 'de délai moyen de réponse' },
  { value: '100 %', label: 'en ligne, sans papier' },
]

const etapes = [
  {
    title: 'Je vérifie les conditions',
    description: 'Chaque aide indique son montant, son public et les pièces à fournir.',
  },
  {
    title: 'Je dépose ma demande',
    description: 'Quatre étapes, un récapitulatif à relire, des justificatifs en photo.',
  },
  {
    title: 'Je suis la réponse',
    description: 'Un courriel à chaque changement, et le versement sous quinze jours.',
  },
]

/**
 * Aperçu d'un suivi de demande, en illustration du hero : de vrais composants
 * (Badge, Progress, DataList) plutôt qu'une image, qui suivent le thème sombre.
 */
function ApercuSuivi() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="border border-[var(--border-default-grey)] bg-[var(--background-default-grey)] p-6 sm:pt-16 md:p-8 md:pt-16">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <Text size="1" className="m-0 text-foreground-muted">
              Demande ECO-2026-0042
            </Text>
            <Text weight="bold" className="m-0 text-foreground-title">
              Pass Cartable · Léa
            </Text>
          </div>
          <Badge variant="success" size="sm">
            Acceptée
          </Badge>
        </div>
        <div className="mb-2 flex justify-between text-sm">
          <span id="apercu-avancement">Avancement</span>
          <span>3 étapes sur 3</span>
        </div>
        <Progress value={100} aria-labelledby="apercu-avancement" className="mb-6" />
        <DataList.Root className="gap-3">
          <DataList.Item>
            <DataList.Label className="min-w-[8rem]">Montant</DataList.Label>
            <DataList.Value>80&nbsp;€</DataList.Value>
          </DataList.Item>
          <DataList.Item>
            <DataList.Label className="min-w-[8rem]">Versement</DataList.Label>
            <DataList.Value>le 2 octobre 2026</DataList.Value>
          </DataList.Item>
        </DataList.Root>
      </div>
      {/* Pictogramme posé en débord du panneau, comme une vignette */}
      <div
        aria-hidden="true"
        className="absolute -left-6 -top-8 hidden border border-[var(--border-default-grey)] bg-[var(--background-default-grey)] p-3 sm:block"
      >
        <Artwork name="buildings/school" size={64} />
      </div>
    </div>
  )
}

/** Accueil du site public : promesse, accès aux aides, parcours, actualités. */
export function AccueilPage() {
  usePageTitle('Accueil')

  return (
    <>
      {/* ── Hero : fond bleu très clair du DSFR, titre en taille « display » ── */}
      <section className="bg-[var(--background-alt-blue-france)]">
        <Container size="xl" className="py-12 md:py-20">
          <div className="grid items-center gap-12 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <Text
                size="2"
                weight="bold"
                className="mb-4 uppercase tracking-wide text-[var(--text-title-blue-france)]"
              >
                Rentrée 2026
              </Text>
              <Heading as="h1" className="mb-6 text-4xl leading-tight md:text-6xl md:leading-[1.1]">
                Les aides à la scolarité, en ligne et sans papier
              </Heading>
              <Text size="5" className="mb-8 max-w-xl text-foreground-muted">
                {SERVICE.name} aide les familles à financer les fournitures, l’équipement numérique
                et le transport, du collège au lycée.
              </Text>
              <div className="flex flex-wrap gap-4">
                {/* Ce sont des liens vers d'autres pages : Button asChild + <a> */}
                <Button
                  asChild
                  size="lg"
                  icon={<RiArrowRightLineIcon />}
                  iconPosition="end"
                  className="hover-nudge"
                >
                  <a href={to('/aides/pass-cartable/demande')}>Demander le Pass Cartable</a>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <a href={to('/aides/pass-cartable')}>Voir les conditions</a>
                </Button>
              </div>
              <ul className="m-0 mt-10 grid max-w-xl list-none grid-cols-3 gap-6 border-t border-[var(--border-default-blue-france)] p-0 pt-6">
                {chiffres.map((chiffre) => (
                  <li key={chiffre.label}>
                    <Text
                      weight="bold"
                      className="m-0 text-2xl text-[var(--text-title-blue-france)] md:text-3xl"
                    >
                      {chiffre.value}
                    </Text>
                    <Text size="2" className="m-0 text-foreground-muted">
                      {chiffre.label}
                    </Text>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={150} className="md:col-span-5">
              <ApercuSuivi />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── Accès aux aides : tuiles à pictogramme, apparition en cascade ── */}
      <Section size="md">
        <Container size="xl">
          <div className="mb-10 max-w-2xl">
            <Heading as="h2" size="5" className="mb-3">
              Trouver une aide
            </Heading>
            <Text className="m-0 text-foreground-muted">
              Trois aides, cumulables selon la situation de l’élève.
            </Text>
          </div>
          <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-3">
            {aides.map((aide, index) => (
              <li key={aide.id}>
                <Reveal delay={index * 100} className="hover-lift h-full">
                  <Tile
                    className="h-full"
                    title={aide.title}
                    description={aide.summary}
                    detail={aide.amount}
                    icon={<Artwork name={aide.pictogram} size={80} />}
                    href={to(`/aides/${aide.id}`)}
                  />
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* ── Parcours en trois temps : grands numéros, filet bleu ── */}
      <Section size="md" className="bg-background-alt">
        <Container size="xl">
          <Heading as="h2" size="5" className="mb-10">
            Comment ça marche&nbsp;?
          </Heading>
          <ol className="m-0 grid list-none gap-10 p-0 md:grid-cols-3 md:gap-8">
            {etapes.map((etape, index) => (
              <li key={etape.title}>
                <Reveal delay={index * 120}>
                  <div className="border-t-4 border-[var(--border-active-blue-france)] pt-6">
                    <Text
                      aria-hidden="true"
                      weight="bold"
                      className="m-0 mb-2 text-5xl leading-none text-[var(--text-title-blue-france)]"
                    >
                      {index + 1}
                    </Text>
                    <Heading as="h3" size="3" className="mb-2">
                      <span className="sr-only">Étape {index + 1}&nbsp;: </span>
                      {etape.title}
                    </Heading>
                    <Text className="m-0 text-foreground-muted">{etape.description}</Text>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-foreground-muted">
            <span className="inline-flex items-center gap-2">
              <RiCheckLineIcon aria-hidden className="size-5 text-success" />
              Saisie conservée si vous quittez la page
            </span>
            <span className="inline-flex items-center gap-2">
              <RiTimeLineIcon aria-hidden className="size-5 text-[var(--text-title-blue-france)]" />
              Réponse moyenne en trois semaines
            </span>
          </div>
        </Container>
      </Section>

      <Section size="md">
        <Container size="xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <Heading as="h2" size="5" className="mb-0">
              Actualités
            </Heading>
          </div>
          {/* Éléments hétérogènes avec résumé et lien : Card dans une grille */}
          <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-3">
            {actualites.map((actualite, index) => (
              <li key={actualite.title}>
                <Reveal delay={index * 100} className="hover-lift h-full">
                  <Card className="h-full">
                    <CardHeader>
                      <Text size="1" className="m-0 text-foreground-muted">
                        <time dateTime={actualite.date}>{formatLongDate(actualite.date)}</time>
                      </Text>
                      <CardTitle as="h3">{actualite.title}</CardTitle>
                      <CardDescription>{actualite.description}</CardDescription>
                    </CardHeader>
                    <CardFooter>
                      <Link href={actualite.href}>
                        Lire la suite<span className="sr-only">&nbsp;: {actualite.title}</span>
                      </Link>
                    </CardFooter>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal className="mt-16">
            <Callout
              title={'Vous êtes agent du service ?'}
              titleMarkup="h2"
              action={
                <Button asChild variant="secondary">
                  <a href={to('/gestion')}>Accéder à l’espace de gestion</a>
                </Button>
              }
            >
              Instruisez les demandes, suivez les pièces manquantes et enregistrez une demande reçue
              par courrier.
            </Callout>
          </Reveal>
        </Container>
      </Section>
    </>
  )
}
