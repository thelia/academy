---
title: Créer un dossier de contenus
description: Créer un dossier pour ranger vos pages de texte (conditions de vente, à propos, conseils), puis le publier.
sidebar:
  order: 30
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:content/create-folder
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:369
  - thelia-modules/TheliaCMS:templates/backOffice/default-twig/side-nav.html.twig:23
  - thelia-templates/default-twig:folder/list.html.twig:34
  - thelia-templates/default-twig:folder/list.html.twig:66
  - thelia-templates/default-twig:folder/list.html.twig:172
  - thelia-templates/default-twig:folder/list.html.twig:187
  - thelia-templates/default-twig:folder/list.html.twig:190
  - thelia-templates/default-twig:src/Controller/Folder/FolderController.php:105
  - thelia-templates/default-twig:src/Controller/Folder/FolderController.php:344
  - thelia-templates/default-twig:src/Controller/Folder/FolderController.php:361
  - thelia-templates/default-twig:src/Controller/Folder/FolderController.php:244
  - thelia-templates/default-twig:src/Controller/Folder/FolderController.php:345
  - thelia-templates/default-twig:src/Form/Folder/FolderType.php:38
  - thelia-templates/default-twig:folder/edit.html.twig:51
  - thelia-templates/default-twig:folder/edit.html.twig:120
  - thelia-templates/default-twig:src/Repository/FolderRepository.php:61
  - thelia-templates/default-twig:fragments/publication-panel.html.twig:73
  - thelia-templates/default-twig:fragments/publication-panel.html.twig:84
  - thelia-templates/default-twig:src/Service/Publication/PublicationPanelBuilder.php:48
  - thelia-templates/default-twig:src/Service/Publication/PublicationPanelBuilder.php:156
  - thelia-templates/default-twig:src/Service/Publication/PublicationGestureAction.php:104
  - thelia-templates/default-twig:components/DataTable/cells/toggle.html.twig:6
  - thelia/thelia:core/lib/Thelia/Action/Content.php:217
  - thelia/thelia:core/lib/Thelia/Domain/CMS/Publication/ContentFolderPublicationRule.php:21
  - thelia/thelia:core/lib/Thelia/Scheduler/TheliaSchedule.php:109
  - thelia-templates/default-twig:fragments/publication-panel.html.twig:30
  - thelia-templates/flexy:folder.html.twig:16
  - thelia-templates/default-twig:_unsaved_changes_modal.html.twig
  - thelia-templates/default-twig:src/Form/Folder/FolderType.php:43
---

Un dossier range des pages de texte de votre boutique, appelées contenus. Vous pouvez avoir un dossier **Informations** pour vos conditions générales de vente et votre page « à propos », ou un dossier **Guides d'achat** pour vos conseils. Il se crée avant les contenus qu'il va recevoir.

**Avant de commencer :** il vous faut un compte administrateur (voir [Découvrir le back-office](/getting-started/back-office-tour/)).

## Étape 1 : ouvrir la liste des dossiers

1. Dans le menu de gauche, cliquez sur **CMS**.
2. Cliquez sur **Dossiers**.

![Menu de gauche avec l'entrée Dossiers sous CMS](../../../assets/captures/fr/content/create-folder/menu.png)

Sans le module TheliaCMS, qui n'est pas livré avec une installation standard, l'entrée **Dossiers et contenus** se trouve dans la section **Contenus et référencement** du menu de gauche.

La page **Dossiers** liste les dossiers de premier niveau :

![Liste des dossiers](../../../assets/captures/fr/content/create-folder/list.png)

- **ID** : le numéro du dossier.
- **Titre** : cliquez dessus pour ouvrir le dossier et voir ce qu'il contient.
- **Publication** : l'état du dossier (voir l'étape 4).
- **En ligne** : une coche verte quand le dossier est visible des clients.
- **Position** : l'ordre d'affichage.

La liste affiche le titre dans la langue du back-office.

## Étape 2 : créer le dossier

1. Cliquez sur **Ajouter un nouveau dossier**.
2. Dans **Titre du dossier**, saisissez le nom, par exemple `Guides d'achat`.
3. Cliquez sur **Créer**.

