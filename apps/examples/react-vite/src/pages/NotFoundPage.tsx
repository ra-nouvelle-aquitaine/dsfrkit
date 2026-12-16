import { Artwork, Button, Container, Heading, Section, Text } from '@dsfrkit/react'
import { usePageTitle } from '../lib/page'
import { to } from '../lib/router'

/** Contenu d'erreur réutilisable : message, explication et lien de sortie. */
export function NotFoundContent({
  message,
  backHref,
  backLabel,
}: {
  message: string
  backHref: string
  backLabel: string
}) {
  return (
    <div className="flex flex-col items-start gap-6">
      <Text size="5" className="m-0">
        {message}
      </Text>
      <Text className="m-0 text-foreground-muted">
        Si vous avez saisi l’adresse, vérifiez qu’elle est correcte. Sinon, la page a peut-être été
        déplacée.
      </Text>
      <Button asChild>
        <a href={backHref}>{backLabel}</a>
      </Button>
    </div>
  )
}

/**
 * Page 404 du site public. Les pages institutionnelles du pied de page (mentions
 * légales, accessibilité…) n'existent pas dans la démonstration et mènent ici.
 */
export function NotFoundPage() {
  usePageTitle('Page non trouvée')

  return (
    <Section size="md">
      <Container size="xl">
        <div className="flex flex-col-reverse items-start gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Text size="2" className="mb-2 text-foreground-muted">
              Erreur 404
            </Text>
            <Heading as="h1" size="6" className="mb-6">
              Page non trouvée
            </Heading>
            <NotFoundContent
              message="La page que vous cherchez est introuvable. Excusez-nous pour la gêne occasionnée."
              backHref={to('/')}
              backLabel="Page d’accueil"
            />
          </div>
          <Artwork name="system/technical-error" size={160} />
        </div>
      </Container>
    </Section>
  )
}
