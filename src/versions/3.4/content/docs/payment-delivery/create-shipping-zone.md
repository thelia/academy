---
title: Créer une zone de livraison
description: Regrouper des pays en une zone, pour dire à quels endroits vos transporteurs livrent.
sidebar:
  order: 40
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:payment-delivery/create-shipping-zone
  - thelia-templates/default-twig:configuration/index.html.twig:36
  - thelia-templates/default-twig:configuration/area/list.html.twig:22
  - thelia-templates/default-twig:configuration/area/list.html.twig:52
  - thelia-templates/default-twig:configuration/area/edit.html.twig:40
  - thelia-templates/default-twig:configuration/area/edit.html.twig:60
  - thelia-templates/default-twig:configuration/area/edit.html.twig:67
  - thelia-templates/default-twig:translations/messages.fr_FR.php:1918
  - thelia-templates/default-twig:configuration/shipping-zone/list.html.twig:22
  - thelia-templates/default-twig:src/Controller/Configuration/AreaController.php:104
  - thelia-templates/default-twig:src/Controller/Configuration/AreaController.php:174
  - thelia-templates/default-twig:src/Controller/Configuration/AreaController.php:213
  - thelia-templates/default-twig:src/Controller/Configuration/AreaController.php:268
  - thelia-templates/default-twig:configuration/area/edit.html.twig:85
  - thelia-templates/default-twig:configuration/area/edit.html.twig:99
  - thelia-templates/default-twig:assets/controllers/bo-area-edit_controller.js:96
  - thelia-templates/default-twig:assets/controllers/bo-area-edit_controller.js:143
  - thelia-templates/default-twig:assets/controllers/bo-area-edit_controller.js:164
  - thelia/thelia:core/lib/Thelia/Model/CountryAreaQuery.php:28
  - thelia/thelia:core/lib/Thelia/Model/AreaDeliveryModuleQuery.php:48
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Service/DeliveryModuleEligibilityChecker.php:86
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ShippingFacade.php:243
---

Une zone de livraison est un groupe de pays, par exemple « France » ou « Europe ». Vous créez vos zones une fois, puis vous indiquez pour chaque mode de livraison les zones où il livre. Au moment de commander, le client ne voit que les modes de livraison dont une zone contient le pays de son adresse.

**Avant de commencer :** il vous faut un accès au back-office (voir [Découvrir le back-office](/getting-started/back-office-tour/)). La boutique de démonstration contient déjà des zones, que vous pouvez consulter sans rien modifier.

## Étape 1 : ouvrir les zones de livraison

1. Dans le menu de gauche, cliquez sur **Configuration**.
2. Dans la section **Livraison**, cliquez sur la carte **Zones de livraison**.

![La carte Zones de livraison dans la page Configuration](../../../assets/captures/fr/payment-delivery/create-shipping-zone/configuration-hub.png)

Ne la confondez pas avec la carte **Configuration du transport**, juste à côté : celle-ci sert à rattacher les zones aux modes de livraison (voir [Activer un mode de livraison](/payment-delivery/enable-delivery/)).

La page **Zones de livraison** liste les zones existantes, avec leurs pays et les modules de livraison qui y sont associés.

![Liste des zones de livraison](../../../assets/captures/fr/payment-delivery/create-shipping-zone/zones-list.png)

## Étape 2 : nommer la zone

1. Cliquez sur **Ajouter une nouvelle zone de livraison**.
2. Dans **Nom de la zone de livraison**, saisissez le nom de la zone, par exemple `Outre-mer`.
3. Cliquez sur **Créer cette zone de livraison**.

![Fenêtre de création d'une zone](../../../assets/captures/fr/payment-delivery/create-shipping-zone/create-modal.png)

La page de la zone s'ouvre. Elle ne contient encore aucun pays.

## Étape 3 : ajouter des pays

La page de la zone a deux colonnes. À gauche, les pays que vous pouvez ajouter. À droite, **Pays inclus dans cette zone**. La capture montre la zone **France** de la démonstration.

1. Dans le champ **filtre par pays**, tapez le nom du pays, par exemple `Belgique`. La liste se réduit.
2. Cliquez sur un pays. Pour en choisir plusieurs, maintenez la touche Ctrl (Cmd sur Mac) enfoncée en cliquant.
3. Cliquez sur **Ajouter les pays sélectionnés**.

![Le bloc d'ajout de pays](../../../assets/captures/fr/payment-delivery/create-shipping-zone/add-countries.png)

Quelques pays sont découpés en états, provinces ou départements : Argentine, Canada, États-Unis, France métropolitaine, Indonésie, Italie, Japon et Mexique. Leur nom, en gras, ne se clique pas. Cliquez juste en dessous sur **Tous les états** pour livrer le pays entier, ou sur un seul état pour ne livrer que cette partie du pays.

Le champ **filtre par pays** ne trouve pas ces pays par leur nom. Pour en ajouter un, videz le champ et faites défiler la liste, qui suit l'ordre alphabétique.

Pour sélectionner d'un coup les pays qui ne sont dans aucune zone, cliquez sur **Sélectionner les pays sans zone**, puis sur **Ajouter les pays sélectionnés**.

## Étape 4 : retirer un pays ou renommer la zone

Pour retirer des pays :

1. Dans la colonne de droite, cochez les pays à retirer. Les liens **Tous**, **Aucun** et **Inverser** cochent, décochent ou inversent toute la colonne.
2. Cliquez sur **Supprimer les pays sélectionnés**.

![Le bloc des pays inclus dans la zone](../../../assets/captures/fr/payment-delivery/create-shipping-zone/zone-edit.png)

Pour renommer la zone :

1. Modifiez le nom dans le champ en haut à gauche, par exemple `DOM-TOM`.
2. Cliquez sur **Mettre à jour**.

## Le résultat

Les pays de la zone apparaissent dans la colonne de droite de la page de la zone, et dans la colonne **Pays inclus** de la liste, qui en montre six au plus. Il reste à rattacher la zone à un mode de livraison : une zone sans mode de livraison est signalée par un avertissement dans **Configuration du transport**.
