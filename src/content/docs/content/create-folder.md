---
title: Créer un dossier de contenus
description: Créer un dossier pour ranger vos pages de texte (conditions de vente, à propos, conseils), puis le publier.
sidebar:
  order: 30
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:content/create-folder
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:330
  - thelia-modules/TheliaCMS:templates/backOffice/default-twig/side-nav.html.twig:32
  - thelia-templates/default-twig:folder/list.html.twig:34
  - thelia-templates/default-twig:folder/list.html.twig:66
  - thelia-templates/default-twig:folder/list.html.twig:172
  - thelia-templates/default-twig:folder/list.html.twig:187
  - thelia-templates/default-twig:folder/list.html.twig:190
  - thelia-templates/default-twig:src/Controller/Folder/FolderController.php:105
  - thelia-templates/default-twig:src/Controller/Folder/FolderController.php:344
  - thelia-templates/default-twig:src/Controller/Folder/FolderController.php:358
  - thelia-templates/default-twig:src/Controller/Folder/FolderController.php:244
  - thelia-templates/default-twig:src/Controller/Folder/FolderController.php:481
  - thelia-templates/default-twig:src/Form/Folder/FolderType.php:39
  - thelia-templates/default-twig:folder/edit.html.twig:48
  - thelia-templates/default-twig:folder/edit.html.twig:116
  - thelia-templates/default-twig:fragments/publication-panel.html.twig:73
  - thelia-templates/default-twig:fragments/publication-panel.html.twig:84
  - thelia-templates/default-twig:src/Service/Publication/PublicationPanelBuilder.php:48
  - thelia-templates/default-twig:src/Service/Publication/PublicationPanelBuilder.php:156
  - thelia-templates/default-twig:src/Service/Publication/PublicationGestureAction.php:104
  - thelia-templates/default-twig:components/DataTable/cells/toggle.html.twig:6
  - thelia/thelia:core/lib/Thelia/Action/Content.php:217
  - thelia/thelia:core/lib/Thelia/Domain/CMS/Publication/ContentFolderPublicationRule.php:21
  - thelia/thelia:core/lib/Thelia/Scheduler/TheliaSchedule.php:101
  - thelia-templates/default-twig:fragments/publication-panel.html.twig:30
  - thelia-templates/flexy:folder.html.twig:16
---

Un dossier range des pages de texte de votre boutique, appelées contenus : par exemple un dossier **Informations** pour vos conditions générales de vente et votre page « à propos », ou un dossier **Guides d’achat** pour vos conseils. Il se crée avant les contenus qu’il va recevoir.

**Avant de commencer :** il vous faut un compte administrateur (voir [Découvrir le back-office](/getting-started/back-office-tour/)).

## Étape 1 : ouvrir la liste des dossiers

1. Dans le menu de gauche, cliquez sur **CMS**.
2. Cliquez sur **Dossiers**.

![Menu de gauche avec l’entrée Dossiers sous CMS](../../../assets/captures/fr/content/create-folder/menu.png)

Sans le module CMS, l'entrée **Dossiers et contenus** se trouve dans la section **Contenus et référencement** du menu de gauche.

La page **Dossiers** liste les dossiers de premier niveau :

![Liste des dossiers](../../../assets/captures/fr/content/create-folder/list.png)

- **ID** : le numéro du dossier.
- **Titre** : cliquez dessus pour ouvrir le dossier et voir ce qu’il contient.
- **Publication** : l’état du dossier (voir l’étape 4).
- **En ligne** : une coche verte quand le dossier est visible des clients.
- **Position** : l’ordre d’affichage.

La liste affiche le titre dans la langue par défaut de la boutique. Sur la capture, cette langue est l’anglais.

## Étape 2 : créer le dossier

1. Cliquez sur **Ajouter un nouveau dossier**.
2. Dans **Titre du dossier**, saisissez le nom, par exemple `Guides d’achat`.
3. Laissez le champ numérique sous la phrase tel quel.
4. Cliquez sur **Créer**.

![Fenêtre de création d’un dossier](../../../assets/captures/fr/content/create-folder/create-modal.png)

