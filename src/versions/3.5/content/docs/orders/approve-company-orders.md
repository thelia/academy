---
title: Faire valider une commande par un valideur avant le paiement
description: Comprendre quand la commande d'un acheteur professionnel attend une validation, la suivre dans le back-office, l'accepter ou la refuser, prolonger ou clôturer une demande, et voir ce que l'acheteur et le valideur trouvent dans leur compte.
sidebar:
  order: 140
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/approve-company-orders
  - thelia/thelia:CHANGELOG.md:50
  - thelia/thelia:CHANGELOG.md:53
  - thelia/thelia:CHANGELOG.md:54
  - thelia/thelia:CHANGELOG.md:55
  - thelia/thelia:CHANGELOG.md:56
  - thelia/thelia:docs/order-approval.md
  - thelia/thelia:setup/update/sql/3.5.0.sql:279
  - thelia/thelia:setup/insert.sql:151
  - thelia/thelia:setup/insert.sql:152
  - thelia/thelia:setup/insert.sql:153
  - thelia/thelia:core/lib/Thelia/Domain/OrderApproval/Service/OrderApprovalApprovers.php:59
  - thelia/thelia:core/lib/Thelia/Domain/OrderApproval/Service/OrderApprovalDecider.php:107
  - thelia/thelia:core/lib/Thelia/Domain/OrderApproval/Service/OrderApprovalDecider.php:142
  - thelia/thelia:core/lib/Thelia/Command/OrderApprovalProcessCommand.php:28
  - thelia-templates/default-twig:src/Controller/OrderApproval/OrderApprovalController.php:50
  - thelia-templates/default-twig:src/Controller/OrderApproval/OrderApprovalController.php:125
  - thelia-templates/default-twig:order-approval/list.html.twig:38
  - thelia-templates/default-twig:order-approval/view.html.twig:195
  - thelia-templates/default-twig:order-approval/view.html.twig:203
  - thelia-templates/default-twig:order-approval/view.html.twig:214
  - thelia-templates/default-twig:order-approval/view.html.twig:226
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:221
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:4592
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:4621
  - thelia-templates/default-twig:company/_infos.html.twig:45
  - thelia-templates/default-twig:company/_buyers.html.twig:53
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:4099
  - thelia-templates/flexy:src/Controller/OrderApprovalController.php:89
  - thelia-templates/flexy:src/Controller/OrderApprovalController.php:151
  - thelia-templates/flexy:src/AccountMenu/OrderApprovalAccountMenuItemProvider.php:38
  - thelia-templates/flexy:translations/messages.fr_FR.yaml
  - thelia-templates/email:order_approval_requested.html.twig
  - thelia-templates/email:order_approval_decided.html.twig
  - thelia-templates/email:order_approval_reminder.html.twig
  - thelia/thelia:core/lib/Thelia/Scheduler/TheliaSchedule.php
---

Quand la commande d'un acheteur professionnel dépasse une règle de sa société, il ne la paie pas tout de suite, car un valideur de la société doit d'abord l'accepter. La société garde ainsi la main sur les gros montants, par exemple une commande de 3000 pour un acheteur limité à 500 par commande.

Cette page décrit le parcours complet, côté boutique, côté valideur et côté acheteur.

**Avant de commencer :** la société existe avec ses acheteurs et leurs plafonds, voir [Gérer les comptes société de ses clients professionnels](/customers/manage-company-accounts/).

## Étape 1 : prévoir un valideur dans la société

Une demande de validation part vers les membres de la société dont le rôle donne la permission **Valider des commandes**. Le rôle fourni **Valideur** la donne. Le rôle **Administrateur de la société** et le rôle **Acheteur** ne la donnent pas.

1. Ouvrez la société, puis l'onglet **Acheteurs**.
2. Rattachez ou créez un acheteur avec le rôle **Valideur**.

Le rôle **Valideur** ne permet pas de passer commande, donc le valideur est une personne différente de l'acheteur. Un acheteur ne décide jamais de sa propre demande, sauf si le réglage `order_approval_self_approval` vaut 1. Il vaut 0 à l'installation.

Si la société n'a aucun valideur, l'acheteur voit « Aucun valideur n'est encore enregistré pour votre société : veuillez contacter la boutique ». La demande existe quand même et vous pouvez la décider à l'étape 4.

## Étape 2 : savoir ce qui déclenche une validation

La demande est créée au moment où l'acheteur paie, jamais quand il remplit son panier. Elle est créée dans ces cas :

- la commande dépasse le **Plafond par commande** de l'acheteur ;
- la commande fait dépasser son **Plafond par période** ;
- la commande dépasse le **Seuil de validation** de la société ;
- la case **Toujours faire valider** est cochée pour cet acheteur.

Le **Seuil de validation** se règle sur la fiche de la société, onglet **Détails**. Il porte sur le montant de la commande, taxes et livraison comprises, dans la devise par défaut. S'il est vide, il n'y a pas de seuil. À 0, toute commande d'un montant non nul attend une validation.

