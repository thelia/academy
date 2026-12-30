---
title: Lire les statistiques du tableau de bord
description: Savoir ce que compte chaque chiffre de l'accueil, sur quelle période et avec quelles commandes.
sidebar:
  order: 80
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:getting-started/dashboard-stats
  - thelia-templates/default-twig:src/UiComponents/Dashboard/Dashboard.php:21
  - thelia-templates/default-twig:src/DTO/Dashboard/DateRange.php:52
  - thelia-templates/default-twig:src/DTO/Dashboard/DateRange.php:64
  - thelia-templates/default-twig:src/Service/Dashboard/DashboardStatsProvider.php:98
  - thelia-templates/default-twig:src/Service/Dashboard/DashboardStatsProvider.php:104
  - thelia-templates/default-twig:src/Service/Dashboard/DashboardStatsProvider.php:162
  - thelia-templates/default-twig:src/Service/Dashboard/DashboardStatsProvider.php:327
  - thelia-templates/default-twig:src/DTO/Dashboard/Kpi.php:30
  - thelia-templates/default-twig:src/Repository/OrderRepository.php:58
  - thelia-templates/default-twig:src/Repository/OrderRepository.php:501
  - thelia-templates/default-twig:src/Repository/OrderRepository.php:517
  - thelia-templates/default-twig:src/Repository/OrderRepository.php:534
  - thelia-templates/default-twig:src/Repository/OrderRepository.php:572
  - thelia-templates/default-twig:src/Service/Order/OrderFilters.php:431
  - thelia-templates/default-twig:src/Repository/CustomerRepository.php:63
  - thelia-templates/default-twig:src/Repository/ProductRepository.php:90
  - thelia-templates/default-twig:src/Repository/ProductRepository.php:144
  - thelia-templates/default-twig:components/Dashboard/Dashboard.html.twig:63
  - thelia-modules/HookAdminHome:Hook/AdminHook.php:74
  - thelia-modules/HookAdminHome:Hook/AdminHook.php:109
  - thelia-modules/HookAdminHome:Hook/AdminHook.php:191
  - thelia-modules/HookAdminHome:Controller/HomeController.php:127
  - thelia-modules/HookAdminHome:Controller/HomeController.php:166
  - thelia/thelia:core/lib/Thelia/Model/OrderQuery.php:36
  - thelia/thelia:core/lib/Thelia/Model/OrderQuery.php:55
  - thelia/thelia:core/lib/Thelia/Model/OrderQuery.php:80
  - thelia/thelia:core/lib/Thelia/Model/OrderQuery.php:111
  - thelia/thelia:core/lib/Thelia/Model/OrderQuery.php:155
  - thelia/thelia:core/lib/Thelia/Model/OrderQuery.php:167
  - thelia/thelia:core/lib/Thelia/Model/OrderStatus.php:76
  - thelia/thelia:core/lib/Thelia/Model/OrderStatus.php:161
  - thelia/thelia:core/lib/Thelia/Model/Order.php:149
  - thelia/thelia:setup/insert.sql:2160
  - thelia/thelia:setup/insert.sql:15525
  - thelia-templates/default-twig:components/Dashboard/Dashboard.html.twig:160
  - thelia/thelia:core/lib/Thelia/Model/ConfigQuery.php:552
  - thelia-modules/HookAdminHome:templates/backOffice/default-twig/block-statistics.html.twig:19
  - thelia-modules/HookAdminHome:Controller/HomeController.php:52
  - thelia-modules/HookAdminHome:Controller/HomeController.php:58
  - thelia-modules/HookAdminHome:templates/backOffice/default-twig/block-statistics-js.html.twig:26
  - thelia-modules/HookAdminHome:templates/backOffice/default-twig/block-statistics-js.html.twig:76
  - thelia-templates/default-twig:src/Service/Dashboard/DashboardStatsProvider.php:113
  - thelia-templates/default-twig:src/Service/Dashboard/DashboardStatsProvider.php:148
  - thelia-templates/default-twig:src/Service/Dashboard/DashboardStatsProvider.php:176
  - thelia-templates/default-twig:src/Repository/OrderRepository.php:670
  - thelia-templates/default-twig:src/Repository/ProductRepository.php:155
  - thelia-templates/default-twig:src/Repository/SubscriptionRepository.php:269
  - thelia-templates/default-twig:src/Form/Configuration/ConfigStoreType.php:272
  - thelia-templates/default-twig:components/Dashboard/Dashboard.html.twig:159
  - thelia-templates/default-twig:components/Dashboard/Dashboard.html.twig:176
  - thelia-templates/default-twig:components/Dashboard/Dashboard.html.twig:192
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Stock/StockSettings.php:126
---

