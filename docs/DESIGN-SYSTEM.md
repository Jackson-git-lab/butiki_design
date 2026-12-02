# Design system Butiki

Version 0.2. Paquet : `packages/ui`, publié dans le monorepo sous le nom `@butiki/ui`.

Prototype de l'espace commerçant et galerie de composants : `pnpm dev`.

## Choix techniques

| Sujet | Choix | Pourquoi |
|---|---|---|
| Composants | **shadcn/ui** (style new-york v4), bâti sur **Radix UI** | C'est la référence du marché en React. Accessibilité gérée par Radix (focus, clavier, ARIA). Le code des composants est dans le dépôt, donc entièrement modifiable, sans boîte noire |
| Styles | **Tailwind CSS v4** | Thème centralisé dans des variables CSS. Seul le CSS réellement utilisé est généré |
| Icônes | **Hugeicons** (`@hugeicons/react` et `@hugeicons/core-free-icons`, licence MIT) | Bibliothèque gérée nativement par shadcn/ui. Plus de 4 500 icônes gratuites en style trait arrondi. Seules les icônes importées sont embarquées |
| Notifications | sonner | Choix par défaut de shadcn/ui |
| Recherche ⌘K | cmdk | Choix par défaut de shadcn/ui |

**Pourquoi pas Polaris, le design system de Shopify ?** Sa licence n'autorise une application indépendante de Shopify qu'à condition d'être « dissemblable et visuellement distincte » des produits Shopify. Le brief impose aussi une identité 100 % originale. On reprend donc les **standards d'ergonomie** d'un admin e-commerce, sans copier l'interface de Shopify :
- un fond gris avec des cartes blanches ;
- un en-tête de page avec l'action principale à droite ;
- des listes avec vues filtrées et sélection multiple ;
- une fiche de commande en deux colonnes ;
- un guide de démarrage.

## Direction visuelle : un admin pro, une finition Apple

- **Typographie :** police système (SF Pro sur Apple, Roboto sur Android), aucun téléchargement. Approche resserrée sur les titres, chiffres à chasse fixe pour les montants.
- **Surfaces :** fond « groupé » `#F2F2F7` à la manière d'iOS, cartes blanches sans bordure, ombres très douces. La barre latérale a la couleur du fond, et l'élément actif devient une carte blanche.
- **Matières :** barre du haut et barre d'onglets translucides (flou et saturation), avec un repli opaque si le navigateur ne gère pas le flou.
- **Couleur :** l'indigo Butiki est la seule couleur d'action. Le safran est réservé à la marque. Les états (payé, en attente, échoué…) ont des couleurs douces, toujours avec une icône et un libellé.
- **Mouvement :** pression visible au toucher (`scale 0,98`), courbe de feuille iOS sans rebond, animations réduites si l'utilisateur le demande.
- **Mobile d'abord :**
  - barre d'onglets en bas, avec « Plus » qui ouvre le menu complet ;
  - champs de 44 px de haut et texte de 16 px (pas de zoom automatique sur iOS) ;
  - barre « Enregistrer » flottante au-dessus des onglets.

## Thème

Le thème est dans `src/styles/globals.css`. Ce sont des variables CSS au format shadcn/ui, plus celles propres à Butiki :

| Variables | Rôle |
|---|---|
| `--background`, `--card`, `--foreground`, `--muted-foreground`, `--border`, `--input` | Surfaces et texte |
| `--primary` | Fond des boutons et contrôles actifs : `#3A2FA8` en clair, `#5E52DB` en sombre, toujours avec du texte blanc |
| `--primary-ink` (classe `text-primary-ink`) | Indigo en texte, icône ou logo : `#3A2FA8` en clair, `#B3A8FF` en sombre. Ne jamais écrire `text-primary` |
| `--ring` | Contour de focus |
| `--success`, `--warning`, `--danger`, `--info` et leurs versions `-soft` | États métier |
| `--safran`, `--safran-soft` | Marque |
| `--radius` (12 px) | Rayons dérivés : sm 8, md 10, lg 12, xl 16, 2xl 20 |
| `--shadow-card`, `--shadow-pop` | Élévation |
| `--ease-apple` | Courbe d'animation |

Le mode sombre s'active avec la classe `.dark` sur `<html>`. Le composant `ThemeToggle` (`theme-toggle.tsx`), dans la barre du haut, propose trois choix : Automatique (réglage du système), Clair ou Sombre. Le choix est retenu sur l'appareil (`localStorage`, clé `butiki-theme`), et un petit script dans `index.html` l'applique avant l'affichage pour éviter un éclair de couleur.

## Composants

**De shadcn/ui** (`src/components/ui/`), adaptés au thème et traduits en français :
- alert, avatar, badge, breadcrumb, button, card, checkbox, command, dialog, dropdown-menu ;
- empty, field, input, input-group, kbd, label, popover, progress, radio-group, scroll-area ;
- select, separator, sheet, sidebar, skeleton, sonner, spinner, switch, table, tabs ;
- textarea, toggle, toggle-group, tooltip.

**Propres à Butiki :**

