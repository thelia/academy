---
title: Dupliquer un produit
description: Créer un nouveau produit à partir d'un produit existant, avec ses textes, ses combinaisons et ses images.
sidebar:
  order: 80
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:catalog/clone-product
  - thelia-templates/default-twig:catalog/product/edit.html.twig:49
  - thelia-templates/default-twig:catalog/product/edit.html.twig:555
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:195
  - thelia-templates/default-twig:src/Form/Product/ProductCloneType.php:34
  - thelia-templates/default-twig:src/Service/Admin/AdminFormAction.php:107
  - thelia-templates/default-twig:src/Service/Admin/AdminFormErrorRenderer.php:79
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:816
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1479
  - thelia/thelia:core/lib/Thelia/Action/Product.php:158
  - thelia/thelia:core/lib/Thelia/Action/Product.php:209
  - thelia/thelia:core/lib/Thelia/Action/Product.php:231
  - thelia/thelia:core/lib/Thelia/Action/Product.php:268
  - thelia/thelia:core/lib/Thelia/Action/ProductSaleElement.php:485
  - thelia/thelia:core/lib/Thelia/Action/ProductSaleElement.php:638
  - thelia/thelia:core/lib/Thelia/Action/File.php:43
  - thelia/thelia:core/lib/Thelia/Model/ProductI18n.php:33
  - thelia/thelia:core/lib/Thelia/Model/Tools/UrlRewritingTrait.php:91
  - thelia/thelia:setup/thelia.sql:60
---

Dupliquer un produit crée un nouveau produit identique à un produit existant. C'est utile quand vous vendez des articles proches, par exemple le même modèle dans une autre matière, car vous ne retapez ni les textes, ni les images, ni les combinaisons, c'est-à-dire les variantes vendues comme une taille ou une couleur.

**Avant de commencer :** il faut un produit existant (voir [Créer un produit](/catalog/create-product/)). Le bouton de duplication se trouve sur la fiche du produit, pas dans la liste.

## Étape 1 : ouvrir la fiche du produit à copier

1. Dans le menu, cliquez sur **Catalogue**, puis sur **Produits**.
2. Cliquez sur le titre du produit à copier. Le tutoriel utilise le produit de démo **Ron**.
3. En haut à droite de la fiche, cliquez sur **Cloner le produit**.

![Bouton Cloner le produit sur la fiche](../../../assets/captures/fr/catalog/clone-product/button.png)

## Étape 2 : donner une référence à la copie

Une fenêtre **Cloner le produit** s'ouvre.

![Fenêtre Cloner le produit](../../../assets/captures/fr/catalog/clone-product/modal.png)

1. Dans **Nouvelle référence produit (doit être unique)**, tapez le code du futur produit, par exemple `PROD030-COPIE`.
2. Cliquez sur **Cloner le produit**.

La référence est le code interne qui identifie un produit. Elle doit être différente de celle de tous les autres produits. Si elle est déjà utilisée, la copie n'est pas créée et un message d'erreur s'affiche. Le champ ne peut pas rester vide.

Pour fermer la fenêtre sans rien créer, cliquez sur **Annuler**.

## Étape 3 : retrouver la copie

Après la duplication, vous revenez à la liste des produits. La fiche de la copie ne s'ouvre pas toute seule.

1. Dans **Recherche**, tapez la référence choisie, par exemple `PROD030-COPIE`.
2. Cliquez sur **Appliquer**.

![Le produit d'origine et sa copie dans la liste](../../../assets/captures/fr/catalog/clone-product/result.png)

La copie garde le même titre que l'original, ici **Ron**, donc seule la référence les distingue. Elle est **hors ligne**, donc les clients ne la voient pas encore. Corrigez sa fiche (voir [Modifier ou supprimer un produit](/catalog/edit-product/)), puis mettez-la en ligne (voir [Mettre un produit en ligne ou hors ligne](/catalog/publish-product/)).

## Ce qui est copié

La copie reprend du produit d'origine :

- le titre, le résumé, la description et la conclusion, dans toutes les langues ;
- le titre et la description pour les moteurs de recherche (onglet **SEO**), mais pas l'adresse de la page sur la boutique. La copie reçoit sa propre adresse, créée automatiquement à partir du titre ;
- la catégorie par défaut et les catégories supplémentaires, la marque et le gabarit ;
- le prix, la règle de taxe et le poids ;
- les réglages de livraison propres au produit ;
- les caractéristiques et les contenus associés ;
- les produits associés et, pour un pack, sa composition ;
- les images, les documents et les vidéos ;
- les combinaisons, avec leur prix, leur stock et leurs réglages.

Le stock est copié tel quel : si le produit d'origine a 86 unités en tout, la copie en a 86 aussi. Corrigez-le avant la mise en ligne si ce n'est pas le cas.

Les références des combinaisons sont refaites à partir de la nouvelle référence : `PROD030-COPIE-1`, `PROD030-COPIE-2`, etc.

![Combinaisons de la copie](../../../assets/captures/fr/catalog/clone-product/combinations.png)

## Le résultat

Un nouveau produit, hors ligne, est dans la liste avec la référence choisie. Il ne reste qu'à modifier ce qui diffère du produit d'origine, comme le titre, puis à le mettre en ligne.
