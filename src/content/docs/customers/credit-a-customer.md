---
title: Créditer ou débiter un client à la main
description: Ajouter ou retirer du crédit sur le compte d'un client avec un motif, lire son solde et son historique, et voir ce que le client en lit dans son compte.
sidebar:
  order: 50
  badge:
    text: Module
    variant: note
thelia: '3.5.0'
verified: 2026-12-02
sources:
  - thelia-modules/CreditAccount:templates/backOffice/default-twig/CreditAccount/customer-credit.html.twig:5
  - thelia-modules/CreditAccount:templates/backOffice/default-twig/CreditAccount/customer-credit.html.twig:13
  - thelia-modules/CreditAccount:templates/backOffice/default-twig/CreditAccount/customer-credit.html.twig:31
  - thelia-modules/CreditAccount:templates/backOffice/default-twig/CreditAccount/customer-credit.html.twig:34
  - thelia-modules/CreditAccount:Controller/Admin/CustomerCreditController.php:52
  - thelia-modules/CreditAccount:Controller/Admin/CustomerCreditController.php:81
  - thelia-modules/CreditAccount:Controller/Admin/CustomerCreditController.php:84
  - thelia-modules/CreditAccount:BackOffice/AdminGate.php:43
  - thelia-modules/CreditAccount:CreditAccount.php:60
  - thelia-modules/CreditAccount:Front/CreditHistory.php:61
  - thelia-modules/CreditAccount:EventListener/OrderStatusListener.php:113
---

Un geste commercial se matérialise en crédit : vous ajoutez une somme sur le compte du client, il la dépense sur sa prochaine commande. À l'inverse, vous pouvez retirer du crédit ajouté par erreur. Par exemple, 50 € de geste commercial après un retard de livraison.

**Avant de commencer :** le module **CreditAccount** doit être installé et activé (il n'est pas livré avec une installation standard). Lire le solde et l'historique d'un client demande le droit sur les clients. Écrire un mouvement demande un droit à part, `module.creditaccount.manual-credit`, que votre profil d'administrateur doit avoir : sans lui, le formulaire n'apparaît pas et le client n'est que lisible.

## Étape 1 : ouvrir la fiche du client

1. Dans le menu de gauche, ouvrez **Clients**, puis cliquez sur **Clients**.
2. Cliquez sur le client voulu, par exemple Yasmine Benali.
3. Descendez sous le bouton **Enregistrer** de la fiche.

Le bloc **Store credit** s'affiche, avec le solde en haut à droite, par exemple **Balance : 0.00 €**. Le badge est vert quand le solde est positif, gris à zéro et rouge en dessous.

<!-- capture: customer-credit-card (fiche client, bloc Store credit avec formulaire et journal vide) -->

Les libellés de ce bloc s'affichent en anglais dans la version 4.0.0 du module, même si le back-office est en français. Cette page garde les mots de l'écran.

## Étape 2 : écrire un mouvement

1. Sous **Write a movement**, choisissez **Credit the account** pour ajouter du crédit, ou **Debit the account** pour en retirer.
2. Dans **Montant**, saisissez la somme, par exemple 50.
3. Dans **Reason (required)**, saisissez le motif, par exemple « Geste commercial suite à un retard de livraison ». Le motif est obligatoire, de 255 caractères au plus.
4. Cliquez sur **Write the movement**.

Le message **The movement is written.** s'affiche. Un débit plus grand que le solde est refusé avec le solde en clair : le solde ne passe jamais sous zéro.

<!-- capture: customer-credit-form (formulaire rempli : crédit de 50 avec son motif, avant l'envoi) -->

## Étape 3 : lire le journal

Le solde est la somme des mouvements du **Journal** : un crédit et un débit sont des lignes, jamais une valeur écrite à part. Chaque ligne donne :

- la **Date** et le type de mouvement, dans **Movement** ;
- le **Montant**, en vert pour un crédit et en rouge pour un débit ;
- le motif (**Reason**) et l'auteur (**By**) : le compte qui a écrit le mouvement ;
- la commande liée (**Order**), cliquable, quand le mouvement vient d'une commande ;
- la date de fin (**Expires**) du crédit, si l'expiration est active.

Quand la cagnotte est alimentée par les achats, ou dépensée à l'étape de paiement, le journal le dit aussi : un gain sur une commande, le gain repris si la commande est annulée ou remboursée, le crédit utilisé, le crédit rendu. Au-delà de la première page, des numéros de page apparaissent sous le tableau.

<!-- capture: customer-credit-journal (journal avec le geste commercial, un gain sur commande et un crédit utilisé) -->

## Étape 4 : retrouver le mouvement chez le client

Le client voit son crédit dans son compte, en bas de la page **Mon profil**, sous **Mon compte de fidélité** : son **Solde**, puis son **Historique** avec la date, le type, le motif et le montant. Un mouvement que vous avez écrit s'appelle **Ajustement par la boutique** (« Adjustment by the shop »), avec votre motif. Les motifs sont lus par le client : écrivez-les pour lui.

## Le résultat

Le solde du client change tout de suite, et la ligne reste dans le journal avec son motif et votre compte. Le client peut dépenser son crédit à l'étape de paiement (voir [Configurer le crédit client](/customers/set-up-store-credit/)).
