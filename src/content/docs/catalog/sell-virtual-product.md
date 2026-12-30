---
title: Vendre un produit téléchargeable
description: Marquer un produit comme virtuel, lui associer un fichier à télécharger et savoir comment le client le récupère après paiement.
sidebar:
  order: 240
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/sell-virtual-product
  - thelia-templates/default-twig:catalog/product/edit.html.twig:170
  - thelia-templates/default-twig:catalog/product/edit.html.twig:267
  - thelia-templates/default-twig:catalog/product/edit.html.twig:269
  - thelia-templates/default-twig:catalog/product/edit.html.twig:280
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:66
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:112
  - thelia-templates/default-twig:file/_card_actions.html.twig:4
  - thelia-templates/default-twig:catalog/product/_combination_row_actions.html.twig:46
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:1167
  - thelia-templates/default-twig:catalog/product/_pse_assoc.html.twig:14
  - thelia/thelia:core/lib/Thelia/Model/Cart.php:457
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Service/DeliveryModuleEligibilityChecker.php:96
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ProductRule/CartShippingRules.php:166
  - thelia-modules/VirtualProductDelivery:VirtualProductDelivery.php:43
  - thelia-modules/VirtualProductDelivery:VirtualProductDelivery.php:62
  - thelia-templates/flexy:components/Layouts/OrderProducts/Base.html.twig:29
  - thelia-templates/flexy:src/Controller/AccountOrderController.php:332
  - thelia-templates/flexy:src/Controller/AccountOrderController.php:352
---

Un produit téléchargeable est un fichier que le client récupère sur son compte après avoir payé, par exemple un guide en PDF, un modèle à imprimer ou un patron. Il n'y a rien à expédier. Ce tutoriel montre comment le marquer comme virtuel et lui associer son fichier.

**Avant de commencer :** il vous faut le fichier prêt sur votre ordinateur et le mode de livraison **Livraison Produits Virtuels** actif, ce qui est le cas sur la boutique de démonstration (voir [Activer un mode de livraison](/payment-delivery/enable-delivery/)). Ce mode ne demande aucune zone de livraison ni aucun réglage.

## Étape 1 : marquer le produit comme virtuel

Un produit virtuel est un produit qui ne s'expédie pas.

1. Ouvrez la fiche du produit : **Catalogue**, **Produits**, puis son titre. Pour un nouveau produit, voir [Créer un produit](/catalog/create-product/).
2. Dans l'onglet **Général**, colonne de droite, cochez **Produit virtuel (pas d'expédition physique)**.
3. Cliquez sur **Enregistrer**.

![Case Produit virtuel cochée sur la fiche produit](../../../assets/captures/fr/catalog/sell-virtual-product/virtual-box.png)

La case existe aussi dans la fenêtre de création d'un produit, donc vous pouvez la cocher dès le départ.

Laissez le poids du produit à 0, dans le champ **Poids (kg)** à la création puis dans le champ **Poids** de chaque combinaison de l'onglet **Prix et stock**. Si une combinaison a un poids, le panier qui la contient n'est plus considéré comme ne contenant que des produits virtuels.

## Étape 2 : envoyer le fichier

1. Cliquez sur l'onglet **Documents**.
2. Dans **Fichier document**, cliquez sur **Choisir un fichier** et sélectionnez le fichier sur votre ordinateur.
3. Cliquez sur **Téléverser des documents**.
4. Sur la carte du document, cliquez sur l'œil (info-bulle **Masquer**). L'œil devient barré (info-bulle **Afficher**) et la carte porte le badge **Masqué**.

![Onglet Documents, avec le document masqué](../../../assets/captures/fr/catalog/sell-virtual-product/documents-tab.png)

Le document doit rester masqué, car seuls les documents non visibles peuvent être choisis comme fichier à télécharger.

## Étape 3 : choisir le fichier vendu

1. Revenez à l'onglet **Général**.
2. Dans **Document virtuel**, ouvrez la liste et choisissez votre document. **- Aucun document -** retire le fichier.
3. Cliquez sur **Enregistrer**.

![Liste Document virtuel avec le document choisi](../../../assets/captures/fr/catalog/sell-virtual-product/virtual-document.png)

Si la liste est vide, le texte sous le champ indique d'ajouter un document dans l'onglet **Documents** et de le laisser non visible. Reprenez alors l'étape 2.

## Cas d'un produit avec plusieurs combinaisons

Une combinaison est une variante du produit, par exemple une couleur ou une taille. Quand un produit en a plusieurs, la liste **Document virtuel** est remplacée par un message, car chaque combinaison reçoit son propre fichier.

![Message demandant d'associer un document à chaque combinaison](../../../assets/captures/fr/catalog/sell-virtual-product/per-combination-note.png)

1. Cliquez sur l'onglet **Prix et stock**.
2. Sur la ligne de la combinaison, cliquez sur les trois points verticaux.
3. Cliquez sur **Associer un document virtuel**.
4. Dans la fenêtre, cliquez sur la carte du document voulu : la mention **✓ Associée** apparaît sur la carte. Cliquer à nouveau sur la même carte retire l'association.

![Menu d'une combinaison avec Associer un document virtuel](../../../assets/captures/fr/catalog/sell-virtual-product/associate-document.png)

Cette capture montre le menu sur un produit de démonstration non virtuel, mais l'entrée est la même pour un produit virtuel.

## Ce que fait le client

- À la commande, la boutique propose **Livraison Produits Virtuels** uniquement si le panier ne contient que des produits virtuels. Les frais de port sont alors de 0. Un panier qui mêle produits virtuels et produits physiques utilise les autres modes de livraison. Le supplément de livraison d'un produit (voir [Régler la livraison propre à un produit](/catalog/product-shipping-options/)) ne s'applique jamais à un produit virtuel.
- Une fois la commande payée, le client ouvre la commande dans son compte. Sous le produit, le bouton **Télécharger mon fichier** apparaît. Il n'apparaît que si le statut de la commande est **Payée**, **Traitement** ou **Envoyée**, et si un fichier est associé au produit.

## Le résultat

Le produit est vendu comme un fichier, sans livraison à organiser ni frais de port. Pour retrouver le fichier d'un produit, ouvrez sa fiche. Il figure dans **Document virtuel**, onglet **Général**, et dans l'onglet **Documents**.
