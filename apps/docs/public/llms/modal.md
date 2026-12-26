# Composant Modal

> Fenêtre de dialogue modale (Radix UI Dialog) qui se superpose à la page, bloque l'interaction avec le reste et concentre l'attention sur une confirmation ou une tâche courte.

## Import
```tsx
import { Modal, ModalClose, ModalContent, ModalDescription, ModalFooter, ModalHeader, ModalOverlay, ModalPortal, ModalTitle, ModalTrigger } from '@dsfrkit/react'
import type { ModalContentProps } from '@dsfrkit/react'
```

## Usage recommandé
Fenêtre de dialogue modale (Radix UI Dialog) qui se superpose à la page, bloque l'interaction avec le reste et concentre l'attention sur une confirmation ou une tâche courte.

**Aussi appelé :** Dialog, AlertDialog, boîte de dialogue, fenêtre modale, pop-up, lightbox, boîte de confirmation, `Dialog` / `AlertDialog` (shadcn), `Dialog` (MUI), `createModal` (react-dsfr), `fr-modal`. Il n'y a pas d'`AlertDialog` dans DSFRKit : une confirmation est une `Modal` avec `ModalContent size="sm"`.

**Quand l'utiliser ?**
- Confirmer une action destructive ou irréversible (supprimer, révoquer, envoyer définitivement) : `ModalContent size="sm"`, titre sous forme de question, conséquence dans `ModalDescription`, deux boutons dans `ModalFooter`.
- Une tâche courte et ciblée sans quitter la page : créer ou renommer un élément, formulaire de 1 à 5 champs, choix à valider : `size="md"` (défaut), `lg` si le formulaire a deux colonnes.

La première question n'est pas « quelle superposition ? » mais « faut-il une superposition ? ».

