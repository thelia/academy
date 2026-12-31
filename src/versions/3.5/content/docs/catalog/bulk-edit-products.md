---
title: Modifier plusieurs produits d'un coup
description: Cocher plusieurs produits dans la liste pour changer leur catégorie, leur marque ou leur mise en ligne en une seule fois.
sidebar:
  order: 90
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/bulk-edit-products
  - thelia-templates/default-twig:catalog/product/list.html.twig:222
  - thelia-templates/default-twig:catalog/product/list.html.twig:231
  - thelia-templates/default-twig:catalog/product/list.html.twig:320
  - thelia-templates/default-twig:catalog/product/list.html.twig:338
  - thelia-templates/default-twig:catalog/product/list.html.twig:346
  - thelia-templates/default-twig:catalog/product/list.html.twig:355
  - thelia-templates/default-twig:catalog/product/list.html.twig:365
  - thelia-templates/default-twig:catalog/product/list.html.twig:380
  - thelia-templates/default-twig:catalog/product/list.html.twig:396
  - thelia-templates/default-twig:catalog/product/list.html.twig:412
  - thelia-templates/default-twig:catalog/product/list.html.twig:421
  - thelia-templates/default-twig:assets/controllers/bo-bulk-select_controller.js:38
  - thelia-templates/default-twig:assets/controllers/bo-bulk-action-picker_controller.js:34
  - thelia-templates/default-twig:assets/controllers/bo-bulk-action-picker_controller.js:41
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:93
  - thelia-templates/default-twig:src/Controller/Catalog/ProductBulkController.php:66
  - thelia-templates/default-twig:src/Controller/Catalog/ProductBulkController.php:80
  - thelia-templates/default-twig:src/Controller/Catalog/ProductBulkController.php:107
  - thelia-templates/default-twig:src/Controller/Catalog/ProductBulkController.php:112
  - thelia-templates/default-twig:src/Service/Catalog/ProductBulkAction.php:51
  - thelia-templates/default-twig:src/Service/Catalog/ProductBulkAction.php:81
  - thelia-templates/default-twig:src/Service/Catalog/ProductBulkAction.php:164
  - thelia/thelia:core/lib/Thelia/Model/Product.php:132
  - thelia/thelia:core/lib/Thelia/Action/Product.php:938
  - thelia/thelia:core/lib/Thelia/Action/Product.php:962
  - thelia/thelia:core/lib/Thelia/Action/Product.php:973
  - thelia-templates/default-twig:catalog/product/price_from_cost_preview.html.twig:19
---

Dans la liste des produits, vous cochez plusieurs produits et leur appliquez le même changement. Par exemple, mettre 10 produits hors ligne à la fin de la saison, ou ranger 20 produits dans une autre catégorie, sans rouvrir chaque fiche.

**Avant de commencer :** il vous faut un compte administrateur autorisé à modifier les produits (voir [Découvrir le back-office](/getting-started/back-office-tour/)). Pour retrouver les produits à modifier, vous pouvez d'abord filtrer la liste (voir [Retrouver un produit dans la liste](/catalog/find-products/)).

## Étape 1 : ouvrir la liste des produits

1. Dans le menu de gauche, cliquez sur **Catalogue**.
2. Cliquez sur **Produits**.

## Étape 2 : cocher les produits

1. Cochez la case au début de chaque ligne à modifier.
2. Pour cocher tous les produits de la page d'un coup, cochez la case de la ligne d'en-tête.

Une barre apparaît au-dessus du tableau. Elle indique le nombre de produits cochés, par exemple **2 sélectionné(s)**.

