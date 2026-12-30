---
title: Rédiger un contenu (CGV, à propos)
description: Écrire une page de texte de la boutique (conditions de vente, à propos, retours), la ranger dans un dossier et la publier.
sidebar:
  order: 40
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:content/create-content
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:369
  - thelia-templates/default-twig:folder/list.html.twig:106
  - thelia-templates/default-twig:folder/list.html.twig:110
  - thelia-templates/default-twig:folder/list.html.twig:221
  - thelia-templates/default-twig:folder/list.html.twig:236
  - thelia-templates/default-twig:folder/list.html.twig:239
  - thelia-templates/default-twig:src/Controller/Folder/FolderController.php:344
  - thelia-templates/default-twig:src/Controller/Folder/FolderController.php:366
  - thelia-templates/default-twig:src/Form/Content/ContentType.php:38
  - thelia-templates/default-twig:src/Form/Content/ContentType.php:67
  - thelia-templates/default-twig:content/edit.html.twig:96
  - thelia-templates/default-twig:content/edit.html.twig:111
  - thelia-templates/default-twig:content/edit.html.twig:144
  - thelia-templates/default-twig:content/edit.html.twig:218
  - thelia-templates/default-twig:fragments/publication-panel.html.twig:41
  - thelia-templates/default-twig:fragments/publication-panel.html.twig:47
  - thelia-templates/default-twig:src/Service/Publication/PublicationPanelBuilder.php:156
  - thelia-templates/default-twig:src/Service/Publication/PublicationPanelBuilder.php:184
  - thelia-templates/default-twig:src/Service/Publication/PublicationGestureAction.php:104
  - thelia/thelia:core/lib/Thelia/Action/Content.php:217
  - thelia/thelia:core/lib/Thelia/Domain/CMS/Publication/ContentFolderPublicationRule.php:60
  - thelia/thelia:core/lib/Thelia/Scheduler/TheliaSchedule.php:109
  - thelia-templates/default-twig:fragments/publication-panel.html.twig:30
  - thelia-templates/default-twig:src/Service/Publication/PublicationPanelBuilder.php:119
  - thelia/thelia:core/lib/Thelia/Model/Tools/UrlRewritingTrait.php:71
  - thelia-templates/flexy:content.html.twig:16
  - thelia-templates/default-twig:_unsaved_changes_modal.html.twig
---

Un contenu est une page de texte de votre boutique : vos conditions générales de vente (CGV), votre page « à propos », vos règles de retour. Chaque contenu a sa propre adresse et se range dans un dossier, comme un produit dans une catégorie.

**Avant de commencer :** il vous faut un compte administrateur et au moins un dossier. Sinon, voir [Créer un dossier de contenus](/content/create-folder/).

## Étape 1 : ouvrir le dossier

1. Dans le menu de gauche, cliquez sur **CMS**, puis sur **Dossiers**.
2. Cliquez sur le titre du dossier qui doit recevoir le contenu, par exemple **Informations**.

Sans le module TheliaCMS, qui n'est pas livré avec une installation standard, cliquez sur **Contenus et référencement**, puis sur **Dossiers et contenus**.

La page du dossier affiche, sous la liste des sous-dossiers, le bloc **Contenus de ce dossier** avec le nombre de contenus déjà rangés.

![Liste des contenus d'un dossier et bouton d'ajout](../../../assets/captures/fr/content/create-content/folder.png)

## Étape 2 : créer le contenu

1. Cliquez sur **Ajouter un nouveau contenu**.
2. Dans **Titre du contenu**, saisissez le nom de la page, par exemple `Retours et remboursements`.
3. Cliquez sur **Créer**.

