---
title: Activer les retours produits
description: Autoriser vos clients à demander le retour d'un produit depuis leur compte, et faire apparaître les écrans de gestion des retours.
sidebar:
  order: 150
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:orders/enable-returns
  - thelia/thelia:setup/insert.sql:95
  - thelia/thelia:setup/insert.sql:96
  - thelia/thelia:setup/insert.sql:110
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/ReturnEligibilityChecker.php:50
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/ReturnEligibilityChecker.php:110
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/ReturnEligibilityChecker.php:118
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/ReturnEligibilityChecker.php:137
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/ReturnEligibilityChecker.php:165
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/ReturnEligibilityChecker.php:207
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/ReturnEligibilityChecker.php:291
  - thelia/thelia:core/lib/Thelia/Model/OrderStatus.php:91
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:230
  - thelia-templates/default-twig:configuration/index.html.twig:77
  - thelia-templates/default-twig:configuration/index.html.twig:134
  - thelia-templates/default-twig:configuration/variable/list.html.twig:38
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:350
  - thelia-templates/default-twig:src/Controller/Order/OrderReturnController.php:416
  - thelia-templates/flexy:components/Organisms/OrderReturn/Block.html.twig:15
  - thelia-templates/flexy:components/Organisms/OrderReturn/Block.php:74
  - thelia-templates/flexy:src/AccountMenu/OrderReturnsAccountMenuItemProvider.php:38
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:457
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:459
---

Un retour est la demande d'un client qui renvoie un produit déjà acheté, par exemple des chaussures trop petites. Cette fonction est éteinte à l'installation. Ce tutoriel l'allume : vos clients obtiennent un bouton de demande et vous obtenez les écrans pour traiter ces demandes.

**Avant de commencer :** il vous faut un compte administrateur qui peut modifier les paramètres de configuration.

## Étape 1 : ouvrir les paramètres de configuration

Un paramètre de configuration est un réglage de la boutique, rangé dans une liste. L'activation des retours en est un.

1. Dans le menu de gauche, cliquez sur **Configuration**.
2. Dans la page qui s'affiche, groupe **Technique**, cliquez sur **Paramètres de configuration**.

La liste est longue et n'a pas de zone de recherche. Pour trouver la ligne voulue, utilisez la recherche de votre navigateur (touches `Ctrl` + `F`, ou `Cmd` + `F` sur Mac) et tapez `order_return_enabled`. La colonne **Nom** contient ce texte.

## Étape 2 : passer le paramètre à 1

La colonne **Objet** explique à quoi sert le paramètre. La colonne **Valeur** contient sa valeur actuelle : `0` veut dire que les retours sont éteints, `1` qu'ils sont allumés.

![Ligne du paramètre order_return_enabled, valeur 0](../../../assets/captures/fr/orders/enable-returns/variables-list.png)

1. Dans la ligne **order_return_enabled**, cliquez dans le champ de la colonne **Valeur**.
2. Remplacez `0` par `1`.
3. Faites défiler la page jusqu'en bas de la liste.
4. Cliquez sur **Enregistrer les valeurs**.

Ce bouton enregistre toutes les valeurs de la liste que vous avez modifiées. Si vous changez la mauvaise ligne, la flèche ronde à droite du champ remet la valeur d'origine avant l'enregistrement.

Pour plus de détails sur cet écran, voir [Modifier un paramètre de configuration](/settings/system-variables/).

## Étape 3 : régler le délai de retour

Un client peut demander un retour pendant un nombre de jours limité. Le paramètre **order_return_window_days** le fixe, à 14 jours par défaut. Le compte des jours part de la date d'expédition de la commande, ou de sa création si elle n'a jamais été marquée comme expédiée.

![Ligne du paramètre order_return_window_days, valeur 14](../../../assets/captures/fr/orders/enable-returns/window-days.png)

1. Dans la ligne **order_return_window_days**, cliquez dans le champ de la colonne **Valeur**.
2. Saisissez le nombre de jours voulu, par exemple `30`.
3. Cliquez sur **Enregistrer les valeurs**, en bas de la liste.

Par défaut, un client peut demander un retour sur une commande au statut **Payée**, **Traitement**, **Envoyée** ou **Partiellement expédiée**, ainsi que sur tout statut que vous avez créé en le rattachant à l'un de ces statuts. Pour le limiter aux commandes déjà expédiées, saisissez `sent` dans la valeur du paramètre **order_return_order_statuses** (le code du statut **Envoyée**, à la place du vide d'origine).

Quelle que soit la configuration, un **Produit virtuel** (sans expédition physique) ne se retourne pas.

## Ce que vos clients voient

- Sur la page d'une de leurs commandes, un bouton **Demander un retour**, tant que le délai n'est pas dépassé, que le statut de la commande le permet et qu'il reste un produit à retourner.
- Dans leur compte, une entrée de menu **Mes retours**.

## Ce que vous voyez

- Dans le menu de gauche, sous **Commandes**, une entrée **Retours**, qui liste les demandes reçues.
- Dans **Configuration**, groupe **Tunnel de commande**, la carte **Motifs de retour**, où se règlent les raisons proposées aux clients.

## Le résultat

Le paramètre **order_return_enabled** vaut `1`, l'entrée **Retours** apparaît dans votre menu et vos clients voient **Demander un retour** sur leurs commandes éligibles. Pour éteindre la fonction, remettez `0` : les écrans de retours ne sont alors plus accessibles.
