---
title: Suivre et gérer les abonnements
description: Retrouver les abonnements de la boutique, lire leurs échéances et leur historique, puis les mettre en pause, les reprendre, les réactiver ou les résilier.
sidebar:
  order: 90
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/follow-subscriptions
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:234
  - thelia-templates/default-twig:subscription/list.html.twig:20
  - thelia-templates/default-twig:subscription/list.html.twig:33
  - thelia-templates/default-twig:subscription/detail.html.twig:18
  - thelia-templates/default-twig:subscription/detail.html.twig:47
  - thelia-templates/default-twig:subscription/detail.html.twig:107
  - thelia-templates/default-twig:subscription/detail.html.twig:133
  - thelia-templates/default-twig:translations/messages.fr_FR.php:3945
  - thelia/thelia:CHANGELOG.md:57
  - thelia/thelia:CHANGELOG.md:61
  - thelia/thelia:CHANGELOG.md:62
  - thelia/thelia:CHANGELOG.md:67
  - thelia/thelia:core/lib/Thelia/Domain/Subscription/SubscriptionLifecycle.php:79
  - thelia/thelia:core/lib/Thelia/Domain/Subscription/SubscriptionRetryPolicy.php:28
  - thelia/thelia:core/lib/Thelia/Domain/Subscription/Enum/SubscriptionStatus.php:33
  - thelia/thelia:core/lib/Thelia/Domain/Subscription/SubscriptionInstallmentBiller.php:169
  - thelia/thelia:core/lib/Thelia/Domain/Subscription/EventListener/SubscriptionNotificationListener.php:103
  - thelia/thelia:core/lib/Thelia/Scheduler/TheliaSchedule.php:112
---

Chaque abonnement pris par un client a sa fiche, avec son état, sa prochaine échéance, les commandes déjà facturées et son historique. Elle vous permet d'agir quand un prélèvement échoue ou quand un client le demande.

**Avant de commencer :** des plans existent sur un produit (voir [Vendre un produit par abonnement](/catalog/sell-by-subscription/)) et au moins un client s'est abonné. Votre profil doit avoir le droit **Abonnements**, dont le code est `admin.subscription` dans la liste des ressources d'un profil. Ce droit s'accorde profil par profil, et un profil existant ne l'a pas tant qu'on ne le lui donne pas.

## Comment la boutique prélève

Chaque échéance est une commande ordinaire, avec sa référence, sa facture et son e-mail. La boutique la place et la prélève toute seule à la date prévue, sur le moyen de paiement que le client a enregistré.

Si un prélèvement est refusé, la boutique réessaie au bout de 2 jours, jusqu'à 3 prélèvements refusés. Ensuite l'abonnement passe en **Suspendu**, la commande de l'échéance est annulée et plus rien n'est prélevé tant que personne n'agit. Un développeur peut modifier ces deux valeurs.

Le client reçoit un e-mail quand un prélèvement est refusé et sera retenté, quand l'abonnement est suspendu et quand il est résilié. La boutique en reçoit un à la suspension.

Les prélèvements partent d'une [tâche planifiée](/settings/scheduled-tasks/) sur votre serveur, toutes les 15 minutes à l'installation. Demandez à votre développeur de vérifier qu'elle tourne.

## Étape 1 : ouvrir la liste

1. Dans le menu de gauche, cliquez sur **Commandes**, puis sur **Abonnements**.

![Menu de gauche, entrée Abonnements encadrée](../../../assets/captures/fr/orders/follow-subscriptions/menu.png)

La liste donne pour chaque abonnement la référence, le client, le produit et le plan, la période, le prix d'une échéance, l'état et la prochaine échéance. Cliquez sur l'œil, ou sur la référence, pour ouvrir la fiche.

![Liste des abonnements, boutons de raccourci encadrés](../../../assets/captures/fr/orders/follow-subscriptions/list.png)

Au-dessus de la liste, deux boutons comptent les abonnements **Actif** et **Échec du paiement**. Cliquez sur l'un d'eux pour ne voir que ces abonnements.

## Étape 2 : filtrer

1. Dans **Recherche**, saisissez une référence, un nom de client ou une adresse e-mail.
2. Dans **Plan**, choisissez un plan.
3. Sous **État**, cochez un ou plusieurs états : **Essai**, **Actif**, **Échec du paiement**, **Suspendu**, **En pause**, **Annulé**, **Terminé**.
4. Dans **Prochaine échéance entre le**, saisissez deux dates.
5. Cliquez sur **Appliquer**. **Remise à zéro** efface les filtres.

![Liste filtrée sur les états Échec du paiement et Suspendu, avec les filtres actifs encadrés](../../../assets/captures/fr/orders/follow-subscriptions/filter.png)

Les filtres actifs s'affichent sous le formulaire. Cliquez sur l'un d'eux pour le retirer, ou sur **Tout effacer**.

## Étape 3 : lire la fiche

Ouvrez un abonnement. La fiche réunit :

- **Client et produit** : le client, le produit, le plan, le moyen de paiement (son libellé, jamais le numéro de carte) et la commande initiale ;
- **Conditions prises à la souscription** : période, prix, quantité, nombre d'échéances et engagement, tels que le client les a pris ;
- **Dates** : période en cours, prochaine échéance, et, pour un paiement refusé, la prochaine relance ;
- **Échéances** : chaque échéance avec sa date, son état, sa commande, le nombre de prélèvements tentés et la dernière erreur ;
- **Historique** : chaque changement d'état et son auteur, qui est le client, un administrateur ou la boutique.

![Fiche d'un abonnement en échec de paiement, boutons d'action encadrés](../../../assets/captures/fr/orders/follow-subscriptions/detail.png)

## Étape 4 : agir sur un abonnement

Les boutons en haut de la fiche dépendent de l'état de l'abonnement. Il faut aussi le droit de modifier les abonnements.

| Bouton | Quand | Effet |
|---|---|---|
| **Mettre en pause** | Abonnement actif, dont le plan autorise la pause | Plus rien n'est prélevé pendant la pause. |
| **Reprendre** | Abonnement en pause | Facturé de nouveau à la fin de la période en cours. Si elle est déjà finie, l'échéance est prélevée au prochain passage de la tâche planifiée. |
| **Réactiver** | Abonnement suspendu ou en échec de paiement | L'échéance en échec est prélevée de nouveau maintenant. L'abonnement redevient actif quand le prélèvement passe. Après une suspension, une nouvelle période commence ce jour-là. |
| **Résilier l'abonnement** | Abonnement qui n'est ni annulé ni terminé | Le client reste servi jusqu'à la fin de la période payée, ou de son engagement, puis l'abonnement se termine. Les échéances de l'engagement qui restent sont encore prélevées. |

1. Cliquez sur le bouton voulu.
2. Lisez la fenêtre de confirmation, puis confirmez.

![Fenêtre de confirmation de la résiliation](../../../assets/captures/fr/orders/follow-subscriptions/cancel.png)

La résiliation est définitive. Si l'état de l'abonnement ne permet pas une action, un message le dit et rien ne change.

## Le résultat

L'état change et la ligne apparaît dans l'**Historique**, avec votre nom. Le tableau de bord affiche le **Revenu mensuel récurrent**, et la fiche d'un client liste ses abonnements.
