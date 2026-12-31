---
title: Proposer des options payantes sur un produit
description: Vendre une gravure, un message, une date ou un fichier à imprimer avec un produit, et choisir le supplément demandé au client.
sidebar:
  order: 225
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/product-options
  - thelia-modules/Option:Readme.md
  - thelia-modules/Option:CHANGELOG.md
  - thelia-modules/Option:composer.json
  - thelia-modules/Option:I18n/fr_FR.php
  - thelia-modules/Option:Enum/OptionInputType.php:41
  - thelia-modules/Option:templates/backOffice/default-twig/Option/option-configuration.html.twig
  - thelia-modules/Option:templates/backOffice/default-twig/edit/option-update.html.twig
  - thelia-modules/Option:templates/backOffice/default-twig/product/product-option-tab.html.twig
  - thelia-modules/Option:Service/OptionPricer.php
  - thelia-modules/Option:Service/File/OptionFilePolicy.php:28
  - thelia-modules/Option:Service/File/OptionFileStorage.php
  - thelia-modules/Option:Service/File/OptionFileAccess.php
  - thelia-modules/Option:Service/File/OptionFilePurger.php:30
  - thelia-modules/Option:Service/File/OptionUploadLimiter.php:26
  - thelia-modules/Option:Controller/Back/OptionFileController.php
  - thelia-modules/Option:Service/Front/CartItemOptionsEditor.php
  - thelia-modules/Option:Service/Front/ProductOptionsService.php
  - thelia-modules/Option:EventListeners/CartFindItemListener.php
  - thelia-modules/Option:EventListeners/OrderOptionGuardListener.php
  - thelia-modules/Option:Hook/DocumentOptionValueHook.php
  - thelia-templates/flexy:components/Organisms/PseSelector/Base.html.twig
  - thelia/thelia:core/lib/Thelia/Domain/Cart/Service/CartPriceGuard.php
  - thelia/thelia:core/lib/Thelia/Domain/Cart/Service/CartLineSupplementProviderInterface.php
---

Une option est un service ou un ajout payant vendu avec un produit : un emballage cadeau, une gravure, une garantie. Le client la choisit sur la page du produit. Elle peut aussi lui demander un texte, une date ou un fichier.

**Avant de commencer :** il faut Thelia 3.1 au minimum, le module Option en version 3.1.0 ou plus récente, activé (voir [Installer, activer ou désactiver un module](/settings/manage-modules/)), et un produit existant (voir [Créer un produit](/catalog/create-product/)).

## Étape 1 : créer l'option

1. Dans le menu de gauche, cliquez sur **Options**.
2. Dans le bloc **Options payantes**, cliquez sur **Ajouter une option**.

![Bloc Options payantes avec le bouton Ajouter une option encadré](../../../assets/captures/fr/catalog/product-options/list.png)

3. Saisissez la **Référence de l'option**, par exemple `GRAVURE`.
4. Saisissez le **Titre de l'option**, par exemple `Gravure du prénom`.
5. Choisissez la **Règle de taxe pour cette option**, c'est-à-dire la TVA appliquée.
6. Saisissez le **Prix**, hors taxes.
7. Dans **Saisie du client**, choisissez ce que le client doit donner.
8. Cochez **Option obligatoire** si le produit ne peut pas être acheté sans elle.
9. Cliquez sur **Créer**.

![Fenêtre Ajouter une option remplie pour une carte avec un message](../../../assets/captures/fr/catalog/product-options/create.png)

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

![Supplément proportionnel avec un pourcentage de 10](../../../assets/captures/fr/catalog/product-options/percentage.png)

Chaque choix d'une liste a son propre supplément, ajouté à celui de l'option. C'est un montant hors taxes avec un supplément fixe, et un pourcentage avec un supplément proportionnel. Une liste sans aucun choix n'apparaît pas sur la boutique.

Le supplément compte pour chaque exemplaire. Deux produits gravés coûtent deux suppléments.

![Liste de choix Mat et Brillant avec leur supplément](../../../assets/captures/fr/catalog/product-options/choices.png)

## Étape 3 : rattacher l'option à un produit

1. Ouvrez la fiche du produit, puis l'onglet **Options**. S'il n'est pas dans la barre des onglets, ouvrez le menu **Plus**, au bout de la barre.
2. Dans **Gestion des options payantes**, choisissez l'option.
3. Cliquez sur **Appliquer**.

![Onglet Options d'un produit avec trois options rattachées](../../../assets/captures/fr/catalog/product-options/attach.png)

Pour proposer l'option sur plusieurs produits à la fois, rattachez-la à une catégorie ou à un gabarit (le modèle commun à des produits du même type).

Une option qui n'est pas **En ligne** (onglet **Général** de l'option) n'est pas proposée.

## Ce que voit le client

