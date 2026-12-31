---
title: Forcer un statut hors des transitions autorisées
description: Changer le statut d'une commande vers un statut que les transitions réglées ne permettent pas, et retrouver la trace de ce forçage.
sidebar:
  order: 145
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/force-status
  - thelia-templates/default-twig:order/detail.html.twig:38
  - thelia-templates/default-twig:order/detail.html.twig:54
  - thelia-templates/default-twig:order/detail.html.twig:126
  - thelia-templates/default-twig:order/detail.html.twig:376
  - thelia-templates/default-twig:order/detail.html.twig:385
  - thelia-templates/default-twig:order/detail.html.twig:388
  - thelia-templates/default-twig:order/detail.html.twig:409
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:356
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:368
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:372
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:384
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:396
  - thelia-templates/default-twig:src/Service/Order/OrderStatusChangeContextBuilder.php:70
  - thelia-templates/default-twig:src/Service/Order/OrderStatusChangeContextBuilder.php:77
  - thelia-templates/default-twig:src/Service/Order/OrderStatusChangeContextBuilder.php:82
  - thelia-templates/default-twig:src/Service/Order/OrderStatusChangeContextBuilder.php:128
  - thelia-templates/default-twig:src/Service/Order/OrderStatusChangeContextBuilder.php:108
  - thelia-templates/default-twig:src/Service/Order/ForcedStatusChangeLog.php:38
  - thelia-templates/default-twig:src/Repository/AdminLogRepository.php:34
  - thelia-templates/default-twig:configuration/profile/edit.html.twig:97
  - thelia/thelia:core/lib/Thelia/Core/Security/Resource/AdminResources.php:100
  - thelia/thelia:core/lib/Thelia/Action/Order.php:437
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderStatusTransitionGuard.php:54
  - thelia/thelia:core/lib/Thelia/Domain/Payment/EventListener/OrderPaymentPartPaidStatusGuardListener.php:50
  - thelia/thelia:core/lib/Thelia/Domain/Payment/Service/OrderPaymentPartSettlement.php:325
  - thelia/thelia:core/lib/Thelia/Core/Event/Order/OrderEvent.php:321
  - thelia/thelia:setup/insert.sql:2225
---

Quand les passages d'un statut à l'autre sont limités, une commande ne peut pas toujours aller où vous en avez besoin. Forcer un statut permet de la déplacer quand même, pour corriger une erreur ou sortir une commande d'un statut dont elle ne peut plus partir.

**Avant de commencer :** il faut une commande dont le statut a des transitions limitées (voir [Personnaliser les statuts de commande](/orders/order-statuses/)), et un compte qui a le droit de forcer un statut.

## Étape 1 : repérer une commande bloquée

1. Dans le menu, cliquez sur **Commandes**.
2. Cliquez sur la commande concernée.
3. En haut de la page, regardez la ligne **Statut des commandes**.

![Statut d'une commande dont les transitions sont limitées](../../../assets/captures/fr/orders/force-status/header.png)

La liste déroulante ne propose que les statuts autorisés depuis le statut actuel, et une ligne le rappelle : **Seuls les statuts autorisés depuis le statut actuel sont proposés.** Si aucun passage n'est autorisé, la liste et le bouton **Mettre à jour** sont grisés, avec la ligne **Aucune transition n'est autorisée depuis le statut actuel.**

Si le statut que vous voulez n'est pas dans la liste, passez à l'étape suivante. Pour un changement normal, voyez [Faire avancer une commande](/orders/process-order/).

## Étape 2 : ouvrir le bloc de forçage

1. Cliquez sur l'onglet **Facturation et livraison**.
2. Dans le bloc **Gestion de la commande**, cliquez sur **Forcer un statut hors des transitions autorisées**. La ligne s'ouvre et montre une liste et un bouton.

![Bloc de forçage d'un statut](../../../assets/captures/fr/orders/force-status/force-block.png)

Cette ligne n'apparaît que si les deux conditions suivantes sont réunies :

- le statut actuel a des transitions limitées, donc des statuts que la liste du haut ne propose pas ;
- votre profil a le droit de forcer un statut. Ce droit est la ligne `admin.order.status-force` de l'onglet **Ressources** d'un profil d'administration, colonne **Modifier** (voir [Limiter les droits avec un profil d'administration](/settings/admin-profiles/)).

Sur une commande dont le statut est libre, il n'y a rien à forcer, car tous les statuts sont déjà proposés en haut de page.

## Étape 3 : forcer le statut

1. Dans la liste **Choisir le statut à forcer**, choisissez le statut voulu. Aucun statut n'est choisi d'avance.
2. Cliquez sur **Forcer**.

La liste contient tous les statuts, sauf le statut actuel et ceux que la liste du haut propose déjà. **Annulée** peut en être absente dans les mêmes cas que pour un changement normal, par exemple quand le paiement est autorisé sans être encaissé et que votre profil n'a pas le droit d'encaisser les paiements (voir [Faire avancer une commande](/orders/process-order/)).

Le message sous la liste prévient : **Le graphe des transitions est contourné pour cette commande seulement. Le forçage est inscrit dans le journal d'administration.** Le graphe des transitions désigne l'ensemble des passages autorisés que vous avez réglés dans les statuts.

## Ce que fait le forçage

- Il lève la règle des transitions, pour cette commande et ce changement. Les transitions du statut ne sont pas modifiées.
- Le reste du changement se passe comme pour un changement normal, avec les mêmes effets sur l'historique de la commande, le stock, l'e-mail d'expédition et le numéro de facture. Ces effets sont décrits dans [Faire avancer une commande](/orders/process-order/).
- Forcer vers **Payée** marque la commande comme payée, que l'argent soit arrivé ou non. D'habitude, Thelia refuse un statut payé à une commande qui comptait sur une carte cadeau ou un avoir qui n'a pas été débité. Le forçage lève aussi ce refus. Vérifiez le paiement avant.

## Retrouver les forçages

Chaque forçage laisse deux traces :

- Dans le journal d'administration, une ligne écrite en anglais, de la forme `Forced order <référence> from status "<code>" to status "<code>", outside the allowed transitions`. Elle donne l'auteur et la date. Le journal se lit dans [Consulter le journal d'administration](/settings/admin-logs/).
- Sur la commande, dans le bloc **Gestion de la commande**, une liste **Statuts forcés sur cette commande** : une ligne par forçage, avec la date, le statut de départ et celui d'arrivée. Le nom de l'administrateur n'y figure que si votre profil peut lire le journal d'administration. Au-delà de 100 forçages sur une même commande, la liste le signale par **forçage(s) plus ancien(s) ne sont pas listés ici**.

## Le résultat

La commande affiche le statut forcé en haut de page, et le forçage figure dans la liste **Statuts forcés sur cette commande**.
