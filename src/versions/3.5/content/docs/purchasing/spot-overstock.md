---
title: Repérer les articles en surstock
description: Lire le rapport Surstock pour voir ce que vous avez en trop au regard de vos ventes, régler la durée, exporter la liste ou la recevoir chaque semaine par e-mail.
sidebar:
  order: 500
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:purchasing/spot-overstock
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:397
  - thelia-templates/default-twig:src/Service/Purchasing/OverstockScreens.php:39
  - thelia-templates/default-twig:src/Service/Purchasing/OverstockScreens.php:75
  - thelia-templates/default-twig:src/Form/Reporting/ScheduledReportType.php:104
  - thelia-templates/default-twig:reports/_stock_tabs.html.twig:6
  - thelia-templates/default-twig:reports/overstock.html.twig:49
  - thelia-templates/default-twig:reports/overstock.html.twig:59
  - thelia-templates/default-twig:reports/overstock.html.twig:75
  - thelia-templates/default-twig:reports/overstock.html.twig:81
  - thelia-templates/default-twig:reports/overstock.html.twig:112
  - thelia-templates/default-twig:reports/overstock.html.twig:123
  - thelia-templates/default-twig:reports/overstock.html.twig:148
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Replenishment/OverstockCalculator.php:79
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Replenishment/OverstockCalculator.php:91
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Replenishment/OverstockCalculator.php:93
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Replenishment/ReplenishmentSettings.php:36
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Replenishment/ReplenishmentSettings.php:39
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OverstockExport.php:44
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OverstockExport.php:111
---

Le rapport **Surstock** liste les articles que vous avez en plus grande quantité que ce que vous vendez. Vous savez ainsi quelles commandes ralentir, ou quel stock écouler.

Par exemple, une boutique qui vend une chemise par jour et en garde 400 en stock a plus d'un an de ventes devant elle, et cette chemise figure au rapport.

**Avant de commencer :** vos ventes servent de base au calcul, avec la prévision réglée dans [Savoir quoi commander et en quelle quantité](/purchasing/know-what-to-order/). Pour voir la valeur du surplus, il faut avoir le droit de voir les prix d'achat et les marges, et un coût connu pour l'article (voir [Créer ses fournisseurs et les rattacher à ses produits](/purchasing/create-suppliers/)).

## Étape 1 : ouvrir le rapport

1. Dans le menu de gauche, cliquez sur **Statistiques**, puis sur **Stock**, et ouvrez l'onglet **Surstock**.

![Rapport Surstock : durée, totaux et liste des articles](../../../assets/captures/fr/purchasing/spot-overstock/screen.png)

La capture montre une durée de 730 jours. Le rapport s'ouvre sur 180 jours.

## Étape 2 : lire la liste

Un article figure au rapport quand son stock, plus ce que vos commandes fournisseur déjà envoyées n'ont pas encore livré, couvre plus de jours de ventes prévues que la durée choisie. Les commandes fournisseur encore en brouillon ne comptent pas, puisqu'elles ne sont pas passées.

Les colonnes :

- **Article** : le titre, et dessous la référence de la combinaison. Cliquez sur le titre pour ouvrir le produit.
- **Stock** et **Commandé** : ce que vous avez, et ce que vos commandes fournisseur envoyées attendent encore. La quantité en brouillon s'affiche en dessous, sans entrer dans le calcul.
- **Ventes par jour** : la moyenne que la boutique prévoit, avec la méthode choisie dans l'écran **À commander**.
- **Jours de couverture** : le temps que durent le stock et les quantités commandées à ce rythme de vente.
- **Surplus** : la quantité au-delà de la durée choisie, arrondie à l'unité en dessous.
- **Valeur du surplus** : cette quantité au coût d'achat de l'article, hors taxes.
- **Commandes fournisseur en cours** : les commandes à revoir, avec leur numéro, le fournisseur, la quantité et la date de livraison attendue. Cliquez sur le numéro pour l'ouvrir.

Dans la capture, l'article Zoe a 45 en stock et 30 commandées. Il s'en est vendu une pièce en 90 jours, un rythme que l'écran arrondit à 0,01 par jour. Le stock et la commande en cours couvrent donc 6 750 jours. Au-delà des 730 jours choisis, le surplus est de 66 pièces, soit 825,00 € à 12,50 € l'une.

Une valeur **Inconnue** veut dire que l'article n'a ni prix d'achat ni prix chez un fournisseur. La boutique ne l'invente pas et ne le compte pas comme zéro. Ces articles sont comptés dans **Articles sans coût connu**, et ne comptent pas dans **Valeur du surplus**.

Un article sans vente prévue n'est jamais listé, quel que soit son stock, car c'est un article dormant et pas un article en surstock.

## Étape 3 : régler la durée

1. Dans **Jours de ventes qu'un article peut couvrir**, saisissez le nombre de jours, de 1 à 3 650.
2. Cliquez sur **Appliquer**.

![Champ de durée du rapport Surstock](../../../assets/captures/fr/purchasing/spot-overstock/duration.png)

Une durée hors de ces limites est refusée. La boutique l'indique et applique la durée par défaut. Le lien **Revenir à 180 jours** remet la durée de départ.

La durée tapée ici sert à cet écran et à l'export lancé depuis lui. Elle n'est pas enregistrée pour la boutique.

## Étape 4 : exporter la liste

1. Cliquez sur **Exporter**, en haut à droite.

Vous recevez un fichier CSV avec les mêmes lignes et la même durée que l'écran, soit une ligne par article. Le coût unitaire et la valeur du surplus n'y figurent que si vous avez le droit de voir les prix d'achat et les marges.

## Étape 5 : recevoir la liste chaque semaine

1. Dans le menu de gauche, cliquez sur **Statistiques**, puis sur **Rapports programmés**.
2. Cliquez sur **Nouveau rapport**.
3. Dans **Nom du rapport**, saisissez par exemple **Surstock du lundi**.
4. Dans **Export**, choisissez **Surstock**.
5. Dans **Fréquence**, choisissez **Toutes les semaines**, puis dans **Jour de la semaine**, **Lundi**.
6. Dans **Envoyé à partir de**, choisissez l'heure, puis cochez les destinataires et cliquez sur **Enregistrer**.

![Message du formulaire quand on choisit l'export Surstock](../../../assets/captures/fr/purchasing/spot-overstock/schedule.png)

Choisir **Surstock** fait apparaître le message de la capture. Le rapport porte sur le stock du jour et n'a donc pas de période. L'e-mail garde la durée de départ de la boutique, 180 jours, et il ne porte aucun coût.

Pour les autres réglages de l'envoi, voir [Programmer l'envoi de rapports par e-mail](/orders/schedule-email-reports/).

## Le résultat

Le rapport **Surstock** dit quels articles dépassent la durée que vous jugez raisonnable, ce que ce surplus vaut et quelles commandes fournisseur sont à revoir. La boutique ne remise ni ne commande rien d'elle-même.
