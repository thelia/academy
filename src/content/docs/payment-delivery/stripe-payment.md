---
title: Configurer le paiement par carte avec Stripe
description: Saisir les clés de votre compte Stripe, déclarer l'adresse de notification et passer une commande d'essai.
sidebar:
  order: 22
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/stripe-payment
  - thelia-modules/StripePayment:Form/Base/StripePaymentConfigForm.php:106
  - thelia-modules/StripePayment:Form/Base/StripePaymentConfigForm.php:159
  - thelia-modules/StripePayment:Hook/StripePaymentHook.php:46
  - thelia-modules/StripePayment:StripePayment.php:220
  - thelia-modules/StripePayment:StripePayment.php:521
  - thelia-modules/StripePayment:Controller/StripeWebHooksController.php:67
  - thelia-modules/StripePayment:Controller/StripeWebHooksController.php:73
  - thelia-modules/StripePayment:Controller/StripePaymentController.php:136
  - thelia-modules/StripePayment:EventListeners/SendConfirmationEmailListener.php:83
  - thelia-modules/StripePayment:EventListeners/OrderCancellationListener.php
  - thelia-modules/StripePayment:StripePayment.php:463
  - thelia-modules/StripePayment:StripePayment.php:668
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/CheckoutPaymentService.php:569
  - thelia/thelia:UPGRADE-3.5.md:26
---

Stripe est un service de paiement par carte. Avec le module **StripePayment**, votre client règle sa commande en ligne, et la boutique la passe toute seule à **Payée** quand Stripe confirme le paiement.

**Avant de commencer :** le module **StripePayment** doit être actif (voir [Activer un moyen de paiement](/payment-delivery/enable-payment/)), vous avez un compte Stripe et la boutique est en https.

## Étape 1 : ouvrir les réglages

1. Dans le menu à gauche, cliquez sur **Modules**, puis sur **Modules**.
2. Au-dessus de la liste, cliquez sur **Paiement**.
3. Sur la ligne **StripePayment**, cliquez sur la roue crantée.

![La roue crantée de la ligne StripePayment](../../../assets/captures/fr/payment-delivery/stripe-payment/module-gear.png)

## Étape 2 : saisir les clés d'essai

Stripe fournit dans son tableau de bord des clés d'essai, qui commencent par `sk_test_` et `pk_test_`, et des clés réelles. Commencez avec les clés d'essai, car aucun argent ne circule.

Pendant l'essai, tous les visiteurs de la boutique voient Stripe, et une carte d'essai suffit pour qu'une commande passe à **Payée** sans argent reçu. Faites donc cet essai avant d'ouvrir la boutique, ou décochez **Activer le paiement avec Stripe ?** dès qu'il est terminé.

1. Cochez **Activer le paiement avec Stripe ?**.
2. Saisissez la clé secrète dans **Votre clé secrète** et la clé publique dans **Votre clé publique**.
3. Dans **Une chaîne de caractères pour sécuriser le retour des Webhooks**, saisissez une suite de lettres et de chiffres que vous seul connaissez.
4. Dans **Votre clé Webhooks ?**, saisissez provisoirement un texte, par exemple `a-remplacer`.
5. Cliquez sur **Enregistrer**.

Les quatre champs marqués d'une étoile sont obligatoires. Laissez **Activer Element ?** décochée pour que le client paie sur la page de Stripe. Cochée, elle affiche le formulaire de carte dans votre boutique.

## Étape 3 : déclarer le webhook

Un webhook est un message que Stripe envoie à votre boutique quand un paiement change d'état. Sans lui, une commande payée sur la page de Stripe reste en attente de paiement. Après l'enregistrement, **URL du point de terminaison des webhooks** affiche l'adresse à donner à Stripe.

![Les réglages de Stripe avec l'adresse de notification](../../../assets/captures/fr/payment-delivery/stripe-payment/config.png)

1. Copiez l'adresse affichée sous **URL du point de terminaison des webhooks**.
2. Dans le tableau de bord Stripe, créez un webhook avec cette adresse.
3. Cochez les événements listés sous **Événements de webhook à activer**.
4. Copiez le secret de signature donné par Stripe, qui commence par `whsec_`.
5. Collez-le dans **Votre clé Webhooks ?**, puis cliquez sur **Enregistrer**.

Les deux événements `checkout.session.async_payment_succeeded` et `checkout.session.async_payment_failed` servent aux moyens de paiement qui confirment après plusieurs jours, comme le prélèvement bancaire. Sans le premier, la commande reste impayée. Si vous [relancez les commandes impayées](/orders/cancel-order/), laissez donc à ces paiements le temps d'arriver.

## Étape 4 : passer une commande d'essai

1. Ajoutez un produit au panier de votre boutique et avancez jusqu'au paiement.
2. Choisissez **Stripe** et acceptez les conditions de vente.
3. Cliquez sur **Commander et payer**.
4. Payez avec une carte d'essai indiquée dans la documentation de Stripe.

![Le choix du paiement Stripe dans la boutique](../../../assets/captures/fr/payment-delivery/stripe-payment/payment-step.png)

Vérifiez ensuite dans **Commandes** que la commande est passée à **Payée**. Le client reçoit alors son e-mail de confirmation, et vous recevez celui qui annonce la commande. Aucun des deux ne part avant le paiement. Une commande d'essai payée peut prendre un numéro de facture, comme une vraie.

## Étape 5 : passer aux vrais paiements

1. Dans le tableau de bord Stripe, copiez les clés réelles, qui commencent par `sk_live_` et `pk_live_`. Gardez la clé secrète en lieu sûr, car Stripe ne l'affiche qu'une fois.
2. Collez-les à la place des clés d'essai.
3. Créez un second webhook en mode réel, avec la même adresse et les mêmes événements.
4. Collez son secret de signature dans **Votre clé Webhooks ?**, car il diffère de celui de l'essai.
5. Cliquez sur **Enregistrer**.

## Si le client ne paie pas

Quand le client utilise le lien de retour de la page de Stripe sans payer, la commande passe à **Annulée** et il retrouve son panier. S'il ferme la page, la commande reste **Non payée**. Le stock ne baisse qu'au passage à **Payée**.

Stripe n'est pas proposé pour une [commande à 0 euro](/payment-delivery/free-orders/).

## Cartes enregistrées et remboursements

Le module ne propose pas au client d'enregistrer sa carte pour une prochaine commande. Il ne rembourse pas non plus depuis le back-office. Remboursez dans le tableau de bord Stripe, puis notez l'opération dans la boutique, comme l'explique [Rembourser le paiement d'une commande](/orders/refund-order-payment/).

## Le résultat

Le paiement par carte est proposé à vos clients, et chaque commande confirmée par Stripe passe à **Payée**.
