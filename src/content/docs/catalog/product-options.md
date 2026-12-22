---
title: Proposer des options payantes sur un produit
description: Vendre une gravure, un message, une date ou un fichier à imprimer avec un produit, et choisir le supplément demandé au client.
sidebar:
  order: 225
thelia: '3.5.0'
verified: 2026-12-22
sources:
  - thelia-modules/Option:Readme.md
  - thelia-modules/Option:I18n/fr_FR.php
  - thelia-modules/Option:Enum/OptionInputType.php:41
  - thelia-modules/Option:templates/backOffice/default-twig/Option/option-configuration.html.twig
  - thelia-modules/Option:templates/backOffice/default-twig/edit/option-update.html.twig
  - thelia-modules/Option:templates/backOffice/default-twig/product/product-option-tab.html.twig
  - thelia-modules/Option:Service/OptionPricer.php
  - thelia-modules/Option:Service/File/OptionFilePolicy.php:28
  - thelia-modules/Option:Service/File/OptionFileStorage.php
  - thelia-modules/Option:Service/File/OptionFileAccess.php
  - thelia-modules/Option:Service/File/OptionFilePurger.php:31
  - thelia-modules/Option:Service/File/OptionUploadLimiter.php:26
  - thelia-modules/Option:Controller/Back/OptionFileController.php
  - thelia-modules/Option:Service/Front/CartItemOptionsEditor.php
  - thelia-modules/Option:Service/Front/ProductOptionsService.php
  - thelia-modules/Option:EventListeners/CartFindItemListener.php
  - thelia-modules/Option:EventListeners/OrderOptionGuardListener.php
  - thelia-modules/Option:Hook/DocumentOptionValueHook.php
  - thelia-templates/flexy:components/Organisms/PseSelector/Base.html.twig
  - thelia/thelia:core/lib/Thelia/Domain/Cart/Service/CartPriceGuard.php
---

Une option est un service ou un ajout payant vendu avec un produit : un emballage cadeau, une gravure, une garantie. Le client la choisit sur la page du produit. Elle peut aussi lui demander un texte, une date ou un fichier.

**Avant de commencer :** il faut le module Option en version 3.1.0, activé (voir [Installer, activer ou désactiver un module](/settings/manage-modules/)), et un produit existant (voir [Créer un produit](/catalog/create-product/)).

## Étape 1 : créer l'option

1. Dans le menu, cliquez sur **Modules**, puis sur **Modules**.
2. Ouvrez la configuration du module **Option**.
3. Dans le bloc **Options payantes**, cliquez sur **Ajouter une option**.
4. Saisissez la **Référence de l'option**, par exemple `GRAVURE`.
5. Saisissez le **Titre de l'option**, par exemple `Gravure du prénom`.
6. Choisissez la **Règle de taxe pour cette option**, c'est-à-dire la TVA appliquée.
7. Saisissez le **Prix**, hors taxes.
8. Dans **Saisie du client**, choisissez ce que le client doit donner.
9. Cochez **Option obligatoire** si le produit ne peut pas être acheté sans elle.
10. Cliquez sur **Créer**.

| Saisie du client | Ce que le client fait | Exemple |
|---|---|---|
| **Case à cocher** | Il coche l'option | Emballage cadeau |
| **Texte court** | Il écrit 50 caractères au plus | Prénom à graver |
| **Texte long** | Il écrit 2 000 caractères au plus | Message d'une carte |
| **Liste de choix** | Il choisit une ligne d'une liste | Couleur du ruban |
| **Date** | Il choisit une date | Date à broder |
| **Fichier** | Il envoie un fichier | Photo à imprimer |

Pour une **Date**, la boutique accepte toute date, même passée.

## Étape 2 : régler le supplément et les choix

1. Dans la liste des options, cliquez sur le titre de l'option.
2. Ouvrez l'onglet **Saisie du client**.
3. Dans **Supplément**, choisissez comment le montant est calculé.
4. Pour une liste, cliquez sur **Ajouter un choix**, puis saisissez son titre et son supplément.
5. Cliquez sur **Enregistrer**.

