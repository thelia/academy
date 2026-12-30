---
title: Créer un gabarit de produit
description: Regrouper les déclinaisons et les caractéristiques d'un type de produit, puis l'appliquer à un produit.
sidebar:
  order: 140
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/product-template
  - thelia-templates/default-twig:configuration/index.html.twig:35
  - thelia-templates/default-twig:configuration/index.html.twig:39
  - thelia-templates/default-twig:configuration/template/list.html.twig:21
  - thelia-templates/default-twig:configuration/template/list.html.twig:25
  - thelia-templates/default-twig:configuration/template/list.html.twig:46
  - thelia-templates/default-twig:configuration/template/list.html.twig:58
  - thelia-templates/default-twig:configuration/template/list.html.twig:67
  - thelia-templates/default-twig:configuration/template/list.html.twig:79
  - thelia-templates/default-twig:configuration/template/list.html.twig:88
  - thelia-templates/default-twig:src/Form/Template/TemplateType.php:37
  - thelia-templates/default-twig:src/Form/Template/TemplateType.php:55
  - thelia-templates/default-twig:src/Controller/Configuration/TemplateController.php:106
  - thelia-templates/default-twig:src/Controller/Configuration/TemplateController.php:123
  - thelia-templates/default-twig:src/Controller/Configuration/TemplateController.php:353
  - thelia-templates/default-twig:src/Controller/Configuration/TemplateController.php:437
  - thelia-templates/default-twig:configuration/template/edit.html.twig:22
  - thelia-templates/default-twig:configuration/template/edit.html.twig:35
  - thelia-templates/default-twig:configuration/template/edit.html.twig:60
  - thelia-templates/default-twig:configuration/template/edit.html.twig:61
  - thelia-templates/default-twig:configuration/template/edit.html.twig:81
  - thelia-templates/default-twig:catalog/_choice_filter_section.html.twig:7
  - thelia/thelia:core/lib/Thelia/Api/Bridge/Propel/Filter/CustomFilters/FilterService.php:573
  - thelia-templates/default-twig:configuration/template/edit.html.twig:82
  - thelia-templates/default-twig:configuration/template/edit.html.twig:111
  - thelia-templates/default-twig:configuration/template/_features_table.html.twig:6
  - thelia-templates/default-twig:configuration/template/_attributes_table.html.twig:9
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:11
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:14
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:17
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:22
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:35
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:66
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:514
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:1697
  - thelia-templates/default-twig:src/Service/Product/CombinationsTabContextBuilder.php:351
  - thelia/thelia:core/lib/Thelia/Action/Template.php:65
  - thelia/thelia:core/lib/Thelia/Action/Template.php:126
  - thelia/thelia:core/lib/Thelia/Action/Template.php:130
  - thelia/thelia:core/lib/Thelia/Action/Template.php:162
  - thelia/thelia:core/lib/Thelia/Action/Product.php:926
  - thelia/thelia:core/lib/Thelia/Action/Product.php:930
  - thelia/thelia:core/lib/Thelia/Action/ProductSaleElement.php:375
  - thelia/thelia:core/lib/Thelia/Action/Product.php:966
  - thelia/thelia:core/lib/Thelia/Action/Product.php:992
  - thelia-templates/default-twig:src/Controller/Configuration/TemplateController.php:187
---

Un gabarit de produit regroupe les déclinaisons et les caractéristiques qui s'appliquent à un type de produit. La taille et la couleur sont des déclinaisons, alors que la matière et le poids sont des caractéristiques. Par exemple, le gabarit **Vêtement** contient la déclinaison **Taille** et la caractéristique **Matière**. Un produit n'a accès à ces réglages que si vous lui donnez un gabarit.

**Avant de commencer :** créez d'abord les déclinaisons (voir [Créer une déclinaison](/catalog/create-attribute/)) et les caractéristiques (voir [Créer une caractéristique produit](/catalog/create-feature/)) que le gabarit va regrouper.

## Étape 1 : ouvrir la liste des gabarits

1. Dans le menu de gauche, cliquez sur **Configuration**.
2. Dans le groupe **Catalogue**, cliquez sur la carte **Gabarits de produit**.

![Page Configuration, carte Gabarits de produit](../../../assets/captures/fr/catalog/product-template/configuration.png)

## Étape 2 : créer le gabarit

1. Cliquez sur **Ajouter un gabarit**, en haut à droite.

![Liste des gabarits, bouton Ajouter un gabarit](../../../assets/captures/fr/catalog/product-template/list.png)

2. Dans la fenêtre **Créer un nouveau gabarit**, saisissez dans **Nom du gabarit** le nom du type de produit, par exemple `Vêtement`. Ce champ est obligatoire.
3. Cliquez sur **Créer**.

![Fenêtre Créer un nouveau gabarit, nom Vêtement saisi](../../../assets/captures/fr/catalog/product-template/modal.png)

La page du gabarit s'ouvre.

## Étape 3 : choisir ses caractéristiques et ses déclinaisons

