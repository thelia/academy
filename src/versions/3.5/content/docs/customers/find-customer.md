---
title: Retrouver un client
description: Chercher un client par son nom, son e-mail ou son téléphone, ou filtrer la liste des clients selon ses achats, sa date d'inscription ou son pays.
sidebar:
  order: 5
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:customers/find-customer
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:256
  - thelia-templates/default-twig:customer/list.html.twig
  - thelia-templates/default-twig:components/DataTable/DataTable.html.twig:59
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:83
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:118
  - thelia-templates/default-twig:src/Service/Customer/CustomerFilters.php:63
  - thelia-templates/default-twig:src/Service/Customer/CustomerFilters.php:128
  - thelia-templates/default-twig:src/Service/Customer/CustomerFilters.php:278
  - thelia-templates/default-twig:src/Service/Customer/CustomerFilters.php:350
  - thelia-templates/default-twig:src/Service/Customer/CustomerFilters.php:396
  - thelia-templates/default-twig:src/Service/Customer/CustomerFilters.php:409
  - thelia-templates/default-twig:src/Service/Customer/CustomerFilters.php:420
  - thelia-templates/default-twig:src/Service/Customer/CustomerPhoneSearch.php:31
  - thelia-templates/default-twig:src/Service/Customer/CustomerPhoneSearch.php:49
  - thelia-templates/default-twig:src/Service/Company/CompanyLinks.php:41
  - thelia-templates/default-twig:src/Service/Customer/CustomerListRowPresenter.php:143
  - thelia-templates/default-twig:src/Service/Customer/CustomerListRowPresenter.php:273
  - thelia-templates/default-twig:src/Repository/OrderRepository.php:62
  - thelia-templates/default-twig:src/Repository/CustomerRepository.php:494
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2493
---

La liste des clients rassemble tous les comptes de votre boutique. Une recherche et des filtres vous y font retrouver un client précis, ou un groupe de clients, par exemple ceux qui ont déjà beaucoup acheté.

**Avant de commencer :** il vous faut un compte administrateur qui a le droit de voir les clients.

## Étape 1 : ouvrir la liste des clients

1. Dans le menu à gauche, cliquez sur **Clients**. Un sous-menu s'ouvre.
2. Dans ce sous-menu, cliquez sur **Clients**.

![Le sous-menu Clients](../../../assets/captures/fr/customers/find-customer/menu.png)

La liste affiche 25 clients par page, les plus récemment inscrits en premier. Le nombre à côté du titre **Clients** est le total des clients qui correspondent à la recherche en cours.

![La liste des clients et son champ de recherche](../../../assets/captures/fr/customers/find-customer/list.png)

## Étape 2 : chercher par mot

1. Dans le champ **Recherche**, tapez un mot, par exemple `garcia`.
2. Cliquez sur **Appliquer**.

![Recherche du mot garcia](../../../assets/captures/fr/customers/find-customer/search.png)

La recherche porte sur la **Référence** du client (son numéro, du type `CUS000000000010`), son nom, son prénom, son adresse e-mail et son téléphone. Un morceau de mot suffit : `gar` trouve Garcia. Cherchez un seul mot à la fois. `Carla García` en entier ne donne rien, tapez `Carla` ou `García`.

Pour chercher par téléphone, tapez au moins 4 chiffres (le 0 du début ne compte pas), avec ou sans espaces : `0491 55` et `04 91 55 66 77` trouvent tous deux le même client de la démo.

La recherche s'inscrit sous le champ dans **Filtres actifs**. Cliquez sur la croix pour la retirer, ou sur **Remise à zéro** pour tout effacer.

## Étape 3 : utiliser les raccourcis

Trois boutons en haut à droite de la liste préparent une vue toute faite :

- **Tous les clients** : tous les clients, sans aucun filtre. C'est aussi le moyen de revenir à la liste complète.
- **Nouveaux ce mois-ci** : les clients inscrits depuis le premier jour du mois en cours.
- **Plus gros acheteurs** : les clients qui ont au moins une commande comptée (voir ci-dessous), classés du plus gros au plus petit **CA client**.

![Le raccourci Plus gros acheteurs](../../../assets/captures/fr/customers/find-customer/quick-filters.png)

