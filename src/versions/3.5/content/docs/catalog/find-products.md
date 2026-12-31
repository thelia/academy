---
title: Retrouver un produit dans la liste
description: Chercher un produit par son titre ou sa référence, filtrer la liste et la trier.
sidebar:
  order: 60
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/find-products
  - thelia-templates/default-twig:catalog/product/list.html.twig:28
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:11
  - thelia-templates/default-twig:catalog/product/list.html.twig:50
  - thelia-templates/default-twig:catalog/product/list.html.twig:54
  - thelia-templates/default-twig:catalog/product/list.html.twig:127
  - thelia-templates/default-twig:catalog/product/list.html.twig:200
  - thelia-templates/default-twig:catalog/product/list.html.twig:277
  - thelia-templates/default-twig:catalog/product/list.html.twig:302
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:93
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:710
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:816
  - thelia-templates/default-twig:src/Service/Catalog/ProductFilters.php:149
  - thelia-templates/default-twig:src/Service/Catalog/ProductFilters.php:227
  - thelia-templates/default-twig:src/Service/Catalog/ProductFilters.php:263
  - thelia-templates/default-twig:src/Service/Catalog/ProductFilters.php:326
  - thelia-templates/default-twig:src/Service/Catalog/ProductFilters.php:340
  - thelia-templates/default-twig:src/Service/Catalog/ProductFilters.php:357
  - thelia-templates/default-twig:src/Service/Catalog/ProductFilters.php:379
  - thelia-templates/default-twig:src/Service/Catalog/ProductFilters.php:391
  - thelia-templates/default-twig:src/Service/Catalog/ProductFilterPresenter.php:94
  - thelia-templates/default-twig:src/Service/Catalog/ProductPricingPresenter.php:67
  - thelia-templates/default-twig:components/DataTable/DataTable.html.twig:85
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1591
---

La liste des produits peut compter des centaines de lignes. Ce tutoriel montre comment trouver un produit, ou un groupe de produits, sans la parcourir en entier, par exemple tous les produits d'une marque qui sont hors ligne.

**Avant de commencer :** il faut avoir créé au moins un produit (voir [Créer un produit](/catalog/create-product/)). Pour chercher dans toute la boutique, et pas seulement parmi les produits, utilisez plutôt le champ du haut de page décrit dans [Rechercher dans le back-office](/getting-started/search-back-office/).

## Étape 1 : chercher un mot

1. Dans le menu, cliquez sur **Catalogue**, puis sur **Produits**.
2. Dans **Recherche**, tapez un mot ou un morceau de mot.
3. Cliquez sur **Appliquer**.

![Zone de recherche de la liste des produits](../../../assets/captures/fr/catalog/find-products/search.png)

La liste garde les produits dont le titre ou la référence contient ce que vous avez tapé. La référence est le code interne du produit, par exemple `PROD010`. Exemples sur la démo : `sig` trouve « Sigmund », et `PROD01` trouve les produits dont la référence contient `PROD01`.

Le titre est cherché dans la langue de l'interface du back-office. Si l'interface est en français, un titre qui n'existe qu'en anglais n'est pas trouvé.

Le champ cherche aussi parmi les combinaisons du produit, c'est-à-dire les variantes vendues comme une taille ou une couleur :

- par code-barres, appelé GTIN (le numéro imprimé sous le code-barres). Le numéro doit être entier. Les espaces et les tirets sont ignorés ;
- par référence fabricant (la référence que le fabricant donne à son produit), à partir de son début.

## Étape 2 : choisir une catégorie

1. Dans **Catégorie**, ouvrez la liste.
2. Choisissez une catégorie, par exemple **Chaises**.
3. Cliquez sur **Appliquer**.

Seuls les produits classés dans cette catégorie restent affichés. Les produits d'une sous-catégorie ne sont pas ajoutés. Pour revenir à tous les produits, choisissez **- Toutes les catégories -**.

## Étape 3 : utiliser les filtres avancés

1. Cliquez sur **Filtres avancés** sous la recherche. Les filtres s'affichent.
2. Réglez un ou plusieurs filtres.
3. Cliquez sur **Appliquer**.