Le tableau de bord affiche plusieurs familles de chiffres qui ne comptent pas toutes les mêmes commandes ni sur la même période. Cette page dit, pour chaque chiffre, ce qu'il compte, pour que vous sachiez le lire sans vous tromper. Elle suppose que vous avez lu [Découvrir le back-office](/getting-started/back-office-tour/), qui présente l'écran et les boutons de période.

**Avant de commencer :** il vous faut un compte administrateur qui a accès aux commandes. Sans ce droit, les chiffres de vente, les graphiques et les listes de commandes n'apparaissent pas.

## Les commandes « payées » : ce que compte le chiffre d'affaires

Dans cette page, une commande payée est une commande au statut **Payée**, **Traitement** ou **Envoyée**. Un statut déclaré équivalent à l'un de ces trois compte aussi, comme **Partiellement expédiée**, livré avec Thelia et équivalent à **Payée**. Les commandes **Non payée**, **Annulée** et **Remboursé** n'entrent pas dans les montants de vente.

## Étape 1 : choisir la période

Au chargement, la période est **30 jours**. Les boutons changent la période des quatre cartes, du graphique **Évolution du chiffre d'affaires** et de la liste **Meilleures ventes** :

- **Aujourd'hui** : de minuit à 23 h 59 aujourd'hui.
- **7 jours** : aujourd'hui et les 6 jours précédents.
- **30 jours** : aujourd'hui et les 29 jours précédents.
- **90 jours** : aujourd'hui et les 89 jours précédents.
- **Ce mois-ci** : du 1er du mois à aujourd'hui.
- **Cette année** : du 1er janvier à aujourd'hui.

Les dates exactes s'affichent à droite des boutons.

## Étape 2 : lire les quatre cartes

![Les quatre cartes](../../../assets/captures/fr/getting-started/dashboard-stats/kpis.png)

- **Chiffre d'affaires** : total des commandes payées passées pendant la période. Il est toutes taxes comprises, frais de port inclus, remises déduites.
- **Commandes** : nombre de commandes passées pendant la période, tous statuts confondus. Les commandes non payées et annulées sont comptées.
- **Panier moyen** : **Chiffre d'affaires** divisé par le nombre de commandes payées de la période, les seules qui entrent dans le chiffre d'affaires. Ce n'est donc pas le nombre affiché sur la carte **Commandes**, qui compte aussi les commandes non payées et annulées.
- **Nouveaux clients** : comptes clients créés pendant la période.

Le pourcentage en haut de chaque carte compare la période à la période précédente de même durée, juste avant. Pour **30 jours**, ce sont les 30 jours d'avant.

Il n'apparaît pas si la période précédente est à zéro et que la période actuelle est supérieure à zéro. Sous 0,5 % d'écart, la flèche est remplacée par un tiret.

Cliquer sur **Chiffre d'affaires** ou **Commandes** ouvre la liste complète des commandes, sans filtre de période, et **Nouveaux clients** la liste des clients. **Panier moyen** n'est pas cliquable.

Si votre boutique propose des abonnements et que votre profil peut les voir, une carte **Revenu mensuel récurrent** s'ajoute. Elle ne suit pas les boutons de période et n'a pas de pourcentage. Elle additionne ce que rapportent chaque mois les abonnements actifs et ceux dont le dernier paiement a échoué. Cliquer dessus ouvre la liste des abonnements.

## Étape 3 : lire les graphiques

