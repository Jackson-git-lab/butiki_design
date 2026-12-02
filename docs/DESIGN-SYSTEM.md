# Design system Butiki

Paquet : `packages/ui`, publié dans le monorepo sous le nom `@butiki/ui`. Démonstration : `pnpm dev`.

## Principes

1. **Le téléphone d'abord.** On conçoit à 360 px de large pour un Android d'entrée de gamme, puis on élargit. Les cibles tactiles font au moins 48 px.
2. **Lisible en plein soleil.** Le texte atteint au moins 4,5:1 de contraste ; l'indigo des actions est à 9,8:1. Un état n'est jamais signalé par la couleur seule.
3. **Léger.** Aucune dépendance d'exécution, police du système, icônes en ligne. Tout le CSS pèse environ 7 Ko compressé.
4. **Simple, pas minimaliste.** Une seule action principale par écran, le chemin courant en premier, les options avancées un niveau plus bas.
5. **Le mouvement répond à un geste.** Pas d'animation décorative. Les feuilles et menus naissent de ce qui les ouvre et repartent par le même chemin. Avec « réduire les animations », il ne reste que des fondus courts.
6. **Compatible avec les vieux navigateurs.** Tout état essentiel (case cochée, interrupteur) fonctionne sans `:has()` ni `color-mix()`, pour les WebView Android anciennes et UC Browser. Ces fonctions ne servent qu'à des améliorations visuelles.

## Tokens

Ils sont dans `src/tokens/tokens.css`, préfixés `--bk-`. Les composants n'utilisent aucune valeur en dur.

| Famille | Contenu |
|---|---|
| Couleurs | Marque (indigo, safran), neutres, états (réussite, attente, erreur), mode sombre automatique ou forcé (`data-theme`), contraste renforcé |
| Typographie | Police système ; échelle en rem (34, 28, 22, 20, 17, 16, 15, 13, 12 px) ; interligne et approche propres à chaque taille |
| Espacements | Base 4 : de 4 à 80 px |
| Contrôles | 40 px (bureau), 48 px (par défaut), 56 px (action principale sur mobile) |
| Rayons | Ils grandissent avec l'objet : 6 (badge), 10 (champ), 14 (bouton), 20 (carte), 28 (feuille) |
| Élévation | 0 à 3. On sépare d'abord par la couleur ; l'ombre est réservée aux menus et dialogues |
| Mouvement | Durées 100 / 160 / 240 / 360 ms ; courbes standard, feuille (amortie sans rebond) et sortie |
| Points de rupture | 480, 768, 1024, 1280 px. Grille de 4, 8 puis 12 colonnes |
| Plans | sticky 10, navigation 20, overlay 40, modal 50, toast 60 |

## Composants

| Composant | Rôle | Points d'attention |
|---|---|---|
| `Button`, `IconButton`, `Spinner` | Actions | Retour visuel dès l'appui. L'état chargement garde la largeur et annonce un libellé. `IconButton` exige un `label` |
| `TextField`, `PhoneField`, `PriceField`, `TextArea` | Saisie | Libellé toujours visible. Erreur reliée au champ (`aria-describedby`), qui dit comment corriger. Texte en 16 px (pas de zoom sur iOS). `PhoneField` : +225, clavier téléphone. `PriceField` : milliers séparés, renvoie un entier en FCFA |
| `Select` | Choix dans une liste | Menu natif du système : le plus léger et le plus accessible |
| `Checkbox`, `Radio`, `RadioGroup`, `Switch` | Choix | Zone tactile de 48 px. `RadioGroup appearance="card"` pour les moyens de paiement et les offres |
| `Card`, `Badge`, `Price` | Affichage | `Price` : `12 500 FCFA` avec espace insécable, prix barré annoncé aux lecteurs d'écran |
| `OrderStatusBadge`, `PaymentStatusBadge` | Statuts | Les 7 statuts de commande et les états de paiement du cahier des charges, chacun avec libellé, icône et couleur |
| `Tabs` | Onglets, contrôle segmenté | Navigation au clavier ← → Début Fin |
| `Menu` | Menu d'actions | Focus sur le premier élément, ↑ ↓ et Échap, fermeture au toucher extérieur |
| `Dialog` | Dialogue, feuille | `<dialog>` natif (focus piégé, Échap). Variante `sheet` : en bas sur mobile, à glisser vers le bas pour fermer, avec suivi du doigt et élan projeté |
| `ToastProvider`, `useToast` | Confirmations | Les erreurs sont annoncées tout de suite (`role="alert"`). Disparition au bout de 5 s, en pause au survol ou au focus. S'affichent au-dessus de la `TabBar` |
| `AppHeader`, `LargeTitle` | En-tête d'écran | Barre translucide (opaque si la transparence est réduite), retour, actions |
| `TabBar`, `Sidebar` | Navigation principale | Mêmes destinations : barre d'onglets en bas sous 1024 px, barre latérale au-delà. Pastille de nouvelles commandes |
| `DataTable`, `Pagination` | Listes | Mêmes colonnes en cartes sur mobile et en tableau à partir de 768 px. Pagination Précédent / Suivant |
| `Skeleton`, `EmptyState` | Chargement, vide | Un écran vide dit quoi faire, avec un bouton |
| `Icon` | 32 icônes | Grille 24, trait 1,75, dessinées pour Butiki |

## Règles d'écriture

- **Le vouvoiement, le présent, des verbes d'action.**
- **Un même verbe du bouton à sa confirmation :** « Publier » donne « Boutique publiée ».
- **Des erreurs qui expliquent :** on dit ce qui s'est passé et quoi faire. Pas d'excuse, pas de message vague.
- **Pas de chiffres inventés.** Un indicateur sans donnée affiche « – » et dit quand il se remplira.

## Vérifications faites

Les vérifications portent sur la page de démonstration, avec Chrome et Playwright.

| Contrôle | Résultat |
|---|---|
| Débordement horizontal à 360 px | Aucun |
| Cibles tactiles sous 40 px sur mobile | Aucune |
| axe-core (WCAG 2.2 AA et bonnes pratiques), mobile, bureau et mode sombre | 0 violation |
| Erreurs console | 0 |
| Clavier (menu, onglets, dialogue, Échap) | Fonctionne |
| Formatage des prix | `125000` saisi s'affiche `125 000` |

Sur bureau, le contrôle des cibles tactiles signale les liens des lignes de tableau. C'est un faux positif : toute la ligne est cliquable, sur 56 px de haut.

## Pas encore fait

- **Sélecteur de date et téléversement de photo.** Ils seront conçus avec les écrans produit et commande.
- **Tests sur appareil réel.** Un vrai Android d'entrée de gamme, en 3G simulée.
- **Tests automatisés des composants.** Vitest et Testing Library, à mettre en place avec les applications.
