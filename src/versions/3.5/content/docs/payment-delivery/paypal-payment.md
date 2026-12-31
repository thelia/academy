---
title: Configurer le paiement avec PayPal
description: Saisir les identifiants de votre application PayPal, travailler en mode d'essai, puis ouvrir PayPal à vos clients.
sidebar:
  order: 24
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/paypal-payment
  - thelia-modules/PayPal:PayPal.php:136
  - thelia-modules/PayPal:PayPal.php:149
  - thelia-modules/PayPal:PayPal.php:162
  - thelia-modules/PayPal:PayPal.php:167
  - thelia-modules/PayPal:Form/ConfigurationForm.php:52
  - thelia-modules/PayPal:Form/ConfigurationForm.php:73
  - thelia-modules/PayPal:EventListeners/OrderListener.php:284
  - thelia-modules/PayPal:Controller/PayPalApiController.php:179
  - thelia-modules/PayPal:templates/frontOffice/default/paypal-payment.html.twig:218
  - thelia-modules/PayPal:Controller/ConfigurationController.php:63
  - thelia-modules/PayPal:Controller/ConfigurationController.php:65
  - thelia-modules/PayPal:Controller/PayPalWebHookController.php:145
---

PayPal permet à vos clients de payer avec leur compte PayPal. Le module **PayPal** propose d'abord un mode d'essai, appelé bac à sable, pour tout vérifier sans argent réel.

**Avant de commencer :** le module **PayPal** doit être actif (voir [Activer un moyen de paiement](/payment-delivery/enable-payment/)) et vous avez un compte PayPal professionnel, que PayPal demande pour encaisser de vrais paiements.

## Étape 1 : ouvrir les réglages

1. Dans le menu à gauche, cliquez sur **Modules**, puis sur **Modules**.
2. Au-dessus de la liste, cliquez sur **Paiement**.
3. Sur la ligne **PayPal**, cliquez sur la roue crantée.

![La roue crantée de la ligne PayPal](../../../assets/captures/fr/payment-delivery/paypal-payment/module-gear.png)

La page s'ouvre sur l'onglet **Configuration générale**.

## Étape 2 : créer les identifiants

Sur `developer.paypal.com`, dans **Apps & Credentials**, créez une application. PayPal vous remet un identifiant et un secret pour le bac à sable, puis d'autres pour les vrais paiements. La boutique les appelle **Client ID** et **Client SECRET**.

## Étape 3 : remplir le mode d'essai

1. Cochez **Activer le mode Bac à Sable**.
2. Collez le **Client ID** et le **Client SECRET** du bac à sable dans le premier bloc.
3. Dans **IP autorisées pour le mode Bac à sable**, saisissez votre adresse IP, une par ligne.
4. Sous **Configuration paiement**, cochez **Activer le paiement par : "PAYPAL"**.
5. Remplissez aussi les trois champs du bloc **Configuration mode Production**, y compris **Identifiant du marchand**, sinon la boutique n'enregistre rien.
6. Cliquez sur **Enregistrer**. La liste des modules s'affiche de nouveau.

![Les réglages PayPal remplis pour le mode d'essai](../../../assets/captures/fr/payment-delivery/paypal-payment/config.png)

En mode d'essai, seuls les visiteurs dont l'adresse IP figure dans la liste voient PayPal, et une liste vide ne le montre à personne. Les deux secrets ne se réaffichent pas après l'enregistrement, mais un secret laissé vide garde la valeur enregistrée.

PayPal n'est pas proposé non plus hors des bornes fixées par **Montant minimum de la commande**, **Montant maximum de la commande** et **Nombre d'articles maximum dans le panier**. La valeur 0 laisse le montant sans limite, mais un nombre d'articles à 0 retire PayPal de tous les paniers.

Gardez **Capture du paiement** sur **Encaisser le paiement immédiatement**. Avec l'autre choix, PayPal ne fait que réserver l'argent, et vous devez ensuite [l'encaisser depuis la commande](/orders/payment-journal/).

## Étape 4 : passer une commande d'essai

1. Depuis l'adresse IP autorisée, ajoutez un produit au panier de votre boutique.
2. Au paiement, choisissez PayPal et acceptez les conditions de vente.
3. Cliquez sur **Commander et payer**, puis sur le bouton PayPal de la page suivante.
4. Connectez-vous avec un compte acheteur d'essai, fourni par le bac à sable PayPal.
5. Dans **Commandes**, vérifiez que la commande est passée à **Payée**.

Une commande d'essai payée peut prendre un numéro de facture, comme une vraie.

## Étape 5 : passer en production

1. Rouvrez les réglages de **PayPal** et décochez **Activer le mode Bac à Sable**.
2. Vérifiez que le bloc production contient les identifiants des vrais paiements, et ressaisissez son **Client SECRET** en cas de doute.
3. Cliquez sur **Enregistrer**.

Le paiement récurrent repose sur des messages automatiques de PayPal que la boutique ne reçoit pas correctement aujourd'hui, donc laissez **Activer le paiement par : "PAIEMENT RECURRENT"** décochée.

## Si le client ne paie pas

La boutique demande l'argent à PayPal seulement après l'accord du client. S'il ferme la fenêtre PayPal sans payer, la commande passe à **Annulée** et il retrouve son panier. S'il quitte la boutique avant de payer, elle reste **Non payée**.

Vous et le client recevez l'e-mail de la commande dès qu'elle est passée, donc avant le paiement. Attendez le statut **Payée** pour la préparer. La case qui commence par **Bloquer le mail de confirmation de commande** retarde l'e-mail du client jusqu'au paiement, mais elle supprime aussi celui qui vous annonce la commande.

PayPal n'est pas proposé pour une [commande à 0 euro](/payment-delivery/free-orders/).

## Rembourser

Le module ne rembourse pas depuis le back-office. Remboursez depuis votre compte PayPal, puis enregistrez l'opération dans la boutique, comme le montre [Rembourser le paiement d'une commande](/orders/refund-order-payment/).

## Le résultat

PayPal est proposé aux clients que vous avez choisis pour l'essai, puis à tous une fois le mode d'essai désactivé.
