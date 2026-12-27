import { Alert, Button, Container, Heading, Section, Text } from '@dsfrkit/react'
import { useEffect, useRef, useState } from 'react'
import { DemandeForm } from '../../components/DemandeForm'
import { PageBreadcrumb } from '../../components/PageBreadcrumb'
import type { Aide } from '../../lib/aides'
import type { Demande } from '../../lib/demandes'
import { usePageTitle } from '../../lib/page'
import { to } from '../../lib/router'

/**
 * Démarche en ligne côté famille. Après l'envoi, le succès change la suite du
 * parcours (référence à conserver, prochaine étape) : c'est un `Alert` qui reste
 * affiché, pas un toast qui disparaît.
 */
export function DemandeEnLignePage({ aide }: { aide: Aide }) {
  const [created, setCreated] = useState<Demande | null>(null)
  const confirmationRef = useRef<HTMLDivElement>(null)
  usePageTitle(created ? `Demande envoyée - ${aide.title}` : `Faire une demande - ${aide.title}`)

  useEffect(() => {
    if (created) confirmationRef.current?.focus()
  }, [created])

  return (
    <Container size="xl">
      <PageBreadcrumb
        className="mb-6 pt-4"
        items={[
          { label: 'Accueil', href: to('/') },
          { label: aide.title, href: to(`/aides/${aide.id}`) },
          { label: 'Faire une demande' },
        ]}
      />
      <Section size="sm" className="pt-0 md:pt-0">
        <Heading as="h1" size="6" className="mb-8">
          Demande de {aide.title}
        </Heading>

        {created ? (
          <div ref={confirmationRef} tabIndex={-1} className="max-w-3xl space-y-6 outline-none">
            <Alert variant="success" title="Votre demande a bien été envoyée">
              Conservez sa référence, {created.reference}&nbsp;: elle vous sera demandée pour tout
              échange avec le service. Une réponse vous parviendra sous {aide.delay.toLowerCase()}.
            </Alert>
            <Text>
              Dans cette démonstration, la demande apparaît aussi dans l’espace de gestion.
            </Text>
            <div className="flex flex-wrap gap-4">
              <Button asChild>
                <a href={to(`/gestion/demandes/${created.id}`)}>Voir la demande côté agent</a>
              </Button>
              <Button asChild variant="secondary">
                <a href={to('/')}>Retour à l’accueil</a>
              </Button>
            </div>
          </div>
        ) : (
          <DemandeForm defaultAide={aide.id} onCreated={setCreated} />
        )}
      </Section>
    </Container>
  )
}
