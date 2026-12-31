---
title: Proposer un jour et un créneau de livraison
description: Laisser le client choisir le jour, ou la plage horaire d'un jour, où il veut être livré.
sidebar:
  order: 100
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/delivery-dates
  - thelia-templates/default-twig:configuration/index.html.twig:63
  - thelia-templates/default-twig:configuration/delivery-date/list.html.twig
  - thelia-templates/default-twig:configuration/delivery-date/carrier.html.twig:82
  - thelia-templates/default-twig:configuration/delivery-date/carrier.html.twig:114
  - thelia-templates/default-twig:configuration/delivery-date/_closures.html.twig
  - thelia-templates/default-twig:src/Controller/Configuration/DeliveryDateController.php:75
  - thelia-templates/default-twig:src/Controller/Configuration/DeliveryDateController.php:115
  - thelia-templates/default-twig:src/Controller/Configuration/DeliveryDateController.php:293
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2143
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateSettings.php:80
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateSettings.php:84
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateSettings.php:88
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateSettings.php:92
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateSettings.php:148
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateSettings.php:184
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateSettings.php:220
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateSettings.php:223
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateSettings.php:227
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateCalendar.php:34
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateCalendar.php:95
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateCalendar.php:110
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateCalendar.php:131
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateCalendar.php:138
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/ClosedWeekdays.php:57
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryClosedDays.php:73
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryClosedDays.php:85
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateGuard.php:48
  - thelia/thelia:core/lib/Thelia/Module/DeliveryDateAwareInterface.php
  - thelia-modules/CustomDelivery:CustomDelivery.php:91
  - thelia-templates/flexy:components/Organisms/DeliveryDatePicker/Base.html.twig
  - thelia-templates/flexy:components/Organisms/Delivery/Base.html.twig:139
  - thelia-templates/flexy:components/Organisms/NextButton/Base.html.twig:38
  - thelia-templates/default-twig:order/detail.html.twig:726
---

Vous laissez votre client choisir le jour où il veut recevoir sa commande, par exemple un samedi, ou le samedi entre 8 h et 12 h. Il choisit ainsi un moment où il sera là pour recevoir son colis.

**Avant de commencer :** il faut un transporteur actif qui accepte les dates (voir [Activer un mode de livraison et lui associer des zones](/payment-delivery/enable-delivery/)). Un transporteur est le service qui livre le colis. Parmi les transporteurs installés avec Thelia, seul **Livraison Personnalisée** accepte les dates. Avec les autres, le client ne choisit pas de date.

Un créneau est une plage horaire d'une journée, par exemple « Matin, de 8 h à 12 h ».

## Étape 1 : ouvrir les dates de livraison

1. Dans le menu à gauche, cliquez sur **Configuration**.
2. Dans le groupe **Livraison**, cliquez sur **Dates de livraison**.

![La carte Dates de livraison, dans le groupe Livraison](../../../assets/captures/fr/payment-delivery/delivery-dates/menu.png)

La page liste les transporteurs. La colonne **Le client choisit** indique ce que chacun propose : **Rien**, **Un jour** ou **Un créneau dans un jour**. Un transporteur qui n'accepte pas les dates affiche **Ce transporteur n'accepte pas de date de livraison** et n'a pas de bouton.

![Liste des transporteurs et fermetures de la boutique](../../../assets/captures/fr/payment-delivery/delivery-dates/list.png)

3. Sur la ligne du transporteur, cliquez sur **Configurer**.

## Étape 2 : choisir ce que le client choisit

Le bloc **Ce que choisit le client** règle le calendrier proposé au client.

![Bloc Ce que choisit le client](../../../assets/captures/fr/payment-delivery/delivery-dates/rule.png)

1. Dans **Choix proposé au tunnel**, choisissez une option. Le tunnel est le parcours d'achat du client, du panier au paiement.
   - **Aucune date : l'étape livraison est inchangée** : le client ne choisit rien.
   - **Un jour** : le client choisit seulement une date.
   - **Un créneau dans un jour** : le client choisit une date, puis un créneau.
2. Dans **Premier jour proposé**, indiquez dans combien de jours commence le calendrier. Exemple : `1` pour proposer à partir de demain, `0` pour proposer aujourd'hui.
3. Dans **Dernier jour proposé**, indiquez jusqu'à quand le calendrier va, en jours à partir d'aujourd'hui. Exemple : `21` pour trois semaines. Le maximum est 366.
4. Pour garder les jours sans livraison de la boutique, laissez cochée la case **Mêmes jours de fermeture que la boutique**. Pour donner à ce transporteur ses propres jours, décochez-la, puis cochez les jours où il ne livre pas, par exemple **Dimanche**.
5. Cliquez sur **Enregistrer**.