| Composant | Rôle |
|---|---|
| `admin-shell` | Coque de l'espace commerçant : barre latérale, barre du haut avec recherche ⌘K, onglets du bas sur mobile |
| `commerce` | `OrderStatusBadge` et `PaymentStatusBadge` (statuts du cahier des charges ; le statut « Payée » s'affiche « À préparer » car le paiement a sa propre pastille), `Price` (FCFA), `PageHeader`, `MetricCard` (affiche « – » s'il n'y a pas encore de donnée) |
| `image-uploader` | Photos d'un produit, 8 au plus : la première est la photo principale. Ajout par sélection ou dépôt, compression sur l'appareil (1 600 px, WebP) pour les connexions lentes, ordre changé par glisser-déposer ou par le menu de chaque photo (utilisable au clavier et au lecteur d'écran) |
| `product-gallery` | Galerie de la page produit côté client : on fait glisser les photos au doigt, miniatures sur ordinateur, flèches du clavier, affichage plein écran sur fond noir avec la description de chaque photo |
| `logo` | `Logo` et `LogoMark`, générés depuis `docs/brand` |
| `notice-bar` | Bandeau pleine largeur sous la barre du haut (essai gratuit, compte en pause) : le texte dit ce qui se passe, le bouton dit quoi faire |
| `theme-toggle` | Choix Automatique, Clair ou Sombre, retenu sur l'appareil |

**Ajouts par rapport à shadcn/ui :**
- **bouton :** tailles `xl`, pression au toucher, ombre interne sur le bouton principal ;
- **badge :** variantes `neutral`, `success`, `warning`, `danger`, `info` ;
- **alerte :** variantes `warning` et `info` ;
- **mobile :** champs et menus plus hauts sur mobile.

## Ajouter un composant shadcn/ui

Le registre shadcn n'est pas joignable depuis l'environnement de Claude, mais il l'est depuis votre machine. Depuis `packages/ui` :

1. Lancez `npx shadcn@latest add <composant>`.
2. Vérifiez que les icônes Lucide sont remplacées par Hugeicons (`iconLibrary: "hugeicons"`).
3. Vérifiez que les imports pointent vers `../../lib/utils`.

## Écrans du prototype

| Écran | Adresse | Contenu |
|---|---|---|
| Site public | `#/site` | Page d'accueil de Butiki pour les commerçants : promesse et téléphone avec une boutique d'exemple, 3 étapes, encaissement direct sur le compte du commerçant, fonctions, « Pensé pour ici », 3 offres, questions fréquentes, dernier appel. Aucun témoignage ni chiffre inventé. Les pages Aide et légales (`#/site/cgu`…) sont signalées « à rédiger » |
| Création de boutique | `#/bienvenue` | 8 étapes, une question par écran : téléphone, code SMS, nom et adresse (disponibilité vérifiée), catégorie, modèle, logo et couleur, premier produit, moyens de paiement. Puis « Votre boutique est prête » |
| Accueil | `#/` | Guide de démarrage, indicateurs, dernières commandes, tâches à traiter, état de la boutique (en essai ou en ligne) |
| Commandes | `#/commandes`, `#/commandes/1048` | Liste avec vues, recherche, filtre et export ; fiche commande avec action suivante, paiement et historique |
| Produits | `#/produits`, `#/produits/nouveau`, `#/produits/p4` | Liste avec stock et visibilité. Fiche produit : nom, description (1 000 caractères), photos, prix et prix barré, options (3 au plus, par exemple Taille × Coloris) avec prix et stock par variante, caractéristiques, stock et seuil d'alerte, aperçu de la carte dans la boutique, bouton « Voir comme un client » |
| Boutique : cadre | toutes les pages `#/boutique/…` | Bandeau d'annonce (livraison offerte dès 30 000 FCFA, appliquée au calcul), menu (latéral sur mobile), recherche instantanée, mini-panier latéral avec progression vers la livraison offerte, pied de page (rayons, aide, réseaux sociaux, moyens de paiement connectés) |
| Boutique : accueil | `#/boutique` | Sections comme un thème Shopify : bannière, engagements, rayons, nouveautés, image et texte, petits prix, question sur WhatsApp. Les brouillons n'y apparaissent pas |
| Boutique : rayon | `#/boutique/collection`, `#/boutique/collection/Bijoux` | Tri (nouveautés, prix, promotions), filtres (prix, disponibles), panneau « Filtrer et trier » sur mobile, badges Nouveau, réduction, épuisé, deuxième photo au survol |
| Boutique : page produit | `#/boutique/produit/p1` | Galerie de photos, prix et réduction, état du stock, options, quantité, « Ajouter au panier » (ouvre le mini-panier) et « Acheter maintenant », blocs dépliables (caractéristiques, livraison et retours, paiement), partage, « Vous aimerez aussi ». Épuisé : demande de retour en stock sur WhatsApp |
| Boutique : panier | `#/boutique/panier` | Quantités limitées au stock, retrait d'un article, sous-total, panier vide |
| Boutique : achat en 3 écrans | `#/boutique/commande`, `#/boutique/commande/paiement`, `#/boutique/paiement?etat=…` | 1. Livraison (nom, téléphone +225, livraison ou retrait, commune, quartier, repère). 2. Paiement (seulement les moyens connectés ; Wave masqué s'il est indisponible). 3. Résultat : ouverture de Wave, attente avec compte à rebours de 15 min et QR code sur ordinateur, carte, réussi, échoué (panier conservé), délai dépassé |
| Boutique : suivi | `#/boutique/suivi/exemple` | Étapes de la commande, articles, adresse, appeler ou écrire sur WhatsApp |
| Boutique : autres pages | `#/boutique/bientot`, `#/boutique/a-propos`, `#/boutique/contact`, `#/boutique/livraison-retours` | « Ouvre bientôt » (ce que voient les clients pendant l'essai), À propos, Contact, Livraison et retours |

Pas d'avis clients : ils ne sont pas dans le cahier des charges, et des avis d'exemple seraient de faux témoignages.

Dans la boutique, une barre « Aperçu » rappelle au commerçant qu'il regarde sa boutique avec des données d'exemple. Son bouton « Simuler » permet de voir chaque situation : Wave ou carte connectés, paiement à la livraison, Wave indisponible, boutique publiée. Sur l'écran d'attente, un cadre en pointillés marqué « Prototype » remplace la réponse de Wave ou de la banque. La couleur choisie à la création de la boutique remplace l'indigo de Butiki dans la boutique.
| Paiements | `#/paiements` | Connexion du compte Wave Business et du compte marchand carte du commerçant (l'argent arrive directement chez lui), paiement à la livraison |
| Offre et facturation | `#/offres` | 3 offres du cahier des charges, paiement de l'abonnement par Wave ou carte, avec les états en attente, réussi et échoué |

Pendant l'essai, un bandeau rappelle les jours restants sur tous les écrans de l'espace commerçant. Il disparaît une fois l'offre payée.

## Vérifications faites

Test final automatisé (Chrome et Playwright) sur 16 adresses du prototype : accueil, commandes, vues filtrées, 4 fiches commande, produits, ajout de produit, écran à concevoir, galerie, page introuvable et commande inexistante.

| Contrôle | Portée | Résultat |
|---|---|---|
| Débordement horizontal, texte hors écran ou coupé | 7 largeurs : 320, 360, 390, 768, 1 024, 1 280 et 1 440 px | Aucun |
| axe-core (WCAG 2.2 AA et bonnes pratiques) | Mobile et bureau, clair et sombre, 52 pages | 0 violation |
| Focus clavier visible | 45 tabulations sur 3 écrans | Partout |
| Zones tactiles de 24 px minimum | 320 et 390 px | Respectées. Les cases à cocher ont une zone élargie à 28 px, vérifiée au toucher |
| Erreurs et avertissements console | Développement et production | 0 |
| Titre d'onglet propre à chaque page | Toutes les adresses | Oui |

**Parcours vérifiés :**
- export CSV réel des commandes ;
- filtre par moyen de paiement et vues « À traiter » ;
- passage de « À préparer » à « Expédiée » puis « Livrée » ;
- annulation avec confirmation (remboursement si le client a payé en ligne) ;
- recherche ⌘K ;
- validation du formulaire produit, y compris un prix barré inférieur au prix ;
- menu mobile qui se referme, barre « Enregistrer » au-dessus des onglets ;
- ajout d'une photo à un produit, total du stock égal à la somme des variantes ;
- galerie : glisser au doigt, miniatures, flèches du clavier, plein écran, retour du focus à la fermeture ;
- choix d'une option, quantité et ajout au panier côté client ;
- achat complet dans la boutique : panier, erreurs du formulaire de livraison, paiement Wave refusé puis réessayé, délai dépassé, paiement accepté (panier vidé), suivi, Wave indisponible.

Boutique : 18 écrans vérifiés à 390 et 1 440 px, en clair et en sombre (72 pages). 0 violation axe, aucun débordement, aucune erreur console.

Pages produit (fiche commerçant et page client, existantes, nouvelles et introuvables) : 0 violation axe, aucun débordement et aucune erreur console, à 390 et 1 440 px, en clair et en sombre.

**Cohérence des données :** tous les chiffres d'exemple sont calculés à partir d'une seule source (`playground/data.ts`). Les compteurs, les totaux de commande (articles + livraison) et le montant encaissé concordent d'un écran à l'autre.

## Pas encore fait

- **Tests sur appareil réel.** Un vrai Android d'entrée de gamme, en 3G simulée.
- **Écrans encore à dessiner :**
  - les pages annexes du site : Tarifs détaillés, Centre d'aide, textes légaux (à rédiger avec un juriste) ;
  - l'administration de la plateforme et la vue support ;
  - Clients, Statistiques (avec graphiques), Marketing ;
  - Apparence (l’éditeur de boutique), Livraison, Paramètres, Aide.
- **Vitrine :** la vitrine aura son propre budget de poids, moins de 150 Ko de JavaScript, à mesurer.
- **Tests automatisés des composants.** Vitest et Testing Library.
