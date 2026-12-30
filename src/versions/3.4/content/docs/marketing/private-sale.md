---
title: Réserver une promotion à certains clients
description: Limiter une promotion à des clients nommés ou à des groupes de clients, cacher les produits aux autres et afficher un compte à rebours avant la fin.
sidebar:
  order: 50
thelia: '3.4'
verified: 2026-12-11
sources:
  - capture:marketing/private-sale
  - thelia-templates/default-twig:sale/edit.html.twig:106
  - thelia-templates/default-twig:sale/edit.html.twig:136
  - thelia-templates/default-twig:sale/edit.html.twig:184
  - thelia-templates/default-twig:sale/edit.html.twig:208
  - thelia-templates/default-twig:sale/edit.html.twig:311
  - thelia-templates/default-twig:sale/list.html.twig:44
  - thelia-templates/default-twig:src/Form/Sale/SaleType.php:101
  - thelia-templates/default-twig:src/Form/Sale/SaleType.php:204
  - thelia-templates/default-twig:src/Form/Sale/SaleType.php:236
  - thelia/thelia:core/lib/Thelia/Action/Sale.php:152
  - thelia/thelia:core/lib/Thelia/Domain/Sale/SaleAudienceChecker.php:58
  - thelia/thelia:core/lib/Thelia/Domain/Sale/ReservedSaleVisibility.php:16
  - thelia/thelia:core/lib/Thelia/Domain/Sale/ReservedSalePriceResolver.php:24
  - thelia/thelia:core/lib/Thelia/Model/Sale.php:90
  - thelia/thelia:core/lib/Thelia/Model/Sale.php:102
  - thelia-templates/flexy:components/Layouts/ProductDetails/Base.html.twig:52
  - thelia-templates/flexy:components/Organisms/ProductCard/Base.html.twig:111
  - thelia-templates/flexy:components/Layouts/SaleShowcase/Base.html.twig:15
  - thelia-templates/default-twig:fragments/customer-multiselect.html.twig:21
  - thelia-templates/default-twig:assets/controllers/bo-multiselect-search_controller.js:11
  - thelia-templates/default-twig:src/Service/Customer/CustomerChoiceProvider.php:32
  - thelia-templates/default-twig:src/Repository/SaleRepository.php:67
  - thelia/thelia:core/lib/Thelia/Domain/Sale/SaleAudienceChecker.php:216
---

Une promotion peut ne concerner que certains clients, par exemple une vente privée à -15 % pour vos clients professionnels. Les autres clients voient les produits à leur prix normal, ou ne les voient pas du tout si vous le décidez.

**Avant de commencer :** il vous faut une promotion déjà créée, avec ses produits et sa remise, comme dans [Lancer une promotion sur des produits](/marketing/create-sale/). Il vous faut aussi le droit de consulter les clients dans votre compte administrateur. Pour réserver la promotion à un groupe, ce groupe doit exister (voir [Créer des groupes de clients](/customers/customer-groups/)).

## Étape 1 : ouvrir la promotion

1. Dans le menu à gauche, cliquez sur **Outils**.
2. Cliquez sur **Promotions**.
3. Dans la liste, cliquez sur le titre de la promotion.

Les deux blocs de ce tutoriel, **Ciblage** et **Compte à rebours**, se trouvent sur la fiche de la promotion.

## Étape 2 : choisir à qui elle s'adresse

Le bloc **Ciblage** propose la question **À qui s'adresse cette promotion** avec trois réponses :

- **Publique** : tous les visiteurs, connectés ou non. C'est le choix d'une promotion ordinaire.
- **Réservée à des clients nommés** : seuls les clients que vous désignez.
- **Réservée à des groupes de clients** : tous les clients des groupes que vous désignez.

### Réserver à des clients nommés

![Bloc Ciblage : réservée à des clients nommés, un client sélectionné](../../../assets/captures/fr/marketing/private-sale/audience.png)

1. Cochez **Réservée à des clients nommés**. La liste **Clients auxquels cette promotion est réservée** apparaît.
2. Pour retrouver un client, saisissez une partie de son nom, de sa référence ou de son e-mail dans **Filtrer (nom, réf., e-mail)…**. La liste montre seulement les 50 derniers clients et ceux déjà sélectionnés, et le filtre cherche dans cette liste uniquement : un client plus ancien n'y figure pas. Pour viser des clients plus anciens, réservez la promotion à un groupe.
3. Cliquez sur un client pour le sélectionner. Pour en choisir plusieurs, maintenez Ctrl (Cmd sur Mac) en cliquant.

Le texte **Actuellement ciblés** indique combien de clients étaient retenus au dernier enregistrement. Il en faut au moins un. Sans client, l'enregistrement est refusé et un message vous demande de sélectionner des clients ou de laisser la promotion publique.