Le **CA client** est le chiffre d'affaires du client, c'est-à-dire la somme de ses commandes. Seules les commandes payées, en cours de traitement et envoyées comptent. Les commandes annulées, remboursées ou impayées sont laissées de côté. Le nombre de la colonne **Commandes** suit la même règle, donc il peut être plus bas que le nombre total de commandes passées par le client.

## Étape 4 : affiner avec les filtres avancés

1. Sous le champ de recherche, cliquez sur **Filtres avancés**. Le panneau s'ouvre.
2. Réglez un ou plusieurs filtres.
3. Cliquez sur **Appliquer**.

![Le panneau des filtres avancés](../../../assets/captures/fr/customers/find-customer/advanced.png)

Les filtres se combinent, et un client doit répondre à tous ceux que vous réglez.

| Filtre | Ce qu'il fait | Exemple |
|---|---|---|
| **Newsletter** | **Abonné** : les clients inscrits à votre lettre d'information. **Désabonné** : tous les autres, y compris ceux qui ne s'y sont jamais inscrits. | **Abonné** pour préparer un envoi |
| **Commande sans compte** | **Invité** : les clients qui ont commandé sans créer de compte, ou dont le compte n'est pas encore activé. **Client inscrit** : les autres. | **Invité** pour repérer ceux qui n'ont pas de compte |
| **Vérification de TVA** | **Adresse vérifiée** : le client a une adresse dont le numéro de TVA a été vérifié récemment. **Aucune adresse vérifiée** : le contraire. | **Adresse vérifiée** pour les clients professionnels de l'Union européenne |
| **Téléphone** | Un morceau du numéro, dans le champ **Numéro partiel**. | `0612` |
| **Inscrits entre le** | Une date de début et une date de fin. | du 01/11 au 30/11 |
| **CA client** | Un minimum et un maximum, dans la devise de la boutique. | **Min** : `500` |
| **Nombre de commandes** | Un minimum et un maximum. | **Min** : `3` pour les clients fidèles |
| **Pays** | Le pays d'une adresse du client. | **France métropolitaine** |
| **Langue** | La langue du client. Cliquez sur une ou plusieurs langues. | **English** |
| **Civilité** | **M.**, **Mme**, etc. | **Mme** |
| **Groupe de clients** | Le groupe auquel appartient le client (voir [Créer des groupes de clients](/customers/customer-groups/)). | **Groupe de clients par défaut** |
| **Commercial** | Le commercial qui suit le client. Ce filtre n'apparaît que si votre boutique a des commerciaux (voir [Créer des commerciaux](/customers/set-up-sales-representatives/)). | Le nom d'un commercial |

Le **Téléphone**, les dates et les montants se règlent comme les autres. Saisissez la valeur, puis **Appliquer**. Pour un champ à deux bornes (**CA client**, **Nombre de commandes**), vous pouvez remplir une seule des deux : la limite vide n'est pas appliquée.

Le filtre **Étiquettes** propose les étiquettes que vous avez créées. Il affiche **Aucune étiquette disponible** tant que vous n'en avez pas. Le filtre **Société** n'apparaît que si votre compte a le droit de voir les sociétés.

## Étape 5 : lire et retirer les filtres actifs

Chaque filtre posé apparaît dans la ligne **Filtres actifs**, au-dessus du tableau. Le nombre dans le bouton **Filtres avancés** indique combien sont réglés dans le panneau.

![Deux filtres actifs : un CA client minimum et un nombre de commandes minimum](../../../assets/captures/fr/customers/find-customer/active-filters.png)

1. Cliquez sur un filtre de cette ligne pour le retirer seul.
2. Cliquez sur **Tout effacer** pour retirer tous les filtres.

Pour trier le tableau, cliquez sur le titre d'une colonne qui porte des flèches : **Référence**, **Client**, **Groupe**, **CA client** ou **Inscrit le**. Un second clic inverse l'ordre.

Sur un écran d'ordinateur portable, le tableau est souvent plus large que l'écran. Faites-le alors défiler vers la droite pour voir les dernières colonnes, comme la date d'inscription. Sur un écran étroit, certaines colonnes (téléphone, société, dernière commande, étiquettes, commercial) ne s'affichent pas.

## Le résultat

Le tableau n'affiche plus que les clients cherchés. Cliquez sur la **Référence** ou sur le nom d'un client pour ouvrir sa fiche, voir [Lire la fiche d'un client](/customers/read-customer/).
