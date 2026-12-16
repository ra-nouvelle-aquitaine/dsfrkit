# Composant Upload

> Champ d'ajout de fichier DSFR (input type="file") avec libellé, aide et messages d'erreur ou de succès.

## Import
```tsx
import { Upload } from '@dsfrkit/react'
import type { UploadProps } from '@dsfrkit/react'
```

## Usage recommandé
Champ d'ajout de fichier DSFR (`input type="file"`) avec libellé, aide et messages d'erreur ou de succès.

**Aussi appelé :** file input, upload, ajout de fichier, pièce jointe, dropzone (react-dsfr `Upload`, DSFR `fr-upload`).

**Quand l'utiliser ?** Joindre un ou plusieurs documents à une démarche ou à un formulaire : justificatif, pièce jointe, photo.

**Ne pas l'utiliser pour :** proposer un fichier à télécharger : `Tile variant="download"` ou un `Link`.

**Bonnes pratiques :**
- `label` obligatoire ; `hint` indique les formats acceptés et la taille maximale (« Formats acceptés : PDF, JPG. Taille maximale : 10 Mo. ») ; l'attribut natif `accept` limite les formats proposés.
- `multiple` pour plusieurs fichiers ; `required` ajoute l'astérisque au libellé.
- `error` affiche le message et passe le champ en erreur (format ou poids refusé, fichier manquant) ; `success` confirme un fichier accepté.
- C'est un champ natif : on peut y déposer un fichier par glisser-déposer, mais il n'y a pas de grande zone de dépôt.
- Lister les fichiers déjà joints sous le champ, avec un bouton pour retirer chacun.

## Props et types
```ts
/**
 * Composant Upload (Téléchargement de fichiers) DSFR — fr-upload-group
 * Conforme : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/ajout-de-fichier
 *
 * @example
 * ```tsx
 * <Upload
 *   label="Ajouter des fichiers"
 *   hint="Format acceptés : PDF, DOCX — Taille max : 10 Mo"
 *   id="upload-1"
 * />
 *
 * <Upload
 *   label="Document justificatif"
 *   multiple
 *   error="Le fichier est trop volumineux"
 *   id="upload-2"
 * />
 * ```
 */

export interface UploadProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Label associé au champ */
  label: string
  /** Texte d'aide sous le label */
  hint?: string
  /** Message d'erreur (active l'état d'erreur) */
  error?: string
  /** Message de succès */
  success?: string
  /** Classe du conteneur externe */
  containerClassName?: string
}
```

## Storybook
Rubrique : `Inputs/Upload`