![Le champ Seuil de validation, sur l'onglet Détails de la société, entouré](../../../assets/captures/fr/orders/approve-company-orders/threshold.png)

La case **Toujours faire valider** se trouve dans l'onglet **Acheteurs**, sur la ligne de l'acheteur. Cochez-la, puis cliquez sur **Enregistrer** sur la même ligne. Chaque commande de cet acheteur attend alors un valideur, quel que soit son montant.

![La case Toujours faire valider sur la ligne de l'acheteur, entourée](../../../assets/captures/fr/orders/approve-company-orders/always-approve.png)

Une commande hors plafond attend une validation. Elle n'est refusée que si la société est suspendue, si elle n'a pas d'adresse de facturation ou si le rôle ne permet pas de commander. Un client sans société n'est jamais concerné.

## Étape 3 : voir ce que l'acheteur reçoit

Quand l'acheteur paie une commande hors règle, rien n'est débité et son panier est vidé. Il arrive sur la page **Votre commande attend une validation**, avec le récapitulatif figé, **Pourquoi votre commande doit être validée**, les **Valideurs prévenus** et un champ **Laisser un commentaire aux valideurs**.

La demande garde les lignes, les prix, les adresses, le transporteur, les frais de port, l'emballage cadeau et la remise du panier. Le stock n'est pas réservé pendant l'attente.

Les valideurs reçoivent un e-mail avec le détail et un lien vers la demande dans le compte client. On ne décide pas depuis l'e-mail.

## Étape 4 : suivre et décider dans le back-office

1. Dans le menu **Commandes**, ouvrez **Commandes à valider**. Le nombre de demandes en attente s'affiche à côté.
2. Filtrez par **État**, **Société** ou **Acheteur**, puis cliquez sur **Filtrer**. **Remise à zéro** efface les filtres.
3. Ouvrez une demande.

La page montre les **Lignes figées** avec le **Prix unitaire figé (HT)**, le **Prix unitaire actuel (HT)** et l'**Écart**, la disponibilité de chaque ligne, les adresses, le transporteur, le module de paiement, **Pourquoi elle attend**, le commentaire de l'acheteur et l'historique. Un écart de prix est affiché à titre d'information, car la commande se paiera au prix figé.

Sous **Agir sur cette demande**, pour une demande en attente :

1. Pour accepter, laissez si vous le voulez un commentaire, puis cliquez sur **Accepter à la place d'un valideur**.
2. Pour refuser, saisissez le **Motif du refus (affiché à l'acheteur)**, obligatoire, puis cliquez sur **Refuser à la place d'un valideur**.

Un produit supprimé ou masqué empêche l'acceptation, tout comme un produit en rupture de stock quand la boutique contrôle son stock. La page liste alors les lignes en cause. Une décision par un administrateur demande le droit de modifier les commandes. Elle est inscrite dans l'historique, au nom de la boutique, et dans le journal d'administration. Deux décisions au même moment donnent une seule décision.

## Étape 5 : décider depuis le compte d'un valideur

Un valideur connecté voit l'entrée **Validations** dans son compte. Elle liste les demandes de sa société, par page et par état.

1. Ouvrez une demande.
2. Vérifiez les lignes, les écarts de prix et la disponibilité.
3. Cliquez sur **Accepter la commande**, ou sur **Refuser la commande** après avoir saisi le motif, obligatoire.

## Étape 6 : payer après l'accord

L'acheteur reçoit un e-mail. Si la demande est acceptée, il contient un lien de paiement valable 72 heures. Si elle est refusée, il contient le motif.

1. L'acheteur ouvre le lien. S'il n'est pas connecté, il se connecte puis revient au lien.
2. Son panier est reconstitué aux prix figés, et il arrive à l'étape de paiement.
3. Il paie, ou clique sur **Payer ma commande** depuis sa demande.

La commande n'existe qu'à ce moment. Elle reprend les frais de port, l'emballage cadeau, les taxes et la remise figés, même si vos tarifs ont changé depuis. Seul l'acheteur connecté qui a fait la demande peut utiliser le lien, et un deuxième usage ne crée pas une deuxième commande. Tout lien invalide reçoit le même message : **Ce lien n'est plus valide.**

Si le paiement échoue ou si la commande est annulée, l'accord reste acquis et l'acheteur paie à nouveau sans repasser par le valideur.

Si l'acheteur change ses produits, la devise, le transporteur ou l'adresse de livraison avant de payer, son panier repasse aux prix du jour et la demande acceptée reste sans commande. La validation est redemandée si la commande dépasse encore une règle.

## Étape 7 : prolonger, clôturer, laisser expirer

Avec les réglages d'origine, une demande expire au bout de 7 jours et les valideurs sont relancés 24 heures avant. Une demande expirée ne peut plus être décidée.

1. Pour prolonger, ouvrez la demande, saisissez un nombre de jours dans **Prolonger le délai de (jours)** (90 au plus), puis cliquez sur **Prolonger**. Les valideurs sont relancés avant la nouvelle date.
2. Pour clore une demande qui n'a plus d'objet, saisissez le **Motif de la clôture (affiché à l'acheteur)**, puis cliquez sur **Clôturer cette demande**. L'acheteur en est informé. Cela marche aussi sur une demande acceptée dont la commande n'a pas été passée.

Une [tâche planifiée](/settings/scheduled-tasks/) passe toutes les heures pour faire expirer les demandes en retard et envoyer la relance quand elle est due. Demandez à votre développeur de vérifier qu'elle tourne. Un acheteur retiré de sa société voit ses demandes ouvertes clôturées.

## Le résultat

Chaque commande hors règle apparaît dans **Commandes à valider** avec son état et son historique. Une fois acceptée et payée, elle devient une commande ordinaire, aux prix que le valideur a vus. Les demandes en attente ou refusées ne comptent pas dans vos commandes ni dans vos statistiques.
