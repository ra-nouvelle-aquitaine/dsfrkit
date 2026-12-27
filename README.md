<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/logo-dark.svg" />
  <img src=".github/assets/logo-light.svg" width="360" alt="DSFRKit" />
</picture>

### Le Système de Design de l'État, prêt à l'emploi pour React

Plus de 60 composants accessibles, en clair comme en sombre, dont le code vous appartient.<br />
Construisez votre service public, pas ses boutons.

[**Commencer**](#démarrer-en-deux-minutes) · [**Voir les composants**](https://ra-nouvelle-aquitaine.github.io/dsfrkit/storybook/) · [Essayer la démo](https://ra-nouvelle-aquitaine.github.io/dsfrkit/example/) · [Documentation](https://ra-nouvelle-aquitaine.github.io/dsfrkit/) · [Nouveautés](https://ra-nouvelle-aquitaine.github.io/dsfrkit/nouveautes/)

[![npm](https://img.shields.io/npm/v/@dsfrkit/react.svg?label=%40dsfrkit%2Freact&color=000091)](https://www.npmjs.com/package/@dsfrkit/react)
[![CI](https://github.com/ra-nouvelle-aquitaine/dsfrkit/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/ra-nouvelle-aquitaine/dsfrkit/actions/workflows/ci.yml)
[![DSFR 1.15.4](https://img.shields.io/badge/DSFR-1.15.4-000091)](https://www.systeme-de-design.gouv.fr/)
[![React 18 et 19](https://img.shields.io/badge/React-18%20%7C%2019-000091)](https://react.dev/)
[![Licence etalab-2.0](https://img.shields.io/badge/licence-etalab--2.0-000091)](./LICENSE.md)

<a href="https://ra-nouvelle-aquitaine.github.io/dsfrkit/example/#/gestion">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/apercu-gestion-sombre.png" />
    <img src=".github/assets/apercu-gestion-clair.png" width="880" alt="Tableau de bord d'un service fictif construit avec DSFRKit : menu latéral à compteurs, indicateurs avec leur tendance, demandes à traiter en priorité avec leur motif et leur délai, graphique des dépôts et des décisions par semaine" />
  </picture>
</a>

<sub>Un tableau de bord complet, assemblé avec les composants et les couleurs de DSFRKit. <a href="https://ra-nouvelle-aquitaine.github.io/dsfrkit/example/#/gestion">Ouvrez-le</a>, tout fonctionne.</sub>

</div>

## Pourquoi DSFRKit ?

Respecter le DSFR ne devrait pas coûter des semaines de CSS. DSFRKit fournit les écrans courants d'un service public, déjà fidèles à la charte, et vous laisse la main sur le code.

| Ce que vous obtenez | Concrètement |
|---|---|
| 🇫🇷 **Fidèle au DSFR 1.15.4** | Couleurs, police Marianne, espacements, 102 pictogrammes officiels et plus de 3 000 icônes Remix, la famille d'icônes du DSFR. |
| ♿ **Pensé pour l'accessibilité** | Clavier, focus et lecteurs d'écran reposent sur les primitives [Radix UI](https://www.radix-ui.com/), pour viser le RGAA 4.1 et le niveau AA des WCAG 2.1. |
| 🧩 **Votre code, pas une boîte noire** | À la manière de [shadcn/ui](https://ui.shadcn.com/), la CLI copie les composants dans votre projet. Vous préférez une dépendance ? Le paquet npm est là aussi. |
| 🎨 **Tailwind CSS** | `bg-primary`, `text-destructive`… Les jetons du DSFR deviennent des classes, et suivent le thème. |
| 🌙 **Thème sombre inclus** | Clair, sombre ou préférence du système, sans une ligne de CSS en plus. |
| 🪶 **Léger** | Seuls les composants importés comptent : environ 12 ko compressés pour `Button`, 55 ko pour dix composants. |
| 🤖 **Prêt pour les assistants IA** | Un [`llms.txt`](https://ra-nouvelle-aquitaine.github.io/dsfrkit/llms.txt) et une fiche par module, générés depuis le code, pour que l'assistant écrive des écrans conformes. |

<div align="center">
<a href="https://ra-nouvelle-aquitaine.github.io/dsfrkit/example/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/apercu-public-sombre.png" />
    <img src=".github/assets/apercu-public-clair.png" width="880" alt="Page d'accueil d'un service fictif construite avec DSFRKit : en-tête officiel, menu, bandeau d'information et suivi d'une demande" />
  </picture>
</a>

<sub>Le même kit, côté site public : en-tête officiel, menu, bandeau d'information, étapes.</sub>
</div>

## Démarrer en deux minutes

**Avec la CLI**, qui prépare le projet et copie le code des composants dans `src/components/ui` :

```bash
pnpm dlx @dsfrkit/cli init
pnpm dlx @dsfrkit/cli add button alert card modal
```

> La commande `add` propose pour l'instant `button`, `alert`, `card`, `input`, `modal`, `select` et `themetoggle`. Tous les autres composants sont dans le paquet `@dsfrkit/react`, et les deux approches se combinent.

**Avec le paquet npm**, pour tout avoir d'un coup :

```bash
pnpm add @dsfrkit/react @dsfrkit/icons @dsfrkit/tokens
pnpm add -D @dsfrkit/config tailwindcss@3
```

<details>
<summary><b>Configurer Tailwind CSS</b> (deux fichiers, déjà faits par <code>init</code>)</summary>

```js
// tailwind.config.js
import dsfrPreset from '@dsfrkit/config'

export default {
  presets: [dsfrPreset],
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/@dsfrkit/react/dist/**/*.{js,mjs}'
  ],
}
```

```css
/* src/index.css */
@import '@dsfrkit/tokens/theme.css';
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground font-marianne antialiased;
  }
}
```

</details>

Puis utilisez les composants :

```tsx
import { Alert, Button, ThemeProvider, Toaster, toast } from '@dsfrkit/react'

export function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <Alert variant="success" title="Demande enregistrée">
        Vous pouvez suivre son avancement depuis votre espace.
      </Alert>

      <Button onClick={() => toast({ title: 'Brouillon enregistré', variant: 'success' })}>
        Enregistrer le brouillon
      </Button>

      <Toaster />
    </ThemeProvider>
  )
}
```

| Fournisseur | Rôle | Requis |
|-------------|------|--------|
| `ThemeProvider` | Thème clair, sombre ou système | Oui |
| `Toaster` | Affiche les notifications de `toast()` / `useToast()` | Si l'application utilise des toasts |
| `RouterProvider` | Navigation sans rechargement pour les liens internes | Non |

<details>
<summary><b>React Router, TanStack Router, Next.js</b> : brancher votre routeur</summary>

Avec le `RouterProvider`, les adresses internes (`/…`) de tous les composants — `Link`, `NavigationItem`, `Breadcrumb`, `Pagination`, `Summary`, `Tile`, `Footer`… — passent par le routeur, sans `asChild`. Les URL absolues, ancres `#`, protocoles (`mailto:`, `tel:`) et liens `target="_blank"` restent des liens natifs.

```tsx
import { Link, RouterProvider } from '@dsfrkit/react'
import { BrowserRouter, Link as RouterLink } from 'react-router-dom'

export function App() {
  return (
    <BrowserRouter>
      <RouterProvider
        Link={RouterLink}
        linkPropsAdapter={({ href, ...rest }) => ({ to: href, ...rest })}
      >
        {/* Adresse interne : navigation confiée au routeur, sans rechargement */}
        <Link href="/mes-demarches">Voir mes démarches</Link>
      </RouterProvider>
    </BrowserRouter>
  )
}
```

| Routeur | Configuration |
|---------|---------------|
| React Router | `<RouterProvider Link={Link} linkPropsAdapter={({ href, ...rest }) => ({ to: href, ...rest })}>` avec `Link` de `react-router-dom` |
| TanStack Router | Même adaptateur (`href` → `to`) avec `Link` de `@tanstack/react-router` |
| Next.js | `<RouterProvider Link={NextLink}>` : `next/link` accepte `href`, aucun adaptateur |

Voir le [guide d'installation et de routage](https://ra-nouvelle-aquitaine.github.io/dsfrkit/storybook/?path=/docs/installation--docs) pour les détails.

</details>

## Tout ce qu'il faut pour un service complet

| Catégorie | Composants |
|-----------|-----------|
| **Formulaires** | Autocomplete, Button, ButtonGroup, Calendar, Checkbox, FormGrid, Input (Textarea, PasswordInput), InputOTP, Radio (dont radio riche à pictogramme), Range, Select, Toggle, Upload |
| **Feedback** | Alert, Notice, Progress, Toast |
| **Data Display** | Accordion, Avatar, Badge, Callout, Card, DataList, Indicator, Skeleton, Table, Tag, Tile |
| **Overlay** | Command, DropdownMenu, HoverCard, Modal, Popover, Sheet, Tooltip |
| **Navigation** | Breadcrumb, Footer, Header, Navigation (menus et méga-menus, menu latéral), NavLink, Pagination, SkipLinks, Stepper, Summary, Tabs |
| **Typographie** | Code, Heading, Highlight, Kbd, Link, Quote, Text |
| **Layout** | AspectRatio, Box, Container, Flex, Grid, ScrollArea, Section, Separator |
| **Branding** | Artwork, ConsentBanner, Follow, Logo, ThemeToggle, Translate |
| **Fournisseurs et utilitaires** | RouterProvider, ThemeProvider, ThemeScript, useMediaQuery (et variantes), cn |

Chaque composant a sa page dans le [Storybook](https://ra-nouvelle-aquitaine.github.io/dsfrkit/storybook/) : variantes, props, quand l'utiliser et quand en choisir un autre.

## Construire avec une IA

Donnez [`llms.txt`](https://ra-nouvelle-aquitaine.github.io/dsfrkit/llms.txt) à votre assistant : il y trouve les exports, une fiche par module ([exemple avec `Modal`](https://ra-nouvelle-aquitaine.github.io/dsfrkit/llms/modal.md)), les bons usages et les props exactes. Il compose des écrans avec de vrais composants, au lieu d'inventer des classes.

`dsfrkit init` peut écrire les fichiers d'instructions de votre projet pour Copilot, Claude Code, Cursor, Windsurf ou Codex.

## Les paquets

| Package | Description |
|---------|-------------|
| [`@dsfrkit/react`](./packages/react) | Composants React (60+), fournisseurs de thème et de routage |
| [`@dsfrkit/tokens`](./packages/tokens) | Design tokens DSFR (couleurs, typographie, espacements) et `theme.css` (variables, polices) |
| [`@dsfrkit/config`](./packages/config) | Preset Tailwind CSS pour le DSFR |
| [`@dsfrkit/icons`](./packages/icons) | Icônes React (Remix Icon, standard du DSFR) |
| [`@dsfrkit/cli`](./packages/cli) | CLI : initialisation du projet, copie de composants, pictogrammes |

## Contribuer

Une idée, un composant manquant, un défaut ? [Ouvrez un ticket](https://github.com/ra-nouvelle-aquitaine/dsfrkit/issues) ou proposez une demande de fusion : [CONTRIBUTING.md](./CONTRIBUTING.md) explique comment faire, [DEVELOPMENT.md](./DEVELOPMENT.md) présente le dépôt.

Vous utilisez DSFRKit dans votre service ? Une étoile ⭐ aide les autres équipes publiques à le trouver.

## Licence

[Licence Ouverte 2.0](./LICENSE.md) (`etalab-2.0`), à l'exception de la fonte Marianne. Le DSFR, lui, est réservé aux sites et applications de l'État : vérifiez que votre service entre dans son [périmètre](https://www.systeme-de-design.gouv.fr/) avant de l'utiliser.

<div align="center">
<sub>Édité par la DSI de la Région académique Nouvelle-Aquitaine.</sub>
</div>