![Filtres avancés de la liste des produits](../../../assets/captures/fr/catalog/find-products/advanced.png)

Les filtres se cumulent, donc un produit doit répondre à tous ceux que vous avez réglés.

- **Fournisseur** : le fournisseur du produit. Ce filtre n'apparaît que si la boutique a des fournisseurs et si votre compte a le droit de les voir.
- **Marque / Fournisseur** : la marque du produit, par exemple **OFFUS** sur la démo.
- **Gabarit du produit** : le gabarit appliqué au produit. Un gabarit est un modèle qui indique les déclinaisons et les caractéristiques utilisables sur la fiche.
- **En ligne** : **Oui** pour les produits visibles par les clients, **Non** pour les produits cachés. **Tous** ne filtre pas.
- **En promotion** : **Oui** garde les produits dont au moins une combinaison est en promotion.
- **Nouveau** : **Oui** garde les produits dont au moins une combinaison est marquée comme nouveauté.
- **Pack** : **Oui** garde les packs (voir [Créer un pack de produits](/catalog/create-bundle/)), **Non** les autres produits. Si ce filtre n'apparaît pas, votre version de Thelia ne gère pas les packs.
- **Prix (HT)** : un prix minimum et un prix maximum, hors taxe. Remplissez un seul des deux pour ne fixer qu'une borne. Le prix comparé est celui de la combinaison par défaut du produit.
- **Stock** : un stock minimum et un stock maximum. Le stock comparé est le total de toutes les combinaisons du produit.
- **Caractéristiques** : une caractéristique est une information fixe de la fiche technique, comme la matière. Sélectionnez-en une ou plusieurs, en maintenant la touche Ctrl (Cmd sur Mac), pour garder les produits qui ont au moins l'une d'elles.
- **Déclinaisons** : une déclinaison est ce qui change d'une variante à l'autre, comme la couleur. Le fonctionnement est le même que pour les caractéristiques.

Le nombre à côté de **Filtres avancés** indique combien de filtres avancés sont actifs.

## Étape 4 : lire et retirer les filtres actifs

Sous les filtres, la ligne **Filtres actifs** rappelle tout ce qui limite la liste.

![Liste filtrée et filtres actifs](../../../assets/captures/fr/catalog/find-products/filtered.png)

1. Pour retirer un seul filtre, cliquez sur lui dans la ligne **Filtres actifs** (la croix à droite de son nom).
2. Pour tout retirer, cliquez sur **Tout effacer**, ou sur **Remise à zéro** à côté de **Appliquer**.

Quand aucun produit ne correspond, la liste affiche **Aucun produit ne correspond aux filtres actuels.** Retirez un filtre pour élargir la recherche.

## Étape 5 : trier la liste

1. Cliquez sur le titre d'une de ces colonnes, repérées par une petite icône de flèches : **ID**, **Référence**, **Titre**, **Prix** ou **Stock**.
2. Cliquez une deuxième fois pour inverser l'ordre.

![Liste triée par prix décroissant](../../../assets/captures/fr/catalog/find-products/sort.png)

Le tri par prix utilise le prix de la combinaison par défaut, hors taxe. Le tri par stock utilise le total des combinaisons. Un stock à zéro ou en dessous s'affiche sur fond rouge.

Tant que vous n'avez cliqué sur aucune colonne, la liste suit l'ordre réglé à la main, que l'on modifie par glisser-déposer quand une catégorie est choisie.

## Étape 6 : parcourir les pages

La liste affiche 25 produits par page. Utilisez les numéros de page sous le tableau pour passer à la suite. Les filtres et le tri sont conservés d'une page à l'autre.

Pour mettre des produits en ligne ou hors ligne depuis la liste, voir [Mettre un produit en ligne ou hors ligne](/catalog/publish-product/).

## Le résultat

La liste ne montre plus que les produits cherchés, avec leur image, leur référence, leur prix et leur stock. Cliquez sur un titre pour ouvrir la fiche du produit.