Le champ numérique est le numéro du dossier dans lequel ranger le nouveau. Il contient 0 quand vous êtes sur la liste principale : le dossier se place alors au premier niveau, comme **Information** ou **Blog**. Si vous avez ouvert un dossier avant de cliquer sur **Ajouter un nouveau dossier**, il contient le numéro de ce dossier et le nouveau devient un sous-dossier.

Le dossier est créé en brouillon : un brouillon n’est pas visible des clients tant que vous ne l’avez pas publié. Après la création, vous arrivez sur la fiche du dossier.

Le titre saisi ici est enregistré dans la langue par défaut de la boutique. Pour les autres langues, voir l’étape 3.

## Étape 3 : remplir la fiche

La fiche s’ouvre sur l’onglet **Général**.

![Fiche d’un dossier : textes et panneau Publication](../../../assets/captures/fr/content/create-folder/sheet.png)

1. Dans **Résumé**, écrivez une phrase qui présente le dossier, par exemple `Nos conseils pour bien choisir vos meubles.`
2. Dans **Description détaillée**, écrivez le texte d’introduction de la page du dossier. Ce champ est facultatif.
3. Dans **Conclusion**, écrivez une note de fin de page. Ce champ est facultatif.
4. Ne changez pas **Dossier parent** sauf pour déplacer le dossier : c’est le numéro du dossier qui le contient, 0 pour le premier niveau.

Sur la boutique avec le thème Flexy, le résumé s’affiche sous le titre, la description détaillée dans la page et la conclusion en petit en bas.

Pour écrire dans une autre langue, cliquez sur le drapeau en haut à droite des onglets, puis choisissez la langue.

![Onglets de la fiche d’un dossier et choix de la langue](../../../assets/captures/fr/content/create-folder/tabs.png)

Parmi les autres onglets, vous gérez les **Sous-dossiers**, les **Images**, les **Documents** et le référencement (**SEO**), c’est-à-dire la façon dont la page apparaît dans les moteurs de recherche.

Cliquez sur **Enregistrer** pour garder vos textes. **Enregistrer et fermer** enregistre puis revient à la liste, **Fermer** revient à la liste sans enregistrer.

![Boutons Enregistrer, Enregistrer et fermer, Fermer](../../../assets/captures/fr/content/create-folder/save.png)

## Étape 4 : publier le dossier

Le panneau **Publication**, à droite de la fiche, indique l’état du dossier. Un nouveau dossier est en **Brouillon**.

1. Enregistrez d’abord vos textes : le bouton **Appliquer** recharge la page, et ce que vous venez de saisir sans enregistrer serait perdu.
2. Dans **Changer l'état**, choisissez **Publier maintenant**.
3. Cliquez sur **Appliquer**.

![Panneau Publication d’un dossier en brouillon](../../../assets/captures/fr/content/create-folder/publication.png)

- **Programmer la publication** met le dossier en ligne à une date que vous choisissez, saisie sous la forme `2026-12-24 08:00` (année, mois, jour, heure, minutes).
  La mise en ligne à cette date est faite par une tâche automatique que la personne qui gère votre serveur doit avoir mise en place. Si la date est passée sans effet, le panneau affiche un avertissement.
- **Date de retrait** (facultatif) retire le dossier de la boutique à une date donnée. Elle doit venir après la date de publication.

Dans la liste des dossiers, la colonne **En ligne** publie ou retire le dossier immédiatement d’un clic sur sa coche.

## Le résultat

Le dossier apparaît dans la liste, avec son état dans la colonne **Publication** : **Brouillon** tant qu’il n’est pas publié, **Publié** ensuite.

Tant que le dossier est en brouillon ou attend sa date de publication, les contenus dont il est le dossier par défaut ne s’affichent pas sur la boutique. Un dossier retiré de la boutique après sa publication ne cache pas ses contenus : ils restent accessibles par leur adresse.

![Le nouveau dossier dans la liste, en brouillon](../../../assets/captures/fr/content/create-folder/result.png)

Pour y ranger des pages de texte, voir [Rédiger un contenu (CGV, à propos)](/content/create-content/).
