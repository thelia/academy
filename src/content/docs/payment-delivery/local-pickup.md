---
title: Proposer le retrait sur place
description: Activer le retrait, le relier à vos zones, fixer son prix et les textes que lit le client.
sidebar:
  order: 55
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/local-pickup
  - thelia-modules/LocalPickup:LocalPickup.php:102
  - thelia-modules/LocalPickup:LocalPickup.php:159
  - thelia-modules/LocalPickup:EventListeners/APIListener.php:73
  - thelia/thelia:core/lib/Thelia/Domain/Order/EventListener/SendShippingEmailListener.php
  - thelia-modules/LocalPickup:Controller/ConfigurationController.php
  - thelia-modules/LocalPickup:Hook/HookManager.php
  - thelia-modules/LocalPickup:EventListeners/NotificationListener.php:89
  - thelia-modules/LocalPickup:EventListeners/UpdateDeliveryAddress.php:59
  - thelia-modules/LocalPickup:templates/backOffice/default-twig/LocalPickup/module_configuration.html.twig
  - thelia-templates/flexy:components/Organisms/Delivery/Base.html.twig
---

Le retrait sur place permet au client de venir chercher sa commande à votre boutique ou à votre atelier, sans payer de transporteur. Un artisan qui ouvre le samedi peut par exemple le proposer gratuitement.

**Avant de commencer :** l'adresse de la boutique est saisie dans [Informations de la boutique](/getting-started/store-info/) et vos [zones de livraison](/payment-delivery/create-shipping-zone/) existent.

## Étape 1 : activer le module

1. Dans le menu à gauche, cliquez sur **Modules**, puis sur **Modules**.
2. Au-dessus de la liste, cliquez sur **Livraison**.
3. À droite, cliquez sur **Tous**, car la liste ne montre au départ que les modules actifs.
4. Sur la ligne **LocalPickup**, activez le module s'il ne l'est pas, puis cliquez sur sa roue crantée.

![La roue crantée de la ligne LocalPickup](../../../assets/captures/fr/payment-delivery/local-pickup/module-gear.png)

## Étape 2 : fixer le prix et les textes

1. Saisissez le prix hors taxes dans **Prix HT**, ou `0` pour un retrait offert.
2. Dans la première zone de texte, indiquez le lieu et les horaires que le client lira en choisissant ce mode.
3. Dans la seconde, écrivez le texte de l'e-mail qui annonce que la commande est prête.
4. Cliquez sur **Enregistrer les modifications**.

![Le prix et les deux textes du retrait sur place](../../../assets/captures/fr/payment-delivery/local-pickup/config.png)

Si vous avez choisi une [TVA pour les frais de port](/payment-delivery/postage-tax/), elle s'ajoute à ce prix dans le total de la commande. Le choix de la livraison affiche pourtant le prix hors taxes.

Les textes s'enregistrent dans la langue du back-office. Pour l'anglais, [passez le back-office en anglais](/getting-started/switch-language/), saisissez le texte, puis enregistrez. Les zones de texte peuvent alors réafficher une autre langue, donc contrôlez le résultat dans la boutique.

## Étape 3 : relier les zones

À l'activation, le module est relié aux zones qui contiennent le pays de la boutique. Vérifiez la liste.

1. Ouvrez **Configuration**, puis la carte **Modes de livraison par zone** du groupe **Livraison**.
2. Sur la ligne **LocalPickup**, contrôlez les zones affichées.
3. Si besoin, cliquez sur le crayon de la ligne pour en ajouter ou en retirer.

![Les zones reliées au retrait sur place](../../../assets/captures/fr/payment-delivery/local-pickup/zones.png)

Le détail de ce réglage est dans [Activer un mode de livraison](/payment-delivery/enable-delivery/).

## Ce que le client voit

Au moment de la livraison, le client voit **Retrait sur place** avec votre texte, le prix ou la mention **Offert**, puis l'adresse de la boutique.

![Le retrait sur place au choix de la livraison](../../../assets/captures/fr/payment-delivery/local-pickup/delivery-step.png)

Une fois la commande passée, l'adresse de livraison inscrite dessus devient celle de la boutique, si sa rue et sa ville sont renseignées.

## Prévenir le client

Quand la commande est prête, passez-la au statut **Envoyée**, comme l'explique [Faire avancer une commande](/orders/process-order/). Le client reçoit alors un e-mail intitulé « Commande à récupérer en magasin », avec votre texte.

Il reçoit aussi l'e-mail d'expédition de la boutique, qui annonce un envoi. La case **Envoyer un e-mail au client quand sa commande est expédiée**, dans [Informations de la boutique](/getting-started/store-info/), arrête ce second e-mail pour tous les modes de livraison.

La case **Envoyer un sms au client lorsque le statut de la commande passe à Envoyé (la commande est disponible)** ajoute un SMS, mais il faut d'abord configurer un service d'envoi, avec l'aide de la personne qui gère votre site.

## Le résultat

Vos clients peuvent choisir le retrait, et ils savent où et quand venir.
