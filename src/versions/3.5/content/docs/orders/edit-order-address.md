---
title: Corriger l'adresse d'une commande
description: Modifier l'adresse de livraison ou de facturation d'une commande quand le client s'est trompé en la saisissant.
sidebar:
  order: 44
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/edit-order-address
  - thelia-templates/default-twig:order/detail.html.twig:126
  - thelia-templates/default-twig:order/detail.html.twig:453
  - thelia-templates/default-twig:order/detail.html.twig:797
  - thelia-templates/default-twig:order/_address_card.html.twig:4
  - thelia-templates/default-twig:order/_address_modal.html.twig:15
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:729
  - thelia-templates/default-twig:assets/controllers/bo-order-address-modal_controller.js:105
  - thelia-templates/default-twig:src/Form/Order/OrderAddressType.php:35
  - thelia-templates/default-twig:src/Form/LegalIdentifierFieldsTrait.php:75
  - thelia/thelia:core/lib/Thelia/Domain/Legal/CompanyIdentifierRules.php:60
  - thelia/thelia:core/lib/Thelia/Action/Order.php:884
  - thelia/thelia:core/lib/Thelia/Domain/Order/EventListener/RecordOrderHistoryListener.php:199
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderHistoryRecorder.php:250
  - thelia-templates/default-twig:src/Service/Order/OrderHistoryEntryPresenter.php:276
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1152
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2402
---

Une commande garde sa propre copie de l'adresse de livraison et de l'adresse de facturation saisies par le client. Vous pouvez corriger cette copie, par exemple quand un numéro de rue est oublié, avant d'expédier le colis.

**Avant de commencer :** ouvrez la commande concernée (voir [Lire le détail d'une commande](/orders/read-order/)). Corrigez de préférence avant l'expédition (voir [Expédier une commande et saisir le suivi du colis](/orders/ship-order/)).

## Étape 1 : ouvrir l'adresse à corriger

1. Sur la fiche de la commande, cliquez sur l'onglet **Facturation et livraison**.
2. Repérez la carte **Adresse de facturation** ou **Adresse de livraison**.
3. Cliquez sur **Modifier**, en haut à droite de la carte.

![Carte Adresse de livraison avec son bouton Modifier](../../../assets/captures/fr/orders/edit-order-address/cards.png)

La facturation est l'adresse qui figure sur la facture. La livraison est celle où le colis est envoyé.

## Étape 2 : corriger les champs

La fenêtre **Modifier l'adresse de commande** s'ouvre. Les champs sont déjà remplis avec l'adresse actuelle, donc ne changez que ce qui est faux.

![Formulaire de correction de l'adresse](../../../assets/captures/fr/orders/edit-order-address/form.png)

1. Dans **Adresse**, corrigez le numéro et la rue, par exemple `19 place Kléber` au lieu de `9 place Kléber`.
2. Dans **Complément d'adresse** et **Complément d'adresse (suite)**, ajoutez une précision si besoin : bâtiment, étage, code d'entrée.
3. Dans **Code postal** et **Ville**, corrigez si besoin, par exemple `67000` et `Strasbourg`.
4. Dans **Pays**, choisissez le bon pays. **État/région** disparaît pour un pays sans région.
5. Dans **Téléphone** et **Numéro de portable**, ajoutez un numéro que le transporteur peut appeler.

Ces champs sont obligatoires : **Prénom**, **Nom**, **Adresse**, **Code postal**, **Ville** et **Pays**. Le navigateur refuse l'envoi si l'un d'eux est vide.

Les champs **Société**, **Numéro d'immatriculation de l'entreprise** et **Numéro de TVA** servent aux achats faits par une entreprise. Les deux numéros sont facultatifs. Quand **Société** est remplie, le format des numéros saisis est contrôlé. Pour une adresse en France, le numéro d'immatriculation est le SIRET, qui compte 14 chiffres. Si la commande a été exonérée de TVA, ces trois champs ne sont pas modifiés par l'enregistrement.

## Étape 3 : valider

1. Cliquez sur **Valider les modifications**, en bas de la fenêtre.

![Bouton Valider les modifications](../../../assets/captures/fr/orders/edit-order-address/confirm.png)

La fiche se recharge sur l'onglet **Produits commandés**. L'adresse corrigée se lit dans l'onglet **Facturation et livraison**. Si l'enregistrement échoue, un message rouge indique : **L'adresse n'a pas pu être enregistrée. Consultez le journal système pour le détail.** Dans ce cas, demandez à la personne qui administre la boutique de lire ce journal.

**Annuler**, à gauche du bouton, ferme la fenêtre sans rien enregistrer.

## Ce que cette correction ne change pas

- L'adresse n'est corrigée que sur la commande. Les adresses enregistrées dans le compte du client ne sont pas modifiées.
- Les frais de port ne sont pas recalculés. Si le nouveau pays change le tarif, c'est à vous de voir comment régulariser avec le client. Tant que la commande est encore modifiable, vous pouvez [changer le montant du port](/orders/edit-order-lines/).

## Retrouver la correction dans l'historique

Chaque correction qui change au moins un champ ajoute une ligne au bloc **Historique**, plus bas sur la page. Cette ligne indique **Adresse de livraison modifiée** ou **Adresse de facturation modifiée**, avec l'identifiant de la personne qui l'a faite et la date. Valider sans rien changer n'ajoute rien.

![Ligne d'historique après la correction](../../../assets/captures/fr/orders/edit-order-address/history.png)

L'historique ne garde pas l'ancienne adresse. Pour la conserver, notez-la avant de corriger (voir [Ajouter une note à une commande](/orders/add-order-note/)).

## Le résultat

La carte affiche l'adresse corrigée et l'historique contient la ligne de la correction.
