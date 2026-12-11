---
title: Lire la fiche d'un client
description: Ouvrir la fiche d'un client pour voir ce qu'il a acheté, ses adresses et son panier en cours.
sidebar:
  order: 10
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:customers/read-customer
  - thelia-templates/default-twig:customer/edit.html.twig:34
  - thelia-templates/default-twig:customer/edit.html.twig:43
  - thelia-templates/default-twig:customer/edit.html.twig:49
  - thelia-templates/default-twig:customer/edit.html.twig:59
  - thelia-templates/default-twig:customer/edit.html.twig:70
  - thelia-templates/default-twig:customer/edit.html.twig:82
  - thelia-templates/default-twig:customer/edit.html.twig:304
  - thelia-templates/default-twig:customer/edit.html.twig:332
  - thelia-templates/default-twig:customer/edit.html.twig:366
  - thelia-templates/default-twig:customer/edit.html.twig:413
  - thelia-templates/default-twig:customer/edit.html.twig:462
  - thelia-templates/default-twig:customer/edit.html.twig:517
  - thelia-templates/default-twig:customer/edit.html.twig:570
  - thelia-templates/default-twig:customer/_kpi_band.html.twig:29
  - thelia-templates/default-twig:customer/_carts_section.html.twig:66
  - thelia-templates/default-twig:customer/_carts_section.html.twig:74
  - thelia-templates/default-twig:src/Service/Customer/CustomerCartsProvider.php:30
  - thelia-templates/default-twig:src/Service/Customer/CustomerCartsProvider.php:42
  - thelia-templates/default-twig:src/Service/Customer/CustomerCartsProvider.php:55
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:248
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:586
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:820
  - thelia-templates/default-twig:src/Repository/CustomerRepository.php:582
  - thelia-templates/default-twig:src/Repository/OrderRepository.php:62
  - thelia-templates/default-twig:src/Service/Customer/CustomerOverviewProvider.php:47
  - thelia-templates/default-twig:src/Service/Customer/CustomerOverviewProvider.php:98
  - thelia-templates/default-twig:src/Service/Customer/CustomerListRowPresenter.php:96
  - thelia-templates/default-twig:src/Service/Customer/CustomerListRowPresenter.php:106
  - thelia-templates/default-twig:src/Service/Customer/CustomerPaymentMethodsProvider.php:36
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2493
---

La fiche d'un client rassemble sur une seule page ce que la boutique sait de lui : ses coordonnées, ses commandes, ses adresses, son panier. Elle sert par exemple quand un client téléphone pour une commande : vous voyez tout de suite ce qu'il a acheté et à quelle adresse.

**Avant de commencer :** il vous faut un compte administrateur qui a le droit de voir les clients. Sans le droit de voir les commandes, la fiche n'affiche ni les chiffres d'achat ni la liste des commandes.

## Étape 1 : ouvrir la fiche

1. Dans le menu à gauche, cliquez sur **Clients**, puis sur **Clients**.
2. Cliquez sur la **Référence** du client (par exemple `CUS000000000003`) ou sur son nom.