![Le graphique du chiffre d'affaires](../../../assets/captures/fr/getting-started/dashboard-stats/revenue-chart.png)

- **Évolution du chiffre d'affaires** : un point par jour de la période. Chaque point est le chiffre d'affaires de la carte, calculé pour ce jour avec les mêmes commandes payées. Le sous-titre de l'écran est **Journalier, TTC**.
- **Statut des commandes** : nombre de commandes par statut, sur toute la vie de la boutique. Ce bloc ne suit pas les boutons de période. Un statut sans commande n'est pas listé.

## Étape 4 : lire les listes

![Meilleures ventes](../../../assets/captures/fr/getting-started/dashboard-stats/top-products.png)

- **Commandes récentes** : les 8 dernières commandes passées, tous statuts, quelle que soit la période.
- **Meilleures ventes** : les 5 produits les plus vendus pendant la période, classés par quantité. La ligne **vendu(s)** donne le nombre d'unités. Le montant dessous est le prix des lignes de commande, hors taxes, au prix promo si le produit était en promotion, sans déduire la remise de la commande, affiché sans les centimes. Un produit vendu au poids garde ses décimales, jusqu'à trois. Toutes les commandes comptent, même non payées ou annulées.
- **Stock faible (Seuil par défaut ≤ 5)** : une combinaison est une variante vendable d'un produit, par exemple une taille ou une couleur. La liste montre 5 combinaisons au plus tant que vous ne changez pas ce nombre, tous produits confondus, dont le stock a atteint le seuil, les plus basses d'abord, quelle que soit la période. Le seuil par défaut est de 5 unités et vous le changez dans **Configuration**, **Informations de la boutique**, bloc **Stock**, champ **Seuil de stock bas**. Une combinaison qui a son propre seuil est jugée sur celui-ci. Le nombre de lignes se règle dans le même bloc, champ **Lignes du bloc de stock bas**, de 0 à 100. À 0, le bloc disparaît, sauf s'il reste des packs invendables à signaler. Chaque ligne porte le nom du produit, la référence de la combinaison et son stock. Un produit hors ligne y figure aussi. Les packs n'y figurent pas : s'il y en a qui ne peuvent plus être commandés, une ligne **Packs invendables** donne leur nombre et ouvre leur liste.

Deux autres blocs s'affichent entre **Meilleures ventes** et **Stock faible**, selon vos droits :

- **Recherches des 7 derniers jours** : les 5 termes les plus cherchés sur la boutique et le nombre de recherches sans résultat, quelle que soit la période choisie. Le lien **Voir les termes recherchés** ouvre le [rapport des recherches](/orders/read-search-report/).
- **Achats** : les **Articles à commander** et les **Commandes fournisseur en retard**. Ce bloc n'apparaît qu'une fois un premier [fournisseur](/purchasing/create-suppliers/) enregistré.

## Étape 5 : lire le bloc Statistiques de vente

Ce bloc et le graphique de l'étape 6 viennent du module HookAdminHome, qui n'est pas livré avec une installation standard. Sans lui, ils n'apparaissent pas sur le tableau de bord.

Plus bas, le bloc **Statistiques de vente** ne suit pas les boutons de période. Il a trois onglets : **Aujourd'hui**, **Ce mois** (le mois en cours) et **Cette année** (l'année en cours).

![Le bloc Statistiques de vente](../../../assets/captures/fr/getting-started/dashboard-stats/sales-block.png)

- **Total des ventes** : commandes payées, toutes taxes comprises, frais de port inclus, remises déduites. Elles sont rattachées à leur date de facture, c'est-à-dire le jour où la commande est passée en payée, pas à leur date de création.
- **Ventes hors frais de port** : la même somme sans les frais de port.
- **Ventes de la veille** (onglet **Aujourd'hui**), **Ventes du mois précédent**, **Ventes de l'année précédente** : le **Total des ventes** de la période d'avant.
- **Commandes** : commandes payées créées pendant la période.
- **Panier moyen** : **Ventes hors frais de port** divisées par **Commandes**.

Les montants de ce bloc et la carte **Chiffre d'affaires** utilisent les mêmes statuts, mais pas la même date. La carte prend la date de création de la commande, alors que le bloc prend la date de facture. Une commande passée le 31 octobre et payée le 1er novembre compte donc en octobre sur la carte et en novembre dans le bloc.

## Étape 6 : lire le graphique du mois

Tout en bas, la carte **Tableau de bord** trace un mois à la fois, jour par jour. Choisissez le mois dans le champ à côté du calendrier, et le graphique se met à jour. Les chiffres sont gardés 10 minutes. Le bouton d'actualisation ne les recalcule qu'au deuxième clic, car le premier affiche encore les anciens chiffres.

Changer de mois remplace aussi les chiffres de l'onglet **Ce mois** du bloc **Statistiques de vente** par ceux du mois choisi.

![Le graphique du mois](../../../assets/captures/fr/getting-started/dashboard-stats/month-chart.png)

Chaque bouton affiche ou masque sa courbe. Au chargement, seule **Ventes** est affichée.

- **Ventes** : le total des ventes du jour, calculé comme **Total des ventes** (commandes payées, date de facture).
- **Nouveaux clients** : comptes créés ce jour-là.
- **Commandes** : commandes dont la date de facture tombe ce jour-là, quel que soit leur statut actuel. Une commande jamais payée n'a pas de date de facture, elle n'est donc pas comptée.
- **Premières commandes** : commandes passées ce jour-là par un client qui n'avait encore jamais commandé.
- **Paniers abandonnés** : commandes dont le statut est le numéro 5 et dont la date de facture tombe ce jour-là. Dans une installation de base, c'est le statut **Annulée**. La courbe compte donc les commandes annulées après avoir été payées, pas les visiteurs qui n'ont pas commandé. Une commande annulée sans avoir été payée n'y figure pas.

## Le résultat

Vous savez quelle commande entre dans quel chiffre. Les montants de vente ne comptent que les commandes payées, alors que la carte **Commandes** et **Meilleures ventes** comptent aussi les autres. En cas d'écart entre deux blocs, comparez d'abord la période et la date utilisées.
