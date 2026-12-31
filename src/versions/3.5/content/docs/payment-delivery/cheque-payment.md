---
title: Configurer le paiement par chèque
description: Indiquer à l'ordre de qui vos clients doivent libeller leur chèque et ajouter vos propres consignes de paiement.
sidebar:
  order: 20
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/cheque-payment
  - thelia-modules/Cheque:templates/backOffice/default-twig/module_configuration.html.twig:12
  - thelia-modules/Cheque:templates/backOffice/default-twig/module_configuration.html.twig:23
  - thelia-modules/Cheque:templates/backOffice/default-twig/module_configuration.html.twig:30
  - thelia-modules/Cheque:Form/ConfigurationForm.php:41
  - thelia-modules/Cheque:Form/ConfigurationForm.php:57
  - thelia-modules/Cheque:Controller/ConfigureController.php:52
  - thelia-modules/Cheque:Controller/ConfigureController.php:53
  - thelia-modules/Cheque:Hook/HookManager.php:52
  - thelia/thelia:core/lib/Thelia/Controller/Admin/BaseAdminController.php:234
  - thelia/thelia:core/lib/Thelia/Core/HttpFoundation/Session/Session.php:64
  - thelia/thelia:core/lib/Thelia/Domain/Payment/EventListener/RecordImmediateCaptureListener.php:61
  - thelia-modules/Cheque:I18n/fr_FR.php:15
  - thelia-modules/Cheque:I18n/fr_FR.php:16
  - thelia-modules/Cheque:I18n/fr_FR.php:18
  - thelia-modules/Cheque:Cheque.php:43
  - thelia-modules/Cheque:Hook/Theme/OrderPlacedThemeHook.php:67
  - thelia-modules/Cheque:Hook/Theme/OrderPlacedThemeHook.php:78
  - thelia-modules/Cheque:Hook/Theme/OrderPlacedThemeHook.php:84
  - thelia-modules/Cheque:Hook/Theme/OrderPlacedThemeHook.php:87
  - thelia-modules/Cheque:Hook/Theme/OrderPlacedThemeHook.php:109
  - thelia-modules/Cheque:Hook/Theme/OrderPlacedThemeHook.php:121
  - thelia-modules/Cheque:templates/frontOffice/default/order-placed.additional-payment-info.html.twig:14
  - thelia-modules/Cheque:I18n/frontOffice/default/fr_FR.php:14
  - thelia-modules/Cheque:I18n/frontOffice/default/fr_FR.php:15
  - thelia-modules/Cheque:Listener/SendPaymentConfirmationEmail.php:46
  - thelia-modules/Cheque:Listener/SendPaymentConfirmationEmail.php:47
  - thelia-templates/flexy:checkout-confirm.html.twig:13
  - thelia-templates/flexy:checkout-confirm.html.twig:24
  - thelia-modules/Cheque:Config/setup.sql:28
---

Avec le paiement par chèque, le client commande, puis vous envoie un chèque par la poste. Ce tutoriel règle ce que le client lit sur la page de confirmation, c'est-à-dire à l'ordre de qui libeller le chèque, et vos consignes éventuelles.

**Avant de commencer :** le module **Cheque** doit être actif (voir [Activer un moyen de paiement](/payment-delivery/enable-payment/)) et l'adresse de la boutique saisie dans [Informations de la boutique](/getting-started/store-info/).

## Étape 1 : ouvrir les réglages du module

1. Dans le menu à gauche, cliquez sur **Modules**, puis sur **Modules**.
2. Au-dessus de la liste, cliquez sur **Paiement**.
3. Sur la ligne **Cheque**, cliquez sur la roue crantée.

![La roue crantée de la ligne Cheque](../../../assets/captures/fr/payment-delivery/cheque-payment/module-gear.png)

La page **Configurer : Cheque - Chèque** s'ouvre, avec le bloc **Instructions de paiement par chèque**.

## Étape 2 : indiquer l'ordre du chèque

L'ordre est le nom à écrire après « payez à l'ordre de » sur le chèque, soit celui de votre société ou de vous-même, tel que votre banque l'accepte.

1. Dans **Ordre du chèque**, saisissez ce nom, par exemple `Atelier du Bois`.

![Le champ Ordre du chèque rempli](../../../assets/captures/fr/payment-delivery/cheque-payment/config-filled.png)

Ce champ est obligatoire, donc la boutique refuse d'enregistrer s'il est vide.

## Étape 3 : ajouter vos consignes

Le champ **Instructions de paiement** est facultatif. Son texte s'affiche au client sous l'adresse, sur la page de confirmation de commande. Par exemple : « Écrivez la référence de votre commande au dos du chèque. Nous expédions dès l'encaissement. »

1. Cliquez dans la zone sous **Instructions de paiement**.
2. Saisissez votre texte. La barre d'outils permet de mettre en gras, de faire une liste ou d'ajouter un lien.

Les instructions s'enregistrent dans la langue du back-office, celle affichée en haut de l'écran, par exemple **Français**. Le client les lit dans la langue de la boutique qu'il consulte. Pour une boutique en plusieurs langues, changez la langue du back-office (voir [Changer la langue du back-office](/getting-started/switch-language/)), puis saisissez et enregistrez le texte dans chaque langue. L'ordre du chèque, lui, est le même dans toutes les langues.

## Étape 4 : enregistrer

1. Cliquez sur **Enregistrer**, sous le bloc. La page se recharge sur les réglages.

**Annuler** ne fait que recharger la page, sans rien enregistrer.

## Ce que le client voit

Après avoir choisi le chèque, le client arrive sur la page de confirmation de sa commande. La boutique y affiche, dans cet ordre :

- la phrase « Merci de libeller votre chèque à l'ordre de » suivie de votre ordre du chèque, puis « et de l'expédier à l'adresse suivante : » ;
- l'adresse de la boutique : nom, rue, code postal et ville, pays. Ces lignes viennent de [Informations de la boutique](/getting-started/store-info/), et une ligne vide est omise ;
- le rappel « N'oubliez pas de signer votre chèque ! » ;
- vos instructions, si vous en avez saisi.

Ce bloc n'apparaît que pour une commande payée par chèque. Le thème est l'habillage de votre boutique. Avec Flexy, le thème livré par défaut, le bloc s'affiche tel que décrit ici. Un autre thème peut le formuler à sa façon.

Le chèque n'est proposé que si le total à payer est supérieur à 0. Voir [Comprendre le paiement des commandes à 0 euro](/payment-delivery/free-orders/).

## Quand le chèque arrive

La commande reste en attente de paiement tant que vous ne la passez pas à **Payée**. À la réception du chèque, changez son statut. Voir [Faire avancer une commande](/orders/process-order/). Quand la commande devient payée, le client reçoit un e-mail qui confirme le paiement de sa commande. Le journal de paiement de la commande enregistre alors une ligne (voir [Suivre les paiements d'une commande et capturer une autorisation](/orders/payment-journal/)).

## Le résultat

Les réglages sont enregistrés, et chaque client qui choisit le chèque voit à l'ordre de qui l'écrire, à quelle adresse l'envoyer et vos consignes.
