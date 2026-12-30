---
title: Réorganiser ses catégories
description: Changer l'ordre d'affichage de vos catégories et les déplacer sous une autre catégorie.
sidebar:
  order: 100
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:catalog/reorder-categories
  - thelia-templates/default-twig:catalog/category/list.html.twig:28
  - thelia-templates/default-twig:catalog/category/list.html.twig:64
  - thelia-templates/default-twig:components/DataTable/cells/position.html.twig:5
  - thelia-templates/default-twig:components/DataTable/DataTable.html.twig:112
  - thelia-templates/default-twig:assets/controllers/bo-position_controller.js:62
  - thelia-templates/default-twig:assets/controllers/bo-position_controller.js:172
  - thelia-templates/default-twig:assets/controllers/bo-sortable_controller.js:121
  - thelia-templates/default-twig:src/Service/Catalog/CategoryListPresenter.php:188
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:234
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:254
  - thelia-templates/default-twig:catalog/category/list.html.twig:73
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:279
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:302
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:313
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:319
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:537
  - thelia-templates/default-twig:catalog/category/tree.html.twig:27
  - thelia-templates/default-twig:catalog/category/tree.html.twig:33
  - thelia-templates/default-twig:catalog/category/_tree_nodes.html.twig:2
  - thelia-templates/default-twig:assets/controllers/bo-category-tree_controller.js:76
  - thelia-templates/default-twig:assets/controllers/bo-category-tree_controller.js:101
  - thelia-templates/default-twig:assets/controllers/bo-category-tree_controller.js:110
  - thelia-templates/default-twig:catalog/category/edit.html.twig:147
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:377
  - thelia-templates/flexy:src/Service/NavigationTree.php:37
  - thelia-templates/flexy:category.html.twig:27
---

Les catégories de votre boutique se rangent dans un ordre, et une catégorie peut se placer sous une autre. Par exemple, mettre **Salle à manger** avant **Salon** dans le menu, ou ranger **Fauteuils** sous **Salon**. Ce tutoriel montre comment changer l'ordre, puis comment changer la catégorie parente.

**Avant de commencer :** il vous faut un compte administrateur autorisé à modifier les catégories, et au moins deux catégories (voir [Créer une catégorie](/catalog/create-category/)).

## Étape 1 : ouvrir la liste des catégories

1. Dans le menu de gauche, cliquez sur **Catalogue**.
2. Cliquez sur **Catégories**.

La liste ne montre qu'un niveau à la fois. À l'ouverture, ce sont les catégories de premier niveau. Pour voir les sous-catégories d'une catégorie, cliquez sur le bouton en forme de dossier de sa ligne (**Parcourir cette catégorie**).

## Étape 2 : changer l'ordre

L'ordre se règle dans la colonne **Position**, parmi les catégories du même niveau. Trois gestes donnent le même résultat :

![Liste des catégories avec la colonne Position](../../../assets/captures/fr/catalog/reorder-categories/list.png)

1. Cliquez sur la flèche vers le haut (**Monter**) pour avancer la catégorie d'un rang, ou sur la flèche vers le bas (**Descendre**) pour la reculer d'un rang.
2. Ou cliquez sur le numéro (**Modifier la position**), saisissez le rang voulu, par exemple `1` pour la placer en premier, puis cliquez sur le bouton en forme de coche (**Enregistrer**).
3. Ou maintenez le clic sur la poignée à gauche de la ligne (**Glisser pour réordonner**) et déposez la ligne à sa nouvelle place.

La page se recharge avec le nouvel ordre. Avec Flexy, le thème de boutique fourni par défaut, le menu du haut et la liste des sous-catégories d'une page catégorie suivent cet ordre.

## Étape 3 : ouvrir l'arborescence

L'arborescence montre toutes les catégories d'un coup, avec leurs sous-catégories en retrait. Elle sert à déplacer une catégorie sous une autre.

1. Sur la page **Catégories**, cliquez sur **Vue arborescente**, en haut à droite.

![Arborescence des catégories](../../../assets/captures/fr/catalog/reorder-categories/tree.png)

Chaque ligne affiche le nom, l'état (**En ligne** ou **Hors ligne**) et la position. La flèche à gauche d'une ligne replie ou déplie ses sous-catégories. Les noms s'affichent dans la langue par défaut de la boutique, quelle que soit la langue du back-office. La boutique de démonstration de la capture est réglée en anglais, alors que chez vous ce seront vos noms habituels.

## Étape 4 : déplacer une catégorie sous une autre

1. Maintenez le clic sur la catégorie à déplacer, par exemple **Fauteuils**.
2. Déposez-la sur la catégorie qui doit la contenir, par exemple **Salle à manger**.

La page se recharge : la catégorie est devenue une sous-catégorie de celle où vous l'avez déposée.

Pour déplacer une catégorie qui est déjà une sous-catégorie, utilisez la fiche : dans l'arborescence, c'est sa catégorie parente qui serait déplacée. Pour faire remonter une sous-catégorie au premier niveau, utilisez aussi la fiche de la catégorie (section suivante) : le texte de l'écran parle d'une zone racine, mais elle n'a pas d'emplacement visible où déposer la catégorie.

Si la catégorie ne bouge pas, le déplacement est refusé : une catégorie ne peut pas devenir sa propre sous-catégorie, ni aller dans l'une de ses propres sous-catégories. L'écran n'affiche alors aucun message.

L'arborescence change la catégorie parente, pas l'ordre. Après un déplacement, ouvrez la liste de la catégorie parente (étape 1) pour vérifier l'ordre de ses sous-catégories et le corriger avec l'étape 2.

## Autre méthode : choisir la catégorie parente dans la fiche

Si le glisser-déposer ne vous convient pas, la fiche de la catégorie propose le même réglage dans une liste.

1. Dans la liste des catégories, cliquez sur le bouton de modification (le crayon) de la catégorie.
2. Dans l'onglet **Général**, ouvrez la liste **Catégorie parente**.
3. Choisissez la nouvelle catégorie parente, ou **- Catégorie racine -** pour la remettre au premier niveau.
4. Cliquez sur **Enregistrer**.

![Liste Catégorie parente dans la fiche d'une catégorie](../../../assets/captures/fr/catalog/reorder-categories/parent.png)

## Le résultat

Dans la liste des catégories, les lignes suivent le rang que vous avez choisi. Dans l'arborescence, la catégorie déplacée apparaît en retrait sous sa nouvelle catégorie parente.
