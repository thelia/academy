---
title: Activer un moyen de paiement
description: Choisir parmi les modules de paiement installés ceux que vos clients pourront utiliser pour régler une commande.
sidebar:
  order: 10
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/enable-payment
  - thelia-templates/default-twig:module/list.html.twig:28
  - thelia-templates/default-twig:module/list.html.twig:90
  - thelia-templates/default-twig:module/list.html.twig:109
  - thelia-templates/default-twig:module/list.html.twig:113
  - thelia-templates/default-twig:module/list.html.twig:192
  - thelia-templates/default-twig:src/Controller/Module/ModuleController.php:73
  - thelia-templates/default-twig:src/Controller/Module/ModuleController.php:82
  - thelia-modules/FreeOrder:Config/module.xml:11
  - thelia-templates/default-twig:src/Controller/Module/ModuleController.php:184
  - thelia-templates/default-twig:src/Service/Module/ModuleListPresenter.php:135
  - thelia-templates/default-twig:src/Service/Module/ModuleListPresenter.php:165
  - thelia-templates/default-twig:src/Service/Module/ModuleListPresenter.php:179
  - thelia-templates/default-twig:module/list.html.twig:198
  - thelia-templates/default-twig:assets/controllers/bo-modules-list_controller.js:51
  - thelia/thelia:core/lib/Thelia/Domain/Module/Payment/PaymentModuleService.php:52
  - thelia-templates/flexy:components/Organisms/Payment/Base.php:171
  - thelia-modules/Cheque:Cheque.php:41
  - thelia-modules/FreeOrder:FreeOrder.php:27
  - thelia-modules/FreeOrder:FreeOrder.php:33
  - thelia-modules/FreeOrder:FreeOrder.php:35
  - thelia-modules/PayzenEmbedded:PayzenEmbedded.php:368
  - thelia-modules/PayzenEmbedded:PayzenEmbedded.php:372
  - thelia-modules/PayzenEmbedded:PayzenEmbedded.php:410
  - thelia-modules/PayzenEmbedded:templates/backOffice/default-twig/payzen-embedded/module-configuration.html.twig:63
  - thelia-modules/PayzenEmbedded:templates/backOffice/default-twig/payzen-embedded/module-configuration.html.twig:73
  - thelia-modules/PayzenEmbedded:Hook/BackHookManager.php:77
  - thelia-modules/PayzenEmbedded:I18n/backOffice/default/fr_FR.php:46
  - thelia/thelia-skeleton:composer.json
  - thelia-modules/StripePayment:Config/module.xml:26
  - thelia-modules/PayPal:Config/module.xml:28
  - thelia-modules/WireTransfer:WireTransfer.php:86
---

Un moyen de paiement est la façon dont vos clients règlent leur commande, par exemple le chèque ou la carte bancaire. Dans Thelia, chaque moyen de paiement est un module, donc il suffit d'activer ceux que vous voulez proposer.

**Avant de commencer :** il vous faut un accès au back-office (voir [Découvrir le back-office](/getting-started/back-office-tour/)) et les modules de paiement installés sur la boutique. Le module de carte bancaire **PayZen** (PayzenEmbedded), montré dans les captures, n'est pas livré avec une installation standard, donc il faut l'installer pour retrouver son écran.

## Étape 1 : ouvrir la liste des modules

1. Dans le menu de gauche, cliquez sur **Modules**.
2. Dans le sous-menu, cliquez sur **Modules**.

La page **Gestion des modules** liste tous les modules de la boutique. Sous le titre, une ligne donne le total, par exemple « 16 modules · 15 actifs · 1 inactif ».

![Liste des modules de la boutique](../../../assets/captures/fr/payment-delivery/enable-payment/modules-list.png)

## Étape 2 : afficher les moyens de paiement

Un module peut aussi servir à livrer ou à ajouter une fonction à la boutique. Pour ne voir que les moyens de paiement :

1. Cliquez sur **Paiement**, dans la rangée de boutons à gauche sous le champ de recherche.
2. Regardez la rangée de boutons à droite : **Actif** est sélectionné d'office. Les modules désactivés sont donc cachés. Cliquez sur **Tous** ou sur **Inactif** pour les voir.

![Les moyens de paiement actifs de la boutique](../../../assets/captures/fr/payment-delivery/enable-payment/payment-filter.png)

Sur la capture, deux moyens de paiement sont actifs : **Cheque** et **PayzenEmbedded**. **FreeOrder** n'y figure pas, car il a été désactivé pour l'exemple, alors qu'il est actif dans la boutique de démonstration. Avec **Inactif**, il apparaît, interrupteur gris :

