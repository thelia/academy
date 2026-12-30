---
title: Mettre en place le parrainage de vos clients
description: Régler la récompense du parrain et du filleul, suivre les parrainages dans le back-office, annuler une récompense, et voir ce que les clients trouvent dans leur compte.
sidebar:
  order: 60
  badge:
    text: Module
    variant: note
thelia: '3.5.0'
verified: 2026-12-30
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

Le parrainage récompense un client (le parrain) qui amène un ami (le filleul). Le parrain partage un code personnel, son ami s'inscrit avec puis passe une première commande, et vous leur offrez à chacun un bon de réduction. Par exemple, 10 € de réduction pour chacun.

**Avant de commencer :** le module **Referral** est installé et activé, car il n'est pas livré avec une installation standard. Il demande Thelia 3.4 ou plus et le thème Flexy 1.4 ou plus, qui fournit le formulaire d'inscription, le lien de parrainage et l'onglet du compte. Modifier les réglages demande le droit de modification du module, lire la liste le droit de lecture.

## Étape 1 : ouvrir les réglages

1. Dans le menu de gauche, cliquez sur **Modules**, puis sur **Modules**.
2. Cherchez **Referral**, puis cliquez sur **Configurer**.

La carte **Réglages du parrainage** s'ouvre. Un bouton **Parrainages** mène à la liste des parrainages.

<!-- capture: settings (carte de réglages du parrainage sur la page du module) -->

## Étape 2 : régler les récompenses

Le filleul reçoit un bon à son inscription. Le parrain reçoit le sien quand la première commande du filleul atteint l'état choisi.

1. Cochez **Programme actif : un code de parrainage est accepté à l'inscription et les récompenses sont émises** pour ouvrir le programme.
2. Pour le filleul, choisissez **Type du coupon du filleul** (**Montant fixe** ou **Pourcentage**), saisissez **Valeur du coupon du filleul** (10 au départ) et **Coupon du filleul : panier minimum** (30 au départ, 0 pour aucun minimum).
3. Pour le parrain, faites de même avec **Type du coupon du parrain**, **Valeur du coupon du parrain** (10 au départ) et **Coupon du parrain : panier minimum** (0 au départ).
4. Dans **Validité du coupon (jours)**, saisissez la durée de vie des bons (90 jours au départ, 1 jour au moins).
5. Dans **Statut de commande qui déclenche les récompenses**, choisissez **Payée (payée, en traitement ou expédiée)** (réglage de départ) ou **Expédiée**.
6. Dans **Récompenses par parrain et par mois (0 = illimité)**, saisissez le plafond mensuel (5 au départ).

Une valeur doit être supérieure à 0 et un pourcentage ne dépasse pas 100. Le bon du filleul est émis dès son inscription, avant toute commande. Le minimum de panier vous protège contre les comptes créés pour rien, donc réglez-le au-dessus de 0.

## Étape 3 : régler les annulations

1. Laissez cochée **Annuler les récompenses quand la commande qui les a déclenchées est annulée ou remboursée** pour reprendre la récompense d'une commande annulée ou remboursée (coché au départ).
2. Cochez **Refuser la récompense quand le filleul est livré à l'une des adresses du parrain** pour refuser la récompense quand le filleul est livré à une adresse du parrain (décoché au départ).
3. Cliquez sur **Enregistrer**.

Un formulaire invalide n'enregistre rien.

## Étape 4 : suivre les parrainages

1. Dans la carte de réglages, cliquez sur **Parrainages**. Le même écran s'ouvre depuis l'entrée **Parrainages** du menu **Outils**.

L'écran compte les **Parrainages**, les **Récompenses émises** et les **Récompenses annulées**. Chaque ligne donne le **Parrain** et le **Filleul** (liés à leur fiche client), la date d'inscription (**Inscription**), l'état (**Statut**), la commande (**Commande**) qui a déclenché la récompense et les récompenses (**Récompenses**) avec leur code, leur valeur et leur état.

<!-- capture: referrals (liste des parrainages avec un filleul récompensé) -->

Les états sont **En attente de la première commande**, **Récompensé**, **Plafonné** (le parrain a atteint son plafond du mois) et **Annulée**, avec la raison en clair. Un parrainage plafonné ou annulé est définitif. Filtrez par état avec la liste **Statut** puis **Filtrer**. La liste montre 20 lignes par page.

## Étape 5 : annuler une récompense à la main

1. Sur la ligne voulue, dans le champ **Motif**, saisissez le motif (255 caractères au plus).
2. Cliquez sur **Annuler la récompense**.

La récompense passe à l'état annulé et son bon est désactivé, sauf s'il a déjà servi. Le bouton n'apparaît que sur une récompense émise et si vous avez le droit de modification.

## Ce que voient les clients

Un client connecté a un onglet **Parrainage** dans son compte. Il y trouve **Votre code de parrainage** (dix caractères) et **Votre lien de parrainage** à partager, puis **Vos récompenses** (**Total gagné** et **Vos codes de récompense**, avec leur état **Non utilisé**, **Utilisé** ou **Expiré**) et **Vos filleuls** (**Inscrit**, **Récompense en route**, **Récompensé**, **Limite mensuelle atteinte**).

<!-- capture: account-referral (onglet Parrainage du compte client, code, lien et filleuls) -->

L'ami qui ouvre le lien arrive sur l'inscription, avec le code déjà rempli dans **Code de parrainage** tant qu'il peut servir. Une fois inscrit, il lit un bandeau **Bienvenue ! Votre remise de parrainage** avec son code de bon. Quand sa première commande atteint l'état choisi, le parrain reçoit son bon par e-mail.

<!-- capture: signup-referral (formulaire d'inscription ouvert depuis le lien, champ Code de parrainage prérempli) -->

## Le résultat

Les parrainages apparaissent dans l'écran **Parrainages** avec leur état, et chaque récompense émise est un bon de réduction personnel que le client retrouve dans son compte.
