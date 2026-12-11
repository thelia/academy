---
title: Proposer l'emballage cadeau
description: Créer un emballage cadeau, fixer son prix et l'activer pour que le client puisse l'ajouter à sa commande.
sidebar:
  order: 110
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:payment-delivery/gift-wrapping
  - thelia-templates/default-twig:configuration/index.html.twig:76
  - thelia-templates/default-twig:configuration/gift-wrapping/list.html.twig
  - thelia-templates/default-twig:configuration/gift-wrapping/list.html.twig:30
  - thelia-templates/default-twig:configuration/gift-wrapping/edit.html.twig
  - thelia-templates/default-twig:configuration/gift-wrapping/edit.html.twig:26
  - thelia-templates/default-twig:src/Form/Configuration/GiftWrappingType.php:45
  - thelia-templates/default-twig:src/Form/Configuration/GiftWrappingType.php:65
  - thelia-templates/default-twig:src/Controller/Configuration/GiftWrappingController.php:86
  - thelia-templates/default-twig:src/Controller/Configuration/GiftWrappingController.php:154
  - thelia-templates/default-twig:src/Controller/Configuration/GiftWrappingController.php:170
  - thelia-templates/default-twig:src/Controller/Configuration/GiftWrappingController.php:186
  - thelia-templates/default-twig:order/detail.html.twig:587
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/GiftWrappingProvider.php:56
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/GiftWrappingProvider.php:75
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/GiftWrappingProvider.php:162
  - thelia/thelia:core/lib/Thelia/Model/GiftWrapping.php:44
  - thelia/thelia:core/lib/Thelia/Model/GiftWrapping.php:55
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/GiftWrappingLineFactory.php:128
  - thelia/thelia:core/lib/Thelia/Core/Template/Loop/OrderProduct.php:84
  - thelia-templates/pdf:invoice.html.twig:245
  - thelia-templates/email:order_confirmation.html.twig:72
  - thelia-templates/flexy:components/Organisms/GiftWrapping/Base.html.twig
  - thelia-templates/flexy:components/Organisms/Payment/Base.html.twig:131
---

Un emballage cadeau est un service que le client ajoute à sa commande pour qu'elle arrive emballée, par exemple « Papier kraft et ruban ». Vous le proposez gratuitement ou avec un prix, et le client peut y joindre un petit message pour la personne qui recevra le colis.

**Avant de commencer :** il vous faut un compte administrateur qui a accès à la configuration. Tant qu'aucun emballage n'est actif, le parcours d'achat reste celui d'avant : rien ne s'affiche chez le client.

## Étape 1 : ouvrir la liste des emballages

1. Dans le menu à gauche, cliquez sur **Configuration**.
2. Dans la section **Tunnel de commande**, cliquez sur **Emballages cadeaux**. Le tunnel de commande est le parcours d'achat du client, du panier au paiement.

![Page Configuration, carte Emballages cadeaux](../../../assets/captures/fr/payment-delivery/gift-wrapping/menu.png)

La page **Gestion des emballages cadeaux** liste vos emballages avec leur prix hors taxes, leur règle de taxe, leur état (**Actif**) et leur **Position**.

![Liste des emballages cadeaux](../../../assets/captures/fr/payment-delivery/gift-wrapping/list.png)

## Étape 2 : créer un emballage

1. Cliquez sur **Ajouter un emballage cadeau**.
2. Dans **Code**, écrivez un identifiant court, sans espace. Exemple : `coffret-bois`. Il apparaît comme référence sur la facture et dans l'e-mail de confirmation de commande, et il ne pourra plus être changé ensuite.
3. Dans **Titre**, écrivez le nom que verra le client. Exemple : `Coffret en bois`.
4. Dans **Description**, écrivez une phrase affichée sous le titre. Exemple : `Coffret en bois gravé, fermeture par ficelle.` Ce champ est facultatif.
5. Dans **Prix (hors taxes)**, indiquez le prix sans la taxe. Exemple : `6.50`. Écrivez `0` pour offrir l'emballage.
6. Dans **Règle de taxe**, choisissez la règle qui donne la taxe à ajouter au prix, par exemple **Règle de taxes par défaut**.
7. Laissez cochée **Cet emballage cadeau est proposé dans le tunnel** pour le proposer tout de suite. Décochez-la pour le préparer sans le montrer.
8. Cliquez sur **Créer**.

![Formulaire de création d'un emballage cadeau](../../../assets/captures/fr/payment-delivery/gift-wrapping/create.png)

Les champs **Code**, **Titre**, **Prix (hors taxes)** et **Règle de taxe** sont obligatoires. Le prix ne peut pas être négatif.

Le titre et la description sont enregistrés dans la langue du back-office que vous utilisez à ce moment. Pour les écrire dans une autre langue, ouvrez l'emballage (étape 3) et changez la langue avec le bouton de langue (**FR**) sous le titre de la page.

## Étape 3 : modifier un emballage

1. Dans la colonne **Actions**, cliquez sur le crayon de la ligne.
2. Modifiez le **Titre**, la **Description**, le **Prix (hors taxes)**, la **Règle de taxe** ou la case d'activation.
3. Cliquez sur **Enregistrer**.

![Modification d'un emballage cadeau](../../../assets/captures/fr/payment-delivery/gift-wrapping/edit.png)

Le champ **Code** est grisé : on ne le change plus. Il est marqué « (facultatif) » sur cet écran, mais vous n'avez rien à y faire. Le prix s'affiche avec six chiffres après la virgule, par exemple `3,900000` pour 3,90. Renommer un emballage ne change pas le libellé des commandes déjà passées.

## Étape 4 : activer, ordonner, supprimer

Depuis la liste :

1. Pour retirer un emballage de la boutique sans le perdre, cliquez sur le bouton de la colonne **Actif**. Cliquez une seconde fois pour le proposer de nouveau.
2. Pour changer l'ordre d'affichage chez le client, faites glisser une ligne avec les points à gauche. Le nouvel ordre est enregistré.
3. Pour supprimer un emballage, cliquez sur la corbeille de sa ligne, puis confirmez. Les commandes qui le portent déjà gardent leur ligne.

## Le résultat

L'emballage apparaît chez le client à l'étape de paiement, sous le titre **Emballer en cadeau**. Il choisit entre **Pas d'emballage cadeau** et vos emballages actifs, dans l'ordre de la colonne **Position**. Chaque choix affiche son prix suivi de la mention de taxe, ou **Offert** s'il est à 0. Une fois un emballage choisi, un champ **Message pour le destinataire** apparaît, limité à 500 caractères.

Sur la fiche d'une commande, dans le back-office, un bloc **Cadeau** indique l'emballage choisi et le message.
