/**
 * Aides fictives proposées par le service de démonstration Écoliance.
 * Montants, conditions et délais sont inventés.
 */

export type AideId = 'pass-cartable' | 'horizon-numerique' | 'aide-trajet'

export type Aide = {
  id: AideId
  title: string
  /** Phrase courte pour les tuiles et le menu. */
  summary: string
  /** Pictogramme DSFR (composant Artwork). */
  pictogram: string
  amount: string
  audience: string
  delay: string
  steps: { title: string; description: string; pictogram: string }[]
  documents: string[]
  faq: { question: string; answer: string }[]
}

export const aides: Aide[] = [
  {
    id: 'pass-cartable',
    title: 'Pass Cartable',
    summary: 'Une aide forfaitaire pour les fournitures de rentrée des collégiens.',
    pictogram: 'leisure/book',
    amount: '80 € par élève',
    audience: 'Élèves scolarisés en collège dans le département fictif d’Exemple',
    delay: '3 semaines en moyenne',
    steps: [
      {
        title: 'Déposer la demande en ligne',
        description:
          'Renseignez l’élève, son établissement et joignez un justificatif de domicile.',
        pictogram: 'document/document-add',
      },
      {
        title: 'Instruction par le service',
        description: 'Un agent vérifie la demande et peut vous demander une pièce complémentaire.',
        pictogram: 'document/document-search',
      },
      {
        title: 'Versement de l’aide',
        description: 'L’aide est versée sur le compte du responsable légal sous quinze jours.',
        pictogram: 'institutions/money',
      },
    ],
    documents: [
      'Justificatif de domicile de moins de 3 mois',
      'Certificat de scolarité de l’année en cours',
      'Relevé d’identité bancaire du responsable légal',
    ],
    faq: [
      {
        question: 'Peut-on faire une demande pour plusieurs enfants ?',
        answer:
          'Oui. Déposez une demande par élève\u00a0; les justificatifs peuvent être les mêmes.',
      },
      {
        question: 'Jusqu’à quand peut-on déposer une demande ?',
        answer: 'Jusqu’au 31 octobre de l’année scolaire en cours.',
      },
    ],
  },
  {
    id: 'horizon-numerique',
    title: 'Bourse Horizon numérique',
    summary: 'Une participation à l’achat d’un ordinateur pour les lycéens.',
    pictogram: 'digital/coding',
    amount: 'Jusqu’à 300 €',
    audience: 'Lycéens de seconde dont la famille répond aux conditions de ressources',
    delay: '5 semaines en moyenne',
    steps: [
      {
        title: 'Vérifier son éligibilité',
        description: 'Le montant dépend du quotient familial du foyer.',
        pictogram: 'digital/search',
      },
      {
        title: 'Déposer la demande et la facture',
        description: 'Joignez la facture d’achat datée de l’année scolaire en cours.',
        pictogram: 'document/document-add',
      },
      {
        title: 'Versement de l’aide',
        description: 'L’aide est versée après validation de la facture.',
        pictogram: 'institutions/money',
      },
    ],
    documents: [
      'Facture d’achat de l’équipement',
      'Attestation de quotient familial',
      'Relevé d’identité bancaire du responsable légal',
    ],
    faq: [
      {
        question: 'Un ordinateur d’occasion est-il accepté ?',
        answer: 'Oui, s’il est vendu par un professionnel qui fournit une facture.',
      },
    ],
  },
  {
    id: 'aide-trajet',
    title: 'Aide Trajet',
    summary: 'Le remboursement d’une partie des frais de transport scolaire.',
    pictogram: 'map/compass',
    amount: '50 % de l’abonnement',
    audience: 'Élèves domiciliés à plus de 3 km de leur établissement',
    delay: '4 semaines en moyenne',
    steps: [
      {
        title: 'Souscrire l’abonnement',
        description: 'Achetez l’abonnement annuel auprès du réseau de transport.',
        pictogram: 'map/map-pin',
      },
      {
        title: 'Déposer la demande',
        description: 'Joignez l’attestation d’abonnement et un justificatif de domicile.',
        pictogram: 'document/document-add',
      },
      {
        title: 'Remboursement',
        description: 'Le remboursement intervient en une fois, en fin de trimestre.',
        pictogram: 'institutions/money',
      },
    ],
    documents: ['Attestation d’abonnement annuel', 'Justificatif de domicile de moins de 3 mois'],
    faq: [
      {
        question: 'L’aide couvre-t-elle les trajets en train ?',
        answer: 'Oui, pour les abonnements scolaires régionaux.',
      },
    ],
  },
]

export const findAide = (id: string) => aides.find((aide) => aide.id === id)
