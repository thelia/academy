---
title: Vendre par lot, avec un minimum ou à la mesure
description: Exiger une quantité minimale, vendre par lot de 6 ou au poids, afficher l'unité et le prix au litre ou au kilo.
sidebar:
  order: 320
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - thelia-templates/default-twig:catalog/product/_combination_quantity_rules.html.twig
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig
  - thelia-templates/default-twig:src/Service/Product/ReferencePriceLineWriter.php:47
  - thelia-templates/default-twig:assets/controllers/bo-combinations-bulk-edit_controller.js
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Quantity/QuantityRule.php:35
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Quantity/QuantityRule.php:49
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Quantity/QuantityScale.php:27
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Quantity/UnitCode.php:21
---

Par défaut, un client commande n'importe quel nombre d'unités. Vous pouvez fixer une règle pour chaque combinaison : une quantité minimale, une vente par lot, ou une vente au poids ou à la mesure.

Une combinaison est une variante du produit, par exemple une contenance. Exemples : des verres vendus par 6, une peinture dont la quantité minimale est de 3 pots, un tissu vendu au mètre, un fromage vendu au kilo.

**Avant de commencer :** le produit existe. Voir [Créer un produit](/catalog/create-product/) et [Fixer le prix, la TVA et le stock d'un produit](/catalog/set-price-stock/). Une boutique mise à jour ne change pas tant que vous ne réglez rien, puisque le minimum de départ est 1, vendu par 1, sans décimale et sans unité.

## Étape 1 : afficher les réglages de quantité

1. Dans le menu de gauche, cliquez sur **Catalogue**, puis sur **Produits**.
2. Ouvrez le produit.
3. Cliquez sur l'onglet **Prix et stock**.
4. Dans le bloc de la combinaison, cliquez sur **Voir les autres champs**.
5. Repérez la partie **Quantités et unités**.

Pour un produit sans combinaison, la même partie se trouve sur la ligne **Ce produit, sans combinaison**.

## Étape 2 : vendre par lot ou à partir d'un minimum

1. Dans **Quantité minimale**, saisissez la plus petite quantité qu'un client peut commander, par exemple `6`.
2. Dans **Vendu par**, saisissez le pas de vente, par exemple `6`. Toute quantité est alors un multiple de ce nombre : 6, 12, 18.
3. Laissez **Décimales d'une quantité** sur **0, vendu à la pièce**.
4. Enregistrez avec le bouton **Enregistrer les modifications**.

Pour un minimum seul, mettez `3` dans **Quantité minimale** et laissez **Vendu par** à `1`. Le client peut commander 3, 4, 5 et plus.

Si la quantité minimale n'est pas un multiple du pas, la boutique démarre au premier multiple au-dessus. Avec un minimum de 4 et un pas de 6, la plus petite quantité est 6.

Le minimum et le pas doivent être supérieurs à zéro. Si l'un des deux est à zéro, ou s'il a plus de décimales que la combinaison n'en accepte, l'enregistrement est refusé et le message cite la combinaison.

## Étape 3 : vendre à la mesure

Une vente à la mesure accepte des quantités avec décimales, par exemple 4,25 kg.

1. Dans **Décimales d'une quantité**, choisissez **1, vendu à la mesure**, **2, vendu à la mesure** ou **3, vendu à la mesure**. Le chiffre est le nombre de décimales, trois au plus, par exemple 2 pour des quantités au centième.
2. Dans **Unité**, choisissez l'unité : pièce, kilogramme, gramme, litre, millilitre, mètre, centimètre, mètre carré ou mètre cube. **Aucune unité** écrit la quantité sans unité.
3. Dans **Vendu par**, saisissez le pas, par exemple `0,25`.
4. Dans **Quantité minimale**, saisissez le minimum, par exemple `0,5`.
5. Enregistrez.

Le pas et le minimum ne peuvent pas avoir plus de décimales que le réglage de **Décimales d'une quantité**. Avec 2 décimales, `0,25` est accepté et `0,125` est refusé.

## Étape 4 : afficher le prix au litre ou au kilo

Le prix à l'unité de référence permet de comparer des conditionnements différents. Une bouteille de 75 cl à 9,99 € s'affiche 13,32 € / l.

1. Choisissez l'**Unité** de la combinaison, ici litre.
2. Dans **Contenance d'une unité vendue**, saisissez ce que contient une unité, ici `0,75`.
3. Dans **Prix affiché pour**, saisissez la quantité de référence, ici `1`. Le `1` grisé du champ n'est qu'un exemple, et rien ne s'affiche si le champ reste vide.
4. Cliquez sur **Enregistrer les modifications**.

Une ligne apparaît sous la combinaison, avec **Prix à l'unité de mesure** et le résultat TTC, calculé avec la taxe et la promotion en cours. Son lien **Modifier** rouvre les réglages. La ligne n'apparaît pas tant qu'il manque un de ces réglages.

## Appliquer les mêmes réglages à plusieurs combinaisons

1. En haut du tableau, cliquez sur **Modification multiple**.
2. Cochez les combinaisons à modifier.
3. Dans le panneau, sous **Quantités et unités**, remplissez les champs à changer.
4. Cliquez sur **Appliquer à la sélection**.
5. Cliquez sur **Enregistrer les modifications**.

## Ce que voit le client

- Sur la page du produit, la quantité démarre au minimum. Un lot se choisit dans une liste (6, 12, 18). Une quantité à la mesure avance par pas, avec ses décimales et son unité.
- Le prix à l'unité de référence apparaît sous le prix, sur la page du produit et sur les cartes de produit.
- Dans le panier, les boutons plus et moins changent la quantité d'un pas. Le client peut saisir `1,5` ou `1.5`.
- Une quantité qui ne respecte pas la règle est refusée avec la liste des quantités permises.
- Le panier, le récapitulatif de commande, le compte client, les e-mails de commande, la facture, le bon de livraison et le document de retour écrivent « 1,25 kg » pour une vente à la mesure. Une vente à la pièce reste écrite « 1 ».

Quand vous modifiez une règle, un panier déjà rempli est corrigé à sa prochaine lecture. Une ligne hors règle descend à la quantité valable en dessous, ou disparaît. Le client en est prévenu et le tunnel de commande s'arrête une fois pour qu'il voie les nouvelles quantités avant de payer.

La commande garde l'unité et les décimales du moment de l'achat, donc une facture lit toujours « 1,25 kg », même si la règle change ensuite.

## Ce que cette fonction ne fait pas

- Elle ne fixe pas de quantité maximale par ligne, ni de règle par client ou par groupe de clients.
- La commande rapide et les listes d'achat n'acceptent pas de décimales, donc une combinaison vendue à la mesure se commande depuis sa page produit.
- Les composants d'un pack gardent leur quantité brute sur les documents PDF.

## Le résultat

Chaque combinaison se vend selon sa règle. Le client voit l'unité et le prix au litre ou au kilo, et votre facture écrit la quantité comme vous l'avez vendue.
