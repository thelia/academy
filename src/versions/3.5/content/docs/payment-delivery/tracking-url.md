---
title: Configurer le lien de suivi des colis
description: Indiquer l'adresse de la page de suivi de votre transporteur pour que vos clients suivent leur colis d'un clic.
sidebar:
  order: 70
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/tracking-url
  - thelia-templates/default-twig:configuration/index.html.twig:62
  - thelia-templates/default-twig:configuration/shipping-zone/edit.html.twig:54
  - thelia-templates/default-twig:configuration/shipping-zone/edit.html.twig:56
  - thelia-templates/default-twig:configuration/shipping-zone/edit.html.twig:59
  - thelia-templates/default-twig:configuration/shipping-zone/edit.html.twig:65
  - thelia-templates/default-twig:configuration/shipping-zone/edit.html.twig:67
  - thelia-templates/default-twig:src/Controller/Configuration/ShippingZoneController.php:135
  - thelia-templates/default-twig:src/Controller/Configuration/ShippingZoneController.php:157
  - thelia-templates/default-twig:src/Controller/Configuration/ShippingZoneController.php:159
  - thelia-templates/default-twig:src/Service/Configuration/DeliveryModuleTrackingUrl.php:64
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2588
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2590
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2591
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2592
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2593
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderTrackingUrlResolver.php:58
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderTrackingUrlResolver.php:121
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderTrackingUrlResolver.php:134
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderTrackingUrlResolver.php:143
  - thelia/thelia:core/lib/Thelia/Domain/Order/EventListener/SendShippingEmailListener.php:87
  - thelia-modules/CustomDelivery:Form/ConfigurationForm.php:85
  - thelia-modules/CustomDelivery:Form/ConfigurationForm.php:93
  - thelia-modules/CustomDelivery:Controller/BackController.php:214
  - thelia-modules/CustomDelivery:CHANGELOG.md:13
  - thelia-modules/CustomDelivery:CHANGELOG.md:16
  - thelia-templates/flexy:account-order.html.twig:56
  - thelia-templates/flexy:account-order.html.twig:59
  - thelia-templates/flexy:components/Organisms/DeliveryTracking/Base.html.twig:14
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:197
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:198
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:203
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderTrackingUrlResolver.php:105
  - thelia-templates/default-twig:order/_shipments_tab.html.twig:58
---

Le lien de suivi permet à votre client d'ouvrir la page de votre transporteur sur son colis, sans recopier le numéro. Pour que Thelia fabrique ce lien, vous lui donnez une fois l'adresse de la page de suivi du transporteur, avec un repère à la place du numéro.

**Avant de commencer :** il faut un mode de livraison activé (voir [Activer un mode de livraison et lui associer des zones](/payment-delivery/enable-delivery/)) et l'adresse de la page de suivi de votre transporteur. Le numéro de suivi de chaque colis se saisit à l'expédition : voir [Expédier une commande et saisir le suivi du colis](/orders/ship-order/).

## Comment fonctionne l'adresse de suivi

L'adresse que vous enregistrez est un modèle. À la place du numéro de colis, vous écrivez `%ID%`. Thelia remplace `%ID%` par le numéro saisi sur la commande.

Par exemple, avec le modèle `https://suivi.exemple.fr/?n=%ID%` et le numéro `6A12345678901`, le lien du client est `https://suivi.exemple.fr/?n=6A12345678901`.

Pour trouver ce modèle sur le site de votre transporteur, ouvrez la page de suivi d'un colis, regardez l'adresse dans la barre du navigateur, et remplacez le numéro de colis par `%ID%`.

## Étape 1 : ouvrir les modes de livraison par zone

1. Dans le menu à gauche, cliquez sur **Configuration**.
2. Dans le groupe **Livraison**, cliquez sur la carte **Modes de livraison par zone** (la carte est montrée dans [Activer un mode de livraison et lui associer des zones](/payment-delivery/enable-delivery/)).
3. Sur la ligne de votre mode de livraison, par exemple **CustomDelivery - Livraison Personnalisée**, cliquez sur l'icône en forme de crayon, colonne **Actions**.

![Le crayon de la ligne CustomDelivery dans la page Modes de livraison par zone](../../../assets/captures/fr/payment-delivery/tracking-url/carriers-list.png)

## Étape 2 : saisir l'adresse de suivi

La page s'ouvre sur **Configuration des zones de livraison du module** suivie du nom du module. À gauche, le bloc **Suivi des colis** contient le champ à remplir.

1. Dans **Adresse de suivi**, saisissez votre modèle, par exemple `https://suivi.exemple.fr/?n=%ID%`.
2. Cliquez sur **Enregistrer**.

![Le bloc Suivi des colis avec une adresse saisie](../../../assets/captures/fr/payment-delivery/tracking-url/tracking-card.png)

Sous le champ, Thelia rappelle : « %ID% est remplacé par le numéro de suivi de la commande. Laissez vide si le transporteur n'a pas de page de suivi. »

L'adresse est acceptée quand elle commence par `http://` ou `https://` et contient `%ID%` après le nom de domaine. Le nom de domaine est le nom du site, par exemple `suivi.exemple.fr`.

Sinon rien n'est enregistré et un message d'erreur reprend cette règle : « L'adresse de suivi doit commencer par http:// ou https:// et contenir %ID% après le nom de domaine. %ID% est remplacé par le numéro de suivi. » Quand l'adresse est bonne, la page affiche « L'adresse de suivi a été enregistrée. »

Pour retirer le lien, videz le champ et enregistrez.

Certains modules de livraison fabriquent eux-mêmes leur lien. Leur page affiche alors « Ce module construit lui-même le lien de suivi de ses colis. » à la place du champ, et vous n'avez rien à saisir.

## Autre endroit : la page du module CustomDelivery

Le module **CustomDelivery** a le même réglage sur sa propre page de configuration, sous le nom **URL de suivi**. Les deux champs modifient la même adresse, donc celle enregistrée à un endroit apparaît aussi à l'autre.

1. Dans le menu à gauche, cliquez sur **Modules**, puis sur **Modules**.
2. Au-dessus de la liste, cliquez sur **Livraison**.
3. Sur la ligne **CustomDelivery**, cliquez sur la roue crantée.
4. Dans **URL de suivi**, saisissez votre modèle.
5. Cliquez sur **Enregistrer**.

![Le champ URL de suivi sur la page du module CustomDelivery](../../../assets/captures/fr/payment-delivery/tracking-url/module-page.png)

Cette page enregistre aussi la méthode de calcul, la règle de taxe et la case sur l'e-mail d'expédition. Voir [Fixer ses tarifs de livraison par prix ou par poids](/payment-delivery/custom-delivery-rates/).

## Où le client retrouve le lien

Le lien se fabrique à partir du numéro de suivi de la commande. Sans numéro de suivi, ou sans adresse enregistrée pour ce mode de livraison, il n'y a pas de lien.

- Dans l'e-mail d'expédition, envoyé quand la commande passe à **Envoyée**. Si elle part en plusieurs colis, l'e-mail donne le numéro et le lien de chacun.
- Dans le compte du client, sur sa commande, bloc **Suivi de la livraison** : le numéro apparaît à côté de **N° de suivi** et le bouton **Suivre mon colis** ouvre la page du transporteur. Ces libellés sont ceux du thème Flexy.
- Dans le back-office, sur l'onglet **Expéditions** de la commande : le numéro du colis est cliquable.

## Le résultat

Chaque colis expédié avec un numéro de suivi sur ce mode de livraison donne un lien vers la page de votre transporteur, chez le client et chez vous.
