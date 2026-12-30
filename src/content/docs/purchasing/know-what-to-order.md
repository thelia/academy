---
title: Savoir quoi commander et en quelle quantité
description: Lire l'écran À commander, choisir la méthode de prévision des ventes, créer les commandes fournisseur d'un coup, ou commander au fournisseur à chaque vente.
sidebar:
  order: 300
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:purchasing/know-what-to-order
  - thelia-templates/default-twig:components/Dashboard/Dashboard.html.twig:201
  - thelia-templates/default-twig:purchasing/replenishment/list.html.twig:91
  - thelia-templates/default-twig:purchasing/replenishment/list.html.twig:140
  - thelia-templates/default-twig:purchasing/replenishment/list.html.twig:213
  - thelia-templates/default-twig:purchasing/replenishment/list.html.twig:222
  - thelia-templates/default-twig:purchasing/replenishment/list.html.twig:228
  - thelia-templates/default-twig:purchasing/supplier/view.html.twig:137
  - thelia-templates/default-twig:order/_supplier_orders_card.html.twig:8
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:343
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Replenishment/ReplenishmentCalculator.php:28
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Replenishment/ReplenishmentCalculator.php:34
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Replenishment/ReplenishmentCalculator.php:38
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Forecast/SeasonalSalesForecast.php:24
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Forecast/SeasonalSalesForecast.php:34
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SaleTriggeredSupplierOrders.php:38
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SaleTriggeredSupplierOrders.php:173
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SaleTriggeredSupplierOrdersListener.php:85
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Enum/SupplierSendingMode.php:23
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Stock/OutOfStockPolicy.php:33
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Replenishment/ReplenishmentCalculator.php:181
---

L'écran **À commander** liste ce qu'il faut racheter, fournisseur par fournisseur, avec une quantité proposée. Vous évitez la rupture de stock sans surveiller chaque produit.

Par exemple, il vous dit de commander 12 chaises Haley violettes à Atelier Moreau avant d'en manquer.

**Avant de commencer :** vos fournisseurs existent et sont rattachés à leurs combinaisons, avec un prix et un délai. Voir [Créer ses fournisseurs et les rattacher à ses produits](/purchasing/create-suppliers/). Une combinaison est une variante du produit, par exemple une couleur.

## Étape 1 : ouvrir l'écran

1. Dans le menu de gauche, cliquez sur **Achats**, puis sur **À commander**.

La page d'accueil de l'administration a aussi un bloc **Achats**, avec le nombre d'**Articles à commander** et celui des **Commandes fournisseur en retard**. Cliquer sur un de ces titres ouvre l'écran correspondant.

