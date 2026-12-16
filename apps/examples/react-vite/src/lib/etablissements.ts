/**
 * Établissements fictifs : noms, communes et codes UAI inventés (le préfixe 999
 * ne correspond à aucun département). La liste est longue et ses libellés se
 * ressemblent : on la propose avec `Autocomplete` et une description, pas un `Select`.
 */

export type Etablissement = {
  uai: string
  name: string
  commune: string
  type: 'Collège' | 'Lycée'
}

const communes = [
  'Exempleville',
  'Saint-Démo',
  'Bourg-Fictif',
  'Val-d’Essai',
  'Maquette-les-Bains',
  'Prototype-sur-Mer',
  'Les Échantillons',
  'Mont-Modèle',
]

const noms = [
  'des Tilleuls',
  'des Marronniers',
  'du Belvédère',
  'de la Source',
  'des Quatre-Vents',
  'du Vieux-Port',
  'des Coteaux',
  'de la Clairière',
]

export const etablissements: Etablissement[] = noms.flatMap((nom, nomIndex) =>
  communes.map((commune, communeIndex) => {
    const index = nomIndex * communes.length + communeIndex
    const type = index % 3 === 0 ? 'Lycée' : 'Collège'
    return {
      uai: `999${String(index + 1).padStart(4, '0')}${String.fromCharCode(65 + (index % 26))}`,
      name: `${type} ${nom}`,
      commune,
      type,
    }
  })
)

export const findEtablissement = (uai: string) => etablissements.find((e) => e.uai === uai)

/** Options prêtes pour `Autocomplete` : la commune et l'UAI en seconde ligne. */
export const etablissementOptions = etablissements.map((etablissement) => ({
  value: etablissement.uai,
  label: etablissement.name,
  description: `${etablissement.commune} · UAI ${etablissement.uai}`,
}))
