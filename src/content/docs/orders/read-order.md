---
title: Lire le détail d'une commande
description: Retrouver dans une commande ce que le client a acheté, où l'envoyer, ce qu'il a payé et où en est l'expédition.
sidebar:
  order: 20
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/read-order
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:129
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:168
  - thelia-templates/default-twig:components/DataTable/DataTable.html.twig:58
  - thelia-templates/default-twig:order/detail.html.twig:22
  - thelia-templates/default-twig:order/detail.html.twig:38
  - thelia-templates/default-twig:order/detail.html.twig:64
  - thelia-templates/default-twig:order/detail.html.twig:105
  - thelia-templates/default-twig:order/detail.html.twig:140
  - thelia-templates/default-twig:order/detail.html.twig:194
  - thelia-templates/default-twig:order/detail.html.twig:255
  - thelia-templates/default-twig:order/detail.html.twig:305
  - thelia-templates/default-twig:order/detail.html.twig:374
  - thelia-templates/default-twig:order/detail.html.twig:426
  - thelia-templates/default-twig:order/detail.html.twig:396
  - thelia-templates/default-twig:order/detail.html.twig:442
  - thelia-templates/default-twig:order/detail.html.twig:479
  - thelia-templates/default-twig:order/detail.html.twig:493
  - thelia-templates/default-twig:order/detail.html.twig:511
  - thelia-templates/default-twig:order/detail.html.twig:532
  - thelia-templates/default-twig:order/detail.html.twig:559
  - thelia-templates/default-twig:order/detail.html.twig:615
  - thelia-templates/default-twig:order/_address_card.html.twig:1
  - thelia-templates/default-twig:order/_shipments_tab.html.twig:25
  - thelia-templates/default-twig:order/_shipments_tab.html.twig:48
  - thelia-templates/default-twig:order/_shipments_tab.html.twig:59
  - thelia-templates/default-twig:order/_history_card.html.twig:17
  - thelia-templates/default-twig:translations/messages.fr_FR.php:1565
  - thelia/thelia:core/lib/Thelia/Model/Order.php:147
  - thelia-templates/default-twig:order/detail.html.twig:154
  - thelia-templates/default-twig:order/detail.html.twig:162
  - thelia-templates/default-twig:order/detail.html.twig:183
  - thelia-templates/default-twig:src/Service/Order/OrderEditContextBuilder.php:55
  - thelia-templates/default-twig:translations/messages.fr_FR.php:3839
  - thelia-templates/default-twig:order/_amount_breakdown.html.twig
  - thelia-modules/DuplicateOrder:README.md
---

Une commande rassemble les produits achetés, les adresses, le paiement et la livraison, donc tout ce qu'il faut pour préparer un colis. Ce tutoriel vous guide dans cet écran bloc par bloc, avec la commande de démonstration ORD000000000004.

**Avant de commencer :** il vous faut une commande dans la boutique. Pour la retrouver, voir [Suivre ses commandes](/orders/list-orders/).

## Étape 1 : ouvrir la commande

1. Dans le menu à gauche, cliquez sur **Commandes**, puis sur **Toutes les commandes**.
2. Cliquez sur la référence de la commande, par exemple **ORD000000000004**.

