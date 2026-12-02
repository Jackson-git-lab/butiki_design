# Architecture des interfaces

Version 0.2, **validée le 2 décembre 2026** (décisions au § 7). Elle couvre les 7 interfaces du cahier des charges (A.4, A.5) : plan du site, navigation et parcours clés. Les maquettes haute fidélité suivront, une fois ce document validé.

Notation : **[E]** veut dire offre Essentiel et plus, **[P]** offre Pro et plus, **[B]** offre Business. Une fonction réservée à une offre supérieure reste visible, avec un badge « Offre Pro » et un lien vers le changement d'offre. Elle n'est jamais cachée.

---

## 1. Site public (landing)

Application `apps/landing`, en Next.js statique pour le référencement. Une page principale et quelques pages annexes.

```
/                      Accueil (page de conversion)
/tarifs                Offres en détail, comparatif, FAQ facturation
/exemples              Boutiques de démonstration (marquées « Exemple »)
/aide                  Centre d'aide : FAQ, guides commerçants
/connexion  /inscription
/legal/cgu  /legal/confidentialite (loi ivoirienne 2013-450)  /legal/mentions
```

**Plan de la page d'accueil :**
1. **En-tête :** logo, Tarifs, Exemples, Aide, Se connecter, et le bouton « Créer ma boutique ».
2. **Hero :** la promesse (« Votre boutique en ligne, prête ce soir »), le bouton « Créer ma boutique » et une phrase de réassurance : « Dès 5 000 FCFA par mois, sans commission sur vos ventes ». À côté, un aperçu d'une boutique sur téléphone.
3. **Comment ça marche :** 3 étapes (créer, ajouter ses produits, partager son lien), puisqu'il s'agit bien d'une suite.
4. **Encaisser :** Wave, carte Visa et paiement à la livraison, avec l'argent reversé au commerçant. Les moyens de paiement sont nommés en texte, sans logo.
5. **Fonctions :** aperçus d'interface pour les commandes, le stock, le partage WhatsApp et les statistiques.
6. **Pensé pour ici :** fonctionne en 3G, en français, prix en FCFA, sans frais cachés.
7. **Offres :** 3 cartes (Essentiel, Pro, Business), avec Pro « le plus choisi » si les données le confirment. Sinon, aucune mise en avant.
8. **FAQ :** paiements, abonnement, délais de reversement, sécurité, assistance.
9. **Dernier appel à l'action, puis pied de page.**

Il n'y a **pas de témoignages** tant qu'aucun n'est réel. L'emplacement est prévu pour plus tard.

---

## 2. Inscription et création guidée de la boutique

Objectif fixé par le cahier des charges : une boutique publiée avec 5 produits en moins de 15 minutes, depuis un Android d'entrée de gamme.

```mermaid
flowchart LR
  A[Numéro de téléphone] --> B[Code reçu par SMS]
  B --> C[Nom de la boutique]
  C --> D[Catégorie]
  D --> E[Modèle]
  E --> F[Logo et couleur]
  F --> G[Premier produit]
  G --> H[Moyens de paiement]
  H --> I[Choix de l'offre et paiement Wave]
  I --> J[Boutique publiée + lien à partager]
```

- **Un écran, une question.** Une barre de progression indique « Étape 3 sur 8 ». Chaque étape peut être passée, sauf le nom, le premier produit et l'offre.
- **Le brouillon est enregistré à chaque étape.** Si la connexion coupe, on reprend là où on s'était arrêté.
- **Code SMS :** saisi automatiquement s'il est détecté (`autocomplete="one-time-code"`), renvoi possible après 30 s. Repli par WhatsApp ou par e-mail (B.11).
- **Sous-domaine :** proposé automatiquement à partir du nom (`chez-awa.<domaine>`), modifiable, avec sa disponibilité vérifiée pendant la frappe.
- **Premier produit :** photo prise avec l'appareil photo ou depuis la galerie (compressée sur le téléphone avant l'envoi), nom, prix. Le reste (variantes, stock) est facultatif.
- **Essai, puis offre pour publier :** décision 1 du § 7. La création est gratuite pendant l'essai. La boutique reste en page « Bientôt disponible » et l'achat y est désactivé. Pour l'ouvrir au public, le commerçant choisit une offre et paie son premier mois par Wave ou carte. Rien de ce qu'il a préparé n'est perdu.
- **Moyens de paiement :** l'étape présente Wave et la carte, qui s'activent ensuite dans Paiements (décision 2). Le paiement à la livraison est proposé par un interrupteur, désactivé par défaut (décision 5).
- **Fin :** écran « Votre boutique est prête ». Action principale : « Choisir une offre et publier ». Action secondaire : « Voir l'aperçu ». Une fois l'offre payée, l'écran devient « Votre boutique est en ligne », avec « Partager sur WhatsApp » en action principale.

