---
title: Régler la livraison propre à un produit
description: Offrir les frais de port d'un produit, ajouter un supplément pour un article encombrant ou interdire un transporteur pour un produit.
sidebar:
  order: 220
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/product-shipping-options
  - thelia-templates/default-twig:catalog/product/edit.html.twig:111
  - thelia-templates/default-twig:catalog/product/edit.html.twig:209
  - thelia-templates/default-twig:catalog/product/edit.html.twig:301
  - thelia-templates/default-twig:catalog/product/edit.html.twig:333
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:147
  - thelia-templates/default-twig:assets/controllers/bo-free-shipping_controller.js:15
  - thelia-templates/default-twig:src/Service/Catalog/ProductShippingContext.php:89
  - thelia-templates/default-twig:src/Service/Catalog/ProductShippingContext.php:96
  - thelia-templates/default-twig:src/Service/Catalog/ProductShippingContext.php:97
  - thelia-templates/default-twig:src/Controller/Catalog/ProductShippingController.php:53
  - thelia-templates/default-twig:src/Controller/Catalog/ProductShippingController.php:101
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ProductRule/CartShippingRules.php:163
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ProductRule/CartShippingRules.php:166
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ProductRule/CartShippingRules.php:174
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ProductRule/CartShippingRules.php:183
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ProductRule/CartShippingRuleSet.php:63
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ProductRule/CartShippingRuleSet.php:71
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ProductRule/ProductShippingRuleQuoter.php:80
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ProductRule/ProductShippingRuleQuoter.php:209
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Service/DeliveryModuleEligibilityChecker.php:44
---

Par défaut, les frais de port d'une commande dépendent du mode de livraison choisi par le client. Pour un produit, vous pouvez en décider autrement, par exemple le livrer gratuitement, facturer un supplément pour un article encombrant ou lui interdire un transporteur.

**Avant de commencer :** il vous faut un produit existant (voir [Créer un produit](/catalog/create-product/)) et au moins un mode de livraison actif (voir [Activer un mode de livraison](/payment-delivery/enable-delivery/)).

Les frais de port sont la somme demandée au client pour l'envoi de sa commande. Un transporteur est le mode de livraison que le client choisit à la commande, par exemple **Livraison Personnalisée** sur la boutique de démonstration.

## Étape 1 : ouvrir la fiche du produit

1. Dans le menu de gauche, cliquez sur **Catalogue**, puis sur **Produits**.
2. Cliquez sur le titre du produit.
3. Restez sur l'onglet **Général**.

Les réglages de livraison sont dans la colonne de droite, dans le bloc **Livraison**. Les transporteurs exclus sont plus bas, sous le formulaire.

![Colonne de droite de la fiche produit, avec le bloc Livraison encadré](../../../assets/captures/fr/catalog/product-shipping-options/shipping-card.png)

## Étape 2 : offrir la livraison d'un produit

1. Dans le bloc **Livraison**, cochez **Livraison offerte pour ce produit**.
2. Cliquez sur **Enregistrer**.

![Case Livraison offerte pour ce produit cochée](../../../assets/captures/fr/catalog/product-shipping-options/free-shipping.png)

Les champs du supplément disparaissent dès que la case est cochée, puisqu'un produit livré gratuitement n'a pas de supplément. Le montant saisi avant est conservé, mais il n'est pas appliqué.

Voici ce que cela change pour le client :

- Si la commande ne contient que des produits à livraison offerte, les frais de port sont de 0.
- Si elle contient aussi d'autres produits, le transporteur calcule le prix sur ces autres produits seulement.
- Sur un produit virtuel, c'est-à-dire un fichier à télécharger, cette case n'a aucun effet, pas plus que le supplément.

## Étape 3 : ajouter un supplément de livraison

Le supplément s'ajoute aux frais de port de la commande. Il sert pour les produits lourds ou fragiles. Quand les **Conditions commerciales** d'un client lui offrent le port à partir d'un montant, le supplément est offert aussi.

1. Vérifiez que **Livraison offerte pour ce produit** est décochée.
2. Dans **Supplément de livraison (HT)**, saisissez le montant, par exemple `12`. HT veut dire hors taxes, c'est-à-dire sans la TVA. Le montant est dans la devise par défaut de la boutique, affichée à droite du champ. Laissez `0` pour ne pas appliquer de supplément.
3. Dans **Le supplément s'applique**, choisissez **Par ligne de panier** ou **Par unité**.
4. Cliquez sur **Enregistrer**.

![Supplément de 12 euros appliqué par unité](../../../assets/captures/fr/catalog/product-shipping-options/surcharge.png)

La différence entre les deux choix se voit avec la quantité. Avec un supplément de 12 :

- **Par unité** : un client qui commande 3 bancs paie 36 de supplément.
- **Par ligne de panier** : il paie 12, quelle que soit la quantité. Une ligne de panier est un produit avec sa combinaison, c'est-à-dire sa variante, par exemple une couleur. Le nombre d'exemplaires ne la change pas.

## Étape 4 : interdire un transporteur pour ce produit

Un transporteur exclu n'est pas proposé pour une commande qui contient le produit, même si les autres produits du panier peuvent l'utiliser.

1. Sous le formulaire de la fiche, repérez le bloc **Transporteurs exclus**.
2. Dans **Transporteur**, ouvrez la liste **Choisir un transporteur...** et choisissez un mode de livraison.
3. Cliquez sur **Exclure**.

![Bloc Transporteurs exclus avec un transporteur dans la liste](../../../assets/captures/fr/catalog/product-shipping-options/excluded-carriers.png)

Ce bloc s'enregistre tout seul, donc il n'y a pas de bouton **Enregistrer**. La page se recharge après l'ajout. Enregistrez d'abord vos autres modifications.

Pour autoriser à nouveau un transporteur, cliquez sur l'icône de corbeille de sa ligne (**Autoriser à nouveau**), puis sur **Confirmer**.

Si vous excluez tous les transporteurs actifs qui ont une zone de livraison, c'est-à-dire un groupe de pays qu'ils desservent, ce message apparaît en haut de la fiche. Pour un produit virtuel, il apparaît seulement si vous excluez tous les transporteurs actifs :

![Message d'avertissement quand plus aucun transporteur ne peut livrer le produit](../../../assets/captures/fr/catalog/product-shipping-options/no-carrier-warning.png)

Dans ce cas, aucun client ne peut finaliser une commande qui contient ce produit. Autorisez à nouveau un transporteur.

## Le résultat

Les réglages sont enregistrés sur la fiche du produit. Ils s'appliquent à chaque commande qui contient ce produit : les frais de port sont offerts, augmentés du supplément ou limités aux transporteurs que vous avez laissés.
