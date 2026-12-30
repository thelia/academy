---
title: Fixer le prix, la TVA et le stock d'un produit
description: Modifier le prix hors taxes, le prix promotionnel et la quantité en stock d'un produit existant, et comprendre où se règle la TVA.
sidebar:
  order: 30
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/set-price-stock
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:70
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:95
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:165
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:224
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:343
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:376
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:437
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:493
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:519
  - thelia-templates/default-twig:catalog/product/_combination_stock_fields.html.twig:12
  - thelia-templates/default-twig:catalog/product/_combination_sellable.html.twig:36
  - thelia-templates/default-twig:assets/controllers/bo-combinations-bulk-edit_controller.js
  - thelia-templates/default-twig:src/Service/Product/CombinationsTabContextBuilder.php:488
  - thelia-templates/default-twig:src/Service/Dashboard/DashboardStatsProvider.php:116
  - thelia-templates/default-twig:src/Repository/ProductRepository.php:155
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php
---

Le prix et le stock d'un produit se règlent dans un seul onglet de la fiche, où se trouve aussi le choix de la TVA. Ces réglages décident de ce que le client paie et du moment où le produit n'est plus disponible.

**Avant de commencer :** il vous faut un produit existant (voir [Créer un produit](/catalog/create-product/)). La taxe et la règle de taxe sont expliquées dans [Régler la TVA](/settings/tax-rules/), et ce tutoriel n'y revient pas.

## Étape 1 : ouvrir l'onglet Prix et stock

Le prix et le stock ne sont pas dans l'onglet **Général**, mais dans l'onglet **Prix et stock**.

1. Dans le menu de gauche, cliquez sur **Catalogue**, puis sur **Produits**.
2. Cliquez sur le nom du produit, par exemple **Scarlett**.
3. Cliquez sur l'onglet **Prix et stock**.

![Onglet Prix et stock d'une fiche produit](../../../assets/captures/fr/catalog/set-price-stock/pricing-tab.png)

L'onglet voisin **Déclinaisons et caractéristiques** sert à autre chose. Une combinaison est une variante vendable du produit, par exemple le fauteuil en gris ou en noir, et chaque combinaison a son propre prix et son propre stock.

Le tableau montre un bloc par combinaison. Un produit sans combinaison a un seul bloc, voir [Un produit sans combinaison](#un-produit-sans-combinaison).

## Étape 2 : changer le prix

![Prix HT et Prix TTC des combinaisons](../../../assets/captures/fr/catalog/set-price-stock/combinations.png)

1. Dans le bloc de la combinaison, cliquez dans le champ de la colonne **Prix HT**.
2. Saisissez le nouveau prix, par exemple `950`, puis cliquez dans un autre champ. La colonne **Prix TTC** se remplit.
3. Pour une promotion, cochez **En promotion**, sur la ligne en dessous. Les champs du prix promotionnel se débloquent.
4. Saisissez le prix réduit hors taxes dans la colonne **Prix HT** de la même ligne, par exemple `899`.

Sans la case **En promotion**, le client paie le prix normal. Une promotion programmée dans **Prix et promotions**, **Promotions**, coche elle-même cette case.

Un prix HT est un prix hors taxes, c'est-à-dire avant l'ajout de la TVA. Un prix TTC est un prix toutes taxes comprises. Vous pouvez saisir l'un ou l'autre, et le second se calcule avec la **Règle de taxe** du produit, affichée au-dessus du tableau. Le calcul utilise le pays par défaut de la boutique, et seul le prix HT est enregistré.

Si la boutique a plusieurs devises, choisissez celle du prix dans **Prix dans la devise**, en haut du tableau.

Quand la boutique connaît le coût d'achat de la combinaison, la marge s'affiche sous le prix.

## Étape 3 : changer le stock

Le stock est le nombre d'unités que vous avez à vendre.

![Champ Stock des combinaisons](../../../assets/captures/fr/catalog/set-price-stock/stock.png)

1. Dans le bloc de la combinaison, cliquez dans le champ **Stock**.
2. Saisissez le nombre d'unités disponibles, par exemple `20`.

Pour un fauteuil gris et un fauteuil noir, modifiez les deux blocs. L'icône à droite du champ donne ce que la boutique peut encore vendre, une fois retirées les unités retenues dans des paniers. Survolez-la pour lire, par exemple, **Vendable : 20, comme le stock** et le détail.

Trois autres réglages décident de ce qui se passe quand le stock est épuisé. Cliquez sur **Voir les autres champs** pour les afficher, ou activez **Afficher tous les champs** en haut du tableau.

- **À stock épuisé** : **Refuser la vente**, **Continuer à vendre**, **Vendre jusqu'à une limite (précommande)** ou **Vendre et commander au fournisseur**. Voir [Vendre en précommande](/catalog/sell-on-preorder/).
- **Date de réassort** : la date à laquelle vous attendez du stock. Quand le stock est bas, ce champ se déplace sur une ligne d'alerte sous la combinaison, à côté de la mention **Réassort prévu le**.
- **Seuil de stock bas** : le stock à partir duquel la combinaison est signalée comme faible. Laissé vide, le seuil de la boutique s'applique.

## Étape 4 : enregistrer

Dès que vous modifiez un champ, une barre apparaît en bas de l'écran.

1. Cliquez sur **Enregistrer les modifications**.

Le bouton enregistre tous les blocs d'un coup. **Annuler les modifications** remet les champs comme ils étaient.

## Modifier plusieurs combinaisons à la fois

1. Cliquez sur **Modification multiple**, en haut du tableau.
2. Cochez les combinaisons à modifier.
3. Dans le panneau, remplissez seulement les champs à changer, par exemple **Stock**.
4. Cliquez sur **Appliquer à la sélection**.
5. Cliquez sur **Enregistrer les modifications**.

Le panneau remplit les champs du tableau, et rien n'est enregistré avant la dernière étape.

## La TVA d'un produit

Un produit est rattaché à une règle de taxe, pas à une taxe. Le champ **Règle de taxe** se trouve au-dessus du tableau. La règle choisie vaut pour tout le produit, et la changer recalcule les prix TTC affichés.

## Un produit sans combinaison

C'est le cas d'un produit créé avec la fenêtre **Créer un nouveau produit**, tant que vous ne lui avez pas ajouté de combinaison. Le tableau a alors une seule ligne, **Ce produit, sans combinaison**, avec les mêmes champs qu'une combinaison, mais sans **Modification multiple** ni **Afficher tous les champs**. Sa référence suit celle du produit et ne se modifie pas ici.

![Ligne d'un produit sans combinaison, avec les champs HT et TTC](../../../assets/captures/fr/catalog/set-price-stock/default-form.png)

## Le résultat

Après l'enregistrement, l'onglet **Prix et stock** affiche vos nouveaux prix et quantités. Le bloc **Stock faible** du tableau de bord liste les combinaisons dont le stock est au seuil de stock bas ou en dessous, la plus basse en premier. Il en montre 5 au départ, et vous changez ce nombre dans **Informations de la boutique** (voir [Découvrir le back-office](/getting-started/back-office-tour/)).

Pour recevoir un e-mail quand un stock baisse, ou prévenir vos clients d'un retour en stock, voir [Prévenir d'un retour en stock ou d'une baisse de prix](/catalog/stock-alerts/).
