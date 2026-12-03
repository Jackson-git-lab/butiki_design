# Butiki

Butiki permet à un commerçant d'ouvrir sa boutique en ligne en quelques minutes, depuis son téléphone, et d'encaisser ses clients par Wave, par carte Visa ou à la livraison. L'interface est en français, les prix en FCFA. Lancement en Côte d'Ivoire.

Ce dépôt contient le **design** du produit : l'identité de marque, le design system et l'architecture des interfaces. Les applications viendront s'y brancher.

## Organisation

```
docs/
  brand/                      Identité : guide, logos SVG, icônes PWA, script de génération
  ARCHITECTURE-INTERFACES.md  Plan du site, navigation et parcours de chaque interface
  DESIGN-SYSTEM.md            Principes, tokens, composants et règles d'usage
  DEVELOPPEMENT.md            De la maquette au produit : ce que chaque écran attend du back-end Spring Boot
packages/
  ui/                         @butiki/ui : shadcn/ui + Tailwind v4 + Hugeicons, thème Butiki, prototype
apps/                         Applications à venir (voir apps/README.md)
```

## Démarrer

Prérequis : Node.js 20 ou plus, pnpm 9.

```bash
pnpm install
pnpm dev        # prototype de l'espace commerçant et galerie, http://localhost:5173
pnpm build      # build du prototype
pnpm typecheck
```

## Contraintes qui guident le design

Elles viennent du cahier des charges (v1.3).

- **Mobile d'abord** : la cible est un smartphone Android d'entrée de gamme.
- **Réseau lent** : la vitrine doit s'afficher en moins de 3 s en 3G lente. Le chargement initial pèse moins de 300 Ko hors images, dont moins de 150 Ko de JavaScript compressé.
- **Polices système** et images en WebP ou AVIF.
- **Achat en 3 écrans au plus.** Une boutique doit pouvoir être publiée avec 5 produits en moins de 15 minutes.
- **Abonnements payants** : Essentiel à 5 000 FCFA, Pro autour de 15 000 FCFA (prix indicatif), Business à 40 000 FCFA par mois. Aucune commission sur les ventes.

## Auteur

Butiki est créé, conçu et développé par **Koffi Koffi Jacques-son**, développeur web à Abidjan (React, Next.js, Java et Spring Boot, Liferay, Python avec Django et FastAPI).

- E-mail : koffijackson21@gmail.com
- GitHub : https://github.com/Jackson-git-lab
