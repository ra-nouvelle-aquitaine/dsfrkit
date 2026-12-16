# Composant Alert

> Alerte : message d'état persistant (erreur, succès, avertissement, information) affiché près de ce qu'il concerne.

## Import
```tsx
import { Alert, alertVariants } from '@dsfrkit/react'
import type { AlertProps } from '@dsfrkit/react'
```

## Usage recommandé
Alerte : message d'état persistant (erreur, succès, avertissement, information) affiché près de ce qu'il concerne.

**Aussi appelé :** alert (shadcn, MUI), message d'erreur, message de succès, encart d'état, `fr-alert`.

**Quand l'utiliser ?**
- Le résultat d'une action qui doit rester visible : échec d'un envoi, succès qui change la suite du parcours.
- Le récapitulatif des erreurs d'un formulaire, en tête du formulaire.
- Un message à l'affichage de la page : droits insuffisants, dossier clôturé, service indisponible pour cet usager.

**Ne pas l'utiliser pour :**
- Une erreur sur un champ : la prop `error` du champ (`Input`, `Select`, `Checkbox`…), jamais une `Alert` à côté.
- La confirmation brève d'une action réussie (enregistré, copié) : `toast()`.
- Une information temporaire qui concerne tout le site (maintenance, vigilance) : `Notice`.
- Un encadré éditorial dans un contenu : `Callout`.
- Demander une confirmation : `Modal` avec `ModalContent size="sm"`. Une alerte n'est jamais ouverte dans une `Modal` au chargement de la page.

**Bonnes pratiques :**
- `variant` selon le sens : `info` (par défaut), `success`, `warning`, `error`, ou `default` (gris, sans icône).
- `title` pour un titre court ; le détail va dans les enfants. Le titre est rendu en texte gras, pas en balise de titre.
- `size="sm"` pour une alerte compacte (une phrase, sans titre).
- `closable` ajoute un bouton de fermeture (libellé `closeLabel`, « Masquer le message » par défaut) ; l'alerte se masque seule et appelle `onClose`.
- Le composant porte `role="alert"` : il est annoncé dès son insertion. L'afficher à la suite de l'action qu'il commente, et ne pas empiler plusieurs alertes.

## Documentation et exemples
Variants de l'alerte DSFR
Conforme au design system : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/alerte

L'alerte DSFR a une bordure gauche épaisse colorée et des bordures fines sur les autres côtés

Composant Alert DSFR

@example
```tsx
<Alert variant="success" title="Succès" closable>
  Votre action a été effectuée avec succès.
</Alert>

<Alert variant="error">
  Une erreur est survenue.
</Alert>
```

## Props et types
```ts
export interface AlertProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'>,
    VariantProps<typeof alertVariants> {
  /**
   * Titre de l'alerte (accepte du texte ou un noeud React)
   */
  title?: React.ReactNode
  /**
   * Rend l'alerte refermable (ajoute un bouton croix)
   */
  closable?: boolean
  /**
   * Action déclenchée lors de la fermeture
   */
  onClose?: () => void
  /**
   * Libellé du bouton de fermeture pour l'accessibilité
   */
  closeLabel?: string
}
```

## Storybook
Rubrique : `Feedback/Alert`