Il existe deux sortes de supplément :

- **Fixe : le prix de l'option**. Le client paie le prix saisi pour l'option, par exemple 8 € hors taxes.
- **Proportionnel : un pourcentage du prix du produit**. Saisissez alors le **Pourcentage du prix hors taxes du produit**, par exemple `10` pour une garantie.

Chaque choix d'une liste a son propre supplément, ajouté à celui de l'option. C'est un montant hors taxes avec un supplément fixe, et un pourcentage avec un supplément proportionnel. Une liste sans aucun choix n'apparaît pas sur la boutique.

Le supplément compte pour chaque exemplaire. Deux produits gravés coûtent deux suppléments.

## Étape 3 : rattacher l'option à un produit

1. Ouvrez la fiche du produit, puis l'onglet **Options**.
2. Dans **Gestion des options payantes**, choisissez l'option.
3. Cliquez sur **Appliquer**.

Pour proposer l'option sur plusieurs produits à la fois, rattachez-la à une catégorie ou à un gabarit (le modèle commun à des produits du même type).

Une option qui n'est pas **En ligne** (onglet **Général** de l'option) n'est pas proposée.

## Ce que voit le client

Les options apparaissent sur la page du produit, avec leur supplément. Une option obligatoire porte une étoile quand le client doit saisir quelque chose. Sans réponse, le produit n'entre pas dans le panier.

Avec une version à jour du thème Flexy, le prix affiché sur la page suit les réponses du client. Il voit ainsi le montant avant d'ajouter le produit au panier.

Deux ajouts du même produit avec des réponses différentes font deux lignes du panier.

Dans le panier, **Modifier les options** permet de changer une réponse, puis **Enregistrer les options**. Ce lien n'existe pas pour un cadeau offert, un devis ou un panier en attente de validation.

Si vous rendez une option obligatoire après la mise au panier, le client doit y répondre avant de payer.

## Les fichiers envoyés par les clients

Par défaut, la boutique accepte les fichiers PDF, JPG, JPEG et PNG, de 5 Mo au plus. Pour changer ces limites :

1. Sur la page de configuration du module, repérez le bloc **Fichiers joints**.
2. Modifiez **Extensions acceptées, séparées par des virgules** ou **Taille maximale, en Mo** (100 au plus).
3. Cliquez sur **Enregistrer**.

Les fichiers sont privés. Vous les téléchargez depuis la commande, si votre compte a le droit de voir les commandes. Un client ne peut télécharger que les fichiers de son panier ou de ses commandes.

Les limites à connaître :

- Le contenu du fichier doit correspondre à son extension.
- La boutique ne cherche pas les virus. Ouvrez les fichiers reçus avec un antivirus à jour.
- Votre hébergement peut imposer une taille maximale plus basse.
- Une même adresse Internet peut envoyer 20 fichiers en 10 minutes.
- Un fichier resté hors de tout panier et de toute commande est supprimé après 48 heures, au passage du nettoyage automatique. Demandez à la personne qui gère votre site s'il est programmé.

## Les réponses sur les documents

Dans la commande, chaque option a sa propre ligne, avec son prix. La réponse du client est écrite dessous :

- sur la facture ;
- sur le bon de livraison ;
- dans l'e-mail de confirmation envoyé au client ;
- dans l'e-mail qui vous annonce la commande.

Pour un fichier, ces documents donnent son nom.

## À savoir

- Le poids d'une option ne compte pas dans les frais de port.
- Si votre boutique a des prix par groupe de clients, une commande avec une option payante est refusée au paiement. N'utilisez pas d'option payante dans ce cas.
- Une application ou un site séparé peut aussi ajouter un produit avec ses options par l'API, à partir de Thelia 3.3.

## Le résultat

L'option est proposée sur la page du produit. Après un achat, vous retrouvez l'option, son prix et la réponse du client dans la commande.
