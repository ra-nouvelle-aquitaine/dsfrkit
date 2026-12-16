/**
 * Service public inventé pour la démonstration : nom, numéros et adresses sont
 * fictifs et ne renvoient à aucun service ni aucune démarche réels.
 */
export const SERVICE = {
  name: 'Écoliance',
  tagline: 'Aides et démarches scolaires (service fictif)',
  agentTagline: 'Espace de gestion (service fictif)',
  /** Numéro fictif, au format d'un numéro non attribué. */
  phone: '01 99 00 00 00',
  email: 'contact@ecoliance.example',
  address: '1 rue de l’Exemple, 99000 Exempleville',
  demoNotice: 'Site de démonstration de DSFRKit : Écoliance est un service fictif.',
} as const

export const currentAgent = {
  name: 'Camille Martin',
  initials: 'CM',
  role: 'Instructrice',
}
