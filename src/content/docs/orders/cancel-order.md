---
title: Annuler une commande
description: Annuler une commande depuis sa fiche, savoir ce que l'annulation change et ce qu'elle ne fait pas.
sidebar:
  order: 42
thelia: '3.5.0'
verified: 2026-12-22
sources:
  - capture:orders/cancel-order
  - thelia/thelia:core/lib/Thelia/Domain/Order/UnpaidFollowup/UnpaidOrderFollowup.php:137
  - thelia/thelia:core/lib/Thelia/Domain/Order/UnpaidFollowup/UnpaidOrderPaymentLinkGenerator.php:47
  - thelia/thelia:core/lib/Thelia/Domain/Order/UnpaidFollowup/UnpaidFollowupSettings.php:31
  - thelia/thelia:core/lib/Thelia/Command/OrderUnpaidFollowupCommand.php:48
  - thelia/thelia:setup/insert.sql:166
  - thelia/thelia:UPDATE.md:132
  - thelia-templates/default-twig:order/detail.html.twig:109
  - thelia-templates/default-twig:order/detail.html.twig:807
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:342
  - thelia-templates/default-twig:src/Service/Order/OrderStatusChangeContextBuilder.php:90
  - thelia-templates/default-twig:src/Service/Order/OrderStatusChangeContextBuilder.php:100
  - thelia-templates/default-twig:src/Service/Order/OrderHistoryNotePolicy.php:40
  - thelia-templates/default-twig:src/Service/Order/OrderHistoryContextBuilder.php:82
  - thelia/thelia:core/lib/Thelia/Action/Order.php:573
  - thelia/thelia:core/lib/Thelia/Module/AbstractPaymentModule.php:161
  - thelia-modules/Cheque:Cheque.php:86
  - thelia-templates/default-twig:src/Service/Order/OrderListRowPresenter.php:482
  - thelia/thelia:setup/insert.sql:2226
  - thelia/thelia:setup/insert.sql:2315
  - thelia/thelia:core/lib/Thelia/Domain/Order/EventListener/RecordOrderHistoryListener.php:85
  - thelia/thelia:core/lib/Thelia/Domain/Payment/EventListener/VoidAuthorizationOnCancelListener.php:66
---

Annuler une commande, c'est la ranger dans le statut **Annulée** : elle n'est plus à traiter. Vous le faites par exemple quand un client change d'avis avant l'envoi, ou quand un paiement n'arrive jamais.

**Avant de commencer :** ouvrez la commande concernée (voir [Lire le détail d'une commande](/orders/read-order/)). L'annulation ne rembourse pas : si le client a déjà payé, voyez [Rembourser le paiement d'une commande](/orders/refund-order-payment/).

## Étape 1 : cliquer sur Annuler la commande

1. Dans le menu, cliquez sur **Commandes**.
2. Cliquez sur la commande à annuler, par exemple ORD000000000003.
3. En haut de la page, cliquez sur le bouton rouge **Annuler la commande**.

![Bouton Annuler la commande en haut de la fiche](../../../assets/captures/fr/orders/cancel-order/button.png)

Le bouton n'apparaît pas toujours. Il manque notamment dans ces cas :

- la commande est déjà **Annulée** ;
- les passages de statut réglés pour votre boutique n'autorisent pas d'aller de son statut actuel vers **Annulée** (voir [Faire avancer une commande](/orders/process-order/)) ;
- le paiement est autorisé mais pas encore encaissé (le montant est seulement réservé sur le moyen de paiement du client) et votre profil n'a pas le droit d'encaisser ce paiement, appelé « capture du paiement ».

Depuis la liste des commandes, le menu **Autres actions** de chaque ligne propose aussi **Annuler la commande** (voir [Suivre ses commandes](/orders/list-orders/)).

## Étape 2 : confirmer

Une fenêtre s'ouvre et rappelle la référence de la commande.

![Fenêtre de confirmation de l'annulation](../../../assets/captures/fr/orders/cancel-order/modal.png)

1. Vérifiez la référence de la commande.
2. Cliquez sur **Annuler cette commande**.

Pour renoncer, cliquez sur **Fermer** : rien n'est modifié.

## Ce que change l'annulation

- **Statut :** la commande passe à **Annulée**. C'est le même changement que choisir **Annulée** dans la liste **Statut des commandes**, avec le bouton **Mettre à jour**.
- **Historique :** le changement de statut est inscrit dans le bloc **Historique** de la commande.
- **Stock :** si la commande était payée, ses produits sont remis en stock (voir la ligne **Stock** de [Faire avancer une commande](/orders/process-order/)). Une commande non payée est aussi remise en stock quand son moyen de paiement retire le stock dès la commande ; ce n'est pas le cas du paiement par chèque.
- **Paiement réservé :** si le paiement était seulement autorisé chez le prestataire, le montant réservé est libéré, quand le module de paiement sait le faire.
- **Notes :** les notes déjà écrites sur la commande ne peuvent plus être modifiées. Vous pouvez en ajouter de nouvelles (voir [Ajouter une note à une commande](/orders/add-order-note/)).

L'annulation ne rembourse pas le client. Aucun e-mail d'annulation n'est livré avec Thelia : prévenez le client vous-même.

## Laisser la boutique relancer et annuler

La boutique peut relancer le client d'une commande impayée, puis l'annuler si vous le voulez. L'annulation remet le stock en vente, comme à la main. Rien ne part tant que le calendrier des étapes est vide.

Le rappel arrive par e-mail. Son lien mène le client au paiement de sa commande quand le thème de la boutique le permet, sinon à son compte.

Le calendrier se compte en heures depuis la commande. Il se règle dans le paramètre `unpaid_order_followup_schedule` (voir [Modifier un paramètre de configuration](/settings/system-variables/)). Demandez à votre développeur de le remplir et de planifier la tâche qui envoie les rappels.

Avant de l'activer, faites exclure les paiements qui arrivent plus tard, comme le chèque ou le virement. Faites aussi un essai à blanc : les anciennes commandes impayées reçoivent tout de suite leur dernière étape, annulation comprise.

## Annuler par erreur

Si les passages de statut réglés pour votre boutique permettent de quitter **Annulée**, vous pouvez remettre la commande dans un autre statut avec la liste **Statut des commandes** (voir [Faire avancer une commande](/orders/process-order/)). Ses produits sont alors retirés du stock de nouveau si le statut choisi est un statut payé.

## Le résultat

La commande affiche le badge **Annulée** et le bouton **Annuler la commande** a disparu.

![Commande annulée](../../../assets/captures/fr/orders/cancel-order/cancelled.png)
