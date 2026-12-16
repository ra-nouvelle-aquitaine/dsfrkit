# @dsfrkit/tokens

[![npm](https://img.shields.io/npm/v/@dsfrkit/tokens.svg)](https://www.npmjs.com/package/@dsfrkit/tokens)
[![Licence](https://img.shields.io/npm/l/@dsfrkit/tokens.svg)](https://github.com/ra-nouvelle-aquitaine/dsfrkit/blob/main/LICENSE.md)

**@dsfrkit/tokens** rassemble les design tokens du [Système de Design de l'État français (DSFR)](https://www.systeme-de-design.gouv.fr/) pour DSFRKit : valeurs TypeScript pour la configuration, et feuille de styles `theme.css` avec les variables de couleur et les polices.

[Documentation](https://ra-nouvelle-aquitaine.github.io/dsfrkit/) · [Storybook](https://ra-nouvelle-aquitaine.github.io/dsfrkit/storybook/) · [Exemple en ligne](https://ra-nouvelle-aquitaine.github.io/dsfrkit/example/) · [llms.txt](https://ra-nouvelle-aquitaine.github.io/dsfrkit/llms.txt) · [GitHub](https://github.com/ra-nouvelle-aquitaine/dsfrkit)

## Installation

```bash
pnpm add @dsfrkit/tokens
```

## Import CSS (variables et polices)

`theme.css` contient :

- les variables de couleur du DSFR (palette et tokens de décision comme `--background-default-grey` ou `--text-action-high-blue-france`), pour les thèmes clair et sombre (`.dark`, `[data-theme="dark"]`, `[data-fr-theme="dark"]`) ;
- les déclarations `@font-face` de Marianne et Spectral, avec les fichiers de police inclus dans le paquet.

Importez-le en tête de votre feuille de styles principale :

```css
@import '@dsfrkit/tokens/theme.css';
```

Les classes Tailwind sémantiques du preset [`@dsfrkit/config`](../config) (`bg-background`, `text-foreground`, `bg-primary`…) reposent sur ces variables.

## Usage en TypeScript

```ts
import { colors, screens, spacing, typography } from '@dsfrkit/tokens'

const bleuFrance = colors['blue-france'].sun // '#000091'
const police = typography.fontFamily.marianne
const espacement = spacing[4] // '1rem'
const pointDeRupture = screens.lg // '62em' (992px)
```

Sous-chemins disponibles : `@dsfrkit/tokens/colors`, `@dsfrkit/tokens/typography`, `@dsfrkit/tokens/spacing`.

## Contenu

- **colors** — sous-ensemble typé des couleurs DSFR les plus utilisées (valeurs hexadécimales)
- **DSFR_VERSION** — version de `@gouvfr/dsfr` dont proviennent les jetons et les polices
- **cssVariables** — correspondance entre les noms sémantiques Tailwind et les variables de `theme.css`
- **theme.css** — variables de décision et palette CSS complète, synchronisées depuis le paquet officiel, et polices
- **typography** — familles Marianne et Spectral, tailles (texte et titres mobile / desktop), graisses, interlignages
- **spacing** — échelle d'espacements (base 8px)
- **screens** — points de rupture DSFR (`sm` 576px, `md` 768px, `lg` 992px, `xl` 1248px)
- **borderRadius** — rayons de bordure
- **boxShadow** — ombres et élévation

## Développement

Dans le monorepo, `theme.css` et les polices sont copiés dans `dist/` au build (et au lancement du mode `dev`). Si l'import `@dsfrkit/tokens/theme.css` échoue avec `ENOENT`, reconstruisez le paquet :

```bash
pnpm --filter @dsfrkit/tokens build
```

## Synchronisation avec le DSFR

Les variables et les polices proviennent du paquet officiel [`@gouvfr/dsfr`](https://www.systeme-de-design.gouv.fr/), actuellement en version **1.15.4**. Cette version est inscrite en tête de `dsfr-variables.css` et exportée par le paquet :

```ts
import { DSFR_VERSION } from '@dsfrkit/tokens' // '1.15.4'
```

Pour régénérer les fichiers, épinglez la version visée (sans épinglage, le script prend la dernière version stable publiée sur npm) :

```bash
DSFR_VERSION=1.15.4 pnpm --filter @dsfrkit/tokens sync:dsfr
```

Le script réécrit `src/dsfr-variables.css`, `src/dsfr-version.ts`, `src/theme.css` et les polices de `src/fonts`. Évitez les pré-versions (`-rc`) pour une publication.
