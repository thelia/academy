---
title: Créer une caractéristique produit (matière, poids)
description: Définir une information de fiche technique, comme la matière, et ses valeurs possibles.
sidebar:
  order: 130
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:catalog/create-feature
  - thelia-templates/default-twig:configuration/index.html.twig:17
  - thelia-templates/default-twig:configuration/index.html.twig:23
  - thelia-templates/default-twig:configuration/feature/list.html.twig:21
  - thelia-templates/default-twig:configuration/feature/list.html.twig:23
  - thelia-templates/default-twig:configuration/feature/list.html.twig:65
  - thelia-templates/default-twig:configuration/feature/list.html.twig:69
  - thelia-templates/default-twig:src/Form/Feature/FeatureType.php:38
  - thelia-templates/default-twig:src/Form/Feature/FeatureType.php:53
  - thelia-templates/default-twig:src/Controller/Configuration/FeatureController.php:98
  - thelia-templates/default-twig:src/Controller/Configuration/FeatureController.php:235
  - thelia-templates/default-twig:src/Controller/Configuration/FeatureController.php:365
  - thelia-templates/default-twig:src/Controller/Configuration/FeatureController.php:421
  - thelia-templates/default-twig:src/Controller/Configuration/FeatureController.php:255
  - thelia/thelia:core/lib/Thelia/Action/Feature.php:49
  - thelia/thelia:core/lib/Thelia/Action/Feature.php:96
  - thelia/thelia:core/lib/Thelia/Core/Event/Feature/FeatureCreateEvent.php:47
  - thelia-templates/default-twig:configuration/feature/edit.html.twig:22
  - thelia-templates/default-twig:configuration/feature/edit.html.twig:24
  - thelia-templates/default-twig:configuration/feature/edit.html.twig:27
  - thelia-templates/default-twig:configuration/feature/edit.html.twig:37
  - thelia-templates/default-twig:configuration/feature/edit.html.twig:74
  - thelia-templates/default-twig:configuration/feature/edit.html.twig:101
  - thelia-templates/default-twig:configuration/feature/edit.html.twig:105
  - thelia-templates/default-twig:configuration/feature/edit.html.twig:120
  - thelia-templates/default-twig:configuration/feature/edit.html.twig:135
  - thelia-templates/default-twig:src/Controller/Configuration/FeatureAvController.php:64
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:98
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:113
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:119
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:1706
  - thelia-templates/flexy:product.html.twig:60
  - thelia-templates/flexy:product.html.twig:76
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:133
---

Une caractéristique est une information sur un produit que le client lit sans avoir à la choisir, comme la matière, le poids ou le pays de fabrication. Ce tutoriel crée une caractéristique et ses valeurs possibles, qui serviront à remplir la fiche technique de vos produits.

**Avant de commencer :** il vous faut un compte administrateur. Ne confondez pas avec une [déclinaison](/catalog/create-attribute/) : le client choisit une déclinaison (taille, couleur) avant d'acheter, alors qu'une caractéristique le renseigne seulement.

## Étape 1 : ouvrir la liste des caractéristiques

1. Dans le menu de gauche, cliquez sur **Configuration**.
2. Dans le bloc **Catalogue produits**, cliquez sur la carte **Caractéristiques produit**.

![Page Configuration, carte Caractéristiques produit](../../../assets/captures/fr/catalog/create-feature/configuration.png)

La page s'intitule **Gestion des caractéristiques**.

## Étape 2 : créer la caractéristique

1. Cliquez sur **Ajouter une caractéristique**, en haut à droite.

![Liste des caractéristiques, bouton Ajouter une caractéristique](../../../assets/captures/fr/catalog/create-feature/list.png)

2. Dans la fenêtre **Créer une nouvelle caractéristique**, saisissez dans **Titre** le nom de l'information, par exemple `Matière`. Ce champ est obligatoire.
3. La case **Ajouter à tous les gabarits de produit** n'a pas d'effet pour le moment : qu'elle soit cochée ou non, la nouvelle caractéristique est ajoutée à tous les gabarits qui existent déjà. Pour la garder dans certains gabarits seulement, retirez-la ensuite des autres (voir l'étape 6). Un gabarit est la liste des déclinaisons et des caractéristiques qu'un type de produit utilise, voir [Créer un gabarit de produit](/catalog/product-template/).
4. Cliquez sur **Créer**.

