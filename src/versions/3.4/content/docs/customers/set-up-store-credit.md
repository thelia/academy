---
title: Configurer le crédit client de vos clients
description: Régler l'expiration du crédit, la façon dont une commande en fait gagner (pourcentage ou paliers), les produits exclus, et planifier l'expiration.
sidebar:
  order: 40
  badge:
    text: Module
    variant: note
thelia: '3.4'
verified: 2026-12-30
sources:
  - thelia-modules/CreditAccount:Config/module.xml:18
  - thelia-modules/CreditAccount:Config/module.xml:27
  - thelia-modules/CreditAccount:BackOffice/CreditConfiguration.php:46
  - thelia-modules/CreditAccount:BackOffice/CreditConfiguration.php:87
  - thelia-modules/CreditAccount:Ledger/CreditExpiry.php:27
  - thelia-modules/CreditAccount:Ledger/CreditExpiry.php:48
  - thelia-modules/CreditAccount:Loyalty/LoyaltyMode.php:22
  - thelia-modules/CreditAccount:Loyalty/EligibleAmount.php:32
  - thelia-modules/CreditAccount:EventListener/OrderStatusListener.php:92
  - thelia-modules/CreditAccount:EventListener/OrderStatusListener.php:113
  - thelia-modules/CreditAccount:Command/ExpireCreditCommand.php:27
  - thelia-modules/CreditAccount:Command/RecalculateBalancesCommand.php:26
  - thelia-modules/CreditAccount:templates/backOffice/default-twig/CreditAccount/configuration.html.twig:19
  - thelia-modules/CreditAccount:templates/backOffice/default-twig/CreditAccount/configuration.html.twig:29
  - thelia-modules/CreditAccount:templates/backOffice/default-twig/CreditAccount/configuration.html.twig:42
  - thelia-modules/CreditAccount:templates/theme_hook/checkout-credit.html.twig
  - thelia-modules/Loyalty:Readme.md:3
---

Le crédit client est une cagnotte, c'est-à-dire une somme que votre boutique met sur le compte d'un client, et qu'il dépense sur une commande suivante. Il se remplit seul quand le client commande (fidélité), ou à la main (voir [Créditer ou débiter un client](/customers/credit-a-customer/)). Par exemple, 5 % de chaque commande payée reviennent en crédit.

**Avant de commencer :** le module **CreditAccount** (version 4.0 ou plus) est installé et activé, car il n'est pas livré avec une installation standard. Il demande Thelia 3.3 ou plus. Changer la configuration demande le droit de modification du module. Si l'ancien module **Loyalty** est actif, désactivez-le d'abord. Tant qu'il est actif, il crédite lui-même les commandes, et le gain de CreditAccount reste en pause pour qu'une commande ne rapporte jamais deux fois.

## Étape 1 : ouvrir la configuration

1. Dans le menu de gauche, cliquez sur **Modules**, puis sur **Modules**.
2. Dans la liste, cherchez **CreditAccount**, puis cliquez sur **Configurer**.

La page **Configurer : CreditAccount - Compte crédit client** s'ouvre. Elle a quatre blocs : **Expiration**, **Loyalty**, **Retention** et **Exclusions**.

<!-- capture: configuration (page complète de la configuration du module, bloc Expiration en haut) -->

Les libellés de ces blocs s'affichent en anglais dans la version 4.0.0 du module, même si le back-office est en français. Cette page garde les mots de l'écran.

## Étape 2 : régler l'expiration

Un crédit peut expirer, pour que la cagnotte ne reste pas dormante. L'expiration est coupée au départ.

1. Cochez **Credits expire** pour que les crédits aient une date de fin.
2. Dans **Delay before expiration (months)**, saisissez le délai en mois (18 au départ).
3. Dans **Warn the customer this many days before (0: no warning)**, saisissez le nombre de jours d'avance de l'e-mail d'avertissement (30 au départ). Saisissez 0 pour ne pas prévenir.

Le délai se compte depuis le jour où le crédit est écrit. Décocher l'expiration plus tard ne change pas la date des crédits déjà écrits. Le champ du délai demande un nombre entre 1 et 120.

## Étape 3 : choisir comment une commande fait gagner du crédit

