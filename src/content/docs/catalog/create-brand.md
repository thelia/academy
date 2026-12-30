---
title: Créer une marque
description: Ajouter une marque, lui donner une présentation et un logo, puis y rattacher des produits pour qu'elle ait sa propre page dans la boutique.
sidebar:
  order: 110
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/create-brand
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:294
  - thelia-templates/default-twig:catalog/brand/list.html.twig:23
  - thelia-templates/default-twig:catalog/brand/list.html.twig:34
  - thelia-templates/default-twig:catalog/brand/_create_modal.html.twig:13
  - thelia-templates/default-twig:catalog/brand/_create_modal.html.twig:18
  - thelia-templates/default-twig:src/Form/Brand/BrandType.php:38
  - thelia-templates/default-twig:src/Form/Brand/BrandType.php:45
  - thelia-templates/default-twig:src/Form/Brand/BrandType.php:58
  - thelia-templates/default-twig:src/Form/Brand/BrandType.php:70
  - thelia-templates/default-twig:src/Form/Brand/BrandSeoType.php:43
  - thelia-templates/default-twig:src/Controller/Catalog/BrandController.php:88
  - thelia-templates/default-twig:src/Controller/Catalog/BrandController.php:99
  - thelia-templates/default-twig:src/Controller/Catalog/BrandController.php:300
  - thelia-templates/default-twig:catalog/brand/edit.html.twig:39
  - thelia-templates/default-twig:catalog/brand/edit.html.twig:114
  - thelia-templates/default-twig:catalog/brand/edit.html.twig:139
  - thelia-templates/default-twig:catalog/brand/edit.html.twig:217
  - thelia-templates/default-twig:catalog/product/edit.html.twig:258
  - thelia-templates/flexy:brand.html.twig:26
  - thelia-templates/flexy:brand.html.twig:29
  - thelia-templates/flexy:brand.html.twig:53
  - thelia-templates/flexy:brand.html.twig:59
  - thelia-templates/flexy:brand.html.twig:65
  - thelia-templates/flexy:brand.html.twig:72
  - thelia-templates/flexy:product.html.twig:27
  - thelia-templates/flexy:components/Layouts/Subheader/Category.html.twig:26
---

Une marque regroupe les produits d'un même fabricant, par exemple **MILAN** ou **MAGIS** dans une boutique de meubles. Sa page dans la boutique présente la marque et liste ses produits : vos clients y retrouvent tout ce que vous vendez d'un fabricant.

**Avant de commencer :** il vous faut un compte administrateur (voir [Découvrir le back-office](/getting-started/back-office-tour/)).

## Étape 1 : ouvrir la liste des marques

1. Dans le menu de gauche, cliquez sur **Catalogue**.
2. Cliquez sur **Marques**.

La page **Gestion des marques** liste les marques existantes avec leur logo, leur état (**En ligne**) et leur **Position**.

## Étape 2 : créer la marque

1. Cliquez sur **Ajouter une nouvelle marque**, en haut à droite.

![Liste des marques, bouton Ajouter une nouvelle marque](../../../assets/captures/fr/catalog/create-brand/list.png)

Une fenêtre **Ajouter une nouvelle marque** s'ouvre.

![Fenêtre Ajouter une nouvelle marque](../../../assets/captures/fr/catalog/create-brand/modal.png)

1. Dans **Nom de la marque**, saisissez le nom du fabricant, par exemple `Atelier Lumière`. Ce champ est obligatoire, comme l'indique son étoile.
2. Laissez **Cette marque est en ligne** cochée (elle l'est par défaut) pour que la marque soit visible tout de suite. Décochée, la marque est créée hors ligne : les fiches de ses produits n'affichent pas de lien vers elle.
3. Cliquez sur **Créer**.

Pour fermer la fenêtre sans rien créer, cliquez sur **Annuler**.

## Étape 3 : compléter la fiche

Après la création, la fiche de la marque s'ouvre. La capture montre la fiche de **MILAN**, une marque de la démonstration.

![Fiche d'une marque, onglet Général](../../../assets/captures/fr/catalog/create-brand/edit.png)

Dans l'onglet **Général** :

1. **Résumé** (facultatif) : une phrase de présentation, affichée sous le nom de la marque. Exemple : `Le mobilier audacieux qui ne passe pas inaperçu.`
2. **Description détaillée** (facultatif) : un texte plus long. Sur la page de la boutique, il s'affiche plus bas, et un lien **Lire la suite** sous le résumé y mène.
3. **Conclusion** (facultatif) : un court texte affiché en petits caractères après la description.
4. **Sélectionnez le logo de la marque** : choisissez l'image qui servira de logo. La liste ne propose que les images déjà envoyées. Tant qu'il n'y en a pas, la fiche affiche **Téléversez des images dans l'onglet Images avant de choisir un logo.** Cliquez sur **Aller à l'onglet Images**, envoyez votre fichier, puis revenez dans l'onglet **Général** pour le choisir. Le bouton rond barré, à côté des images, retire le logo.
5. Cliquez sur **Enregistrer** pour garder vos changements et rester sur la fiche, ou sur **Enregistrer et fermer** pour revenir à la liste.

Les textes sont enregistrés pour la langue choisie dans le sélecteur en haut à droite de la fiche, **FR** sur la capture. Pour une boutique en plusieurs langues, changez de langue et saisissez les textes de cette langue. Le logo, lui, est le même dans toutes les langues.

## Étape 4 : régler l'adresse de la page

L'adresse de la page de la marque se règle dans l'onglet **SEO**. Le SEO regroupe les réglages qui aident les moteurs de recherche, comme Google, à présenter la page.

![Onglet SEO d'une marque](../../../assets/captures/fr/catalog/create-brand/seo.png)

1. Cliquez sur l'onglet **SEO**.
2. Dans **URL réécrite**, saisissez la fin de l'adresse de la page. Pour **MILAN**, la boutique de démonstration utilise `milan.html`, soit `https://votre-boutique.fr/milan.html`.
3. Cliquez sur **Enregistrer le SEO**.

Ce champ est facultatif.

## Étape 5 : rattacher des produits à la marque

Une marque n'affiche que les produits qui lui sont rattachés.

1. Ouvrez la fiche d'un produit (voir [Modifier ou supprimer un produit](/catalog/edit-product/)).
2. Dans l'onglet **Général**, ouvrez la liste **Marque / Fournisseur**.
3. Choisissez la marque, par exemple **MILAN**.
4. Cliquez sur **Enregistrer**.

![Liste Marque / Fournisseur dans la fiche d'un produit](../../../assets/captures/fr/catalog/create-brand/product-brand.png)

Pour rattacher la marque à beaucoup de produits d'un coup, voir [Modifier plusieurs produits d'un coup](/catalog/bulk-edit-products/).

## Étape 6 : voir la page dans la boutique

1. Sur la fiche de la marque, cliquez sur **Prévisualisation**. La page s'ouvre dans un nouvel onglet.

![Page d'une marque dans la boutique](../../../assets/captures/fr/catalog/create-brand/shop-page.png)

## Le résultat

La page de la marque affiche son nom, son résumé, le nombre de produits en ligne rattachés et leur liste, avec des filtres, puis sa description. En haut, elle montre toutes les images en ligne de l'onglet **Images** de la marque, et pas seulement l'image choisie comme logo. Gardez donc une seule image en ligne, celle du logo.

La fiche de chaque produit rattaché affiche le nom de la marque avec un lien vers cette page, quand la marque est en ligne. Vous retrouvez la marque dans **Catalogue**, **Marques**.