### Réserver à des groupes de clients

Un groupe réunit des clients qui ont les mêmes conditions, par exemple les professionnels. Chaque client est placé dans un groupe depuis sa fiche.

![Bloc Ciblage : réservée à des groupes de clients](../../../assets/captures/fr/marketing/private-sale/groups.png)

1. Cochez **Réservée à des groupes de clients**. La liste des groupes apparaît.
2. Cliquez sur un groupe, par exemple **Professionnels**. Pour en choisir plusieurs, maintenez Ctrl (Cmd sur Mac) en cliquant.

Un groupe est obligatoire, comme un client pour l'autre mode. Un client placé plus tard dans le groupe profite de la promotion tout de suite, et un client sorti du groupe la perd.

### Ce que voit chaque visiteur

- Un client désigné, ou membre d'un groupe désigné, doit être connecté à son compte pour obtenir le prix réservé. Un visiteur sans compte ne l'obtient pas.
- Un client qui a commandé sans créer de compte (compte invité) ne fait partie d'aucun groupe, donc une promotion réservée à des groupes ne s'applique pas à lui.
- Le prix réservé se calcule pour chaque client au moment où il consulte la boutique. Il n'est pas écrit sur la fiche du produit, qui garde son prix normal pour tout le monde.
- Les autres visiteurs voient les produits à leur prix normal.

### Cacher les produits aux autres clients

Sous la liste, le réglage **Masquer les produits remisés aux clients auxquels la promotion n'est pas réservée** est décoché par défaut. Coché, les produits de la promotion n'existent plus dans la boutique pour tous ceux qui ne sont pas désignés, ce qui en fait une vente privée au sens strict. Décoché, les produits restent visibles à leur prix normal.

## Étape 3 : afficher un compte à rebours

Un compte à rebours est un décompte affiché dans la boutique jusqu'à la fin de la promotion. Il pousse à acheter avant la date limite.

![Bloc Compte à rebours : un nombre d'heures avant la date de fin, 48](../../../assets/captures/fr/marketing/private-sale/countdown.png)

1. Dans **Compte à rebours**, choisissez un des trois réglages :
   - **Aucun compte à rebours** (le réglage par défaut).
   - **Un nombre d'heures avant la date de fin** : le décompte apparaît pendant les dernières heures seulement.
   - **Dès l'ouverture de la promotion** : le décompte apparaît dès que la promotion commence.
2. Avec le deuxième choix, un champ **Heures avant la date de fin** apparaît. Saisissez par exemple `48` : le décompte s'affiche pendant les 48 dernières heures. Le minimum est 1.

Le compte à rebours a besoin d'une **Date de fin** dans le bloc **Paramètres** (voir l'étape 6 de [Lancer une promotion sur des produits](/marketing/create-sale/)). Sans date de fin, l'enregistrement est refusé avec un message qui vous le dit.

Il n'apparaît jamais avant la **Date de début**. Avec le thème Flexy, il se voit sur la fiche du produit, sur sa vignette dans les listes et sur la page de la promotion.

## Étape 4 : enregistrer

1. Cochez **Activer cette promotion** (bloc **Paramètres**) quand vous voulez la mettre en ligne, ou laissez le contrôle d'activation suivre les dates, comme pour toute promotion.
2. Cliquez sur **Enregistrer** en haut à droite.

Une promotion réservée ne change aucun prix dans le catalogue et l'activer ne modifie pas les fiches produit.

## Si le client désigné disparaît

Si vous supprimez le dernier client désigné, la promotion reste réservée mais plus personne n'y a droit. La liste l'affiche alors avec la mention **Réservée · aucun client** en rouge, et la fiche vous propose de sélectionner de nouveau des clients ou de rendre la promotion publique.

Si vous supprimez le dernier groupe désigné, la fiche affiche un avertissement du même type : plus aucun groupe n'est ciblé. Elle vous propose de choisir de nouveau des groupes ou de rendre la promotion publique.

## Le résultat

Dans la liste des promotions, la ligne porte une pastille jaune, par exemple **Réservée · 1 client(s)**, qui rappelle que la promotion est réservée et à combien de clients.

Dans la version 3.4, une promotion réservée à des groupes porte à tort la pastille rouge **Réservée · aucun client**, même quand un groupe est choisi : vérifiez son ciblage sur sa fiche.

![La promotion réservée dans la liste, avec la pastille Réservée](../../../assets/captures/fr/marketing/private-sale/result.png)

Les clients désignés qui se connectent voient le prix remisé. Pour vérifier, connectez-vous à la boutique avec le compte d'un de ces clients.
