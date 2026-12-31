---
title: Définir les motifs de retour
description: Choisir les raisons que vos clients peuvent donner quand ils demandent à renvoyer un produit, en ajouter, les traduire ou les retirer de la liste.
sidebar:
  order: 155
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/return-reasons
  - thelia-templates/default-twig:configuration/index.html.twig:77
  - thelia-templates/default-twig:configuration/order-return-reason/list.html.twig:21
  - thelia-templates/default-twig:configuration/order-return-reason/list.html.twig:26
  - thelia-templates/default-twig:configuration/order-return-reason/list.html.twig:34
  - thelia-templates/default-twig:configuration/order-return-reason/list.html.twig:37
  - thelia-templates/default-twig:configuration/order-return-reason/list.html.twig:38
  - thelia-templates/default-twig:configuration/order-return-reason/list.html.twig:46
  - thelia-templates/default-twig:configuration/order-return-reason/list.html.twig:74
  - thelia-templates/default-twig:configuration/order-return-reason/list.html.twig:88
  - thelia-templates/default-twig:configuration/order-return-reason/edit.html.twig:24
  - thelia-templates/default-twig:configuration/order-return-reason/edit.html.twig:48
  - thelia-templates/default-twig:src/Form/OrderReturn/OrderReturnReasonType.php:42
  - thelia-templates/default-twig:src/Form/OrderReturn/OrderReturnReasonType.php:46
  - thelia-templates/default-twig:src/Form/OrderReturn/OrderReturnReasonType.php:50
  - thelia-templates/default-twig:src/Form/OrderReturn/OrderReturnReasonType.php:65
  - thelia-templates/default-twig:src/Controller/Configuration/OrderReturnReasonController.php:74
  - thelia-templates/default-twig:src/Controller/Configuration/OrderReturnReasonController.php:91
  - thelia-templates/default-twig:src/Controller/Configuration/OrderReturnReasonController.php:159
  - thelia-templates/default-twig:src/Controller/Configuration/OrderReturnReasonController.php:183
  - thelia-templates/default-twig:src/Controller/Configuration/OrderReturnReasonController.php:300
  - thelia/thelia:core/lib/Thelia/Action/OrderReturnReason.php:50
  - thelia/thelia:core/lib/Thelia/Action/OrderReturnReason.php:84
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/OrderReturnComposer.php:110
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/OrderReturnComposer.php:121
  - thelia/thelia:setup/insert.sql:2217
  - thelia/thelia:setup/insert.sql:15994
  - thelia-templates/flexy:components/Forms/OrderReturn/Request.php:93
  - thelia-templates/flexy:components/Forms/OrderReturn/Request.html.twig:58
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:463
  - thelia-templates/flexy:components/Forms/OrderReturn/Request.html.twig:65
---

Un motif de retour est la raison que le client choisit dans la liste quand il demande à vous renvoyer un produit, par exemple « Produit défectueux » ou « Taille inadaptée ». Ce choix figure sur chaque demande, et vous savez ainsi pourquoi on vous renvoie vos articles.

**Avant de commencer :** les retours doivent être activés, voir [Activer les retours produits](/orders/enable-returns/). Tant qu'ils sont éteints, la carte **Motifs de retour** n'apparaît pas et l'adresse de la liste affiche une page introuvable.

Cinq motifs existent dès l'installation : **Produit non conforme**, **Produit défectueux**, **Mauvais article reçu**, **Plus nécessaire** et **Autre**.

## Étape 1 : ouvrir la liste des motifs

1. Dans le menu de gauche, cliquez sur **Configuration**.
2. Dans le groupe **Tunnel de commande**, cliquez sur la carte **Motifs de retour**.

![La carte Motifs de retour dans la page Configuration](../../../assets/captures/fr/orders/return-reasons/configuration-card.png)

## Étape 2 : lire la liste

La page **Gestion des motifs de retour** montre un motif par ligne.

![Liste des motifs de retour](../../../assets/captures/fr/orders/return-reasons/list.png)

- **Titre** : le texte que le client lit dans la liste déroulante.
- **Code** : un identifiant stable, utile seulement si un outil relié à votre boutique en a besoin, par exemple `defective`. Il peut rester vide.
- **Proposé au client** : **Oui** si le motif apparaît dans le formulaire du client, **Non** s'il est mis de côté.
- **Retours** : le nombre de demandes de retour qui ont choisi ce motif.
- **Position** : l'ordre dans lequel le client voit les motifs.

Pour changer l'ordre, faites glisser une ligne avec la poignée à gauche, puis relâchez-la à sa nouvelle place. Le client voit les motifs dans cet ordre.

## Étape 3 : ajouter un motif

1. Cliquez sur **Ajouter un motif de retour**.
2. Dans **Nom du motif de retour**, saisissez ce que le client lira, par exemple `Taille inadaptée`. Ce champ est obligatoire.
3. Dans **Code du motif de retour**, saisissez un code court, par exemple `wrong_size`, ou laissez le champ vide.
4. Laissez **Proposé au client** coché pour que le motif apparaisse tout de suite dans le formulaire du client.
5. Cliquez sur **Créer**.

![Fenêtre de création d'un motif de retour](../../../assets/captures/fr/orders/return-reasons/create.png)

Le nouveau motif se place en dernier dans la liste. Le titre est enregistré dans la langue du back-office que vous utilisez à ce moment, donc pensez à le traduire à l'étape suivante.

## Étape 4 : modifier ou traduire un motif

1. Dans la ligne du motif, cliquez sur l'icône crayon de la colonne **Actions**.
2. En haut à droite, ouvrez le menu de langue (par exemple **FR**) et choisissez la langue à remplir.
3. Dans **Nom du motif de retour**, saisissez le titre dans cette langue, par exemple `Parcel damaged on arrival` pour l'anglais.
4. Cliquez sur **Enregistrer**.

![Page de modification d'un motif de retour](../../../assets/captures/fr/orders/return-reasons/edit.png)

Chaque client voit le titre dans la langue de sa boutique. Un client en anglais lit `Parcel damaged on arrival` et un client en français lit `Colis abîmé à l'arrivée`. Remplissez donc le titre dans chaque langue de votre boutique.

Le champ **Description détaillée** sert à vos notes. Le formulaire du client ne l'affiche pas.

## Étape 5 : retirer un motif

- Pour le cacher sans le perdre, ouvrez-le, décochez **Proposé au client**, puis cliquez sur **Enregistrer**. Les demandes déjà faites le gardent, et vous pouvez le recocher plus tard.
- Pour le supprimer, cliquez sur l'icône corbeille de la colonne **Actions** et confirmez. Les retours qui l'avaient choisi gardent son libellé et ne perdent donc pas leur motif.

## Le résultat

Le motif apparaît dans la liste **Motifs de retour**. Le client le choisit dans le formulaire de demande de retour de sa commande, dans la liste **Motif du retour**, et vous le lisez ensuite sur la demande, comme décrit dans [Traiter un retour client](/orders/handle-return/).
