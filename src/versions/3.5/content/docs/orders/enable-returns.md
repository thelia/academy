---
title: Activer les retours produits
description: Autoriser vos clients à demander le retour d'un produit, régler le délai, la remise en stock et l'expiration des demandes sans réponse.
sidebar:
  order: 150
thelia: '3.5.0'
verified: 2026-12-30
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
  - thelia-templates/default-twig:src/Controller/Order/OrderReturnController.php:416
  - thelia-templates/flexy:components/Organisms/OrderReturn/Block.html.twig:15
  - thelia-templates/flexy:components/Organisms/OrderReturn/Block.php:74
  - thelia-templates/flexy:src/AccountMenu/OrderReturnsAccountMenuItemProvider.php:38
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:457
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:459
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/UnansweredRequestExpirer.php:46
  - thelia/thelia:core/lib/Thelia/Scheduler/TheliaSchedule.php:110
  - thelia/thelia:setup/insert.sql:168
  - thelia-templates/default-twig:configuration/index.html.twig:78
  - thelia-templates/default-twig:src/Controller/Configuration/OrderReturnSettingsController.php
  - thelia-templates/default-twig:src/Form/Configuration/OrderReturnSettingsType.php:50
  - thelia/thelia:setup/update/sql/3.5.0.sql
---

Un retour est la demande d'un client qui renvoie un produit déjà acheté, par exemple des chaussures trop petites. Cette fonction est éteinte à l'installation, et ce tutoriel vous montre comment l'allumer et régler ses conditions. Vos clients obtiennent alors un bouton de demande, et vous obtenez les écrans pour traiter ces demandes.

**Avant de commencer :** il vous faut un compte administrateur qui peut consulter et modifier les motifs de retour. Ce droit ouvre aussi l'écran des réglages.

## Étape 1 : ouvrir les réglages des retours

1. Dans le menu de gauche, cliquez sur **Configuration**.
2. Dans le groupe **Tunnel de commande**, cliquez sur la carte **Retours**.

![Carte Retours dans le groupe Tunnel de commande de la configuration](../../../assets/captures/fr/orders/enable-returns/configuration-card.png)

La page **Réglages des retours** s'ouvre. Elle a deux blocs : **Qui peut demander un retour** et **Suite donnée à un retour**.

![Page Réglages des retours et ses deux blocs](../../../assets/captures/fr/orders/enable-returns/settings.png)

## Étape 2 : activer les retours

1. Cochez **Permettre aux clients de demander un retour**.
2. Cliquez sur **Enregistrer**.

## Étape 3 : dire qui peut demander un retour

Dans le bloc **Qui peut demander un retour** :

1. Dans **Délai de retour (jours)**, saisissez le nombre de jours, par exemple `30`. Il vaut 14 au départ. Le compte part du dernier passage de la commande à **Envoyée**, ou de sa création si elle n'a jamais été envoyée.
2. Dans **Statuts de commande retournables**, cochez les statuts voulus. Sans aucune case cochée, tout statut payé convient.
3. Laissez **Les unités déjà retournées ne peuvent pas être redemandées** cochée. Décochez-la si vous réglez un échange par un nouvel envoi, pour que les mêmes unités puissent être redemandées.
4. Cliquez sur **Enregistrer**.

Quel que soit le réglage, un **Produit virtuel**, c'est-à-dire sans expédition physique, ne se retourne pas.

## Étape 4 : dire ce qui se passe ensuite

Dans le bloc **Suite donnée à un retour** :

1. Dans **Remise en stock des articles retournés**, choisissez une des trois possibilités :
   - **Tout article reçu est remis en stock** ;
   - **Seuls les articles marqués revendables à la réception sont remis en stock** (le choix de départ) ;
   - **Aucun article n'est remis en stock**.
2. Dans **Jours avant l'expiration d'une demande sans réponse**, saisissez un nombre de jours. Il vaut 30 sur une boutique installée en 3.5 et `0` sur une boutique mise à jour. Avec `0`, une demande n'expire jamais.
3. Cliquez sur **Enregistrer**.

## Les demandes sans réponse

Quand un délai est fixé, une demande restée à **Demandé** finit par expirer toute seule. Le compte part de sa dernière modification. Une demande **En attente d'informations** n'expire pas, et le délai repart quand vous la remettez en attente de traitement.

La boutique contrôle les demandes une fois par jour. Le client reçoit un e-mail et les articles peuvent de nouveau être demandés en retour, si le délai de retour le permet.

Ce contrôle quotidien a besoin des [tâches planifiées](/settings/scheduled-tasks/) de votre boutique. Demandez à votre hébergeur ou à votre développeur de vérifier qu'elles tournent.

Sur une boutique mise à jour, de vieilles demandes peuvent attendre. Si vous fixez un délai, celles qui le dépassent déjà expirent au contrôle suivant, avec un e-mail pour chacune. Traitez-les d'abord.

## Ce que vos clients voient

- Sur la page d'une de leurs commandes, un bouton **Demander un retour**, tant que le délai n'est pas dépassé, que le statut de la commande le permet et qu'il reste un produit à retourner.
- Dans leur compte, une entrée de menu **Mes retours**.

## Ce que vous voyez

- Dans le menu de gauche, sous **Commandes**, une entrée **Retours**, qui liste les demandes reçues.
- Dans **Configuration**, groupe **Tunnel de commande**, la carte **Motifs de retour**, où se règlent les raisons proposées aux clients. Le bouton **Motifs de retour** de la page des réglages y mène aussi.

## Le résultat

L'entrée **Retours** apparaît dans votre menu et vos clients voient **Demander un retour** sur leurs commandes éligibles. Pour éteindre la fonction, décochez **Permettre aux clients de demander un retour** et enregistrez. Les écrans de retours ne sont alors plus accessibles, mais celui des réglages le reste.
