# Composant ConsentBanner

> Bandeau de consentement aux cookies, fixé en bas de l'écran, conforme au modèle du DSFR et aux recommandations de la CNIL.

## Import
```tsx
import { ConsentBanner, ConsentBannerActions, ConsentBannerContent, ConsentBannerTitle } from '@dsfrkit/react'
```

## Usage recommandé
Bandeau de consentement aux cookies, fixé en bas de l'écran, conforme au modèle du DSFR et aux recommandations de la CNIL.

**Aussi appelé :** cookie banner, bandeau cookies, gestionnaire de consentement, `fr-consent-banner`.

**Quand l'utiliser ?** Quand le site dépose des traceurs soumis à consentement (mesure d'audience non exemptée, vidéos, cartes, réseaux sociaux), à la première visite et tant que l'utilisateur n'a pas fait son choix. Sans traceur soumis à consentement, pas de bandeau.

**Ne pas l'utiliser pour :** annoncer une maintenance ou une information de site (`Notice`) ni le résultat d'une action (`Alert`).

**Composition :** quatre composants, `ConsentBanner` > `ConsentBannerTitle` (rendu en `h2`) + `ConsentBannerContent` + `ConsentBannerActions`.

```tsx
<ConsentBanner>
  <ConsentBannerTitle>À propos des cookies</ConsentBannerTitle>
  <ConsentBannerContent>Nous utilisons des cookies...</ConsentBannerContent>
  <ConsentBannerActions>
    <Button>Tout accepter</Button>
    <Button>Tout refuser</Button>
    <Button variant="secondary">Personnaliser</Button>
  </ConsentBannerActions>
</ConsentBanner>
```

Les exemples montrent aussi deux compositions sans composant dédié :

- **Modale de personnalisation** — `Modal` avec `ModalContent size="lg"`, un choix par finalité ou par service.
- **Zone de remplacement** — remplace un contenu tiers bloqué (vidéo, carte) et permet d'accepter ce seul service.

**Bonnes pratiques :**
- Le composant n'est que l'affichage : l'application mémorise le choix, ne charge les scripts tiers qu'après accord et permet de rouvrir les préférences (lien « Gestion des cookies » dans le pied de page).
- « Tout refuser » est aussi visible et aussi simple que « Tout accepter ».
- Un lien vers la page « Données personnelles et cookies » dans `ConsentBannerContent`.

## Storybook
Rubrique : `Branding/ConsentBanner`
