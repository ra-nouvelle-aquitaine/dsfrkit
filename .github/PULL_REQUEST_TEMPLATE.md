## Description
<!-- Résumez les changements que vous avez apportés -->

## Problème lié
<!-- Si votre PR corrige une issue existante, liez-la ici (ex: Fixes #123) -->

## Tâches réalisées
<!-- Détaillez succinctement les éléments résolus -->
- [ ] Ajout/Modification du composant X

## Type de modification
<!-- Veuillez cocher la case appropriée -->
- [ ] 🐛 Correction de bug (modification non bloquante qui corrige un problème)
- [ ] ✨ Nouvelle fonctionnalité (modification non bloquante qui ajoute une fonctionnalité)
- [ ] 💥 Changement bloquant (correction ou fonctionnalité qui obligerait à modifier le code existant des utilisateurs)
- [ ] 📝 Mise à jour de la documentation

## Checklist de vérification avant de fusionner
- [ ] J'ai lu le document \`CONTRIBUTING.md\`.
- [ ] Mon code respecte les standards de DSFRKit (composants accessibles, sans tailwind brut si on surpasse le standard, respect strict des couleurs gouvernementales, etc.).
- [ ] Le projet compile correctement avec mon changement (\`pnpm build\`).
- [ ] Si j'ai modifié un composant (nouvelle prop, etc.), j'ai mis à jour sa description JSDoc.
- [ ] Si le changement se voit dans un projet qui utilise DSFRKit, j'ai ajouté une note dans \`apps/docs/nouveautes\` (voir « Annoncer une nouveauté » dans \`CONTRIBUTING.md\`).
- [ ] Mon code passe les validations de lint et formatage via Biome (\`pnpm format\`).
