# Exemple React + Vite

Application de démonstration de DSFRKit, publiée sur [ra-nouvelle-aquitaine.github.io/dsfrkit/example](https://ra-nouvelle-aquitaine.github.io/dsfrkit/example/). Elle sert de référence aux développeurs comme aux agents IA : chaque écran applique les règles de choix des composants (quelle superposition, quel message, quel champ) et le dit en commentaire.

Elle met en scène **Écoliance**, un service public **fictif** d’aides à la scolarité : aides, démarches, élèves, établissements, numéros (`01 99 00 00 00`) et adresses (`*.example`) sont inventés. Un bandeau le rappelle sur le site public, le pied de page et le menu de l’espace de gestion aussi.

## Écrans

| Adresse | Écran | Ce qu’il montre |
|---|---|---|
| `#/` | Accueil du site public | En-tête avec méga-menu, `Notice`, tuiles (`Tile`), actualités (`Card`), `Callout`, lettre d’information (`Follow`), pied de page |
| `#/aides/:id` | Page d’une aide | Fil d’Ariane, `Summary`, `DataList`, `Highlight`, `Callout`, FAQ en `Accordion` |
| `#/aides/:id/demande` | Demande en ligne (famille) | Formulaire en étapes ; succès en `Alert` qui reste affiché (la référence est à conserver) |
| `#/composants` | Démonstration des composants | Chaque composant avec la règle qui dit quand l’utiliser |
| `#/gestion` | Tableau de bord | Indicateurs cliquables avec leur contexte, demandes prioritaires et leur motif (`Table`, `Badge`, `Progress`), vues au choix (`ButtonGroup`), graphique en CSS avec son tableau équivalent, avancement par aide (`Artwork`), charge de l’équipe (`Avatar`), activité récente |
| `#/gestion/demandes` | Liste des demandes | Recherche, filtres dans un `Sheet`, colonnes dans un `Popover`, filtres actifs en `Tag`, sélection par `Checkbox`, aperçu dans un `Sheet`, suppression confirmée par une `Modal size="sm"`, pagination, état vide, `Skeleton` au chargement. Les filtres sont dans l’adresse (`?statut=…`, `?retard=oui`, `?instructeur=…`) : une vue filtrée se partage |
| `#/gestion/demandes/:id` | Fiche d’une demande | Page partageable : `Tabs` Informations / Documents / Historique, `DataList`, demande de pièce en `Modal` (tâche courte), suppression confirmée |
| `#/gestion/demandes/nouvelle` | Enregistrer une demande (agent) | `Stepper`, `DatePicker`, `Select` (7 classes), `Autocomplete` (64 établissements avec commune et UAI), `RadioGroup` riche, `Upload`, récapitulatif, `Alert` d’erreur, `toast()` de succès |

Les pages institutionnelles du pied de page n’existent pas : elles mènent à la page 404. Pour voir l’échec d’enregistrement du formulaire, saisir « Erreur » comme nom de l’élève.

## Organisation des fichiers

```
src/
├── main.tsx                 ThemeProvider (un seul, à la racine)
├── App.tsx                  table des routes, TooltipProvider, un seul <Toaster />
├── layouts/
│   ├── PublicLayout.tsx     site public : SkipLinks, Header + Navigation, Notice, Follow, Footer
│   └── GestionLayout.tsx    espace de gestion : Header avec actions, menu latéral, titre h1 et actions
├── pages/
│   ├── public/              AccueilPage, AidePage, DemandeEnLignePage, ComposantsPage
│   ├── gestion/             TableauDeBordPage, DemandesPage, DemandeDetailPage, NouvelleDemandePage
│   └── NotFoundPage.tsx
├── components/              Panneau, PrioritesTable et DepotsGraphique (tableau de bord), AgentAvatar,
│                            DemandeForm (formulaire en étapes partagé), FiltresDemandesSheet,
│                            DemandeApercuSheet, NotificationsPopover, CommandPalette, PageBreadcrumb,
│                            StatutBadge, FieldError
└── lib/                     données fictives (aides, établissements, demandes, agents), délais (suivi.ts),
                             filtres dans l’adresse (filtres.ts), routeur, utilitaires
```

Le routage passe par le fragment d’adresse (`#/gestion/demandes`) : le site est publié en statique sur GitHub Pages, sans serveur pour renvoyer `index.html` sur une adresse profonde. Les fragments sans `/` (`#main-content`, `#faq`) restent des ancres. Dans une vraie application, utiliser react-router ou TanStack Router avec `RouterProvider`. À chaque changement d’écran, le titre de l’onglet change et le focus va sur `<main>`.

Les données sont en mémoire (`src/lib/demandes.ts`), avec des délais simulés : aucune API. La date du jour y est figée au 15 octobre 2026 ; retards, échéances et indicateurs se calculent à partir d’elle.

## Lancer l'exemple

Depuis la racine du monorepo :

```bash
pnpm install
pnpm dev:example
```

## Intégrer DSFRKit dans votre projet React + Vite

L'exemple utilise le paquet npm, sans copie de composants.

1. **Installer les paquets**
   ```bash
   pnpm add @dsfrkit/react @dsfrkit/icons @dsfrkit/tokens
   pnpm add -D @dsfrkit/config tailwindcss postcss autoprefixer
   ```

2. **Configurer PostCSS** — `postcss.config.js` :
   ```js
   export default {
     plugins: {
       tailwindcss: {},
       autoprefixer: {},
     },
   }
   ```

3. **Configurer Tailwind** — `tailwind.config.js` :
   ```js
   import dsfrPreset from '@dsfrkit/config'

   export default {
     presets: [dsfrPreset],
     content: [
       './index.html',
       './src/**/*.{js,ts,jsx,tsx}',
       './node_modules/@dsfrkit/react/dist/**/*.{js,mjs}',
     ],
   }
   ```

4. **Importer le thème** — `src/index.css` :
   ```css
   @import '@dsfrkit/tokens/theme.css';

   @tailwind base;
   @tailwind components;
   @tailwind utilities;

   @layer base {
     body {
       @apply font-marianne bg-background text-foreground;
     }
   }
   ```

5. **Ajouter le fournisseur de thème** — `src/main.tsx` :
   ```tsx
   import { ThemeProvider } from '@dsfrkit/react'

   ReactDOM.createRoot(root).render(
     <ThemeProvider>
       <App />
     </ThemeProvider>
   )
   ```

6. **Utiliser les composants**
   ```tsx
   import { Button, Notice } from '@dsfrkit/react'

   export function App() {
     return (
       <>
         <Notice title="Service en maintenance dimanche de 2h à 6h." />
         <Button>Valider</Button>
       </>
     )
   }
   ```

Pour une navigation sans rechargement, ajoutez un `RouterProvider` avec le `Link` de votre routeur (voir le [README de `@dsfrkit/react`](../../../packages/react/README.md#fournisseurs)).