![Fenêtre de création d'un contenu](../../../assets/captures/fr/content/create-content/create-modal.png)

Le contenu se range dans le dossier que vous avez ouvert.

Le contenu est créé en brouillon, et les clients ne le voient pas tant que vous ne l'avez pas publié. Après la création, vous arrivez sur la fiche du contenu.

Le titre saisi ici est enregistré dans la dernière langue choisie pour modifier vos fiches, ou à défaut dans celle du back-office. Pour les autres langues, voir l'étape 3.

## Étape 3 : écrire le texte

La fiche s'ouvre sur l'onglet **Général**.

![Les trois zones de texte d'un contenu](../../../assets/captures/fr/content/create-content/text.png)

1. Dans **Résumé**, écrivez une ou deux phrases qui présentent la page, par exemple `Comment renvoyer un article et être remboursé.`
2. Dans **Description détaillée**, écrivez le texte de la page, par exemple `Un article peut être retourné dans les 14 jours suivant sa livraison. Le remboursement se fait sur le moyen de paiement utilisé pour la commande.`
3. Dans **Conclusion**, écrivez une note de fin de page. Ce champ est facultatif.

La barre d'outils au-dessus de chaque zone met en gras ou en italique, crée des listes, ajoute un lien ou une image.

Sur la boutique avec le thème Flexy, le résumé s'affiche sous le titre, la description détaillée dans la page et la conclusion en petit en bas.

Pour écrire dans une autre langue, cliquez sur le drapeau en haut à droite des onglets, choisissez la langue, puis remplissez le titre et les trois zones.

Cliquez sur **Enregistrer** pour garder le texte. **Enregistrer et fermer** enregistre puis revient à la liste, **Fermer** revient à la liste sans enregistrer.

![Boutons Enregistrer, Enregistrer et fermer, Fermer](../../../assets/captures/fr/content/create-content/save.png)

Le champ **Dossier par défaut**, à droite de la fiche, indique le dossier principal du contenu. L'onglet **Associations** permet de le ranger aussi dans d'autres dossiers.

## Étape 4 : publier le contenu

Le panneau **Publication**, à droite de la fiche, indique l'état du contenu. Un nouveau contenu est en **Brouillon**.

1. Enregistrez d'abord vos textes, car le bouton **Appliquer** recharge la page. S'il reste un texte non enregistré, une fenêtre vous prévient, et **Abandonner ces modifications** l'efface.
2. Dans **Changer l'état**, choisissez **Publier maintenant**.
3. Cliquez sur **Appliquer**.

![Panneau Publication d'un contenu en brouillon](../../../assets/captures/fr/content/create-content/publication.png)

- **Programmer la publication** met le contenu en ligne à une date que vous choisissez, saisie sous la forme `2026-12-24 08:00` (année, mois, jour, heure, minutes).
  La mise en ligne à cette date est faite par une [tâche automatique](/settings/scheduled-tasks/) que la personne qui gère votre serveur doit avoir mise en place. Si la date est passée sans effet, le panneau affiche un avertissement.
- **Date de retrait** (facultatif) retire le contenu de la boutique à une date donnée. Elle doit venir après la date de publication.

Deux règles bloquent la mise en ligne ou la rendent sans effet :

- La **Description détaillée** doit être remplie dans la langue par défaut de la boutique. Sinon, le panneau affiche « La description détaillée est vide dans la langue par défaut : le contenu ne peut pas être publié. ».
- Le **Dossier par défaut** du contenu ne doit être ni en brouillon ni en attente de sa date de publication. Sinon, la page n'est pas servie. Une fois le contenu publié, le panneau l'indique par la phrase « Le dossier par défaut n'est pas publié : la page n'est pas servie tant qu'il ne l'est pas. ».

Une ligne comme **Description détaillée vide en : Castellano, Italiano** signale les autres langues actives sans texte. Elle ne bloque pas la publication, et dans ces langues la page s'affiche sans texte.

## Le résultat

Une fois le contenu publié, sa page est en ligne. Son adresse est fabriquée à partir du titre, par exemple `/retours-et-remboursements.html`.

![La page du contenu sur la boutique](../../../assets/captures/fr/content/create-content/result.png)

Pour retrouver le contenu, ouvrez son dossier : le bloc **Contenus de ce dossier** le liste avec son état. Pour le relier à une catégorie de produits, voir [Associer un contenu à une catégorie](/content/link-content-to-category/).