La page du gabarit montre à gauche le bloc **Général** et à droite deux blocs. La capture montre le gabarit de la boutique de démonstration.

![Page d'un gabarit, blocs Caractéristiques et Déclinaisons](../../../assets/captures/fr/catalog/product-template/edit.png)

- Le bloc **Caractéristiques** liste les caractéristiques du gabarit.
- Le bloc **Déclinaisons** liste ses déclinaisons.

Pour en ajouter une :

1. Dans l'en-tête du bloc, ouvrez la liste déroulante et choisissez l'élément, par exemple `Taille`.
2. Cliquez sur **Ajouter**.

La liste déroulante et son bouton **Ajouter** n'apparaissent que s'il reste au moins un élément à ajouter. Sur la capture, tout est déjà ajouté.

Pour retirer un élément du gabarit, cliquez sur la corbeille de sa ligne. L'élément n'est pas supprimé de la boutique, il quitte seulement ce gabarit.

Sous les blocs, le tableau **Filtrer les positions pour ce gabarit** règle les filtres proposés sur les pages des catégories qui ont ce gabarit par défaut, sauf si une catégorie a son propre réglage. Pour chaque filtre, vous choisissez **Visible**, **Position** et **Type d'affichage**, puis vous cliquez sur **Enregistrer** sous le tableau.

Plus bas dans la page, le tableau **Produits utilisant ce gabarit** liste les produits qui l'utilisent. Le tableau **Gabarit par défaut pour les catégories** liste les catégories dont le champ **Gabarit de produit par défaut** (dans la fiche de la catégorie) désigne ce gabarit.

Pour renommer le gabarit, changez **Nom du gabarit** et cliquez sur **Enregistrer** ou **Enregistrer et fermer**.

## Étape 4 : appliquer le gabarit à un produit

Un produit créé avec la fenêtre **Créer un nouveau produit** n'a pas de gabarit tant que vous ne lui en donnez pas un.

1. Dans le menu de gauche, cliquez sur **Catalogue**, puis sur **Produits**.
2. Cliquez sur le titre du produit.
3. Cliquez sur l'onglet **Déclinaisons et caractéristiques**.
4. Dans **Gabarit de produit actuel**, choisissez le gabarit, par exemple `Vêtement`.
5. Cliquez sur **Appliquer**.

![Onglet Déclinaisons et caractéristiques d'un produit, choix du gabarit](../../../assets/captures/fr/catalog/product-template/product-tab.png)

Sous le choix du gabarit, les blocs **Déclinaisons produit** et **Caractéristiques produit** listent ce que le gabarit apporte. Cet onglet affiche les noms dans la langue de l'interface.

Changer le gabarit d'un produit a des effets, appliqués dès que vous cliquez sur **Appliquer** :

- les valeurs de caractéristiques que le nouveau gabarit ne contient pas sont effacées du produit ;
- les combinaisons qui utilisent une déclinaison absente du nouveau gabarit sont supprimées ;
- **Ne pas utiliser de gabarit** efface donc les valeurs de toutes les caractéristiques du gabarit actuel et supprime les combinaisons qui utilisent une de ses déclinaisons. La dernière combinaison n'est jamais supprimée. Elle perd ses déclinaisons et garde son prix et son stock, qui deviennent ceux du produit.

Après un changement de gabarit, vérifiez les prix et les stocks de l'onglet **Prix et stock**.

Sur un produit avec gabarit, les déclinaisons du gabarit sont proposées dans l'onglet **Prix et stock** par **Ajouter une combinaison**, voir [Fixer le prix, la TVA et le stock](/catalog/set-price-stock/). Sans gabarit, ou avec un gabarit sans déclinaison, ce bouton n'est pas proposé.

## Étape 5 : dupliquer ou supprimer un gabarit

Dans la liste des gabarits, chaque ligne a trois icônes : modifier, dupliquer (au centre) et supprimer.

1. Pour partir d'un gabarit existant, cliquez sur l'icône de duplication, au centre.
2. Dans la fenêtre **Dupliquer le gabarit**, saisissez au besoin un **Nom du nouveau gabarit** (le champ affiche **Optionnel**). Sans nom, la copie s'appelle « Copie de » suivi du nom d'origine.
3. Cliquez sur **Dupliquer**.

La copie reprend les déclinaisons et les caractéristiques du gabarit d'origine.

Pour supprimer un gabarit, cliquez sur la corbeille de sa ligne puis confirmez. Un gabarit utilisé par au moins un produit n'est pas supprimé. La page affiche **Le modèle n'a pas été supprimé : 2 produit(s) l'utilisent encore. Attribuez-leur d'abord un autre modèle.**, avec le nombre de produits concernés. Changez d'abord le gabarit de ces produits (leur liste est dans **Produits utilisant ce gabarit**).

## Le résultat

Le gabarit figure dans la liste **Gabarits de produit**. Les produits auxquels vous l'avez appliqué le montrent dans l'onglet **Déclinaisons et caractéristiques**, avec ses déclinaisons et ses caractéristiques.
