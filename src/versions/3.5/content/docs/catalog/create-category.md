---
title: Créer une catégorie
description: Ajouter une catégorie, ou une sous-catégorie, pour ranger vos produits par rayon.
sidebar:
  order: 10
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/create-category
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:292
  - thelia-templates/default-twig:catalog/category/list.html.twig:37
  - thelia-templates/default-twig:catalog/category/list.html.twig:149
  - thelia-templates/default-twig:catalog/category/list.html.twig:163
  - thelia-templates/default-twig:src/Form/Catalog/CategoryType.php:35
  - thelia-templates/default-twig:src/Form/Catalog/CategoryType.php:47
  - thelia-templates/default-twig:src/Form/Catalog/CategoryType.php:43
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:93
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:109
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:441
  - thelia-templates/default-twig:catalog/category/edit.html.twig:132
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:85
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:129
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:179
  - thelia/thelia:core/lib/Thelia/Action/Category.php:180
  - thelia/thelia:core/lib/Thelia/Action/Category.php:198
---

Une catégorie regroupe des produits, par exemple **Salon** ou **Salle à manger** dans une boutique de meubles. Elle sert à ranger votre catalogue et à le faire parcourir par vos clients.

**Avant de commencer :** il vous faut un compte administrateur (voir [Découvrir le back-office](/getting-started/back-office-tour/)).

## Étape 1 : ouvrir la liste des catégories

1. Dans le menu de gauche, cliquez sur **Catalogue**.
2. Cliquez sur **Catégories**.

La page **Catégories** liste les catégories de premier niveau. Chaque ligne indique le nombre de produits et de sous-catégories.

## Étape 2 : ouvrir le formulaire de création

1. Cliquez sur **Ajouter une catégorie**, en haut à droite.

![Liste des catégories, bouton Ajouter une catégorie](../../../assets/captures/fr/catalog/create-category/list.png)

Une fenêtre **Créer une nouvelle catégorie** s'ouvre.

## Étape 3 : remplir la fenêtre

![Fenêtre Créer une nouvelle catégorie](../../../assets/captures/fr/catalog/create-category/modal.png)

1. Dans **Titre de la catégorie**, saisissez le nom que verront vos clients, par exemple `Chaussures`. Ce champ est obligatoire, comme l'indique son étoile.
2. Laissez **Cette catégorie est en ligne** cochée (elle l'est par défaut) si les clients doivent la voir tout de suite. Décochée, la catégorie est créée hors ligne et les clients ne peuvent pas ouvrir sa page.
3. Cliquez sur **Créer**.

Pour fermer la fenêtre sans rien créer, cliquez sur **Annuler**.

Depuis la liste de premier niveau, la catégorie créée est de premier niveau. Le formulaire ne montre pas de champ pour la catégorie parente.

## Étape 4 : compléter la fiche

Après le clic sur **Créer**, la fiche de la catégorie s'ouvre. Elle est montrée ici avec la catégorie **Salon** de la démo.

Le bouton avec un drapeau, à droite des onglets, indique la langue de la fiche, qui n'est pas toujours celle de l'interface. Le titre que vous venez de saisir est enregistré dans cette langue. Pour le saisir dans une autre, cliquez sur ce bouton, puis choisissez la langue sous **Modifier en**.

![Fiche d'une catégorie](../../../assets/captures/fr/catalog/create-category/result.png)

Vous pouvez y ajouter un **Résumé** et une **Description détaillée** (facultatifs), choisir la **Catégorie parente** et regarder les onglets **Sous-catégories**, **Images** et **SEO**. Cliquez sur **Enregistrer** pour garder vos changements, ou sur **Enregistrer et fermer** pour revenir à la liste des catégories.

## Créer une sous-catégorie

Une sous-catégorie est une catégorie rangée dans une autre, par exemple **Fauteuils** dans **Salon**.

1. Dans la liste des catégories, cliquez sur le titre de la catégorie parente, par exemple **Salon**.
2. Cliquez sur **Ajouter une catégorie**.
3. Remplissez la fenêtre comme à l'étape 3. La catégorie parente est déjà renseignée, sans champ à remplir : la nouvelle catégorie est créée dans **Salon**.

![Contenu de la catégorie Salon, avec ses sous-catégories](../../../assets/captures/fr/catalog/create-category/subcategory.png)

## Le résultat

La nouvelle catégorie apparaît dans **Catalogue**, **Catégories**, avec sa pastille verte dans la colonne **En ligne** si vous l'avez cochée. Vous pouvez maintenant y [créer un produit](/catalog/create-product/).
