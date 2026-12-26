# Contribuer à DSFRKit

Merci de votre intérêt pour DSFRKit ! Ce guide explique comment contribuer au projet.

## Prérequis

- Node.js >= 18
- pnpm >= 9
- Git

## Mise en route

```bash
# 1. Forker et cloner le repo
git clone https://github.com/<votre-username>/dsfrkit.git
cd dsfrkit

# 2. Installer les dépendances
pnpm install

# 3. Lancer le build initial
pnpm build

# 4. Lancer Storybook pour le développement
pnpm storybook
```

Pour les commandes détaillées et la structure du projet, consultez [DEVELOPMENT.md](./DEVELOPMENT.md).

## Workflow de contribution

1. **Forker** le repo sur GitHub.

2. **Cloner** votre fork et créer une branche depuis `main` :
   ```bash
   git clone https://github.com/<votre-username>/dsfrkit.git
   cd dsfrkit
   git checkout -b feat/mon-composant main
   ```

3. **Développer** votre fonctionnalité ou correction.

4. **Vérifier** que tout passe :
   ```bash
   pnpm lint        # Lint (Biome)
   pnpm typecheck   # Vérification TypeScript
   pnpm build       # Build complet
   ```

5. **Commiter** avec un gitmoji :
   ```bash
   git commit -m "✨ ajouter composant Slider"
   ```

6. **Pousser** votre branche sur votre fork et ouvrir une **Pull Request** vers `main`.

## Conventions de commit

Ce projet utilise [semantic-release-gitmoji](https://github.com/momocow/semantic-release-gitmoji) pour le versioning sémantique automatique. Les règles de release sont définies dans `.releaserc.yml`.

### Major (breaking change)

| Emoji | Signification |
|-------|--------------|
| `💥` | Breaking change |

### Minor (nouvelle fonctionnalité)

| Emoji | Signification |
|-------|--------------|
| `✨` | Nouvelle fonctionnalité |
| `🎨` | Amélioration de la structure / format |
| `♿` | Accessibilité |

### Patch (correctif)

| Emoji | Signification |
|-------|--------------|
| `🐛` | Correction de bug |
| `🩹` | Correction simple |
| `🔒` | Correction de sécurité |
| `⚡` | Performance |
| `💄` | UI / style |
| `♻️` | Refactoring |
| `🔧` | Configuration |
| `📝` | Documentation |
| `🏗️` | Architecture |
| `✅` | Tests |
| `🔥` | Suppression de code / fichiers |
| `🚚` | Déplacement / renommage |
| `📦` | Dépendances |
| `🌐` | Internationalisation |
| `🍱` | Assets |
| `🚀` | Déploiement |
| `🔖` | Release / tag de version |

## Ajouter un composant

1. Créer le fichier dans `packages/react/src/components/ui/mon-composant.tsx`
2. Exporter le composant dans `packages/react/src/index.ts`
3. Ajouter l'entrée dans `packages/react/tsup.config.ts`
4. Créer la story dans `apps/docs/src/stories/MonComposant.stories.tsx`, avec `component` et `parameters.docs.description.component` dans la méta (reprise dans `llms.txt`)
5. Ajouter les tests dans `packages/react/src/components/ui/mon-composant.test.tsx`
6. Régénérer la documentation pour les IA : `pnpm generate:llms`
7. Écrire la note de nouveauté (voir [Annoncer une nouveauté](#annoncer-une-nouveauté))
8. Vérifier que le lint, le typecheck, les tests et le build passent

### Conventions pour les composants

- Utiliser `React.forwardRef` pour transférer les refs
- Exporter les types de props (ex: `export type MonComposantProps = ...`)
- Utiliser `cn()` pour la fusion des classes Tailwind
- Les icônes importées doivent se terminer par `Icon` (ex: `CloseIcon`, `InfoIcon`)
- Les commentaires `biome-ignore` doivent être rédigés en français
- Suivre les patterns DSFR pour les couleurs, espacements et typographies

## Annoncer une nouveauté

La page [Nouveautés](https://ra-nouvelle-aquitaine.github.io/dsfrkit/nouveautes/) du site présente ce que chaque version apporte aux projets qui utilisent DSFRKit. Elle est rédigée à la main, contrairement aux `CHANGELOG.md`, générés depuis les commits.

**Écrire une note** quand le changement se voit dans un projet :
- un composant, une prop ou une commande de plus ;
- un rendu, une accessibilité ou un poids nettement meilleurs ;
- un changement à prévoir : rendu différent, prop dépréciée, rupture.

**Ne pas en écrire** pour une correction de bug ordinaire, une mise à jour de dépendances, de la documentation, des tests, la CI ou un remaniement interne : le `CHANGELOG.md` suffit.

La note est un fichier `apps/docs/nouveautes/<nom-court>.md`, ajouté dans la même demande de fusion que le code :

````md
---
titre: Le sommaire suit la lecture
type: nouveau
composants: Summary
---

Avec `trackSection`, `Summary` met en évidence la section en cours de lecture.

```tsx
<Summary trackSection items={items} />
```
````

| Champ | Valeur |
|-------|--------|
| `titre` | Ce que l'on peut faire maintenant, en une ligne, sans jargon ni nom de fichier |
| `type` | `nouveau`, `ameliore` ou `a-adapter` |
| `composants` | Facultatif. Noms de stories séparés par des virgules (`Modal, Sheet`), pour les liens vers Storybook |
| `paquet` | Facultatif. `cli`, `config`, `icons` ou `tokens` si la nouveauté ne concerne que ce paquet ; sinon `react`, par défaut |
| `version` | À ne pas remplir : elle vient du tag du paquet publié avec la note. Utile seulement pour une note écrite après coup, ou renommée une fois publiée |

- Une à trois phrases, du point de vue de qui utilise le composant, puis un exemple court si une prop ou un composant s'ajoute.
- Une note `a-adapter` se termine par une section `## À faire` : quoi vérifier ou changer, et comment.
- Le format se limite aux paragraphes, aux listes `- `, au code et à `## À faire`. Une note mal formée fait échouer le build.
- Une nouveauté par note. Si une branche complète une nouveauté pas encore publiée, compléter sa note plutôt qu'en ajouter une.

La CI affiche un avertissement, sans bloquer, quand un commit `✨` ou `💥` touche un paquet sans note.

## Signaler un bug

Ouvrez une [issue GitHub](https://github.com/ra-nouvelle-aquitaine/dsfrkit/issues) avec :
- La version de `@dsfrkit/react`
- Les étapes pour reproduire le bug
- Le comportement attendu vs observé

## Licence

En contribuant, vous acceptez que vos contributions soient publiées sous la même licence que le projet.