![FreeOrder, moyen de paiement désactivé, dans le filtre Inactif](../../../assets/captures/fr/payment-delivery/enable-payment/payment-inactive.png)

La boutique des captures contient trois moyens de paiement :

- **Cheque** : le client paie par chèque. Ce moyen est proposé quand le total de la commande est supérieur à 0.
- **FreeOrder** : « Vous n'avez rien à payer pour cette commande » (la liste affiche les titres des modules dans la langue du back-office). Il est proposé quand le total de la commande est exactement 0, par exemple après un code promo qui couvre tout. Il marque alors la commande comme payée, sans que le client ait à payer quoi que ce soit.
- **PayzenEmbedded** : paiement par carte bancaire, avec le prestataire de paiement PayZen. Il demande un compte chez ce prestataire. Il n'est proposé qu'une fois réglé (voir l'étape 4), et quand le total de la commande est compris entre les montants minimum et maximum réglés. Tant qu'il n'est pas en mode production, seuls les visiteurs dont l'adresse IP est autorisée dans ses réglages le voient.

Votre boutique peut contenir d'autres modules. Une installation standard n'a pas **PayzenEmbedded**, mais elle apporte **WireTransfer**, le virement bancaire. Il est activé, et proposé au client seulement quand le nom, l'IBAN et le BIC sont saisis et que le total est supérieur à 0. Elle apporte aussi **PayPal** et **StripePayment**, désactivés tant que vous ne les activez pas.

Leurs réglages sont détaillés pour [la carte avec Stripe](/payment-delivery/stripe-payment/), [PayPal](/payment-delivery/paypal-payment/) et [le virement bancaire](/payment-delivery/bank-transfer/).

## Étape 3 : activer ou désactiver un module

Chaque ligne a un interrupteur. Quand il est vert et allumé, comme sur la capture, le module est actif. Un interrupteur gris et éteint, comme celui de **FreeOrder** ci-dessus, signale un module désactivé.

1. Repérez la ligne du moyen de paiement, par exemple **Cheque**.
2. Cliquez sur l'interrupteur à droite de la ligne.

![L'interrupteur d'activation d'un moyen de paiement](../../../assets/captures/fr/payment-delivery/enable-payment/toggle.png)

La page se recharge et affiche de nouveau tous les modules actifs. Un module que vous venez de désactiver n'y figure donc plus. Cliquez sur **Inactif** pour le retrouver.

Un module activé est proposé à vos clients au moment de payer, tant que sa condition est remplie (voir les trois modules ci-dessus). Pour le retirer, cliquez de nouveau sur l'interrupteur.

Certains clients peuvent n'avoir droit qu'à une partie des moyens de paiement, à cause de leur [groupe de clients](/customers/customer-groups/) ou de leurs [conditions commerciales](/customers/set-up-pay-on-account/).

Un module qui n'a pas d'interrupteur modifiable est obligatoire et ne peut pas être désactivé.

## Étape 4 : régler un moyen de paiement

Une roue crantée apparaît à droite de l'interrupteur des modules actifs qui ont des réglages (ici **Cheque** et **PayzenEmbedded**). **FreeOrder** n'en a pas, car il n'y a rien à régler. Un module désactivé n'a pas de roue crantée non plus, donc activez-le d'abord.

1. Cliquez sur la roue crantée, ou sur le nom du module.
2. Renseignez les champs de l'écran qui s'ouvre.

Pour la carte bancaire, l'écran **Configuration du module PayZen** s'ouvre. Il regroupe le formulaire de paiement, le moment de l'encaissement, les montants minimum et maximum de commande et les e-mails envoyés à l'acheteur.

![Écran de configuration du module PayZen](../../../assets/captures/fr/payment-delivery/enable-payment/payzen-config.png)

Le badge **Paiements de test**, en haut à droite, indique que le module n'est pas encore en mode production.

Le bloc **3. Connexion à PayZen** demande l'identifiant de votre boutique et vos clés. Ils sont fournis par PayZen quand vous souscrivez un contrat. Sans eux, l'écran affiche « Commencez par l'étape 3 : sans identifiant de boutique ni clés, PayZen refuse les paiements. »

## Le résultat

Le moyen de paiement apparaît dans la liste avec un interrupteur vert, et le compteur **actifs** en haut de page a augmenté d'une unité. Pensez ensuite à [activer un mode de livraison](/payment-delivery/enable-delivery/).
