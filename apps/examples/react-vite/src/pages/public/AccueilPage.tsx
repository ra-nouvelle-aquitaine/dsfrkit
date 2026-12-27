import {
  RiArrowRightLineIcon,
  RiCalendarEventLineIcon,
  RiCheckLineIcon,
  RiFileList3LineIcon,
  RiMailLineIcon,
  RiTimeLineIcon,
} from '@dsfrkit/icons'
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
  Heading,
  Link,
  Section,
  Stepper,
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

/** Repères pratiques du Pass Cartable, sous les boutons d'action du bandeau. */
const reperes = [
  { icon: RiCalendarEventLineIcon, text: 'Demandes ouvertes jusqu’au 31 octobre 2026' },
  { icon: RiFileList3LineIcon, text: 'Justificatif de domicile, certificat de scolarité et RIB' },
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

/** Étapes du Pass Cartable, reprises dans l'aperçu de suivi du bandeau. */
const etapesPassCartable = aides[0].steps.map((step) => ({ title: step.title }))

/**
 * Aperçu du suivi d'une demande, en illustration du bandeau : ce que la famille
 * voit après le dépôt. De vrais composants (Stepper, Badge, Artwork) plutôt
 * qu'une image, qui suivent le thème sombre. Le pictogramme décoratif fait
 * partie de l'en-tête de la fiche, à côté du nom de l'aide.
 */
function ApercuSuivi() {
  return (
    <figure className="m-0 border border-[var(--border-default-grey)] bg-[var(--background-default-grey)] shadow-[var(--lifted-shadow)]">
      <figcaption className="flex items-center gap-2 border-b border-[var(--border-default-grey)] bg-[var(--background-alt-grey)] px-5 py-3 text-sm text-foreground-muted md:px-6">
        <RiMailLineIcon aria-hidden className="size-4 shrink-0" />
        Exemple de suivi d’une demande
      </figcaption>
      <div className="p-5 md:p-6">
        <div className="mb-5 flex items-start gap-4">
          <Artwork name="leisure/book" size={56} className="shrink-0" />
          <div className="min-w-0 flex-1">
            <Text weight="bold" className="m-0 text-lg text-foreground-title">
              Pass Cartable
            </Text>
            <Text size="1" className="m-0 text-foreground-muted">
              Léa, 5<sup>e</sup> · déposée le 8&nbsp;septembre
            </Text>
          </div>
          <Badge variant="info" size="sm" className="shrink-0">
            En cours
          </Badge>
        </div>
        <Stepper steps={etapesPassCartable} currentStep={2} titleAs="p" animated className="mb-0" />
        <Text size="1" className="m-0 mt-2 text-foreground-muted">
          <span className="font-bold">Étape suivante&nbsp;:</span> {etapesPassCartable[2]?.title}
        </Text>
        <dl className="m-0 mt-5 grid grid-cols-2 gap-4 border-t border-[var(--border-default-grey)] pt-4">
          <div>
            <dt className="text-sm text-foreground-muted">Montant accordé</dt>
            <dd className="m-0 font-bold text-foreground-title">80&nbsp;€</dd>
          </div>
          <div>
            <dt className="text-sm text-foreground-muted">Versement prévu</dt>
            <dd className="m-0 font-bold text-foreground-title">avant le 2 octobre</dd>
          </div>
        </dl>
      </div>
    </figure>
  )
}

/** Accueil du site public : promesse, accès aux aides, parcours, actualités. */
export function AccueilPage() {
  usePageTitle('Accueil')

  return (
    <>
      {/* ── Bandeau : promesse et actions à gauche, aperçu du suivi à droite ── */}
      <section className="bg-[var(--background-alt-blue-france)]">
        <Container size="xl" className="py-10 md:py-14">
          <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
            <Reveal className="md:col-span-7">
              <Heading
                as="h1"
                className="mb-5 text-4xl leading-tight [text-wrap:balance] md:text-5xl md:leading-[1.1]"
              >
                Les aides à la scolarité, en ligne et sans papier
              </Heading>
              <Text size="5" className="mb-8 max-w-xl text-foreground-muted [text-wrap:pretty]">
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
              <ul className="m-0 mt-6 list-none space-y-2 p-0 text-sm text-foreground-muted">
                {reperes.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-start gap-2">
                    <Icon
                      aria-hidden
                      className="mt-0.5 size-4 shrink-0 text-[var(--text-title-blue-france)]"
                    />
                    {text}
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
                    <CardFooter className="mt-auto pt-4">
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