![Détail d'une commande](../../../assets/captures/fr/orders/read-order/detail.png)

La page se lit en deux colonnes. La colonne de gauche contient trois onglets et l'historique. Celle de droite donne les totaux, le client, le paiement et la livraison.

## Étape 2 : lire l'en-tête

![En-tête de la commande](../../../assets/captures/fr/orders/read-order/header.png)

De haut en bas :

- le titre **Commande** et sa référence ;
- une pastille avec le statut (ici **Payée**) et la date à laquelle le client a commandé ;
- la liste **Statut des commandes** et le bouton **Mettre à jour**, qui servent à faire avancer la commande, voir [Faire avancer une commande](/orders/process-order/) ;
- les deux flèches, qui ouvrent la commande précédente ou la suivante ;
- le bouton **Facture**, présent sur une commande payée, même annulée ou remboursée depuis, et les boutons **Bon de livraison** et **Bon de préparation**, voir [Imprimer la facture et le bon de livraison](/orders/print-documents/) ;
- le bouton **Annuler la commande**, qui n'apparaît que si la commande peut encore être annulée.

## Étape 3 : lire les produits commandés

L'onglet **Produits commandés** est ouvert d'office. Il liste ce que le client a acheté.

![Onglet Produits commandés](../../../assets/captures/fr/orders/read-order/products.png)

Chaque ligne indique le produit, avec sa référence, par exemple **PROD010**. Un clic sur le nom ouvre la fiche du produit. Un produit commandé en précommande porte le badge **Précommande**. Un pack porte le badge **Pack**, et ses produits sont listés dessous sans prix, avec le badge **Inclus dans le pack**.

Si votre profil a le droit de modifier les commandes, le bouton **Modifier la commande** se trouve au-dessus du tableau, voir [Modifier les produits d'une commande](/orders/edit-order-lines/).

Quand la commande ne peut plus être modifiée, une ligne en donne la raison à la place du bouton, soit **Cette commande ne peut plus être modifiée : une facture a été émise.**, soit **Cette commande ne peut plus être modifiée : son statut ne le permet pas.**

Les colonnes se lisent ainsi :

- **Produit** : le produit, sa référence et ses options ;
- **Qté** : le nombre d'exemplaires commandés ;
- **Expédition** : le nombre déjà parti sur le nombre commandé, par exemple 0 / 4 ;
- **Prix unitaire** : le prix d'une unité, hors taxes, puis la taxe, puis le prix taxes comprises ;
- **Total** : le même détail pour toute la ligne.

![Tableau des articles, avec les colonnes Prix unitaire et Total](../../../assets/captures/fr/orders/read-order/products-end.png)

HT veut dire hors taxes et TTC toutes taxes comprises. La taxe est ici la TVA, voir [Régler la TVA](/settings/tax-rules/).

Sous le tableau, le bloc **Détail des taxes** liste les taxes des articles et de la livraison.

## Étape 4 : vérifier les adresses

1. Cliquez sur l'onglet **Facturation et livraison**.

![Onglet Facturation et livraison](../../../assets/captures/fr/orders/read-order/billing.png)

L'onglet contient :

- **Gestion de la commande** : le champ **Référence de suivi**, où se saisit le numéro de suivi du colis ;
- **Règlements** : les paiements reçus, seulement pour une commande payée à crédit ;
- **Société** : la société de l'acheteur, seulement pour une commande passée au nom d'une société ;
- **Adresse de facturation** : le nom et l'adresse à mettre sur la facture ;
- **Adresse de livraison** : l'adresse où envoyer le colis.

Chaque adresse affiche le titre (**Madame**), le nom, l'adresse, le code postal, la ville et le pays. Le bouton **Modifier** permet de corriger une adresse.

## Étape 5 : suivre les expéditions

1. Cliquez sur l'onglet **Expéditions**.

![Onglet Expéditions](../../../assets/captures/fr/orders/read-order/shipments.png)

Le bloc **Expéditions** liste les colis déclarés pour cette commande, avec leur état. Tant qu'aucun colis n'est déclaré, il affiche **Rien n'est encore parti.** Le bloc **Nouvelle expédition** sert à déclarer un colis, voir [Expédier une commande](/orders/ship-order/).

La capture suivante montre une autre commande, ORD000000000005, expédiée pour l'exemple. Une ligne par colis donne :

- sa référence, **ORD000000000005-1**, et la date de départ (**Expédiée le** …) ;
- son état, **Expédiée** ;
- le transporteur, avec le numéro de suivi dessous ;
- les produits du colis, avec leur quantité.

![Colis expédié dans l'onglet Expéditions](../../../assets/captures/fr/orders/read-order/shipments-shipped.png)

## Étape 6 : lire la colonne de droite

Le bloc **Totaux** résume les montants.

![Totaux de la commande](../../../assets/captures/fr/orders/read-order/totals.png)

- **Total HT** : la somme des produits sans taxe ;
- **Total TTC avant remise** : la même somme, taxes comprises ;
- **Remise TTC** : le montant des remises, affiché seulement quand la commande en a une ;
- **Total TTC après remise** : le montant une fois les remises déduites. Il est identique au précédent quand le client n'a pas de remise ;
- **Livraison TTC** : les frais de port ;
- **Total commande TTC** : ce que le client doit payer ;
- **Poids total** : le poids des produits.

Plus bas, le bloc **Client** donne son nom, sa référence et son adresse e-mail. Un clic sur son nom ouvre sa fiche.

Le bloc **Paiement** indique le moyen choisi, ici **Chèque**, et si la commande est payée.

![Paiement de la commande](../../../assets/captures/fr/orders/read-order/payment.png)

Il affiche aussi la **Référence de transaction** quand le paiement en a une (ici **Aucune transaction pour cette commande**). La mention **Payée, saisie à la main** signale un paiement qu'aucun prestataire n'a confirmé, parce qu'un administrateur a passé la commande en payée ou a saisi lui-même le résultat.

Une fois la commande payée, le bloc ajoute la **Date de facture**, et la **Référence de facture** quand un numéro de facture a été attribué. Le **Journal des paiements**, dans le même bloc, liste les mouvements d'argent de la commande, voir [Suivre les paiements d'une commande](/orders/payment-journal/).

Le bloc **Livraison** donne le mode de livraison choisi, ici **Livraison Personnalisée**. Il ajoute la **Référence de suivi** une fois saisie.

Selon la commande et votre profil, d'autres blocs s'ajoutent :

- **Marge**, si votre profil peut voir les prix d'achat ;
- **Codes promo**, si le client en a utilisé ;
- **Cadeau**, s'il a choisi un service cadeau ou écrit un message pour le destinataire ;
- **Consentements**, s'il a accepté ou refusé des consentements pendant la commande ;
- **Commandes fournisseur**, pour les achats passés à vos fournisseurs à cause de cette commande.

Tout en bas de la colonne de gauche, le bloc **Historique** garde la trace de ce qui s'est passé sur la commande, du plus récent au plus ancien. Le champ **Ajouter une note** permet d'y écrire un commentaire.

![Historique de la commande](../../../assets/captures/fr/orders/read-order/history.png)

Sur cette commande, le bloc est vide (compteur à 0). Sur ORD000000000005, expédiée pour l'exemple, il compte six lignes. Chacune dit ce qui s'est passé, qui l'a fait et quand, par exemple **Statut : Traitement → Envoyée** ou **Référence de suivi : 6A12345678901**.

![Historique d'une commande expédiée](../../../assets/captures/fr/orders/read-order/history-shipped.png)

## Ce que le client peut faire de sa commande

Si le module DuplicateOrder est installé, le client trouve sur la page de sa commande, dans son compte, le bouton **Renouveler ma commande**. Après sa confirmation, son panier est vidé et rempli avec les produits de la commande.

Un produit qui n'est plus vendu ou en rupture de stock n'est pas repris. S'il en reste trop peu en stock, il est repris dans la quantité disponible. La page du panier signale ces différences.

## Le résultat

Vous savez où trouver chaque information. Les produits sont dans le premier onglet, les adresses dans le deuxième et les colis dans le troisième. Les montants et le paiement se lisent à droite.
