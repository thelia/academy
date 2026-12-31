---
title: Comprendre le paiement des commandes à 0 euro
description: Savoir ce qui se passe quand un code promo couvre toute la commande, et pourquoi le module FreeOrder doit rester actif.
sidebar:
  order: 30
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/free-orders
  - thelia-modules/FreeOrder:FreeOrder.php:27
  - thelia-modules/FreeOrder:FreeOrder.php:29
  - thelia-modules/FreeOrder:FreeOrder.php:32
  - thelia-modules/FreeOrder:FreeOrder.php:35
  - thelia-modules/FreeOrder:Config/module.xml:11
  - thelia-modules/FreeOrder:Config/module.xml:12
  - thelia-modules/FreeOrder:Readme.md:3
  - thelia-modules/Cheque:Cheque.php:41
  - thelia/thelia:core/lib/Thelia/Core/Template/Loop/Payment.php:69
  - thelia/thelia:core/lib/Thelia/Module/BaseModule.php:495
  - thelia/thelia:core/lib/Thelia/Module/BaseModule.php:506
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:504
  - thelia/thelia:core/lib/Thelia/Model/Cart.php:333
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Service/CouponFreeShippingEvaluator.php:41
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Service/CouponManager.php:371
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/RemoveXPercent.php:52
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/BaseFacade.php:166
  - thelia/thelia:core/lib/Thelia/Domain/Subscription/EventListener/SubscriptionPaymentOptionsListener.php:25
  - thelia-templates/flexy:checkout-confirm.html.twig:13
  - thelia-templates/flexy:checkout-confirm.html.twig:14
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:280
  - thelia-modules/WireTransfer:WireTransfer.php:86
---

Une commande à 0 euro est une commande que le client n'a rien à payer, par exemple quand un code promo couvre tous ses articles et que le port est offert. Un module, c'est-à-dire une extension de Thelia, s'en occupe : **FreeOrder**. Cette page explique ce qu'il fait et ce que vous avez à vérifier.

**Avant de commencer :** aucun réglage n'est à faire. Il faut seulement savoir où trouver le module (voir [Activer un moyen de paiement](/payment-delivery/enable-payment/)).

## Quand une commande tombe à 0 euro

Le montant à payer est le total de la commande après remises, port et taxes compris. Avec un code promo, il tombe à 0 quand ces deux conditions sont réunies :

- le code retire au moins le prix de tous les articles ;
- la livraison ne coûte rien.

La livraison est gratuite si le code promo offre le port (case **Offre le port**, voir [Créer un code promo](/marketing/create-coupon/)) pour le pays et le mode de livraison choisis par le client. Elle l'est aussi si le tarif du mode de livraison vaut 0 pour cette commande.

Pour le type de code promo **Remise sur total panier - pourcentage**, le pourcentage s'applique au prix des articles, taxes comprises, mais pas au port. À 100 %, les articles sont gratuits, mais le client paie encore le port, sauf si le code promo offre aussi le port.

## Ce que le client voit au paiement

Chaque moyen de paiement décide lui-même s'il est proposé, selon le montant. La boutique n'affiche que ceux qui répondent oui.

- **Cheque** répond oui seulement si le total est supérieur à 0.
- **WireTransfer**, le [virement bancaire](/payment-delivery/bank-transfer/), répond oui seulement si le total est supérieur à 0 et si vos coordonnées bancaires sont saisies.
- **FreeOrder** répond oui seulement si le total est exactement 0.

Dans la boutique de démonstration, le client d'une commande à 0 euro se voit donc proposer **FreeOrder** seul, dont le titre est « Vous n'avez rien à payer pour cette commande ». Aucun écran de paiement ne s'affiche et la commande continue vers la page de confirmation.

## Ce que FreeOrder fait de la commande

Dès que la commande est passée, FreeOrder la met au statut **Payée**. Vous n'avez rien à encaisser ni à valider, car la commande arrive dans votre liste déjà payée. Pour la suite, voir [Faire avancer une commande](/orders/process-order/). Sur la page de confirmation du thème Flexy, le client lit « Votre paiement a été validé. » pour une commande payée.

## Étape 1 : vérifier que FreeOrder est actif

1. Dans le menu à gauche, cliquez sur **Modules**, puis sur **Modules**.
2. Au-dessus de la liste, cliquez sur **Paiement**.
3. Sur la ligne **FreeOrder**, vérifiez que l'interrupteur est vert.

![La ligne FreeOrder dans la liste des moyens de paiement](../../../assets/captures/fr/payment-delivery/free-orders/free-order-module.png)

La ligne n'a pas de roue crantée, car le module n'a aucun réglage. C'est pour cela que cette page ne contient pas d'autre étape.

Dans la boutique de démonstration, si FreeOrder est désactivé, plus aucun moyen de paiement n'est proposé pour une commande à 0 euro, puisque **Cheque** la refuse. Le client ne peut donc pas la terminer. Gardez-le actif tant que vous distribuez des codes promo qui peuvent tout couvrir. Pour l'activer, suivez [Activer un moyen de paiement](/payment-delivery/enable-payment/).

## Les abonnements

Un panier qui contient un abonnement ne peut pas être payé avec FreeOrder, même à 0 euro, car la boutique veut un moyen de paiement qui pourra prélever les échéances suivantes (voir [Suivre et gérer les abonnements](/orders/follow-subscriptions/)).

## Le résultat

Quand FreeOrder est actif, une commande couverte par un code promo se termine sans paiement et arrive chez vous au statut **Payée**.
