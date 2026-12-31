---
title: Renseigner les caractéristiques d'un produit
description: Remplir la fiche technique d'un produit (matière, composition) depuis l'onglet Déclinaisons et caractéristiques.
sidebar:
  order: 150
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/product-features
  - thelia-templates/default-twig:catalog/product/edit.html.twig:66
  - thelia-templates/default-twig:catalog/product/edit.html.twig:427
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:11
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:14
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:28
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:34
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:64
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:80
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:98
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:113
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:121
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:140
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:623
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:645
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:1504
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:1891
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:1917
  - thelia-templates/default-twig:assets/controllers/bo-product-feature-batch_controller.js
  - thelia/thelia:core/lib/Thelia/Action/Product.php:938
  - thelia/thelia:core/lib/Thelia/Action/Product.php:962
  - thelia-templates/flexy:product.html.twig:63
  - thelia-templates/flexy:product.html.twig:71
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:641
  - thelia-templates/default-twig:src/Service/Admin/AdminFormAction.php:173
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:273
---

Une caractéristique décrit un produit sans que le client ait à choisir, par exemple **Matière : Tissu**. Ces informations forment la fiche technique affichée sur la page du produit dans votre boutique.

**Avant de commencer :** les caractéristiques et leurs valeurs doivent exister (voir [Créer une caractéristique produit](/catalog/create-feature/)). Un gabarit de produit doit les regrouper (voir [Créer un gabarit de produit](/catalog/product-template/)). Un gabarit est une liste de caractéristiques et de déclinaisons que vous appliquez à un produit.

## Étape 1 : ouvrir l'onglet

1. Dans le menu de gauche, cliquez sur **Catalogue**, puis sur **Produits**.
2. Cliquez sur le produit à modifier.
3. Cliquez sur l'onglet **Déclinaisons et caractéristiques**.

![Onglets d'une fiche produit, Déclinaisons et caractéristiques entouré](../../../assets/captures/fr/catalog/product-features/tab.png)

## Étape 2 : choisir le gabarit du produit

Sans gabarit, l'onglet n'affiche aucune caractéristique et demande d'abord d'en choisir un. Si le produit en a déjà un, passez à l'étape 3.

1. Dans **Gabarit de produit actuel**, choisissez le gabarit, par exemple `template de démo`.
2. Cliquez sur **Appliquer**.

![Liste Gabarit de produit actuel et bouton Appliquer](../../../assets/captures/fr/catalog/product-features/template.png)

**Appliquer** enregistre le gabarit tout de suite, sans passer par **Enregistrer**. La page se recharge sur l'onglet **Général** : cliquez de nouveau sur l'onglet **Déclinaisons et caractéristiques**. Le lien **Gérer les gabarits** ouvre la liste des gabarits dans un nouvel onglet.

Changer de gabarit sur un produit qui en a déjà un efface des données. Les valeurs des caractéristiques absentes du nouveau gabarit sont supprimées. Les combinaisons du produit qui utilisent une déclinaison absente du nouveau gabarit sont supprimées aussi. Pour retirer le gabarit, choisissez **Ne pas utiliser de gabarit**.

## Étape 3 : remplir les valeurs

Le bloc **Déclinaisons produit** liste les déclinaisons du gabarit (par exemple Couleur). Il sert de rappel, car les déclinaisons se règlent dans l'onglet **Prix et stock** (voir [Créer les combinaisons d'un produit](/catalog/product-combinations/)).

Le bloc **Caractéristiques produit** liste les caractéristiques du gabarit, une par ligne.

![Bloc Caractéristiques produit avec la matière du produit](../../../assets/captures/fr/catalog/product-features/features.png)

Les noms s'affichent dans la langue de l'interface.

Pour une caractéristique qui propose une liste de valeurs, comme **Matière** :

1. Cliquez sur une valeur, par exemple `Tissu`.
2. Pour en choisir plusieurs, maintenez la touche Ctrl enfoncée et cliquez sur les autres, par exemple `Métal`. Les valeurs choisies sont grisées.
3. Pour tout désélectionner sur la ligne, cliquez sur **Effacer les valeurs sélectionnées**.

En haut du bloc, **Sélectionner toutes les valeurs** choisit toutes les valeurs de toutes les lignes, et **Tout effacer** les désélectionne toutes.

Une caractéristique créée sans liste de valeurs affiche un champ de texte à la place, avec **Valeur de la caractéristique** comme indication. Saisissez la valeur, par exemple `100 % coton bio`. Ce texte est enregistré dans la langue en cours d'édition, celle du bouton avec un drapeau à droite des onglets.

## Étape 4 : enregistrer

Rien n'est gardé tant que vous n'avez pas enregistré.

1. Cliquez sur **Enregistrer**, en bas à droite du bloc.

![Boutons Annuler, Enregistrer et rester et Enregistrer](../../../assets/captures/fr/catalog/product-features/save.png)

**Enregistrer et rester** fait la même chose : les deux boutons vous ramènent sur cet onglet. **Annuler** ouvre la liste des produits sans rien enregistrer.

Une caractéristique laissée sans valeur est retirée du produit.

## Le résultat

Sur la page du produit dans la boutique, une rubrique **Caractéristiques** s'affiche sous la description. Elle est fermée : le client clique dessus pour l'ouvrir. Elle liste chaque valeur choisie, une par ligne. Avec deux matières cochées, la ligne **Matière** apparaît deux fois, une par valeur. Un produit sans aucune valeur n'a pas cette rubrique.

![Rubrique Caractéristiques ouverte sur la page d'un produit de la boutique](../../../assets/captures/fr/catalog/product-features/shop.png)
