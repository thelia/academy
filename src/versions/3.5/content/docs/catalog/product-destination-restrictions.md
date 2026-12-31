---
title: Limiter un produit à certains pays
description: Créer un groupe de pays, choisir s'il interdit ces pays ou s'il est le seul à être livré, puis y rattacher des produits.
sidebar:
  order: 230
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/product-destination-restrictions
  - thelia-templates/default-twig:configuration/index.html.twig:64
  - thelia-templates/default-twig:configuration/destination-restriction/list.html.twig:28
  - thelia-templates/default-twig:configuration/destination-restriction/list.html.twig:73
  - thelia-templates/default-twig:configuration/destination-restriction/edit.html.twig:45
  - thelia-templates/default-twig:configuration/destination-restriction/edit.html.twig:122
  - thelia-templates/default-twig:configuration/destination-restriction/edit.html.twig:147
  - thelia-templates/default-twig:src/Controller/Configuration/DestinationRestrictionController.php:80
  - thelia-templates/default-twig:src/Controller/Configuration/DestinationRestrictionController.php:117
  - thelia-templates/default-twig:src/Controller/Configuration/DestinationRestrictionController.php:138
  - thelia-templates/default-twig:src/Controller/Configuration/DestinationRestrictionController.php:438
  - thelia-templates/default-twig:catalog/product/edit.html.twig:369
  - thelia-templates/default-twig:catalog/product/edit.html.twig:376
  - thelia-templates/default-twig:catalog/product/edit.html.twig:407
  - thelia-templates/default-twig:src/Controller/Catalog/ProductDestinationRestrictionController.php:55
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DestinationRestriction/DestinationRestrictionFacade.php:45
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DestinationRestriction/DestinationRestrictionFacade.php:57
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DestinationRestriction/DestinationRestrictionChecker.php:52
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DestinationRestriction/DestinationRestrictionChecker.php:156
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DestinationRestriction/DestinationRestrictionChecker.php:207
  - thelia-templates/flexy:components/Layouts/ProductDetails/Base.html.twig:100
  - thelia-templates/flexy:components/Layouts/ProductDetails/Base.html.twig:112
---

Une restriction de destination sert à refuser un produit selon l'adresse du client. Par exemple, un meuble que vous ne livrez qu'en France, ou un produit que la loi interdit d'envoyer dans certains pays. Vous créez un groupe de pays, puis vous y rattachez les produits concernés.

**Avant de commencer :** il vous faut un produit existant (voir [Créer un produit](/catalog/create-product/)). Un même groupe peut servir à plusieurs produits.

## Étape 1 : ouvrir la liste des restrictions

1. Dans le menu de gauche, cliquez sur **Configuration**.
2. Dans la section **Livraison**, cliquez sur **Restrictions de destination**.

![Page Configuration, carte Restrictions de destination](../../../assets/captures/fr/catalog/product-destination-restrictions/configuration-menu.png)

La liste affiche un groupe par ligne : son **Titre**, son **Code**, son **Mode**, s'il est **Actif**, le nombre de **Produits** qui y sont rattachés et sa **Position**.

![Liste des restrictions de destination](../../../assets/captures/fr/catalog/product-destination-restrictions/list.png)

## Étape 2 : créer un groupe

1. Cliquez sur **Ajouter une restriction de destination**.
2. Dans **Code**, saisissez un nom court pour vous y retrouver, par exemple `france-uniquement`. Chaque code est unique.
3. Dans **Titre**, saisissez le nom du groupe, par exemple `Livraison en France uniquement`.
4. Dans **Motif affiché à l'acheteur**, saisissez la phrase que le client lira, par exemple `Vente réservée à la France métropolitaine.`
5. Dans **Mode**, choisissez ce que fait la liste de pays (voir plus bas).
6. Laissez **Cette restriction est appliquée** cochée.
7. Cliquez sur **Créer**.

