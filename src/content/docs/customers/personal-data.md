---
title: Exporter ou anonymiser les données d'un client (RGPD)
description: Télécharger dans un fichier tout ce que la boutique sait d'un client, ou effacer son identité en gardant les commandes pour la comptabilité.
sidebar:
  order: 110
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:customers/personal-data
  - thelia-templates/default-twig:customer/edit.html.twig:570
  - thelia-templates/default-twig:customer/edit.html.twig:581
  - thelia-templates/default-twig:customer/edit.html.twig:586
  - thelia-templates/default-twig:customer/edit.html.twig:632
  - thelia-templates/default-twig:customer/_section.html.twig:14
  - thelia-templates/default-twig:src/Controller/Customer/CustomerPersonalDataController.php:67
  - thelia-templates/default-twig:src/Controller/Customer/CustomerPersonalDataController.php:102
  - thelia-templates/default-twig:src/Controller/Customer/CustomerPersonalDataController.php:113
  - thelia-templates/default-twig:src/Controller/Customer/CustomerPersonalDataController.php:155
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:704
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2061
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerPersonalDataExporter.php:49
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerPersonalDataExporter.php:59
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerAnonymizer.php:54
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerAnonymizer.php:102
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerAnonymizer.php:420
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerAnonymizer.php:391
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerAnonymizer.php:465
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerAnonymizer.php:228
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerAnonymizer.php:254
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerAnonymizer.php:283
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderHistoryActorResolver.php:98
---

Une personne peut vous demander ce que vous savez d'elle, ou vous demander de l'oublier. Le RGPD, le règlement européen sur les données personnelles, prévoit ces demandes. Depuis la fiche d'un client, deux boutons y répondent : l'un télécharge ses données, l'autre efface son identité.

**Avant de commencer :** il vous faut un compte administrateur qui peut voir les clients. Le bouton d'anonymisation n'apparaît que si votre profil peut aussi supprimer des clients. Pour trouver le client, voir [Retrouver un client](/customers/find-customer/).

## Étape 1 : ouvrir la fiche du client

1. Dans le menu de gauche, cliquez sur **Clients**, puis sur **Clients**.
2. Cherchez le client, puis cliquez sur son nom pour ouvrir sa fiche.
3. Faites défiler la fiche jusqu'à la dernière section, **Données personnelles**. Elle est ouverte d'office.

![La section Données personnelles d'une fiche client](../../../assets/captures/fr/customers/personal-data/section.png)

La section contient deux boutons : **Télécharger les données personnelles** et **Anonymiser ce client**.

## Étape 2 : télécharger les données du client

1. Cliquez sur **Télécharger les données personnelles**.
2. Le navigateur enregistre un fichier nommé `personal-data-` suivi de la référence du client et de la date du jour, par exemple `personal-data-CUS000000000004-2026-12-11.json`.

Ce fichier est au format JSON. C'est un fichier texte, que n'importe quel éditeur de texte ouvre. Il n'est pas fait pour un tableur.

Il contient, en plusieurs blocs :

- le compte : référence, civilité, nom, prénom, e-mail, langue, groupe de clients, remise, date de création ;
- les adresses du carnet d'adresses ;
- les commandes, avec leurs lignes de produits, leurs codes promo, leurs adresses de facturation et de livraison, leurs consentements et leur historique ;
- les retours ;
- les paniers ;
- l'inscription à la newsletter ;
- les listes du client ;
- les moyens de paiement enregistrés ;
- les abonnements.

Les modules installés qui gardent des données sur les clients peuvent ajouter leur propre bloc au fichier.

L'historique d'une commande y comprend les notes que vous avez écrites pour l'usage interne de la boutique : relisez le fichier avant de l'envoyer à la personne.

## Étape 3 : anonymiser le client

Anonymiser, c'est effacer ce qui permet de reconnaître le client, en gardant ses commandes. Vous gardez ainsi vos factures et vos chiffres, sans que le nom du client y figure. Le compte reste dans la liste sous le nom **anonymous**.

1. Téléchargez d'abord ses données (étape précédente) si la personne les a demandées : après l'anonymisation, elles n'existent plus.
2. Cliquez sur **Anonymiser ce client**.
3. Une fenêtre **Anonymiser ce client** s'ouvre. Lisez-la : elle décrit ce qui va être effacé.

![La fenêtre de confirmation de l'anonymisation](../../../assets/captures/fr/customers/personal-data/anonymize.png)

4. Cliquez sur **Anonymiser** pour confirmer, ou sur **Annuler** pour renoncer.

L'action est irréversible : il n'y a pas de bouton pour revenir en arrière.

Ce qui est effacé :

- le nom et le prénom du client, remplacés par `anonymous` ;
- l'e-mail, remplacé par une adresse de la forme `anonymous-11@anonymous.invalid`, où 11 est le numéro du client ;
- le mot de passe ;
- les adresses du carnet d'adresses ;
- les paniers et les listes du client ;
- l'inscription à la newsletter ;
- les étiquettes posées sur le client (voir [Classer ses clients avec des étiquettes](/customers/tag-customers/)) ;
- les moyens de paiement enregistrés ;
- sur ses commandes, le nom, la société, l'adresse et le téléphone de facturation et de livraison (sauf l'adresse de facturation d'une commande passée pour une société, qui reste : elle donne l'identité de la société, pas celle de l'acheteur) ;
- sa référence de client, inscrite comme auteur sur les lignes de l'historique de ses commandes ;
- l'adresse IP (le numéro qui identifie une connexion Internet) depuis laquelle il a donné son accord lors de ses commandes ;
- le texte écrit sur ses retours de produits : son commentaire, l'échange qu'il demandait et le motif d'un refus ;
- le nom du client dans le journal d'activité de l'administration.

Le compte passe aussi dans le groupe de clients par défaut, et il est désactivé. Ses abonnements en cours sont arrêtés.

Ce qui est gardé : les commandes, leurs montants, leurs taxes, leurs numéros de facture, leurs statuts. Le pays de chaque adresse de commande est gardé aussi, parce qu'il justifie la taxe appliquée.

## Le résultat

Après la confirmation, la fiche du client se rouvre avec le nom **anonymous anonymous** en titre et l'e-mail en `anonymous.invalid`.

![La fiche d'un client après l'anonymisation](../../../assets/captures/fr/customers/personal-data/result.png)

Ses commandes restent dans la liste des commandes de la boutique, sous leurs références habituelles.