![Fenêtre de création d'un dossier](../../../assets/captures/fr/content/create-folder/create-modal.png)

Le nouveau dossier se range là où vous étiez. Depuis la liste principale, il se place au premier niveau, comme **Informations** ou **Blog**. Si vous avez ouvert un dossier avant de cliquer sur **Ajouter un nouveau dossier**, il en devient un sous-dossier.

Le dossier est créé en brouillon, et les clients ne le voient pas tant que vous ne l'avez pas publié. Après la création, vous arrivez sur la fiche du dossier.

Le titre saisi ici est enregistré dans la dernière langue choisie pour modifier vos fiches, ou à défaut dans celle du back-office. Pour les autres langues, voir l'étape 3.

## Étape 3 : remplir la fiche

La fiche s'ouvre sur l'onglet **Général**.

![Fiche d'un dossier : textes et panneau Publication](../../../assets/captures/fr/content/create-folder/sheet.png)

1. Dans **Résumé**, écrivez une phrase qui présente le dossier, par exemple `Nos conseils pour bien choisir vos meubles.`
2. Dans **Description détaillée**, écrivez le texte d'introduction de la page du dossier. Ce champ est facultatif.
3. Dans **Conclusion**, écrivez une note de fin de page. Ce champ est facultatif.

Sur la boutique avec le thème Flexy, le résumé s'affiche sous le titre, la description détaillée dans la page et la conclusion en petit en bas.

Pour écrire dans une autre langue, cliquez sur le drapeau en haut à droite des onglets, puis choisissez la langue.

![Onglets de la fiche d'un dossier et choix de la langue](../../../assets/captures/fr/content/create-folder/tabs.png)

Parmi les autres onglets, vous gérez les **Sous-dossiers**, les **Images**, les **Documents** et le référencement (**SEO**), c'est-à-dire la façon dont la page apparaît dans les moteurs de recherche.

Pour ranger le dossier dans un autre, choisissez celui-ci dans **Dossier parent**, sous le panneau **Publication**. **- Dossier racine -** le remet au premier niveau.

Cliquez sur **Enregistrer** pour garder vos changements. **Enregistrer et fermer** enregistre puis revient à la liste, **Fermer** revient à la liste sans enregistrer.

![Boutons Enregistrer, Enregistrer et fermer, Fermer](../../../assets/captures/fr/content/create-folder/save.png)

## Étape 4 : publier le dossier

Le panneau **Publication**, à droite de la fiche, indique l'état du dossier. Un nouveau dossier est en **Brouillon**.

1. Enregistrez d'abord vos textes, car le bouton **Appliquer** recharge la page. S'il reste un texte non enregistré, une fenêtre vous prévient, et **Abandonner ces modifications** l'efface.
2. Dans **Changer l'état**, choisissez **Publier maintenant**.
3. Cliquez sur **Appliquer**.

![Panneau Publication d'un dossier en brouillon](../../../assets/captures/fr/content/create-folder/publication.png)

- **Programmer la publication** met le dossier en ligne à une date que vous choisissez, saisie sous la forme `2026-12-24 08:00` (année, mois, jour, heure, minutes).
  La mise en ligne à cette date est faite par une [tâche automatique](/settings/scheduled-tasks/) que la personne qui gère votre serveur doit avoir mise en place. Si la date est passée sans effet, le panneau affiche un avertissement.
- **Date de retrait** (facultatif) retire le dossier de la boutique à une date donnée. Elle doit venir après la date de publication.

Dans la liste des dossiers, la colonne **En ligne** publie ou retire le dossier immédiatement d'un clic sur sa coche.

## Le résultat

Le dossier apparaît dans la liste, avec son état dans la colonne **Publication** : **Brouillon** tant qu'il n'est pas publié, **Publié** ensuite.

Tant que le dossier est en brouillon ou attend sa date de publication, les contenus dont il est le dossier par défaut ne s'affichent pas sur la boutique. Un dossier retiré de la boutique après sa publication ne cache pas ses contenus, qui restent accessibles par leur adresse.

![Le nouveau dossier dans la liste, en brouillon](../../../assets/captures/fr/content/create-folder/result.png)

Pour y ranger des pages de texte, voir [Rédiger un contenu (CGV, à propos)](/content/create-content/).