![Formulaire de création d'une restriction de destination](../../../assets/captures/fr/catalog/product-destination-restrictions/create-form.png)

Les deux modes :

- **Destinations refusées** : les pays de la liste sont interdits. Tous les autres sont servis. Exemple : une liste avec l'Allemagne pour un produit que vous ne livrez pas en Allemagne.
- **Seules ces destinations sont autorisées** : seuls les pays de la liste sont servis. Tous les autres sont refusés. Exemple : une liste avec la France métropolitaine pour un produit livré uniquement en France.

Une fois le groupe créé, la page de modification s'ouvre.

![Page de modification d'une restriction, avec le champ Mode encadré](../../../assets/captures/fr/catalog/product-destination-restrictions/group-edit.png)

Le **Titre** et le **Motif affiché à l'acheteur** se saisissent dans une langue à la fois. Le sélecteur de langue en haut de la page permet de les écrire dans chaque langue de la boutique.

## Étape 3 : lister les pays

Sur la page du groupe, le bloc **Destinations** liste les pays déjà ajoutés.

1. Dans **Ajouter un pays entier**, ouvrez **Choisir un pays...** et choisissez un pays, par exemple **France métropolitaine**.
2. Cliquez sur **Ajouter**.

![Bloc Destinations avec France métropolitaine ajoutée](../../../assets/captures/fr/catalog/product-destination-restrictions/group-destinations.png)

Pour viser une région plutôt qu'un pays entier :

1. Dans **Ajouter une région**, choisissez un pays.
2. Cliquez sur **Choisir la région**.
3. Dans la liste qui s'affiche, choisissez la région, puis cliquez sur **Ajouter**. **Tout le pays** ajoute le pays entier.

Une région est une subdivision du pays. Sur la boutique de démonstration, la France métropolitaine propose ses départements, comme **Ain** ou **Aisne**. Seuls les pays qui ont des régions dans la boutique sont proposés dans cette liste.

Pour retirer une ligne, cliquez sur **Retirer**.

## Étape 4 : rattacher le groupe à un produit

1. Dans le menu de gauche, cliquez sur **Catalogue**, puis sur **Produits**, et ouvrez la fiche du produit.
2. Dans l'onglet **Général**, descendez sous le formulaire jusqu'au bloc **Restrictions de destination**.
3. Dans **Restriction de destination**, ouvrez **Choisir une restriction de destination...** et choisissez le groupe.
4. Cliquez sur **Rattacher**.

![Bloc Restrictions de destination d'une fiche produit, avec la liste Restriction de destination et le bouton Rattacher](../../../assets/captures/fr/catalog/product-destination-restrictions/product-card.png)

Le rattachement s'enregistre tout seul, donc il n'y a pas de bouton **Enregistrer**. Le groupe s'affiche ensuite dans le bloc, avec son mode.

![Groupe rattaché à une fiche produit, avec le bouton Détacher](../../../assets/captures/fr/catalog/product-destination-restrictions/product-attached.png)

Pour retirer le produit du groupe, cliquez sur **Détacher** sur la ligne du groupe. Un produit peut appartenir à plusieurs groupes.

## Ce que voit le client

Sur la fiche du produit, la boutique indique les pays servis ou refusés, suivis de votre motif :

![Fiche produit de la boutique avec la mention Livrable uniquement vers France métropolitaine](../../../assets/captures/fr/catalog/product-destination-restrictions/shop-product.png)

Avec le mode **Destinations refusées**, la mention est « Ne peut pas être livré vers : » suivie des pays.

Quand l'adresse du client est refusée, la fiche affiche en plus « Ce produit ne peut pas être livré à votre adresse. ». Le produit est refusé à trois moments : à l'ajout au panier, à l'étape de l'adresse et à la commande. La boutique juge l'adresse de livraison, sauf pour un produit virtuel, c'est-à-dire un fichier à télécharger, pour lequel elle juge l'adresse de facturation.

## Suspendre ou supprimer un groupe

- Pour suspendre un groupe sans le perdre, décochez **Cette restriction est appliquée** sur sa page puis cliquez sur **Enregistrer**, ou cliquez sur la pastille de la colonne **Actif** dans la liste. Un groupe inactif n'interdit rien et la fiche produit le signale par **Inactif**.
- Pour le supprimer, cliquez sur l'icône de corbeille de sa ligne, puis sur **Supprimer**. Ses produits ne sont plus limités par ce groupe, mais ils le restent par les autres groupes auxquels ils sont rattachés.

## Le résultat

Le produit est refusé aux adresses que le groupe n'autorise pas, et le client lit votre motif sur la fiche. Le groupe se retrouve dans **Configuration**, **Restrictions de destination**.
