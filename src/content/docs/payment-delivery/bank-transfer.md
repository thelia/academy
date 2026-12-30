---
title: Configurer le paiement par virement bancaire
description: Saisir vos coordonnées bancaires, voir ce que lit le client et passer la commande à Payée quand le virement arrive.
sidebar:
  order: 26
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/bank-transfer
  - thelia-modules/WireTransfer:WireTransfer.php:65
  - thelia-modules/WireTransfer:WireTransfer.php:86
  - thelia-modules/WireTransfer:WireTransfer.php:134
  - thelia-modules/WireTransfer:Service/ChargedAmount.php
  - thelia-templates/email:order_confirmation.html.twig
  - thelia-modules/WireTransfer:Controller/ConfigureController.php:75
  - thelia-modules/WireTransfer:Service/WireTransferBankInfoRenderer.php:35
  - thelia-modules/WireTransfer:Listener/SendPaymentConfirmationEmail.php:59
  - thelia-modules/WireTransfer:Listener/SendPaymentConfirmationEmail.php:68
  - thelia-templates/flexy:checkout-confirm.html.twig
---

Avec le virement bancaire, le client commande, puis vous envoie l'argent depuis sa banque. Ce tutoriel enregistre les coordonnées qu'il lira et montre comment clore la commande à réception.

**Avant de commencer :** le module **WireTransfer** doit être actif (voir [Activer un moyen de paiement](/payment-delivery/enable-payment/)) et vous avez sous la main votre IBAN et votre code BIC.

## Étape 1 : ouvrir les réglages

1. Dans le menu à gauche, cliquez sur **Modules**, puis sur **Modules**.
2. Au-dessus de la liste, cliquez sur **Paiement**.
3. Sur la ligne **WireTransfer**, cliquez sur la roue crantée.

![La roue crantée de la ligne WireTransfer](../../../assets/captures/fr/payment-delivery/bank-transfer/module-gear.png)

## Étape 2 : saisir vos coordonnées bancaires

L'IBAN est le numéro international de votre compte et le BIC désigne votre banque. Les deux figurent sur votre relevé d'identité bancaire.

1. Saisissez le nom du compte dans **Titulaire du compte**.
2. Saisissez l'**IBAN (International Bank Account Number)**, sans espaces.
3. Saisissez le **BIC (Bank Identifier Code)**.
4. Si vous le souhaitez, écrivez une consigne dans **Message affiché à vos clients une fois leur commande payée**.
5. Cliquez sur **Enregistrer**.

![Les coordonnées bancaires remplies](../../../assets/captures/fr/payment-delivery/bank-transfer/config.png)

Malgré son libellé, le message apparaît sur la page de confirmation dès que la commande est passée, donc avant tout paiement. Une phrase comme « Indiquez la référence de votre commande dans le libellé du virement » vous aidera à retrouver l'argent. Le même message sert pour toutes les langues.

Le virement n'est proposé que si le titulaire, l'IBAN et le BIC sont remplis et si le total à payer est supérieur à 0. Voir [Comprendre le paiement des commandes à 0 euro](/payment-delivery/free-orders/).

## Ce que le client voit

Après avoir choisi **Paiement par virement bancaire**, le client arrive sur la page de confirmation. Elle indique que la commande attend son paiement, puis affiche le montant à virer, le titulaire du compte, l'IBAN, le code BIC et votre message.

![La page de confirmation avec les coordonnées bancaires](../../../assets/captures/fr/payment-delivery/bank-transfer/confirmation.png)

L'e-mail de confirmation de commande ne reprend pas ces coordonnées, et le client ne les retrouve pas dans son compte. Demandez-lui donc de les noter dans votre message, ou renvoyez-les-lui s'il vous les réclame.

## Quand le virement arrive

La boutique ne voit pas votre compte bancaire, donc la commande reste en attente tant que vous ne changez pas son statut.

1. Dans **Commandes**, ouvrez la commande dont la référence figure sur le virement.
2. Vérifiez que le montant reçu est celui que la boutique a demandé. Il est inférieur au total quand un avoir ou une carte cadeau en a payé une partie.
3. Dans **Statut des commandes**, choisissez **Payée**.
4. Cliquez sur **Mettre à jour**.

![Le statut Payée choisi sur la commande](../../../assets/captures/fr/payment-delivery/bank-transfer/order-paid.png)

Le client reçoit alors un e-mail qui confirme son paiement, à condition que l'adresse e-mail de la boutique soit saisie. Le stock des produits ne baisse qu'à ce moment-là, et le [journal de paiement](/orders/payment-journal/) de la commande enregistre une ligne.

Si l'argent n'arrive pas, vous pouvez [relancer le client puis annuler la commande](/orders/cancel-order/).

## Le résultat

Vos clients lisent vos coordonnées après leur commande, et vous gardez la main sur le passage à **Payée**. Pour la suite de la préparation, voir [Faire avancer une commande](/orders/process-order/).