![La liste des clients, avec la référence d'un client encadrée](../../../assets/captures/fr/customers/read-customer/open.png)

Pour trouver un client dans une longue liste, voir [Retrouver un client](/customers/find-customer/).

## Étape 2 : lire l'en-tête

La fiche s'ouvre sur le titre **Modifier le client**, suivi du nom et de la référence du client. Un client qui a commandé sans créer de compte porte en plus le repère **Commande passée sans création de compte**.

À droite du titre, trois boutons et deux flèches :

- **Envoyer un lien de réinitialisation du mot de passe** : voir [Envoyer un lien de réinitialisation de mot de passe](/customers/send-password-link/). Le bouton n'est pas proposé pour un client sans compte.
- **Compte** : le solde de crédit du client, voir [Créditer ou débiter un client à la main](/customers/credit-a-customer/). Il n'apparaît que si votre compte a ce droit.
- **Créer un devis** : crée un devis pour ce client. Il n'est pas proposé pour un client sans compte.
- Les flèches **<** et **>** ouvrent le client précédent ou le suivant, dans l'ordre des références. Elles ignorent la recherche et les filtres de la liste.

![L'en-tête de la fiche](../../../assets/captures/fr/customers/read-customer/sheet.png)

## Étape 3 : lire la vue d'ensemble

Six tuiles résument le client. Passez la souris sur le petit **i** d'une tuile pour lire sa définition.

![Les tuiles de la vue d'ensemble](../../../assets/captures/fr/customers/read-customer/overview.png)

| Tuile | Ce qu'elle montre |
|---|---|
| **CA client** | Le chiffre d'affaires du client : la somme de ses commandes (CA veut dire chiffre d'affaires). |
| **Commandes** | Le nombre de commandes comptées. Une note du type **1 autre(s) non comptée(s)** indique combien de commandes sont laissées de côté. |
| **Panier moyen** | Le CA client divisé par le nombre de commandes comptées. Le panier moyen est la dépense moyenne par commande. |
| **Première commande** | La date de la première commande comptée. **Jamais** si le client n'en a aucune. |
| **Dernière commande** | La date de la dernière commande comptée. |
| **Client depuis** | L'ancienneté du compte (jours, mois ou années), avec sa date de création en dessous. **Moins d'un jour** pour un compte créé aujourd'hui. |

Seules les commandes payées, en cours de traitement et envoyées sont comptées. Les commandes annulées, remboursées ou impayées sont laissées de côté : c'est la même règle que sur le tableau de bord.

## Étape 4 : lire les coordonnées

Sous la vue d'ensemble, le formulaire montre ce que la boutique a enregistré sur le client. C'est le même formulaire qui sert à le modifier, voir [Créer ou modifier un client à la main](/customers/create-customer/).

![Le formulaire de la fiche](../../../assets/captures/fr/customers/read-customer/form.png)

Il se découpe en cartes :

- **Informations personnelles** : civilité (**Titre**), prénom, nom et adresse e-mail.
- **Réinitialiser le mot de passe** : deux champs à remplir seulement pour donner vous-même un nouveau mot de passe au client.
- **Adresse par défaut** : l'adresse principale du client, celle que la boutique propose en premier à ses commandes.
- **Contact** : téléphone fixe et numéro de portable.
- **Société** : le nom de l'entreprise, son numéro d'immatriculation (en France, le SIRET) et son numéro de TVA, pour un client professionnel.
- **Étiquettes** : les mots-clés que vous posez sur le client, voir [Classer ses clients avec des étiquettes](/customers/tag-customers/).
- **Préférences** : langue, remise, case revendeur et groupe de clients (voir [Créer des groupes de clients](/customers/customer-groups/)).

Le bas de la colonne de droite indique la date d'inscription : **Inscrit le**. Les listes de choix du pays et du groupe de clients de ce formulaire s'affichent dans la langue par défaut de la boutique, ici l'anglais (**France metropolitan**, **Default customer group**), même si le back-office est en français.

## Étape 5 : lire les adresses

Sous le formulaire, la section **Adresses** liste toutes les adresses du client. Le nombre à côté du titre est leur total. L'adresse marquée **Défaut** est son adresse par défaut.

![Les adresses d'un client](../../../assets/captures/fr/customers/read-customer/addresses.png)

Un client peut avoir plusieurs adresses, par exemple une pour la livraison et une pour la facturation. Pour les ajouter, les modifier ou changer l'adresse par défaut, voir [Gérer les adresses d'un client](/customers/customer-addresses/).

## Étape 6 : lire les commandes

La section **Commandes** liste les commandes du client, de la plus récente à la plus ancienne : **Référence**, **Date**, **État** et **Total**. Elle affiche toutes les commandes, y compris les impayées, alors que les tuiles de la vue d'ensemble ne comptent pas ces dernières. Une page contient 20 commandes, avec une pagination en dessous.

1. Cliquez sur la référence d'une commande, ou sur l'œil dans la colonne **Actions**, pour ouvrir la commande.

![Les commandes d'un client](../../../assets/captures/fr/customers/read-customer/orders.png)

Les états de commande de cette liste (**Not paid**, **Paid**, **Sent**) s'affichent en anglais, même si le back-office est en français.

## Étape 7 : lire les paniers

Un panier est la sélection de produits qu'un client a mise de côté avant de commander. La section **Paniers** est repliée : cliquez sur son titre pour l'ouvrir.

![Les paniers d'un client](../../../assets/captures/fr/customers/read-customer/carts.png)

- **Panier en cours** : le panier que le client a utilisé dans les dernières 24 heures, avec la date de sa dernière activité et le total hors taxes (**HT**, c'est-à-dire sans la TVA). Cliquez sur le nom d'un produit pour ouvrir sa fiche. Un produit offert ou en promotion porte le repère **Proposé** ou **Promo**.
- **Paniers abandonnés** : les paniers que le client n'a pas transformés en commande et qu'il n'a plus touchés depuis plus de 24 heures.

La boutique supprime les paniers sans commande au bout d'un certain nombre de jours (60 par défaut, c'est la durée affichée en bas de la section) : un panier plus ancien ne peut plus être affiché.

## Étape 8 : repérer les autres sections

D'autres sections complètent la fiche, selon les droits de votre compte. **Société**, **Moyens de paiement** et **Abonnements** se trouvent entre les adresses et les commandes ; **Données personnelles** est la dernière section de la fiche.

- **Société** : l'entreprise à laquelle le client est rattaché (compte professionnel) ou **Ce client n'appartient à aucune société.**
- **Moyens de paiement** : les moyens de paiement que le client a enregistrés sur votre boutique, par exemple une carte. Sur la démonstration, la section affiche **Ce client n'a enregistré aucun moyen de paiement.**
- **Abonnements** : les abonnements du client.
- **Données personnelles** : le téléchargement des données du client et son anonymisation, voir [Exporter ou anonymiser les données d'un client (RGPD)](/customers/personal-data/).

![Les moyens de paiement enregistrés](../../../assets/captures/fr/customers/read-customer/payment-methods.png)

![La section des données personnelles](../../../assets/captures/fr/customers/read-customer/personal-data.png)

Un module peut ajouter ses propres sections à la fiche.

## Le résultat

Vous avez devant vous le profil complet du client : ce qu'il a dépensé, ses coordonnées, ses adresses et ses paniers. Pour modifier une information, changez-la dans le formulaire puis cliquez sur **Enregistrer** en bas du formulaire.