Le dernier jour ne peut pas venir avant le premier, sinon la page affiche un message de refus et rien n'est enregistré. Si vous décochez **Mêmes jours de fermeture que la boutique** sans cocher aucun jour, le transporteur livre tous les jours de la semaine.

Si le transporteur ne gère plus ce type de date, la page l'indique et aucune date n'est proposée au client.

## Étape 3 : ajouter des créneaux

Cette étape ne concerne que **Un créneau dans un jour**. Les créneaux sont proposés chaque jour ouvert.

![Bloc Créneaux](../../../assets/captures/fr/payment-delivery/delivery-dates/slots.png)

1. Dans la dernière ligne du tableau, remplissez **Nom (fr_FR)**. Exemple : `Matin`. `fr_FR` désigne le français. Le nom est facultatif.
2. Dans **De**, indiquez l'heure de début. Exemple : `08:00`.
3. Dans **A**, indiquez l'heure de fin. Exemple : `12:00`. Elle doit venir après l'heure de début.
4. Dans **Capacité (commandes)**, indiquez le nombre maximum de commandes pour ce créneau sur une même journée. Exemple : `10`. Laissez vide pour ne pas limiter.
5. Cliquez sur **Ajouter**, à droite de la ligne. Si le bouton est coupé, faites défiler le tableau vers la droite.

Une capacité doit être d'au moins 1. Quand un créneau a reçu autant de commandes que sa capacité, il n'est plus proposé ce jour-là. Un créneau du jour dont l'heure de fin est passée n'est plus proposé non plus.

Pour changer un créneau, modifiez sa ligne puis cliquez sur la coche. La corbeille le supprime. Les commandes déjà passées gardent le jour et les heures choisis. Un panier qui contenait le créneau supprimé redemande au client d'en choisir un autre.

Le nom d'un créneau s'écrit langue par langue. Pour le traduire, changez la langue avec le bouton de langue (**FR**) en haut de la page, à côté du bouton **Fermer**. Sans nom dans la langue du client, le créneau s'affiche avec ses horaires seuls.

## Étape 4 : fermer des jours précis

Pour des congés ou un inventaire, ajoutez une fermeture. Aucune livraison n'est proposée du premier au dernier jour, ces deux jours compris.

![Fermetures exceptionnelles du transporteur](../../../assets/captures/fr/payment-delivery/delivery-dates/closures.png)

1. Dans **Premier jour**, choisissez la date de début. Exemple : 01/08/2027.
2. Dans **Dernier jour**, choisissez la date de fin. Exemple : 15/08/2027.
3. Dans **Note (non visible des clients)**, écrivez un rappel pour vous. Exemple : `Congés d'été`.
4. Cliquez sur **Ajouter**.

Pour retirer une fermeture, cliquez sur la corbeille de sa ligne. Une fermeture passée s'affiche en grisé.

La page **Dates de livraison** a aussi un bloc **Fermetures exceptionnelles de la boutique**, construit de la même façon. Ces fermetures valent pour tous les transporteurs, alors que celles d'un transporteur ne valent que pour lui.

## Étape 5 : fixer les jours sans livraison de la boutique

Sur la page **Dates de livraison**, le bloc **Jours sans livraison de la boutique** s'applique à tous les transporteurs qui suivent les jours de la boutique.

![Bloc Jours sans livraison de la boutique](../../../assets/captures/fr/payment-delivery/delivery-dates/shop-days.png)

1. Sous **Fermé chaque semaine**, cochez les jours où vous ne livrez pas. Exemple : **Dimanche**.
2. Cliquez sur **Enregistrer**.

## Le résultat

Le message **Dates de livraison enregistrées.** s'affiche. Dans la liste, la colonne **Le client choisit** reflète votre choix.

Sur la boutique, dans l'étape livraison, le client voit sous le transporteur un calendrier : **Choisissez un jour de livraison**, ou **Choisissez un jour de livraison, puis un créneau**. Les jours fermés ne se choisissent pas, et il doit choisir une date pour continuer. Sur la fiche d'une commande du back-office, la date apparaît sous **Livraison souhaitée**, avec les heures du créneau quand il y en a un.
