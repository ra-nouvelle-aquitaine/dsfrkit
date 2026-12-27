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

export type Agent = { id: string; name: string; initials: string; role: string }

/** Équipe d'instruction, inventée elle aussi. */
export const agents: Agent[] = [
  { id: 'camille', name: 'Camille Martin', initials: 'CM', role: 'Instructrice' },
  { id: 'sacha', name: 'Sacha Maquette', initials: 'SM', role: 'Instruction' },
  { id: 'nour', name: 'Nour Prototype', initials: 'NP', role: 'Instruction' },
  { id: 'alix', name: 'Alix Démo', initials: 'AD', role: 'Coordination' },
]

export const findAgent = (id: string) => agents.find((agent) => agent.id === id)

/** Agent connecté. */
export const currentAgent = agents[0]

/** Période de dépôt des demandes. */
export const CAMPAGNE = {
  debut: new Date(2026, 7, 24),
  fin: new Date(2026, 9, 31),
}