---

## 3. Espace commerçant (back-office)

Application `apps/backoffice`, en PWA installable. Sur mobile, une **barre de 5 onglets** en bas de l'écran. À partir de 1024 px, une barre latérale avec les mêmes entrées, l'onglet « Plus » étant déplié.

| Onglet | Écrans |
|---|---|
| **Accueil** | Ventes du jour et de la semaine, commandes à traiter, alertes (stock bas, paiement échoué, abonnement à renouveler), raccourcis (Ajouter un produit, Partager ma boutique) |
| **Commandes** (pastille du nombre de nouvelles) | Liste filtrée par onglets (À traiter, Payées, Expédiées, Terminées), recherche, détail (articles, client, adresse avec repère, paiement, historique des statuts), changement de statut, bon de commande imprimable, contact du client sur WhatsApp |
| **Produits** | Liste, recherche, catégories, fiche produit (photos, prix, prix barré, variantes, stock, seuil d'alerte), import CSV [P] |
| **Boutique** | Aperçu, modèle, logo, couleurs, bannière, pages « À propos » et « Contact », domaine personnalisé [P], bouton Publier ou Dépublier |
| **Plus** | Clients · Paiements et reversements · Statistiques · Marketing (codes promo, partage, référencement) · Livraison (zones, frais par ville et quartier, retrait, paiement à la livraison) · Abonnement et factures · Équipe [P] · Paramètres · Aide |

**Rôle employé (SHOP_STAFF) :** mêmes onglets, mais Abonnement, Paiements et Équipe sont absents de « Plus ». Ces entrées sont retirées, pas grisées : elles ne concernent pas l'employé.

**Parcours clés à maquetter en priorité :**
1. **Ajouter un produit :** feuille plein écran sur mobile, photo d'abord.
2. **Traiter une commande :** de la notification au statut « Expédiée », en 2 gestes.
3. **Activer les paiements :** identité du commerçant, compte de reversement (numéro Wave ou compte bancaire), puis vérification par le prestataire agréé. Une fois validé : solde à reverser, calendrier, historique des reversements et frais par moyen de paiement (décision 2).
4. **Partager un produit sur WhatsApp :** lien avec aperçu (image et prix).
5. **Essai et abonnement :** bandeau « Essai gratuit : N jours restants » en haut de l'espace commerçant, page des offres, paiement de l'abonnement, factures.

---

## 4. Vitrine (côté acheteur)

Application `apps/vitrine`, en Next.js avec rendu côté serveur et en PWA. Une seule base de code, configurée par chaque boutique : modèle, couleurs, logo (B.3).

```
/                      Accueil boutique : bannière, catégories, produits
/c/[categorie]         Liste filtrée
/p/[produit]           Fiche produit
/recherche
/panier
/commande              Les 3 écrans d'achat
/suivi/[jeton]         Suivi de commande par lien (reçu par SMS ou WhatsApp)
/a-propos  /contact
```

**Achat en 3 écrans au plus (A.7) :**

```mermaid
flowchart LR
  P[Panier] --> L["1. Livraison<br/>nom, téléphone, ville, quartier, repère<br/>ou retrait en boutique"]
  L --> M["2. Paiement<br/>Wave · Carte Visa · À la livraison<br/>récapitulatif et total"]
  M --> R["3. Résultat<br/>en attente · réussi · échoué"]
```

**États du paiement**, l'endroit le plus sensible du produit :

| État | Ce que voit l'acheteur |
|---|---|
| Redirection | « Ouverture de Wave… » ; sur ordinateur, un QR code à scanner |
| En attente | « Confirmez le paiement dans Wave ». Compte à rebours de la réservation (15 min, B.6). Le statut est revérifié automatiquement |
| Réussi | « Commande confirmée » avec son numéro, le récapitulatif, « Vous recevrez un SMS » et le lien de suivi |
| Échoué | Ce qui s'est passé, et le panier conservé. Actions : « Réessayer avec Wave », « Payer autrement » |
| Délai dépassé | Réservation libérée : « Les articles sont toujours disponibles, voulez-vous recommencer ? » |
| Wave indisponible | Wave est masqué temporairement (circuit breaker, B.6) avec une mention « Wave est momentanément indisponible ». La carte et la livraison restent proposées |

**Contraintes de la vitrine :**
- **Poids :** moins de 150 Ko de JavaScript, aucune police téléchargée, images à taille fixe.
- **Hors ligne partiel :** les pages déjà vues restent consultables. La commande demande la connexion, et l'interface le dit clairement.

---

## 5. Administration de la plateforme

Application `apps/admin`, sur ordinateur d'abord, accessible seulement par VPN (B.3).

```
Tableau de bord     Boutiques actives, volume d'affaires, conversion, incidents
Boutiques           Liste, fiche, validation, suspension (motif obligatoire)
Modération          Produits signalés, produits interdits
Paiements           Transactions, reversements, rapprochement Wave et carte (écarts à traiter)
Offres et tarifs    Offres, prix, quotas
Utilisateurs internes  Rôles ADMIN et SUPPORT
Journal             Qui a fait quoi, quand
```

**Les actions sensibles exigent une confirmation et un motif :** suspendre une boutique, modifier un tarif, rembourser.

---

## 6. Vue support

C'est la même application que l'administration, avec le rôle SUPPORT. Le support peut **consulter** les boutiques et les commandes pour aider un commerçant : recherche par numéro de téléphone, numéro de commande ou boutique. Il ne voit **aucune action financière**. Un bandeau permanent rappelle « Lecture seule ».

---

## 7. Décisions

Décisions prises le 2 décembre 2026.

1. **Essai, puis abonnement payé à la publication, comme Shopify.**
   - La création de compte et la préparation de la boutique sont gratuites pendant l'essai.
   - Pendant l'essai, la boutique affiche une page « Bientôt disponible » et l'achat y est désactivé.
   - Pour publier, le commerçant choisit une offre et paie son premier mois.
   - Ce n'est pas une offre gratuite : la règle A.6 du cahier des charges reste respectée.
   - **Durée de l'essai :** 14 jours par défaut. C'est un paramètre réglable dans l'administration, à confirmer.
   - **Sans offre à la fin de l'essai :** le compte est mis en pause, sans rien supprimer. Il redevient accessible dès qu'une offre est choisie.
2. **Encaissement par Butiki, puis reversement au commerçant, comme Shopify Payments.**
   - Butiki encaisse les paiements Wave et carte, puis reverse au commerçant selon un calendrier.
   - Dans l'UEMOA, encaisser pour le compte d'autrui demande un agrément BCEAO. Butiki passera donc par un **prestataire de paiement agréé**, comme Shopify Payments s'appuie sur Stripe.
   - Le choix du prestataire et la validation juridique restent à faire (B.14).
   - **Dans l'interface :**
     - une activation en trois étapes : identité, compte de reversement, vérification ;
     - un solde, un calendrier et un historique des reversements ;
     - les frais affichés par moyen de paiement, sans commission Butiki.
   - **Délai de reversement et frais :** ils dépendent du contrat avec le prestataire. L'interface les lit dans la configuration et n'en invente aucun.
3. **Landing et vitrine dans un seul projet Next.js.** Recommandation appliquée ; on peut encore la changer.
4. **Trois modèles de boutique au lancement :** Mode et beauté, Alimentation, Artisanat et général. Recommandation appliquée.
5. **Paiement à la livraison désactivé par défaut**, comme chez Shopify, mais proposé pendant la création de la boutique. Recommandation appliquée.
