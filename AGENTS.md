# DSFRKit : consignes pour les assistants

Monorepo pnpm et turbo : composants React conformes au DSFR (`packages/react`), jetons, preset Tailwind, icônes, CLI, et site de documentation (`apps/docs`).

- Structure et commandes : [DEVELOPMENT.md](./DEVELOPMENT.md).
- Commits (gitmoji), conventions des composants, étapes pour en ajouter un : [CONTRIBUTING.md](./CONTRIBUTING.md).
- Règles de design et d'accessibilité : [design.md](./design.md).

Tout est rédigé en français : code commenté, stories, commits, documentation.

## Avant de proposer un changement

1. `pnpm lint`, `pnpm typecheck`, `pnpm test` et `pnpm build` passent.
2. Si l'API ou la JSDoc d'un composant change : `pnpm generate:llms`, et commiter les fichiers produits.
3. Se demander : **est-ce que quelqu'un qui utilise DSFRKit dans son projet verra une différence ?**
   - Oui (composant, prop, rendu, changement à prévoir) : ajouter une note dans `apps/docs/nouveautes/`, dans la même branche. Elle est publiée telle quelle sur la page Nouveautés du site.
   - Non (correction ordinaire, dépendances, tests, documentation, CI, remaniement) : pas de note.

Le format et les règles de rédaction des notes sont dans [CONTRIBUTING.md, « Annoncer une nouveauté »](./CONTRIBUTING.md#annoncer-une-nouveauté). En bref : dire ce que l'on peut faire maintenant, pas ce qui a été modifié dans le code ; un exemple court ; une section « À faire » si le projet doit vérifier ou changer quelque chose ; ne pas remplir `version`.

## À ne pas modifier à la main

`CHANGELOG.md`, `apps/docs/public/llms.txt` et `apps/docs/public/llms/` sont générés.