**Ne pas l'utiliser pour :**
- un contenu qu'on veut partager par une adresse, retrouver avec « Précédent », ou de plus de deux écrans de défilement → une page (ou une route imbriquée) ;
- consulter ou modifier un élément d'une liste en gardant la liste visible (détail d'une ligne de tableau, édition rapide) → `Sheet side="right"` ;
- des filtres de liste ou un panneau secondaire long (historique, commentaires, aide contextuelle, panier) → `Sheet` ;
- un petit contenu interactif ancré à un bouton (choix de colonnes, mini-formulaire d'un ou deux champs) → `Popover` ;
- une liste d'actions sur un élément → `DropdownMenu` ;
- un parcours en plusieurs étapes → une page par étape avec `Stepper` ;
- annoncer une information, à l'ouverture de la page ou après une action → `Notice`, `Alert` ou `toast()` (un message au chargement, comme des droits insuffisants, est un `Alert`) ;
- le menu mobile → déjà intégré à `Header` ;
- une palette de recherche et d'actions (Ctrl+K) → `CommandDialog`.

**Composition :**
- `Modal` — racine : `open`, `defaultOpen`, `onOpenChange` ;
- `ModalTrigger` — bouton d'ouverture (`asChild` + `Button`) ;
- `ModalContent` — fenêtre, avec `size` (`sm` 400 px, `md` 600 px par défaut, `lg` 800 px, comme les modales du DSFR ; `xl` et `full` au-delà). Elle inclut déjà le portail, le voile (`ModalPortal`, `ModalOverlay` : ne pas les ajouter) et le bouton « Fermer » en haut à droite ;
- `ModalHeader` > `ModalTitle` + `ModalDescription` ; contenu libre ; `ModalFooter` pour les actions ; `ModalClose` pour un bouton qui ferme.

**Bonnes pratiques :**
- **Un titre toujours** : `ModalTitle` donne son nom accessible à la fenêtre ; `ModalDescription` porte la conséquence ou la consigne. Ne pas ajouter de second bouton « Fermer » en haut : `ModalContent` le fournit.
- **Déclencheur** : `ModalTrigger asChild` + `Button` ; le focus revient au déclencheur à la fermeture.
- **Ouverture par programme** (depuis un `DropdownMenuItem`, une ligne de tableau, après un appel d'API) : `const [open, setOpen] = useState(false)` puis `<Modal open={open} onOpenChange={setOpen}>`, la `Modal` étant déclarée hors du menu. Depuis un `DropdownMenu`, passer `modal={false}` à ce dernier. Le rendu conditionnel (`{open && <Modal open …>}`) est aussi pris en charge : le focus revient à l'élément actif d'avant l'ouverture.
- **Pied** : `ModalFooter`, « Annuler » d'abord dans le code, en `variant="secondary"` dans `ModalClose asChild`, puis le bouton principal, qui s'affiche à droite sur grand écran et au-dessus sur mobile, où les boutons s'empilent.
- **Confirmation destructive** : bouton principal en `variant="danger"`, libellé qui reprend le verbe (« Supprimer le dossier »), jamais « OK » ni « Oui ». `onInteractOutside={(e) => e.preventDefault()}` sur `ModalContent` évite une fermeture accidentelle par un clic sur le voile.
- **Formulaire** : un `form` placé dans `ModalContent` englobe les champs **et** `ModalFooter` ; le bouton d'envoi est `type="submit"` (`loading` pendant l'appel), « Annuler » `type="button"`. Fermer après succès en passant `open` à `false`, pas avant la réponse ; les erreurs restent dans la modale, sur les champs (`error`), ou dans un `Alert` pour une erreur d'envoi. Les champs sont des `Input`, `Select`… avec leur `label`, sans `<label>` ajouté à côté. Une confirmation de succès peut suivre par `toast()`.
- **Jamais de superposition dans une superposition** : pas de `Modal` ouverte depuis une `Modal` ou un `Sheet`. Une confirmation depuis un `Sheet` se fait dans le pied du tiroir, ou après avoir fermé le tiroir.
- **Jamais à l'ouverture de la page.**
- **Dans une zone de la page** (aperçu, maquette, panneau d'application intégré) : `ModalContent container={element}` ouvre la modale dans cet élément au lieu de la fenêtre. Le conteneur doit être `relative overflow-hidden` ; le garder dans un état (`const [zone, setZone] = useState<HTMLElement | null>(null)` et `ref={setZone}`) pour qu'un nouveau rendu suive l'attache de la ref. La modale reste modale : le défilement de la page est bloqué et le reste de la page masqué aux lecteurs d'écran pendant l'ouverture. Sur petit écran, préférer le rendu par défaut, sur tout l'écran.
- **Taille et mobile** : en dessous de `md`, la fenêtre s'affiche en bas de l'écran, sur toute la largeur. Au-delà de 80 % de la hauteur de l'écran, le contenu défile : c'est le signe qu'une page ou un `Sheet` conviendrait mieux. `xl` et `full` sont à réserver aux cas rares.

## Documentation et exemples
Composant Modal (Dialog) DSFR
Utilise Radix UI Dialog pour l'accessibilité
Conforme au design system : https://www.systeme-de-design.gouv.fr/elements-d-interface/composants/modale

## Props et types
```ts
export interface ModalContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>,
    VariantProps<typeof modalContentVariants> {
  /**
   * Élément dans lequel ouvrir la modale, au lieu de la fenêtre entière (`document.body`).
   * Le voile et la fenêtre passent alors de `fixed` à `absolute` et se placent dans ce
   * conteneur (centrés, ou en bas sous `md`), qui doit être positionné et couper ce qui
   * dépasse : `className="relative overflow-hidden"`. La hauteur est limitée à celle du
   * conteneur et à celle de l'écran, la plus petite des deux ; au-delà, le contenu défile.
   *
   * La modale reste modale : pendant l'ouverture, le défilement de la page est bloqué et
   * le reste de la page est masqué aux technologies d'assistance (`aria-hidden`), comme
   * pour une modale plein écran (comportement de Radix Dialog). Tant que le conteneur vaut
   * `null` (ref pas encore attachée), la modale s'ouvre sur toute la fenêtre. À l'ouverture,
   * si elle dépasse de l'écran, la page défile jusqu'à elle (prévoir `scroll-mt-*` sous un
   * en-tête collant).
   */
  container?: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Portal>['container']
}
```

## Storybook
Rubrique : `Utils/Modal`