1. Dans **Earn credit from the status**, choisissez l'état de commande à partir duquel la commande rapporte (**Payée** au départ).
2. Dans **How an order earns credit**, choisissez l'un des trois modes :
   - **No credit earned** : rien n'est gagné (réglage de départ) ;
   - **A percentage of the order** : saisissez le pourcentage dans **Percentage of the eligible amount**, par exemple 5 ;
   - **From a grid of tiers** : le gain dépend du montant de la commande, voir l'étape suivante.

La commande rapporte une seule fois. Si elle est ensuite annulée ou remboursée, le gain est repris par un mouvement inverse dans l'historique du client.

<!-- capture: loyalty-percentage (bloc Loyalty, mode pourcentage choisi, champ pourcentage rempli à 5) -->

## Étape 4 : définir les paliers

Avec **From a grid of tiers**, un tableau apparaît. Chaque ligne dit : à partir de quel montant de commande, jusqu'à quel montant, quel crédit est gagné.

1. Dans **From (included)**, saisissez le montant minimum, par exemple 50.
2. Dans **Up to (excluded)**, saisissez le montant maximum, par exemple 100. Laissez vide pour ne pas fixer de limite.
3. Dans **Credit earned**, saisissez le crédit gagné, par exemple 2.50.
4. Cliquez sur **Add a tier** pour ajouter une ligne.

Une commande de 50,00 € gagne le crédit du palier qui commence à 50, mais une commande de 100,00 € passe au palier suivant, car le maximum est exclu. Les paliers ne doivent pas se chevaucher et seul le dernier peut ne pas avoir de maximum. Un palier unique sans maximum est une grille d'une ligne.

<!-- capture: loyalty-grid (bloc Loyalty, mode paliers, deux lignes de palier remplies) -->

## Étape 5 : exclure des produits

Ce qui est exclu ne compte pas dans le montant sur lequel une commande gagne du crédit. Le montant retenu est celui des lignes TTC, moins leur part des remises et du crédit déjà payé avec la cagnotte, sans les frais de livraison. Par exemple, pour 100 € d'articles dont 30 € payés avec le crédit, le gain se calcule sur 70 €.

1. Dans **Excluded categories**, sélectionnez les catégories à exclure (Ctrl ou Cmd pour en choisir plusieurs).
2. Dans **Excluded products (one reference per line)**, saisissez une référence de produit par ligne.

Un produit est exclu soit seul, soit par sa catégorie ou une catégorie parente.

## Étape 6 : enregistrer, puis planifier l'expiration

1. Cliquez sur **Save**.

Le message **The configuration is saved.** s'affiche. Le bloc **Retention** règle au bout de combien d'années les mouvements d'un client anonymisé sont supprimés (10 au départ, 0 pour ne jamais les supprimer) : un mouvement d'un client existant n'est jamais supprimé.

L'expiration ne part pas toute seule. Une commande à lancer chaque jour fait expirer les crédits arrivés à échéance et envoie l'e-mail d'avertissement. Demandez à votre hébergeur ou à votre développeur de planifier la commande `php Thelia credit-account:expire` une fois par jour. Sans elle, aucun crédit n'expire.

## Ce que voit le client

À l'étape de paiement, un client connecté qui a du crédit voit le bloc **Compte crédit client** avec son solde (**Disponible sur votre compte de fidélité**). Il saisit un **Montant à utiliser** puis clique sur **Appliquer**. Le récapitulatif affiche **Payé avec votre compte de fidélité** et **Reste à payer**. Le client règle le reste avec un autre moyen de paiement.

<!-- capture: checkout-credit (étape de paiement Flexy : bloc Compte crédit client avec 30 € appliqués et le récapitulatif) -->

Son compte affiche **Mon compte de fidélité**, avec le **Solde** et l'**Historique** de ses mouvements.

<!-- capture: account-credit (page Mon profil du client, bloc Mon compte de fidélité, solde et une ligne d'historique) -->

## Le résultat

Les clients gagnent du crédit sur leurs commandes selon la règle choisie et le dépensent à l'étape de paiement. Le solde et l'historique de chaque client se lisent sur sa fiche (voir [Créditer ou débiter un client](/customers/credit-a-customer/)).