![Fenêtre Créer une nouvelle caractéristique, titre Poids saisi](../../../assets/captures/fr/catalog/create-feature/modal.png)

La page de la caractéristique s'ouvre.

## Étape 3 : décider si elle a des valeurs prédéfinies

Une valeur est une réponse possible. Pour **Matière**, ce sont par exemple `Bois`, `Cuir` et `Tissu`. Deux cas :

- **La réponse revient d'un produit à l'autre** (matière, couleur du cadre) : créez les valeurs ici. Sur chaque produit, vous les choisirez dans une liste.
- **La réponse est propre à chaque produit** (poids exact, référence du fabricant) : ne créez aucune valeur. Sur chaque produit, vous taperez le texte à la main.

Une caractéristique sans valeur reste valable. Elle apparaît sur le produit avec un champ de saisie libre, et ce texte n'est pas listé dans le tableau des valeurs de cette page.

## Étape 4 : ajouter les valeurs

Le bloc **Valeurs** est à droite. La capture montre la caractéristique **Matière** de la boutique de démonstration.

1. Cliquez sur **Ajouter**, dans le bloc **Valeurs**.

![Page d'une caractéristique, bloc Valeurs et bouton Ajouter](../../../assets/captures/fr/catalog/create-feature/edit.png)

2. Dans la fenêtre **Ajouter une valeur de caractéristique**, saisissez dans **Titre** une réponse, par exemple `Céramique`. Ce champ est obligatoire.
3. Cliquez sur **Ajouter**.

![Fenêtre Ajouter une valeur de caractéristique](../../../assets/captures/fr/catalog/create-feature/value-modal.png)

La page se recharge et la valeur apparaît dans le tableau. Recommencez pour chaque valeur.

Dans le tableau :

- pour corriger une valeur, changez le texte dans son champ, puis cliquez sur **Enregistrer** en bas de la page ;
- pour changer l'ordre, glissez la ligne par la poignée à gauche de la ligne (une info-bulle indique « Glisser pour réordonner ») ;
- pour retirer une valeur, cliquez sur la corbeille de sa ligne, puis confirmez la question **Supprimer cette valeur ?**.

## Étape 5 : modifier la caractéristique

Le titre, le **Résumé**, la **Description détaillée** et la **Conclusion** se modifient dans le bloc **Général**. Les trois derniers sont facultatifs.

1. Changez le texte voulu.
2. En bas de la page, cliquez sur **Enregistrer** pour rester sur la page, ou sur **Enregistrer et fermer** pour revenir à la liste. **Fermer** quitte la page sans enregistrer.

Le sélecteur de langue sous le titre de la page (par exemple **FR**) choisit la langue dans laquelle vous écrivez le titre et les valeurs.

## Étape 6 : rattacher la caractéristique à un gabarit

Une caractéristique n'apparaît dans la fiche d'un produit que si le gabarit de ce produit la contient. Pour choisir les gabarits un par un, suivez [Créer un gabarit de produit](/catalog/product-template/). Pour tous les gabarits à la fois, utilisez en haut de la page de la caractéristique :

- **Ajouter à tous les gabarits** ;
- **Retirer de tous les gabarits**.

Ces deux actions sont aussi dans le menu à trois points de chaque ligne de la liste.

Sur un produit dont le gabarit contient la caractéristique, l'onglet **Déclinaisons & caractéristiques** propose le bloc **Caractéristiques produit**. Une caractéristique avec valeurs s'y remplit par une liste. Pour y choisir plusieurs valeurs, maintenez la touche Ctrl enfoncée pendant que vous cliquez. Une caractéristique sans valeur s'y remplit dans un champ de texte.

Sur la boutique avec le thème Flexy, ces informations s'affichent dans la fiche du produit, dans un volet **Caractéristiques** que le client déplie, sous la forme « nom : valeur ». Le volet n'apparaît que si au moins une caractéristique du produit est remplie.

Une caractéristique **Poids** est un texte affiché au client. Elle ne remplace pas le champ **Poids (kg)** de la fiche produit, voir [Créer un produit](/catalog/create-product/).

## Le résultat

La caractéristique figure dans la liste **Gestion des caractéristiques**. Sa page montre ses valeurs dans le bloc **Valeurs**.