![Barre d'actions groupées après avoir coché deux produits](../../../assets/captures/fr/catalog/bulk-edit-products/select.png)

La page affiche 25 produits au plus, et la case d'en-tête ne coche que ceux de la page affichée. Pour agir sur plus de 25 produits, recommencez page par page. Pour tout décocher, cliquez sur **Annuler la sélection**.

## Étape 3 : choisir l'action

1. Dans la barre, ouvrez la liste **Actions groupées**.
2. Choisissez l'une des actions :
   - **Mettre en ligne** et **Mettre hors ligne** s'appliquent tout de suite, sans demande de confirmation ;
   - **Fixer le prix depuis le coût** calcule les prix de vente à partir des prix d'achat (voir plus bas) ;
   - **Supprimer** demande de confirmer, et la suppression ne se rattrape pas ;
   - **Modifier** ouvre une fenêtre pour changer plusieurs choses à la fois (voir l'étape 4).

## Étape 4 : remplir la fenêtre

La fenêtre **Modifier les produits sélectionnés** rappelle les produits concernés (leurs références). Un champ laissé sur **Inchangé** garde la valeur actuelle de chaque produit, donc remplissez seulement ce que vous voulez changer.

![Fenêtre Modifier les produits sélectionnés](../../../assets/captures/fr/catalog/bulk-edit-products/modal.png)

1. **En ligne** : **Mettre en ligne** ou **Mettre hors ligne**. Un produit hors ligne n'est plus visible par vos clients.
2. **Catégorie par défaut** : la catégorie principale du produit, par exemple **Fauteuils**. Un produit peut aussi figurer dans d'autres catégories, dites supplémentaires. Les produits quittent leur ancienne catégorie par défaut.
3. **Gabarit du produit** : le modèle qui décide quelles déclinaisons et quelles caractéristiques s'appliquent au produit (voir [Créer un gabarit de produit](/catalog/product-template/)). **Aucun gabarit** retire le gabarit.
4. **Marque / Fournisseur** : le fabricant du produit, par exemple **MILAN** (voir [Créer une marque](/catalog/create-brand/)). **Aucune marque** retire la marque.

Attention au gabarit. Changer le gabarit de produits qui ont déjà des caractéristiques ou des combinaisons efface celles que le nouveau gabarit ne contient pas. Les combinaisons sont les variantes d'un produit, par exemple une taille ou une couleur (voir [Créer les combinaisons d'un produit](/catalog/product-combinations/)). Vérifiez le gabarit sur un seul produit avant de l'appliquer à beaucoup.

Plus bas dans la fenêtre, d'autres listes ajoutent des éléments à tous les produits cochés, ou les en retirent. Pour choisir plusieurs lignes dans une liste, maintenez la touche Ctrl (Cmd sur Mac) en cliquant.

![Bas de la fenêtre : produits liés](../../../assets/captures/fr/catalog/bulk-edit-products/modal-relations.png)

1. **Ajouter des catégories supplémentaires** et **Retirer des catégories supplémentaires** : rangent les produits dans d'autres catégories, ou les en sortent. Un produit garde toujours sa catégorie par défaut : pour l'en sortir, choisissez-lui d'abord une autre catégorie par défaut.
2. **Ajouter des contenus associés** et **Retirer des contenus associés** : rattachent aux produits des pages d'information de la boutique, par exemple **Entretien du bois** ou **Garantie**.
3. **Type de relation** : choisissez d'abord le type de lien entre produits, par exemple **Accessoires**. Cette liste ne change rien seule. Elle précise dans quel bloc de la fiche produit vont les deux listes suivantes.
4. **Ajouter des produits liés** et **Retirer des produits liés** : ajoutent ou retirent des produits proposés avec les produits cochés (voir [Associer des produits entre eux](/catalog/related-products/)). Un produit n'est jamais lié à lui-même.

## Étape 5 : appliquer

1. Cliquez sur **Appliquer à la sélection**.

Pour fermer la fenêtre sans rien changer, cliquez sur **Annuler**.

Si vous cliquez sans avoir choisi de changement, la page affiche **Rien à appliquer : choisissez au moins une modification.**

## Fixer les prix depuis le coût

Cette action demande le droit de modifier les produits et celui de voir les prix d'achat.

1. Cochez les produits, puis choisissez **Fixer le prix depuis le coût** dans **Actions groupées**.
2. Dans **Cible**, choisissez **Coefficient** ou **Taux de marque (%)**. Le coefficient multiplie le coût. Le taux de marque est la part du prix hors taxes qui vous revient comme marge.
3. Saisissez la **Valeur**. Pour un coût de 10 €, un coefficient de `2` donne un prix de 20 € HT, et un taux de marque de `50` donne aussi 20 € HT.
4. Cliquez sur **Aperçu des prix**.
5. Vérifiez les prix proposés, puis confirmez avec le bouton **Appliquer … prix**.

Rien n'est enregistré avant cette confirmation. Seul le prix normal dans la devise par défaut change. Les prix promotionnels restent tels quels. Une combinaison sans coût garde son prix.

## Le résultat

La liste se recharge avec un message qui résume ce qui a changé, par exemple **2 marque(s) modifiée(s)**. Si vous avez rempli plusieurs champs, le message les énumère tous. Ouvrez un des produits (voir [Modifier ou supprimer un produit](/catalog/edit-product/)) pour contrôler le changement.
