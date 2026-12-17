---
title: Mettre en place le parrainage de vos clients
description: Régler la récompense du parrain et du filleul, suivre les parrainages dans le back-office, annuler une récompense, et voir ce que les clients trouvent dans leur compte.
sidebar:
  order: 60
  badge:
    text: Module
    variant: note
thelia: '3.5.0'
verified: 2026-12-02
sources:
  - thelia-modules/Referral:Config/module.xml:16
  - thelia-modules/Referral:Config/module.xml:24
  - thelia-modules/Referral:Referral.php:61
  - thelia-modules/Referral:Form/ReferralSettingsForm.php:44
  - thelia-modules/Referral:Hook/ReferralBackHook.php:55
  - thelia-modules/Referral:Hook/ReferralBackHook.php:74
  - thelia-modules/Referral:Controller/Back/ReferralBackOfficeController.php:44
  - thelia-modules/Referral:Controller/Back/ReferralBackOfficeController.php:88
  - thelia-modules/Referral:Controller/Back/ReferralBackOfficeController.php:113
  - thelia-modules/Referral:Controller/Front/ReferralLinkController.php:31
  - thelia-modules/Referral:Controller/Front/ReferralAccountController.php:38
  - thelia-modules/Referral:EventListeners/RegisterFormListener.php:65
  - thelia-modules/Referral:EventListeners/AttachReferralListener.php:110
  - thelia-modules/Referral:Service/ReferralCodeGenerator.php:22
  - thelia-modules/Referral:templates/backOffice/default-twig/Referral/referrals.html.twig:32
  - thelia-modules/Referral:templates/backOffice/default-twig/Referral/referrals.html.twig:91
  - thelia-modules/Referral:templates/frontOffice/default/referral-account.html.twig:21
  - thelia-modules/Referral:templates/theme_hook/welcome-banner.html.twig:7
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:387
---

Le parrainage récompense un client (le parrain) qui amène un ami (le filleul). Le parrain partage un code personnel ; son ami s'inscrit avec, puis passe une première commande ; vous leur offrez chacun un bon de réduction. Par exemple, 10 € de réduction pour chacun.

**Avant de commencer :** le module **Referral** est installé et activé (il n'est pas livré avec une installation standard), sur Thelia 3.4 ou plus avec le thème Flexy 1.4 ou plus : le formulaire d'inscription, le lien de parrainage et l'onglet du compte sont des pages de Flexy. Modifier les réglages demande le droit de modification du module, lire la liste le droit de lecture.

## Étape 1 : ouvrir les réglages

1. Dans le menu de gauche, cliquez sur **Modules**.
2. Cherchez **Referral**, puis cliquez sur **Configurer**.

La carte **Referral program settings** s'ouvre. Un bouton **Referrals** mène à la liste des parrainages.

<!-- capture: settings (carte de réglages du parrainage sur la page du module) -->

Les libellés du module s'affichent en anglais dans la version 1.0.1, même si le back-office est en français. Cette page garde les mots de l'écran.

## Étape 2 : régler les récompenses

Le filleul reçoit un bon à son inscription. Le parrain reçoit le sien quand la première commande du filleul atteint l'état choisi.

1. Cochez **Program enabled: a referral code is accepted at sign-up and rewards are issued** pour ouvrir le programme.
2. Pour le filleul, choisissez **Referee coupon type** (**Fixed amount** ou **Percentage**), saisissez **Referee coupon value** (10 au départ) et **Referee coupon: minimum cart** (30 au départ, 0 pour aucun minimum).
3. Pour le parrain, faites de même avec **Sponsor coupon type**, **Sponsor coupon value** (10 au départ) et **Sponsor coupon: minimum cart** (0 au départ).
4. Dans **Coupon validity (days)**, saisissez la durée de vie des bons (90 jours au départ, 1 jour au moins).
5. Dans **Order status that triggers the rewards**, choisissez **Paid (paid, processing or sent)** (réglage de départ) ou **Sent**.
6. Dans **Rewards per sponsor and per month (0 = unlimited)**, saisissez le plafond mensuel (5 au départ).

Une valeur doit être supérieure à 0 et un pourcentage ne dépasse pas 100. Le bon du filleul est émis dès son inscription, avant toute commande : le minimum de panier est votre protection contre les comptes créés pour rien, réglez-le au-dessus de 0.

## Étape 3 : régler les annulations

1. Laissez cochée **Cancel the rewards when the order that triggered them is cancelled or refunded** pour reprendre la récompense d'une commande annulée ou remboursée (coché au départ).
2. Cochez **Refuse the reward when the referee is delivered to one of the sponsor's addresses** pour refuser la récompense quand le filleul est livré à une adresse du parrain (décoché au départ).
3. Cliquez sur **Save**.

Un formulaire invalide n'enregistre rien.

## Étape 4 : suivre les parrainages

1. Dans la carte de réglages, cliquez sur **Referrals**. Le même écran s'ouvre depuis l'entrée **Referrals** du menu **Outils**.

L'écran compte les **Referrals**, les **Rewards issued** et les **Rewards cancelled**. Chaque ligne donne le **Sponsor** et le **Referee** (liés à leur fiche client), la date d'inscription (**Signed up**), l'état (**Status**), la commande (**Order**) qui a déclenché la récompense et les récompenses (**Rewards**) avec leur code, leur valeur et leur état.

<!-- capture: referrals (liste des parrainages avec un filleul récompensé) -->

Les états sont **Waiting for the first order**, **Rewarded**, **Capped** (le parrain a atteint son plafond du mois) et **Cancelled**, avec la raison en clair. Un parrainage plafonné ou annulé est définitif. Filtrez par état avec la liste **Status** puis **Filter** ; la liste montre 20 lignes par page.

## Étape 5 : annuler une récompense à la main

1. Sur la ligne voulue, dans le champ **Reason**, saisissez le motif (255 caractères au plus).
2. Cliquez sur **Cancel the reward**.

La récompense passe à l'état annulé et son bon est désactivé, sauf s'il a déjà servi. Le bouton n'apparaît que sur une récompense émise et si vous avez le droit de modification.

## Ce que voient les clients

Un client connecté a un onglet **Parrainage** dans son compte. Il y trouve **Votre code de parrainage** (dix caractères) et **Votre lien de parrainage** à partager, puis **Vos récompenses** (**Total gagné** et **Vos codes de récompense**, avec leur état **Non utilisé**, **Utilisé** ou **Expiré**) et **Vos filleuls** (**Inscrit**, **Récompense en route**, **Récompensé**, **Limite mensuelle atteinte**).

<!-- capture: account-referral (onglet Parrainage du compte client, code, lien et filleuls) -->

L'ami qui ouvre le lien arrive sur l'inscription, avec le code déjà rempli dans **Code de parrainage** tant qu'il peut servir. Une fois inscrit, il lit un bandeau **Bienvenue ! Votre remise de parrainage** avec son code de bon. Quand sa première commande atteint l'état choisi, le parrain reçoit son bon par e-mail.

<!-- capture: signup-referral (formulaire d'inscription ouvert depuis le lien, champ Code de parrainage prérempli) -->

## Le résultat

Les parrainages apparaissent dans l'écran **Referrals** avec leur état, et chaque récompense émise est un bon de réduction personnel que le client retrouve dans son compte.