![Bloc Achats de la page d'accueil : articles à commander, commandes en retard](../../../assets/captures/fr/purchasing/know-what-to-order/dashboard.png)

## Étape 2 : lire la proposition

![Écran À commander : un groupe par fournisseur, avec les colonnes Stock, Commandé, Ventes par jour, Délai et Quantité](../../../assets/captures/fr/purchasing/know-what-to-order/screen.png)

Une combinaison apparaît quand l'une de ces deux choses est vraie :

- son stock, plus ce qui est déjà attendu, atteint le **seuil de stock bas** ou passe en dessous. Ce seuil est la valeur **seuil** écrite sous le stock.
- ce même total ne couvre pas les ventes prévues jusqu'à la livraison d'une commande passée aujourd'hui.

Les colonnes :

- **Stock** : ce qu'il reste, avec son seuil de stock bas.
- **Commandé** : ce que vos commandes fournisseur envoyées n'ont pas encore livré. La quantité des brouillons s'affiche en dessous, par exemple **2 en brouillon**.
- **Ventes par jour** : la moyenne que la boutique prévoit (voir l'étape 4).
- **Délai** : celui du fournisseur, ou le **délai propre** de la combinaison. Il compte les jours de livraison sans les fermetures du fournisseur. Quand ni la combinaison ni le fournisseur n'ont de délai, la boutique compte le délai par défaut et écrit **(estimé)** après le nombre de jours.
- **Quantité** : la quantité proposée. Elle couvre les ventes jusqu'à la livraison, puis pendant les jours de couverture qui suivent (30 par défaut, voir l'étape 4), moins le stock, ce qui est déjà commandé et ce qui est en brouillon. Elle fait au moins repasser le stock au-dessus du seuil.
- Cette quantité est portée au minimum du fournisseur, puis arrondie à son conditionnement. Sous elle, **min. 12 par 6** veut dire un minimum de 12 pièces, par lots de 6.
- **Commander chez** et **Prix unitaire** : le fournisseur principal de la combinaison, et le prix qu'il vous fait.

Quand une fermeture du fournisseur commence avant la livraison, le titre du groupe dit **Fermé du … au …, commander avant le …**.

Ne figurent pas dans la liste les produits hors ligne, les packs de produits, les produits virtuels, les combinaisons masquées dans la boutique, les combinaisons que vous commandez à chaque vente (étape 5), et celles dont tous les fournisseurs sont marqués **Ne plus commander**.

Une combinaison commandée à chaque vente qui n'a plus aucun fournisseur réapparaît quand son stock passe sous zéro.

Une combinaison sans fournisseur actif va dans le groupe **Sans fournisseur**. Cliquez sur **Rattacher un fournisseur** pour ouvrir son produit et en choisir un.

## Étape 3 : créer les commandes

1. Décochez les lignes que vous ne voulez pas commander maintenant.
2. Modifiez au besoin une **Quantité**, ou le fournisseur dans **Commander chez** quand la combinaison en a plusieurs.
3. Cliquez sur **Créer les commandes**.

![Bouton Créer les commandes sous les groupes de fournisseurs](../../../assets/captures/fr/purchasing/know-what-to-order/create-orders.png)

La boutique crée une commande fournisseur par fournisseur, en **Brouillon**. Rien n'est envoyé. Vous relisez chaque brouillon, puis vous l'envoyez comme dans [Commander à un fournisseur et réceptionner la marchandise](/purchasing/order-from-supplier/).

Tant que le brouillon n'est pas envoyé, sa quantité ne compte pas comme attendue, donc la combinaison reste dans la liste, avec un repère du type **2 en brouillon**. Vous ne commandez ainsi pas deux fois sans le voir.

## Étape 4 : choisir la prévision des ventes

Sous les groupes, le bloc **Paramètres** règle la façon de prévoir les ventes.

1. Dans **Prévision des ventes**, choisissez **Simple** ou **Saisonnière**.
2. Dans **Jours de ventes pris en moyenne**, saisissez la période observée, 90 par défaut.
3. Dans **Jours de ventes couverts après la livraison**, saisissez la durée que la commande doit couvrir une fois livrée, 30 par défaut.
4. Dans **Délai fournisseur par défaut (jours)**, saisissez le délai à compter quand aucun n'est renseigné, 7 au départ.
5. Cliquez sur **Enregistrer**.

![Bloc Paramètres : prévision des ventes, jours de ventes pris en moyenne, jours couverts après la livraison et délai fournisseur par défaut](../../../assets/captures/fr/purchasing/know-what-to-order/settings.png)

**Simple** prend la moyenne des derniers jours. **Saisonnière** prend les ventes de la même période l'an dernier, corrigées de l'évolution des ventes depuis. Elle convient à un produit qui se vend par saison, comme un parasol.

Un produit créé il y a moins de quinze mois, ou qui ne s'est pas vendu sur l'une des deux périodes de l'an dernier, garde la prévision simple.

## Étape 5 : commander au fournisseur à chaque vente

Pour un produit que vous ne stockez pas, ou que vous faites venir à la demande, la boutique peut commander au fournisseur chaque fois qu'elle vend.

1. Ouvrez le produit, puis l'onglet **Prix et stock**.
2. Sur la ligne de la combinaison, cliquez sur **Voir les autres champs**.
3. Dans **À stock épuisé**, choisissez **Vendre et commander au fournisseur**.
4. Enregistrez.

![Champs de la combinaison, avec À stock épuisé](../../../assets/captures/fr/purchasing/know-what-to-order/policy.png)

La vente continue même sans stock. Quand une commande de client est payée, la boutique commande au fournisseur de la combinaison de quoi ramener la combinaison à zéro, en tenant compte de ce que vos commandes fournisseur attendent déjà. Elle respecte le minimum et le conditionnement du fournisseur.

Elle crée une commande par fournisseur, liée à la commande du client, que vous retrouvez dans le bloc **Commandes fournisseur** de la commande du client.

Ce que devient cette commande se règle sur la fiche du fournisseur, dans **Conditions d'achat**, avec **Commandes créées à la vente** :

- **Laissées en brouillon** : vous relisez et vous envoyez vous-même. C'est le réglage de départ.
- **Envoyées aussitôt** : le bon de commande part au fournisseur dès le paiement.

L'envoi automatique demande un **E-mail de commande** sur la fiche du fournisseur. Si l'e-mail ne part pas, la commande reste en brouillon avec le repère **Envoi échoué**.

Avant d'activer cette option, rattachez à la combinaison un fournisseur actif, comme dans [Créer ses fournisseurs et les rattacher à ses produits](/purchasing/create-suppliers/). Une combinaison sans fournisseur ne peut pas être commandée ainsi.

Si le client annule sa commande ou se la fait rembourser, les commandes fournisseur encore en brouillon sont annulées. Un brouillon sur lequel d'autres commandes payées comptent garde seulement ce qui leur manque. Les commandes déjà parties portent le repère **Prévenir le fournisseur**, et c'est à vous de lui écrire.

Quand vous réduisez une commande payée, le brouillon est ramené à ce qui manque encore. Une commande déjà partie est signalée de la même façon si elle apporte désormais trop.

## Le résultat

L'écran **À commander** dit quoi commander, chez qui et en quelle quantité, et vos brouillons de commande sont prêts à relire et à envoyer.
