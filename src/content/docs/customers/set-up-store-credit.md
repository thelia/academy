---
title: Configurer le crédit client de vos clients
description: Régler l'expiration du crédit, la façon dont une commande en fait gagner (pourcentage ou paliers), les produits exclus, et planifier l'expiration.
sidebar:
  order: 40
  badge:
    text: Module
    variant: note
thelia: '3.5.0'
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

La page **Configurer : CreditAccount - Compte crédit client** s'ouvre. Elle a quatre blocs : **Expiration**, **Fidélité**, **Conservation** et **Exclusions**.

<!-- capture: configuration (page complète de la configuration du module, bloc Expiration en haut) -->

## Étape 2 : régler l'expiration

Un crédit peut expirer, pour que la cagnotte ne reste pas dormante. L'expiration est coupée au départ.

1. Cochez **Les crédits expirent** pour que les crédits aient une date de fin.
2. Dans **Délai avant expiration (mois)**, saisissez le délai en mois (18 au départ).
3. Dans **Prévenir le client ce nombre de jours avant (0 : pas d'avertissement)**, saisissez le nombre de jours d'avance de l'e-mail d'avertissement (30 au départ). Saisissez 0 pour ne pas prévenir.

Le délai se compte depuis le jour où le crédit est écrit. Décocher l'expiration plus tard ne change pas la date des crédits déjà écrits. Le champ du délai demande un nombre entre 1 et 120.

## Étape 3 : choisir comment une commande fait gagner du crédit

1. Dans **Gagner du crédit à partir du statut**, choisissez l'état de commande à partir duquel la commande rapporte (**Payée** au départ).
2. Dans **Comment une commande gagne du crédit**, choisissez l'un des trois modes :
   - **Aucun crédit gagné** : rien n'est gagné (réglage de départ) ;
   - **Un pourcentage de la commande** : saisissez le pourcentage dans **Pourcentage du montant éligible**, par exemple 5 ;
   - **Selon une grille de tranches** : le gain dépend du montant de la commande, voir l'étape suivante.

La commande rapporte une seule fois. Si elle est ensuite annulée ou remboursée, le gain est repris par un mouvement inverse dans l'historique du client.

<!-- capture: loyalty-percentage (bloc Loyalty, mode pourcentage choisi, champ pourcentage rempli à 5) -->

## Étape 4 : définir les paliers

Avec **Selon une grille de tranches**, un tableau apparaît. Chaque ligne donne un montant de commande minimum, un maximum et le crédit gagné entre les deux.

1. Dans **De (inclus)**, saisissez le montant minimum, par exemple 50.
2. Dans **Jusqu'à (exclu)**, saisissez le montant maximum, par exemple 100. Laissez vide pour ne pas fixer de limite.
3. Dans **Crédit gagné**, saisissez le crédit gagné, par exemple 2.50.
4. Cliquez sur **Ajouter une tranche** pour ajouter une ligne.

Une commande de 50,00 € gagne le crédit du palier qui commence à 50, mais une commande de 100,00 € passe au palier suivant, car le maximum est exclu. Les paliers ne doivent pas se chevaucher et seul le dernier peut ne pas avoir de maximum. Un palier unique sans maximum est une grille d'une ligne.

<!-- capture: loyalty-grid (bloc Loyalty, mode paliers, deux lignes de palier remplies) -->

## Étape 5 : exclure des produits

Ce qui est exclu ne compte pas dans le montant sur lequel une commande gagne du crédit. Le montant retenu est celui des lignes TTC, moins leur part des remises et du crédit déjà payé avec la cagnotte, sans les frais de livraison. Par exemple, pour 100 € d'articles dont 30 € payés avec le crédit, le gain se calcule sur 70 €.

1. Dans **Catégories exclues**, sélectionnez les catégories à exclure (Ctrl ou Cmd pour en choisir plusieurs).
2. Dans **Produits exclus (une référence par ligne)**, saisissez une référence de produit par ligne.

Un produit est exclu soit seul, soit par sa catégorie ou une catégorie parente.

## Étape 6 : enregistrer, puis planifier l'expiration

1. Cliquez sur **Enregistrer**.

Le message **La configuration est enregistrée.** s'affiche. Le bloc **Conservation** règle au bout de combien d'années les mouvements d'un client anonymisé sont supprimés (10 au départ, 0 pour ne jamais les supprimer). Un mouvement d'un client existant n'est jamais supprimé.

L'expiration ne part pas toute seule. Une commande à lancer chaque jour fait expirer les crédits arrivés à échéance et envoie l'e-mail d'avertissement. Demandez à votre hébergeur ou à votre développeur de planifier la commande `php Thelia credit-account:expire` une fois par jour. Sans elle, aucun crédit n'expire.

## Ce que voit le client

À l'étape de paiement, un client connecté qui a du crédit voit le bloc **Compte crédit client** avec son solde (**Disponible sur votre compte de fidélité**). Il saisit un **Montant à utiliser** puis clique sur **Appliquer**. Le récapitulatif affiche **Payé avec votre compte de fidélité** et **Reste à payer**. Le client règle le reste avec un autre moyen de paiement.

<!-- capture: checkout-credit (étape de paiement Flexy : bloc Compte crédit client avec 30 € appliqués et le récapitulatif) -->

Son compte affiche **Mon compte de fidélité**, avec le **Solde** et l'**Historique** de ses mouvements.

<!-- capture: account-credit (page Mon profil du client, bloc Mon compte de fidélité, solde et une ligne d'historique) -->

## Le résultat

Les clients gagnent du crédit sur leurs commandes selon la règle choisie et le dépensent à l'étape de paiement. Le solde et l'historique de chaque client se lisent sur sa fiche (voir [Créditer ou débiter un client](/customers/credit-a-customer/)).
