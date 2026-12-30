---
title: Associer des produits entre eux
description: Proposer, sur la fiche d'un produit, d'autres produits qui l'accompagnent, le complètent ou le remplacent.
sidebar:
  order: 180
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/related-products
  - thelia-templates/default-twig:catalog/product/edit.html.twig:77
  - thelia-templates/default-twig:catalog/product/_related_tab.html.twig:85
  - thelia-templates/default-twig:catalog/product/_relation_block.html.twig:4
  - thelia-templates/default-twig:catalog/product/_relation_block.html.twig:29
  - thelia-templates/default-twig:catalog/product/_relation_block.html.twig:53
  - thelia-templates/default-twig:catalog/product/_relation_block.html.twig:75
  - thelia-templates/default-twig:src/Service/Catalog/ProductRelationsContext.php:179
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:221
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:231
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:244
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:271
  - thelia-templates/default-twig:src/Controller/Catalog/ProductRelationsController.php:263
  - thelia/thelia:core/lib/Thelia/Action/Product.php:750
  - thelia/thelia:core/lib/Thelia/Action/Product.php:797
  - thelia/thelia:core/lib/Thelia/Api/Bridge/Propel/Extension/ProductAssociationVisibilityExtension.php:15
  - thelia/thelia:setup/insert.sql:16870
  - thelia-templates/flexy:product.html.twig:95
  - thelia-templates/flexy:components/Layouts/CrossSelling/Base.html.twig:14
  - thelia-templates/flexy:components/Layouts/CrossSelling/Base.php:42
---

Associer des produits, c'est dire à Thelia quels produits montrer sous la fiche d'un autre. Par exemple, sous un appareil photo, vous montrez une housse et une carte mémoire. Le client voit ainsi d'autres articles qu'il peut ajouter à son panier.

**Avant de commencer :** les produits à associer existent déjà dans le catalogue (voir [Créer un produit](/catalog/create-product/)).

## Comprendre les blocs

L'onglet **Associés** d'un produit contient un bloc par type d'association. Chaque type porte un nom et une phrase d'explication, par exemple **Accessoires** : « Produits qui complètent celui-ci, comme une housse ou une pièce détachée ».

Dans une installation neuve, vous trouvez trois types :

- **Accessoires** : ce qui s'ajoute au produit (une housse pour un téléphone) ;
- **Produits complémentaires** : ce qui va bien avec lui (un mug pour une cafetière) ;
- **Modèles supérieurs** : des produits de même nature, une gamme au-dessus.

Vous pouvez changer ces noms et créer vos propres types (voir [Créer un type de relation entre produits](/catalog/relation-types/)).

## Étape 1 : ouvrir l'onglet Associés

1. Dans le menu, cliquez sur **Catalogue**, puis sur **Produits**.
2. Cliquez sur le produit sous lequel vous voulez montrer d'autres produits.
3. Cliquez sur l'onglet **Associés**.

![Onglet Associés d'un produit](../../../assets/captures/fr/catalog/related-products/tab.png)

L'écran affiche d'abord **Contenu associé** (pour lier des contenus du site à ce produit), puis un bloc par type d'association, et enfin **Catégories supplémentaires** (pour ranger le produit dans plusieurs rubriques). Ces deux blocs ne sont pas traités ici.

![Les blocs d'association du produit](../../../assets/captures/fr/catalog/related-products/blocks.png)

Chaque tableau de bloc liste les produits déjà associés. Dans l'exemple, le produit « Horatio » a deux accessoires : « Travis » et « Stacy ». Une coche verte à côté d'un nom veut dire que le produit est en ligne. Une croix grise veut dire qu'il est hors ligne. Il reste alors dans la liste, mais les visiteurs ne le voient pas sur la boutique.

## Étape 2 : chercher le produit à associer

1. Repérez le bloc qui correspond à votre intention, par exemple **Produits complémentaires**.
2. Cliquez dans le champ **Produit**.
3. Tapez une partie de la référence ou du titre du produit cherché, par exemple `PROD00` ou `Scarlett`. La référence est le code que vous avez donné au produit dans votre catalogue.

![Recherche d'un produit dans le bloc Produits complémentaires](../../../assets/captures/fr/catalog/related-products/search.png)

Une liste de produits apparaît sous le champ, avec la référence entre parenthèses. Elle montre 20 produits au plus, donc tapez davantage de lettres si le vôtre n'y est pas. Le produit lui-même n'y figure pas, ni ceux qui sont déjà dans ce bloc. La recherche tient compte du titre dans toutes les langues de la boutique.

## Étape 3 : ajouter le produit

1. Cliquez sur le produit voulu dans la liste. Son nom se place dans le champ.
2. Cliquez sur le bouton **+** à droite du champ.

![Produit choisi, bouton + actif](../../../assets/captures/fr/catalog/related-products/picked.png)

Le bouton **+** reste grisé tant qu'aucun produit n'est choisi dans la liste. Un produit tapé à la main sans être choisi n'est pas ajouté.

La page se recharge et le produit apparaît dans le tableau du bloc. Quand le type est réciproque, comme **Produits complémentaires** dans une installation neuve, l'ajout vaut dans les deux sens. Le produit choisi reçoit à son tour le vôtre dans son propre bloc. Un type qui n'est pas réciproque ne fait l'ajout que dans un sens.

## Étape 4 : changer l'ordre

Sur la boutique, les produits suivent l'ordre de la colonne **Position**.

1. Posez la souris sur la poignée (les points à gauche de la ligne du produit à déplacer).
2. Maintenez le clic et faites glisser la ligne à la place voulue, puis relâchez.

La page se recharge avec le nouvel ordre.

## Étape 5 : retirer une association

1. Dans le tableau du bloc, cliquez sur la corbeille à droite de la ligne.
2. Dans la fenêtre **Retirer une relation**, cliquez sur **Confirmer**.

![Fenêtre de confirmation pour retirer une association](../../../assets/captures/fr/catalog/related-products/remove.png)

Seule l'association est supprimée. Le produit reste dans le catalogue. Pour un type réciproque, le retrait vaut aussi dans l'autre sens.

## Ce que voient vos clients

Sur la page du produit, la boutique affiche un bandeau par type, titré du nom du type (par exemple **Accessoires**), avec les produits associés dans l'ordre choisi, 12 au plus. Un type sans produit associé n'affiche rien. Un type que vous avez masqué n'apparaît pas non plus.

## Le résultat

La fiche du produit montre, dans son onglet **Associés**, les produits associés par type. Les visiteurs les voient sous la description du produit.
