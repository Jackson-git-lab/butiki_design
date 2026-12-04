# Butiki : consignes pour Claude Code

Butiki est un SaaS de boutiques en ligne pour les commerçants d'Afrique de l'Ouest (zone Wave), en français et en anglais. Il est pensé d'abord pour le mobile, doit tenir sur une connexion lente, et prend Wave, la carte Visa et le paiement à la livraison. Les prix sont en FCFA.

Ce dépôt contient **la maquette validée** : un prototype React complet qui fait foi pour le design, et le design system `@butiki/ui`. La prochaine étape consiste à **construire les vraies applications** à partir de cette maquette. Il n'y a ici ni serveur ni vrai paiement.

Créateur et développeur : Koffi Koffi Jacques-son (koffijackson21@gmail.com, github.com/Jackson-git-lab).

## Règles absolues

1. **Ne supprime aucun fichier sans autorisation.** Ne remplace pas aveuglément le travail existant : lis d'abord, modifie ensuite.
2. **Pas de fausses données ni de fausses fonctions présentées comme vraies dans le produit final** : pas de faux témoignages, de faux chiffres ni de faux paiements. Les données d'exemple et les simulations de la maquette (liste dans `docs/DEVELOPPEMENT.md`, § 1) ne passent jamais en production.
3. **Butiki ne garde jamais l'argent des clients.** Chaque commerçant encaisse sur son propre compte Wave Business ou son propre compte marchand carte. Une commande n'est « payée » que sur confirmation signée du prestataire (webhook).
4. **Le logo est validé : on n'y touche pas.** On utilise les fichiers de `docs/brand/logo/` tels quels : pas de nouveau dessin, pas d'autres couleurs, pas de déformation. Les règles sont dans `docs/brand/BRAND.md`.
5. Les logos Wave et Visa s'utilisent selon leurs chartes, sans laisser croire à un partenariat.
6. Conformité à la loi ivoirienne n° 2013-546 : identité du vendeur avant publication (art. 5), accusé de réception de commande (art. 22), offres par SMS seulement avec accord et « STOP » (art. 14 et 15), archivage de 10 ans (art. 40).

## Où se trouve quoi

| Chemin | Contenu |
|---|---|
| `packages/ui/src/` | Design system : composants shadcn (Radix + Tailwind v4), `styles/globals.css` (tokens clair et sombre), `lib/countries.ts` (10 pays Wave), `lib/utils.ts` (`formatMoney`) |
| `packages/ui/playground/` | **La maquette** : site public, création de compte, espace commerçant, boutique côté client (3 modèles), administration Butiki |
| `packages/ui/playground/main.tsx` | Routage par hash et liste de tous les écrans |
| `packages/ui/playground/store.ts`, `data.ts` | État simulé et données d'exemple (à remplacer par l'API) |
| `packages/ui/playground/storefront/i18n.ts`, `pages/i18n-merchant.ts` | Textes anglais validés : base des futurs fichiers `en.json` |
| `docs/brand/` | Identité de marque : `BRAND.md` et logos SVG |
| `docs/DESIGN-SYSTEM.md` | Principes, couleurs, composants, écrans, règles Apple appliquées |
| `docs/ARCHITECTURE-INTERFACES.md` | Arborescence et parcours de chaque interface |
| `docs/ETATS-DES-ECRANS.md` | Chargement, vide, erreur et hors connexion pour chaque écran |
| `docs/TON-ET-LEXIQUE.md`, `docs/MOUVEMENT.md` | Ton, vocabulaire, typographie française ; animations |
| `docs/DEVELOPPEMENT.md` | **De la maquette au produit** : ce que chaque écran attend du back-end Spring Boot, routes de l'API, ordre de travail |
| `docs/PLAN-DE-TEST.md` | Tests avec de vrais commerçants |
| `apps/README.md` | Les 4 applications à créer et leur pile technique |
| `tools/qa/audit.py` | Audit automatique de la maquette |

Le cahier des charges complet (`boutique_architecture.pdf`, v1.3) fait foi pour l'architecture. Demande-le si tu en as besoin : il n'est pas dans le dépôt.

## Commandes

```bash
pnpm install          # Node 20 ou plus, pnpm 9
pnpm dev              # maquette sur http://localhost:5173
pnpm typecheck
pnpm build
```

Écrans à ouvrir : `#/site` (site public), `#/bienvenue` (création de compte), `#/` (espace commerçant), `#/boutique` (boutique côté client), `#/admin` (administration). Le menu « Simuler » de la boutique change de modèle, de langue et d'état.

Audit (axe, débordements de 320 à 1 440 px, clair et sombre, typographie, cibles tactiles, erreurs console) :

```bash
pip install playwright && playwright install chromium && npm i --no-save axe-core
python3 tools/qa/audit.py   # avec pnpm dev lancé ; attendu : tout à 0
```

## Règles de design à respecter

- **Une seule couleur d'action, l'indigo** (`--primary`, #3A2FA8). Le texte coloré utilise `text-primary-ink`. Le safran (#E8A10C) sert d'accent seulement : jamais de texte safran, jamais de bouton safran.
- Chaque état (payée, en attente, échouée…) porte **une icône et un libellé**, jamais la couleur seule.
- **Typographie française** : espace insécable ` ` avant « : ; % » et à l'intérieur des « », espace fine ` ` avant « ? ! ». Dans un attribut JSX, écris `{"… …"}`. Apostrophe typographique « ’ ».
- Mobile d'abord, à partir de 320 px ; cibles tactiles de 44 px quand c'est possible (24 px au minimum).
- Mouvement : courbe `--ease-apple`. Respecter `prefers-reduced-motion`, `prefers-reduced-transparency` et `prefers-contrast` (déjà pris en charge dans `globals.css`).
- Textes : verbes simples, vouvoiement, pas de jargon. Le bouton et le message de confirmation emploient le même verbe. Voir `docs/TON-ET-LEXIQUE.md`.
- Polices : police système pour l'interface. Bricolage Grotesque pour les grands titres de la marque. Bodoni et Manrope seulement dans les modèles de boutique Élégance et Galerie.

## Pour construire les applications

1. Lis `docs/DEVELOPPEMENT.md` et `apps/README.md`.
2. Crée chaque application dans `apps/` et importe `@butiki/ui`. Ne copie pas les composants.
3. Reprends chaque écran de la maquette **à l'identique**, en remplaçant `useProto`/`data.ts` par des appels à l'API (TanStack Query) et le traducteur de la maquette par des clés de traduction.
4. Avant chaque commit : `pnpm typecheck`, puis l'audit sur les écrans touchés.
5. Messages de commit en français.
