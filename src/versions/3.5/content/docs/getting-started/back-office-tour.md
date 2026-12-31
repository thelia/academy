---
title: Découvrir le back-office
description: Se connecter à l'administration de la boutique et lire le tableau de bord.
sidebar:
  order: 1
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:getting-started/back-office-tour
  - thelia-templates/default-twig:login.html.twig
  - thelia-templates/default-twig:_top_nav.html.twig
  - thelia-templates/default-twig:components/Dashboard/Dashboard.html.twig
  - thelia-templates/default-twig:src/Service/Dashboard/DashboardStatsProvider.php:53
  - thelia-templates/default-twig:src/Service/Dashboard/DashboardStatsProvider.php:91
  - thelia-templates/default-twig:src/Service/Dashboard/DashboardStatsProvider.php:69
  - thelia-templates/default-twig:src/Repository/ProductRepository.php:148
  - thelia-templates/default-twig:src/DTO/Dashboard/DateRange.php:64
  - thelia-templates/default-twig:src/Service/Search/SearchResultsPresenter.php:38
  - thelia-modules/HookAdminHome:Hook/AdminHook.php:48
  - thelia-templates/default-twig:src/Service/Dashboard/DashboardStatsProvider.php:148
  - thelia-templates/default-twig:src/Service/Dashboard/DashboardStatsProvider.php:176
  - thelia-templates/default-twig:src/Repository/ProductRepository.php:155
  - thelia-templates/default-twig:components/Dashboard/Dashboard.html.twig:176
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Stock/StockSettings.php:39
  - thelia-templates/default-twig:src/Service/Order/UnpaidFollowupThreshold.php:35
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php
  - thelia-templates/default-twig:_side_nav.html.twig
---

Le back-office est l'espace d'administration de votre boutique. C'est là que vous gérez les produits, les commandes et les clients. Ce tutoriel vous montre comment y entrer et comment lire la première page.

**Avant de commencer :** il vous faut l'adresse de votre boutique, ainsi que l'identifiant et le mot de passe d'un compte administrateur.

## Étape 1 : se connecter

1. Dans votre navigateur, tapez l'adresse de votre boutique suivie de `/admin`, par exemple `https://www.ma-boutique.fr/admin`.
2. Dans **Nom d'utilisateur ou votre adresse électronique**, saisissez votre identifiant.
3. Dans **Mot de passe**, saisissez votre mot de passe.
4. Cliquez sur **Connexion**.

![Écran de connexion du back-office](../../../assets/captures/fr/getting-started/back-office-tour/login.png)

Si vous avez perdu votre mot de passe, cliquez sur **Mot de passe oublié ?** sous le champ.

## Étape 2 : lire le tableau de bord

Après la connexion, vous arrivez sur le tableau de bord. Il résume l'activité de la boutique.

![Tableau de bord du back-office](../../../assets/captures/fr/getting-started/back-office-tour/dashboard.png)

De haut en bas :

- **Les compteurs** : nombre de clients, de rubriques, de produits (en ligne et hors ligne) et de commandes. Ils viennent du module HookAdminHome, qui n'est pas livré avec une installation standard, donc ils peuvent manquer chez vous.
- **La période** : les boutons **Aujourd'hui**, **7 jours**, **30 jours**, **90 jours**, **Ce mois-ci** et **Cette année** changent la période des chiffres en dessous.
- **Les alertes** : par exemple les commandes impayées à relancer ou en attente d'envoi. Une commande impayée est signalée après 48 heures, ou à partir de la première étape de la [relance](/orders/cancel-order/) si vous en avez réglé une. Les moyens de paiement exclus de la relance gardent les 48 heures. Cliquez sur une alerte pour ouvrir la liste des commandes concernées. Une alerte n'apparaît que s'il y a quelque chose à traiter.
- **Les indicateurs** : chiffre d'affaires, commandes, panier moyen et nouveaux clients, plus le **Revenu mensuel récurrent** si votre boutique propose des abonnements et que votre profil peut les voir. Le pourcentage compare la période choisie à la période précédente de même durée.
- **Les graphiques** : l'évolution du chiffre d'affaires jour par jour et la répartition des commandes par statut.

Plus bas, faites défiler la page pour voir les **Commandes récentes**, les **Meilleures ventes** et le **Stock faible**. Ce dernier bloc liste les stocks les plus bas parmi ceux qui ont atteint leur seuil d'alerte, à raison d'une ligne par variante de produit. Le seuil est de 5 unités et la liste compte 5 lignes tant que vous ne les changez pas.

Selon vos droits, deux autres blocs s'affichent au-dessus du stock faible. **Recherches des 7 derniers jours** montre ce que vos clients ont cherché sur la boutique. **Achats** apparaît dès que vous avez enregistré un fournisseur.

## Étape 3 : se repérer dans le menu

Le menu à gauche donne accès à chaque partie de la boutique. Une flèche à droite d'une entrée signale un sous-menu. Dans l'ordre, vous trouvez :

- **Accueil**, le tableau de bord ;
- **Commandes**, **Clients** et **Catalogue** ;
- **Achats**, pour vos fournisseurs ;
- **Prix et promotions**, dont les codes promo ;
- **Contenus et référencement**, pour les textes du site ;
- **Statistiques** ;
- sous le titre **Administration**, **Outils** (imports et exports), **Modules** et **Configuration**.

Une entrée absente correspond à un droit que votre profil n'a pas. Les modules installés peuvent ajouter leurs propres entrées.

La barre du haut contient les outils disponibles sur toutes les pages :

![Barre du haut du back-office](../../../assets/captures/fr/getting-started/back-office-tour/top-bar.png)

- le champ **Rechercher...** pour retrouver un produit, une rubrique, une marque, un contenu, un client ou une commande (voir [Rechercher dans le back-office](/getting-started/search-back-office/)) ;
- la version de Thelia installée, à indiquer quand vous demandez de l'aide ;
- la **langue de l'interface** : cliquez sur le drapeau pour passer le back-office dans une autre langue ;
- l'œil **Voir le site** ouvre votre boutique dans un nouvel onglet ;
- le bouclier : **Sécurité du compte** ;
- votre identifiant : **Modifier le profil** ;
- l'icône rouge : **Se déconnecter**.

## Le résultat

Vous savez entrer dans le back-office et lire l'activité de la boutique en un coup d'œil. Pensez à vous déconnecter sur un ordinateur partagé. Pour préparer une boutique neuve, suivez [Ouvrir sa boutique](/getting-started/open-your-shop/).
