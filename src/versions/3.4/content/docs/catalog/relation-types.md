---
title: Créer un type de relation entre produits
description: Ajouter un bloc d'association sur les fiches produit (par exemple « Pièces détachées »), le renommer, le masquer ou le supprimer.
sidebar:
  order: 190
thelia: '3.4'
verified: 2026-12-11
sources:
  - capture:catalog/relation-types
  - thelia-templates/default-twig:configuration/index.html.twig:24
  - thelia-templates/default-twig:configuration/product-association-type/list.html.twig:21
  - thelia-templates/default-twig:configuration/product-association-type/list.html.twig:29
  - thelia-templates/default-twig:configuration/product-association-type/list.html.twig:31
  - thelia-templates/default-twig:configuration/product-association-type/list.html.twig:70
  - thelia-templates/default-twig:configuration/product-association-type/edit.html.twig:26
  - thelia-templates/default-twig:configuration/product-association-type/edit.html.twig:36
  - thelia-templates/default-twig:configuration/product-association-type/edit.html.twig:55
  - thelia-templates/default-twig:src/Form/Configuration/ProductAssociationTypeType.php:41
  - thelia-templates/default-twig:src/Controller/Configuration/ProductAssociationTypeController.php:121
  - thelia-templates/default-twig:src/Controller/Configuration/ProductAssociationTypeController.php:155
  - thelia-templates/default-twig:src/Controller/Configuration/ProductAssociationTypeController.php:169
  - thelia-templates/default-twig:src/Controller/Configuration/ProductAssociationTypeController.php:312
  - thelia-templates/default-twig:src/Service/Catalog/ProductRelationsContext.php:179
  - thelia/thelia:core/lib/Thelia/Action/ProductAssociationType.php:57
  - thelia/thelia:core/lib/Thelia/Action/ProductAssociationType.php:61
  - thelia/thelia:core/lib/Thelia/Action/ProductAssociationType.php:98
  - thelia/thelia:core/lib/Thelia/Action/ProductAssociationType.php:138
  - thelia/thelia:core/lib/Thelia/Action/ProductAssociationType.php:146
  - thelia/thelia:core/lib/Thelia/Action/ProductAssociationType.php:159
  - thelia/thelia:core/lib/Thelia/Model/ProductAssociationType.php:31
  - thelia/thelia:core/lib/Thelia/Api/Bridge/Propel/Extension/ProductAssociationVisibilityExtension.php:15
  - thelia/thelia:setup/insert.sql:16870
  - thelia-templates/flexy:product.html.twig:95
---

Un type de relation est une catégorie d'association entre deux produits, par exemple « Accessoires » ou « Pièces détachées ». Chaque type forme un bloc sur la fiche produit et un bandeau sur la page du produit dans la boutique. Créez un type quand les trois types fournis ne suffisent pas à classer vos associations.

**Avant de commencer :** lisez [Associer des produits entre eux](/catalog/related-products/), qui montre comment remplir un bloc.

## Étape 1 : ouvrir la liste des types

1. Dans le menu, cliquez sur **Configuration**.
2. Dans la section **Catalogue produits**, cliquez sur **Types de relation entre produits**.

![Liste des types de relation](../../../assets/captures/fr/catalog/relation-types/list.png)

La page **Gestion des types de relation entre produits** liste les types. Une installation neuve en compte trois : **Accessoires**, **Produits complémentaires** et **Modèles supérieurs**. Les colonnes :

- **Code** : le nom interne du type, qui ne change jamais ;
- **Réciproque** : coché, un produit lié à un autre le lie aussi en retour ;
- **Relations** : le nombre d'associations enregistrées avec ce type ;
- **Proposé** : coché, le bloc est offert sur les fiches produit et sur la boutique ;
- **Position** : l'ordre des blocs.

## Étape 2 : créer un type

1. Cliquez sur **Ajouter un type de relation**.
2. Dans **Code**, tapez un identifiant court, sans espace ni accent, par exemple `spare_parts`. Il n'accepte que des lettres minuscules, des chiffres et des tirets bas (`_`). Il ne pourra plus être modifié.
3. Dans **Titre**, tapez le nom du bloc tel que vos clients le liront, par exemple `Pièces détachées`.
4. Dans **Description**, tapez une phrase d'aide, par exemple `Les pièces à changer avec le temps`. Ce champ est facultatif.
5. Laissez **Proposer ce bloc sur la fiche produit** coché pour que le bloc apparaisse tout de suite.
6. Cochez **Lier un produit le lie aussi en retour** si l'association doit valoir dans les deux sens.
7. Cliquez sur **Créer**.

![Fenêtre de création d'un type de relation](../../../assets/captures/fr/catalog/relation-types/create.png)

Cochez **Lier un produit le lie aussi en retour** pour des produits qui vont ensemble. Ainsi, relier une cafetière à un mug relie aussi le mug à la cafetière. Laissez-le décoché pour un accessoire ou un modèle supérieur, car une housse est l'accessoire d'un téléphone, pas l'inverse.

Le code doit être différent de celui des autres types, et le titre est obligatoire.

## Étape 3 : modifier un type

1. Dans la liste, cliquez sur le crayon de la ligne du type.
2. Changez le **Titre**, la **Description** ou les deux interrupteurs **Proposer ce bloc sur la fiche produit** et **Lier un produit le lie aussi en retour**.
3. Cliquez sur **Enregistrer**.

![Modification du type Produits complémentaires](../../../assets/captures/fr/catalog/relation-types/edit.png)

Le **Code** est grisé, car il reste celui de la création. Le titre et la description se saisissent langue par langue. Le sélecteur de langue sous le titre de la page choisit celle que vous modifiez. Le titre de la langue de la boutique ne peut pas être vidé.

## Étape 4 : voir le bloc sur une fiche produit

1. Dans le menu, cliquez sur **Catalogue**, puis sur **Produits**, et ouvrez un produit.
2. Cliquez sur l'onglet **Associés**.

![Bloc d'un type sur la fiche produit](../../../assets/captures/fr/catalog/relation-types/product-block.png)

Le titre du bloc est le **Titre** du type, et la phrase en dessous est sa **Description**. Les blocs se suivent dans l'ordre de la colonne **Position** de la liste des types.

## Étape 5 : changer l'ordre, masquer ou supprimer

- **Changer l'ordre** : dans la liste, posez la souris sur la poignée (les points à gauche de la ligne), maintenez le clic, faites glisser la ligne à sa nouvelle place, puis relâchez.
- **Masquer** : cliquez sur la coche de la colonne **Proposé** pour la décocher. Le bloc disparaît des fiches produit et de la boutique, mais les associations déjà saisies sont gardées. Recochez pour le faire revenir.
- **Supprimer** : cliquez sur la corbeille de la ligne, puis confirmez dans la fenêtre **Supprimer le type de relation**.

La corbeille n'apparaît pas pour un type qui contient encore des associations. Dans la liste ci-dessus, **Accessoires** n'a que le crayon pour deux raisons. Il contient des associations, et c'est un type que la boutique garde toujours. Pour supprimer un autre type, retirez d'abord ses associations sur chaque produit, ou masquez-le. Le type **Accessoires** peut seulement être masqué.

## Le résultat

Le nouveau type figure dans la liste, et son bloc apparaît dans l'onglet **Associés** de tous les produits. Il apparaît sur la boutique dès qu'un produit y est associé.
