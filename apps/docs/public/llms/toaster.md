# Composant Toaster

> Notification éphémère et non bloquante qui confirme brièvement qu'une action a réussi, puis disparaît d'elle-même.

## Import
```tsx
import { Toaster } from '@dsfrkit/react'
```

## Usage recommandé
Notification éphémère et non bloquante qui confirme brièvement qu'une action a réussi, puis disparaît d'elle-même.

**Aussi appelé :** toast, snackbar, notification flottante (shadcn `toast` ou Sonner, MUI `Snackbar`).

**Quand l'utiliser ?** Confirmation brève d'une action réussie, sans suite à donner : « Brouillon enregistré », « Lien copié », « Message envoyé ».

**Ne pas l'utiliser pour :**
- une erreur qui demande une action, un résultat qui doit rester visible ou le récapitulatif des erreurs d'un formulaire : `Alert`, près de ce qu'il concerne ;
- une erreur sur un champ : la prop `error` du champ ;
- une information temporaire qui concerne tout le site (maintenance, vigilance) : `Notice` ;
- un message affiché au chargement d'une page (droits insuffisants, dossier clôturé) : `Alert` ;
- demander une confirmation : `Modal`.

**Mise en place (obligatoire) :** montez **un seul** `<Toaster />` à la racine de l'application, par exemple dans le layout à côté du `ThemeProvider`. `toast()` et `useToast()` ne font qu'ajouter la notification à une file partagée : sans `Toaster` monté, rien ne s'affiche. Ils s'appellent ensuite depuis n'importe quel composant, sans prop ni contexte à transmettre.

```tsx
// Racine de l'application
<ThemeProvider>
  <App />
  <Toaster />
</ThemeProvider>

// N'importe où dans l'application
const { toast } = useToast()
toast({ title: 'Brouillon enregistré', variant: 'success' })
```

Les primitives `Toast`, `ToastTitle`, `ToastDescription`, `ToastAction` et `ToastClose` ne servent qu'à écrire un `Toaster` personnalisé : elles doivent alors être rendues dans un `ToastProvider` contenant un `ToastViewport`.

**Bonnes pratiques :**
- `toast` s'importe aussi directement depuis `@dsfrkit/react` et s'appelle hors composant (après une requête) ; il renvoie `id`, `dismiss` et `update`.
- Un `title` court, une `description` facultative ; `variant` : `default`, `success`, `error`, `warning`, `info`.
- `Toaster` affiche trois toasts au plus (`limit`, 3 par défaut).
- Ne jamais confier à un toast la seule trace d'une information ou le seul moyen d'agir : il disparaît.

## Documentation et exemples
Composant Toaster : zone d'affichage des toasts de l'application.

À monter **une seule fois**, à la racine de l'application (layout). `toast()`
et `useToast()` ne font qu'ajouter une notification à une file partagée :
sans `Toaster` monté, aucune notification ne s'affiche.

@example
```tsx
// Racine de l'application
<ThemeProvider>
  <App />
  <Toaster />
</ThemeProvider>

// Dans n'importe quel composant
const { toast } = useToast()
toast({ title: 'Brouillon enregistré', variant: 'success' })
```

## Storybook
Rubrique : `Feedback/Toast`
