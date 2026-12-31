---
title: Créer un commercial et lui confier un portefeuille de clients
description: Marquer un administrateur comme commercial, lui affecter des clients, un groupe ou une société, et savoir ce qu'il voit ensuite dans le back-office.
sidebar:
  order: 35
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:customers/set-up-sales-representatives
  - thelia/thelia:CHANGELOG.md:115
  - thelia/thelia:docs/sales-rep-impersonation.md
  - thelia/thelia:core/lib/Thelia/Domain/Sales/Service/PortfolioResolver.php:68
  - thelia-templates/default-twig:configuration/administrator/portfolio.html.twig:25
  - thelia-templates/default-twig:configuration/administrator/portfolio.html.twig:40
  - thelia-templates/default-twig:configuration/administrator/portfolio.html.twig:79
  - thelia-templates/default-twig:configuration/administrator/portfolio.html.twig:110
  - thelia-templates/default-twig:configuration/administrator/portfolio.html.twig:146
  - thelia-templates/default-twig:src/Controller/Configuration/AdministratorPortfolioController.php:34
  - thelia-templates/default-twig:src/Service/Sales/PortfolioWriter.php:46
  - thelia-templates/default-twig:src/Service/Sales/PortfolioWriter.php:90
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:572
  - thelia-templates/default-twig:customer/list.html.twig:385
  - thelia-templates/default-twig:customer/list.html.twig:471
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:5249
---

Un commercial est un administrateur qui ne voit que ses propres clients. Par exemple, Camille suit une dizaine de clients professionnels et retrouve leurs commandes et leurs devis, sans accès aux autres clients de la boutique.

**Avant de commencer :** il vous faut un compte administrateur qui peut modifier les administrateurs, et un compte administrateur déjà créé pour le commercial (voir [Créer un administrateur](/settings/admin-users/)). Ce tutoriel utilise Camille Martin, identifiant `camille`.

Tant qu'aucun administrateur n'est marqué commercial, rien ne change et tous les administrateurs voient tous les clients.

## Étape 1 : ouvrir le portefeuille de l'administrateur

1. Dans le menu à gauche, cliquez sur **Configuration**. Dans le groupe **Équipe et accès**, cliquez sur **Administrateurs**.
2. Ouvrez la fiche de Camille.
3. Cliquez sur l'onglet **Portefeuille**. Le nombre à côté du nom est celui de ses affectations.

![L'onglet Portefeuille de la fiche d'un administrateur](../../../assets/captures/fr/customers/set-up-sales-representatives/portfolio-tab.png)

## Étape 2 : marquer l'administrateur comme commercial

1. Dans la carte **Commercial**, cliquez sur **Marquer comme commercial**.
2. Le repère passe de **Non** à **Oui**.

![La carte Commercial, avec son bouton](../../../assets/captures/fr/customers/set-up-sales-representatives/marker.png)

Dès cet instant, Camille ne voit plus que son portefeuille, encore vide. Le repère décide seul : un administrateur marqué commercial est borné même sans profil, c'est-à-dire même avec tous les droits. Pour lui rendre la vue complète, cliquez sur **Ne plus être commercial**.

## Étape 3 : affecter un groupe de clients ou une société

1. Pour un groupe, choisissez-le dans **Choisir un groupe de clients**, puis cliquez sur **Ajouter**.
2. Pour une société, saisissez son nom ou son SIRET dans **Rechercher une société** (3 caractères au moins), cliquez sur **Recherche**, puis sur **Ajouter** en face de la bonne ligne.

![Les cartes Ajouter un groupe de clients et Ajouter une société](../../../assets/captures/fr/customers/set-up-sales-representatives/add-group-company.png)

Le portefeuille suit ses membres : un client qui rejoint le groupe, ou un acheteur rattaché à la société, entre dans le portefeuille sans autre geste.

## Étape 4 : affecter des clients un par un

1. Dans **Ajouter des clients**, saisissez un nom, une adresse e-mail ou une référence (3 caractères au moins), puis cliquez sur **Recherche**.
2. Cochez les clients voulus. La recherche en montre 20 au plus, donc affinez-la pour atteindre les autres.
3. Cliquez sur **Ajouter les clients sélectionnés**. Le message **Sélectionnez 100 clients au plus à la fois.** vous arrête au-delà de 100.

![La carte Ajouter des clients, avec le résultat d'une recherche](../../../assets/captures/fr/customers/set-up-sales-representatives/add-customers.png)

## Étape 5 : relire et retirer des affectations

Le tableau **Affectations** liste chaque ligne avec son **Type** (**Client**, **Groupe de clients** ou **Société**).

![Le tableau des affectations](../../../assets/captures/fr/customers/set-up-sales-representatives/assignments.png)

Pour retirer une ligne, cliquez sur la corbeille en bout de ligne, puis confirmez avec **Retirer**. Les clients qu'elle couvrait sortent du portefeuille, sauf si une autre affectation les couvre encore.

## Étape 6 : vérifier dans la liste des clients

Dans le menu, cliquez sur **Clients**, puis sur **Clients**. La colonne **Commercial** donne le portefeuille de chaque client. Le filtre **Commercial** des **Filtres avancés** ne garde que les clients d'un commercial.

![La liste des clients avec sa colonne Commercial](../../../assets/captures/fr/customers/set-up-sales-representatives/customer-list.png)

Un client que le commercial crée lui-même entre dans son portefeuille.

## Ce que le commercial voit

Un client hors portefeuille n'existe pas pour lui : il ne figure ni dans les listes, ni dans les recherches, ni dans les comptes, et l'adresse directe de sa fiche ou de ses commandes répond « introuvable ». Les devis, paniers, retours, abonnements, rapports, exports et l'API d'administration suivent la même règle.

Deux écrans lui sont masqués : l'entonnoir de conversion, qui compte les paniers de toute la boutique, et les rapports programmés. L'export de la TVA par pays lui est refusé aussi.

Le portefeuille ne borne pas tout. Avec le droit sur les sociétés, un commercial lit et modifie toutes les sociétés de la boutique, et le portefeuille ne restreint que leurs acheteurs. L'écran de la newsletter n'est pas borné non plus, mais aucun profil n'en a le droit tant qu'un administrateur ne le donne pas. Retirez ces droits du profil d'un commercial qui ne doit pas tout voir.

## Le résultat

Camille se connecte et ne voit que les clients, commandes et devis de son portefeuille. Les droits restent ceux de son profil, et le portefeuille borne seulement les clients sur lesquels ils s'appliquent.

Pour qu'elle puisse ouvrir la boutique à la place d'un client, voir [Agir pour le compte d'un client](/customers/act-on-behalf-of-a-customer/).
