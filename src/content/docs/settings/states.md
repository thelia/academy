---
title: Gérer les États et provinces
description: Ajouter, modifier, mettre hors ligne ou supprimer les États, provinces ou départements proposés aux clients dans leur adresse.
sidebar:
  order: 85
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/states
  - thelia-templates/default-twig:src/Controller/Configuration/StateController.php:51
  - thelia-templates/default-twig:src/Controller/Configuration/StateController.php:77
  - thelia-templates/default-twig:src/Controller/Configuration/StateController.php:120
  - thelia-templates/default-twig:src/Controller/Configuration/StateController.php:142
  - thelia-templates/default-twig:src/Controller/Configuration/StateController.php:189
  - thelia-templates/default-twig:src/Controller/Configuration/StateController.php:208
  - thelia-templates/default-twig:src/Form/Configuration/StateType.php:38
  - thelia-templates/default-twig:configuration/state/list.html.twig:23
  - thelia-templates/default-twig:configuration/state/list.html.twig:31
  - thelia-templates/default-twig:configuration/state/list.html.twig:51
  - thelia-templates/default-twig:configuration/state/edit.html.twig:38
  - thelia-templates/default-twig:configuration/index.html.twig:60
  - thelia-templates/default-twig:components/DataTable/cells/toggle.html.twig:5
  - thelia/thelia:core/lib/Thelia/Action/State.php:64
  - thelia/thelia:core/lib/Thelia/Form/AddressCreateForm.php:267
  - thelia/thelia:core/lib/Thelia/Form/AddressCreateForm.php:273
  - thelia/thelia:core/lib/Thelia/Form/AddressCountryValidationTrait.php:60
  - thelia/thelia:core/lib/Thelia/Form/AddressCountryValidationTrait.php:74
  - thelia/thelia:core/lib/Thelia/Model/Country.php:63
---

Un État, une province ou un département est une subdivision d'un pays, par exemple l'Ontario pour le Canada. Quand un client saisit son adresse, il choisit son État dans une liste, que cette page vous apprend à tenir à jour.

**Avant de commencer :** il vous faut un compte administrateur. Un compte limité par un profil a besoin du droit `admin.configuration.state`. La liste n'a d'intérêt que pour un pays dont vous livrez les clients et qui est découpé en régions, comme le Canada ou les États-Unis.

## Étape 1 : ouvrir la liste des États

1. Dans le menu à gauche, cliquez sur **Configuration**.
2. Dans le groupe **Livraison**, cliquez sur **États / Provinces**.

![Page Configuration, carte États / Provinces](../../../assets/captures/fr/settings/states/menu.png)

La liste **États/régions** s'ouvre, avec 20 lignes par page. Chaque ligne donne le numéro interne (**ID**), le nom (**État/région**), le code **ISO**, le **Pays** et la colonne **En ligne**. Le code **ISO** est l'abréviation officielle de la région, par exemple `AB` pour l'Alberta.

Cliquez sur **ID**, **État/région** ou **ISO** en haut d'une colonne pour trier la liste.

## Étape 2 : chercher les États d'un pays

La liste mélange les États de tous les pays. Pour n'en voir qu'un :

1. Dans **Filtrer par pays**, choisissez le pays, par exemple **Canada**.
2. Cliquez sur **Filtrer**.

![Liste des États du Canada](../../../assets/captures/fr/settings/states/list.png)

Pour revenir à tous les pays, choisissez **Tous les pays** puis cliquez sur **Filtrer**.

## Étape 3 : ajouter un État

1. En haut à droite, cliquez sur **Ajouter un état/région**.
2. Dans **Nom de l'état/région**, saisissez le nom, par exemple `Finistère`.
3. Dans **Code ISO**, saisissez l'abréviation, par exemple `29`.
4. Dans **Pays**, choisissez le pays de la région, par exemple **France métropolitaine**.
5. Laissez l'interrupteur **Cet état/région est en ligne** activé (orange) pour que les clients le voient tout de suite.
6. Cliquez sur **Créer cet état**.

![Fenêtre de création d'un État](../../../assets/captures/fr/settings/states/create.png)

Les trois champs **Nom de l'état/région**, **Code ISO** et **Pays** sont obligatoires. Le nom est enregistré dans la langue dans laquelle vous utilisez le back-office. Un client ne voit l'État que s'il a un nom dans la langue où il consulte la boutique, donc traduisez-le dans chacune de vos langues (étape 4).

## Étape 4 : modifier un État

1. Dans la liste, sur la ligne de l'État, cliquez sur le bouton en forme de crayon.
2. Changez le nom, le code ISO, le pays ou l'interrupteur **Cet état/région est en ligne**.
3. Cliquez sur **Enregistrer**.

![Fiche d'un État](../../../assets/captures/fr/settings/states/edit.png)

Pour donner le nom dans une autre langue, cliquez sur le bouton de langue sous le titre (**FR** sur la capture), choisissez la langue, puis saisissez le nom dans cette langue et enregistrez. Cliquez sur **Annuler** pour quitter sans rien changer.

## Étape 5 : mettre un État hors ligne ou le supprimer

- **Mettre hors ligne :** dans la colonne **En ligne** de la liste, cliquez sur la coche verte. L'État passe hors ligne et disparaît de la liste proposée aux clients. Un nouveau clic le remet en ligne. Chaque clic est enregistré tout de suite, sans bouton de validation.
- **Supprimer :** sur la ligne, cliquez sur le bouton en forme de corbeille, puis confirmez dans la fenêtre **Voulez-vous vraiment supprimer cet état ?**. La suppression est définitive.

Si vous pensez en avoir besoin plus tard, mettez-le hors ligne plutôt que de le supprimer.

## Étape 6 : savoir quand le client doit choisir un État

Seuls les États en ligne du pays choisi apparaissent dans l'adresse du client. Le choix est obligatoire quand deux conditions sont réunies :

- l'interrupteur **Gère les états/régions** est activé sur la fiche du pays (voir [Gérer les pays livrés](/settings/countries/)) ;
- le pays a au moins un État en ligne.

Si le pays n'a aucun État en ligne, le client n'a rien à choisir et peut valider son adresse. Si l'interrupteur **Gère les états/régions** est désactivé, le client peut laisser le champ vide, mais s'il choisit un État, celui-ci doit appartenir au pays saisi.

## Le résultat

Un État créé et en ligne apparaît dans la liste filtrée sur son pays, et les clients de ce pays le trouvent dans le formulaire d'adresse.
