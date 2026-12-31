---
title: Gérer les pays livrés
description: Comprendre la liste des pays, ce que change un pays en ligne, le pays par défaut et le lien avec les zones de livraison.
sidebar:
  order: 80
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Service/DeliveryModuleEligibilityChecker.php:89
  - thelia-modules/VirtualProductDelivery:VirtualProductDelivery.php:43
  - capture:settings/countries
  - thelia-templates/default-twig:configuration/index.html.twig:59
  - thelia-templates/default-twig:configuration/country/list.html.twig
  - thelia-templates/default-twig:configuration/country/edit.html.twig
  - thelia-templates/default-twig:src/Controller/Configuration/CountryController.php:70
  - thelia-templates/default-twig:src/Controller/Configuration/CountryController.php:96
  - thelia-templates/default-twig:src/Controller/Configuration/CountryController.php:136
  - thelia-templates/default-twig:src/Form/Configuration/CountryType.php:61
  - thelia/thelia:core/lib/Thelia/Action/Country.php:97
  - thelia/thelia:core/lib/Thelia/Model/Country.php:105
  - thelia/thelia:core/lib/Thelia/Domain/Localization/Service/CountryService.php:32
  - thelia/thelia:core/lib/Thelia/Domain/Taxation/TaxEngine/TaxEngine.php:71
  - thelia/thelia:core/lib/Thelia/Form/AddressCreateForm.php:196
  - thelia/thelia:core/lib/Thelia/Form/AddressCountryValidationTrait.php:33
  - thelia-templates/flexy:src/Form/GuestCheckoutForm.php:273
  - thelia-templates/default-twig:src/Controller/Configuration/CountryController.php:200
---

Cette page liste les pays connus de la boutique. Vous y décidez lesquels sont proposés aux clients, par exemple pour une adresse de livraison, et quel pays sert de pays par défaut.

**Avant de commencer :** il vous faut un compte administrateur. Vous pouvez suivre tout le tutoriel sans rien enregistrer.

## Étape 1 : ouvrir la liste des pays

1. Dans le menu à gauche, cliquez sur **Configuration**.
2. Dans le groupe **Livraison**, cliquez sur **Pays**.

![Liste des pays](../../../assets/captures/fr/settings/countries/list.png)

La liste donne le **Pays**, ses codes **ISO-2**, **ISO-3** et **Numérique** (les codes officiels du pays), sa **Zone de livraison** et deux réglages, **En ligne** et **Défaut**. Si le tableau est plus large que votre écran, faites-le défiler vers la droite pour voir ces deux colonnes, par exemple avec la molette de la souris en tenant la touche Maj.

Une bannière jaune apparaît s'il existe des pays en ligne sans zone de livraison : « pays visibles ne sont rattachés à aucune zone de livraison et ne peuvent pas être livrés ».

## Étape 2 : comprendre ce que veut dire « En ligne »

**En ligne** correspond à la case **Ce pays est en ligne** de la fiche du pays. Un pays en ligne apparaît dans la liste des pays que le client choisit quand il saisit une adresse dans son compte ou pendant une commande sans compte. Un pays hors ligne n'y apparaît pas, donc le client ne peut pas le choisir.

Mettre un pays en ligne ne suffit pas pour le livrer. Comme le dit la bannière jaune, il faut aussi le rattacher à une zone de livraison (voir [Créer une zone de livraison](/payment-delivery/create-shipping-zone/)). Seule une commande qui ne contient que des produits virtuels, comme un fichier à télécharger, n'a pas besoin de zone.

## Étape 3 : ouvrir la fiche d'un pays

1. Sur la ligne du pays, par exemple **France métropolitaine**, cliquez sur le bouton en forme de crayon.
2. Lisez les réglages de la rubrique **Options**.

![Fiche d'un pays](../../../assets/captures/fr/settings/countries/edit.png)

- **Ce pays est en ligne** : voir l'étape 2.
- **Gère les états/régions** : le pays a des États ou des provinces à choisir dans l'adresse.
- **Ce pays utilise un code postal** : le code postal saisi dans l'adresse est contrôlé selon le **Format du code postal** (N pour un chiffre, L pour une lettre, par exemple NNNNN pour cinq chiffres).

Cliquez sur **Annuler** pour quitter sans rien changer.

## Étape 4 : comprendre le pays par défaut

La colonne **Défaut** désigne le pays par défaut, et un seul pays l'est à la fois. Il sert de référence quand la boutique ne sait pas encore où se trouve le client, par exemple pour calculer les taxes d'un visiteur sans compte (voir [Régler la TVA](/settings/tax-rules/)).

Cliquer sur le bouton rond d'un autre pays en fait le nouveau pays par défaut.

## Le résultat

Vous savez lire la liste des pays, ce que signifie **En ligne** et où se règle le pays par défaut. Si un pays en ligne est signalé sans zone, rattachez-le à une zone de livraison.