Les options apparaissent sur la page du produit, avec leur supplément. Une option obligatoire porte une étoile quand le client doit saisir quelque chose. Sans réponse, le produit n'entre pas dans le panier.

Avec une version à jour du thème Flexy, le prix affiché sur la page suit les réponses du client. Il voit ainsi le montant avant d'ajouter le produit au panier.

![Page d'un produit avec les options remplies et le prix à jour](../../../assets/captures/fr/catalog/product-options/shop-product.png)

Deux ajouts du même produit avec des réponses différentes font deux lignes du panier.

Dans le panier, **Modifier les options** permet de changer une réponse, puis **Enregistrer les options**. Ce lien n'existe pas pour un cadeau offert, un devis ou un panier en attente de validation.

![Ligne du panier avec le formulaire Modifier les options ouvert](../../../assets/captures/fr/catalog/product-options/shop-cart.png)

## Quand le client doit revoir ses options

La boutique refuse la commande tant que le panier n'est pas à jour. Le client ouvre **Modifier les options**, répond, puis enregistre. Cela arrive si, après la mise au panier :

- vous rendez une option obligatoire ;
- vous changez ce que l'option demande, par exemple un texte devenu une date ;
- vous retirez l'option du produit, ou vous la supprimez. Enregistrer les options de la ligne enlève alors son montant.

## Les fichiers envoyés par les clients

Par défaut, la boutique accepte les fichiers PDF, JPG, JPEG et PNG, de 5 Mo au plus. Pour changer ces limites :

1. Sur la page de configuration du module, repérez le bloc **Fichiers joints**.
2. Modifiez **Extensions acceptées, séparées par des virgules** ou **Taille maximale, en Mo** (100 au plus).
3. Au besoin, changez **Fichiers sans commande, en Mo au total** (500 par défaut) ou **Fichiers d'une même adresse par jour, en Mo** (50 par défaut). Ces deux limites ne peuvent pas être plus basses que la taille maximale d'un fichier.
4. Cliquez sur **Enregistrer**.

![Bloc Fichiers joints avec les extensions, la taille maximale et les deux totaux](../../../assets/captures/fr/catalog/product-options/files.png)

Les fichiers sont privés. Vous les téléchargez depuis la commande, si votre compte a le droit de voir les commandes. Un client ne peut télécharger que les fichiers de son panier ou de ses commandes.

Les limites à connaître :

- Le contenu du fichier doit correspondre à son extension.
- La boutique ne cherche pas les virus. Ouvrez les fichiers reçus avec un antivirus à jour.
- Votre hébergement peut imposer une taille maximale plus basse.
- Une même adresse Internet peut envoyer 20 fichiers en 10 minutes, et 50 Mo par jour avec le réglage par défaut.

La boutique ne garde pas les fichiers abandonnés :

- un fichier jamais mis au panier est supprimé après 2 heures ;
- un fichier sorti de tout panier et de toute commande est supprimé après 48 heures ;
- quand les fichiers sans commande dépassent le total réglé, les plus anciens qui ne sont dans aucun panier sont supprimés tout de suite. Si cela ne suffit pas, le nouveau fichier est refusé.

Les deux premières suppressions se font au passage du nettoyage automatique. Demandez à la personne qui gère votre site s'il est programmé.

Les fichiers d'un panier sont gardés aussi longtemps que le panier, et comptent dans ce total. Si vos clients envoient beaucoup de fichiers, augmentez-le.

## Les réponses sur les documents

Dans la commande, chaque option a sa propre ligne, avec son prix. La réponse du client est écrite dessous :

- sur la facture ;
- sur le bon de livraison ;
- dans l'e-mail de confirmation envoyé au client ;
- dans l'e-mail qui vous annonce la commande.

Pour un fichier, ces documents donnent son nom.

Dans le back-office, la réponse est aussi sous la ligne du produit. Le nom d'un fichier est un lien pour le télécharger.

![Réponses du client sous le produit d'une commande, avec le lien du fichier](../../../assets/captures/fr/catalog/product-options/order.png)

## À savoir

- Le poids d'une option ne compte pas dans les frais de port.
- Si votre boutique a des prix par groupe de clients, il faut Thelia 3.5 avec Option 3.1.0. Sur une version 3.4 ou plus ancienne, la commande perd le montant des options.
- Avec Thelia 3.5, un panier qui contient des options ne peut pas être envoyé en demande de devis. Le client doit d'abord les retirer du panier.
- Pour un abonnement, les options sont comptées à la première commande seulement. Les échéances suivantes ne les reprennent pas.
- Quand vous modifiez une commande, la ligne d'une option ne suit pas le produit. Changez sa quantité ou retirez-la vous-même.
- Une application ou un site séparé peut aussi ajouter un produit avec ses options par l'API, à partir de Thelia 3.3.

## Le résultat

L'option est proposée sur la page du produit. Après un achat, vous retrouvez l'option, son prix et la réponse du client dans la commande.
