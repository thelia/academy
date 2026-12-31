---
title: Composer le contenu d'une fiche avec des blocs
description: Ajouter à une fiche produit, rubrique, marque ou page des titres, textes, boutons ou tableaux, les ordonner et les enregistrer.
sidebar:
  order: 100
  badge:
    text: Module
    variant: note
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:content/content-blocks
  - capture:content/manage-pages
  - thelia-modules/TheliaBlocks:Hook/TheliaBlocksBackHook.php:45
  - thelia-modules/TheliaBlocks:Hook/TheliaBlocksBackHook.php:222
  - thelia-modules/TheliaBlocks:Hook/TheliaBlocksBackHook.php:194
  - thelia-modules/TheliaBlocks:templates/backOffice/default-twig/thelia-blocks-js.html.twig:27
  - thelia-modules/TheliaBlocks:Controller/Admin/ConfigurationController.php:30
  - thelia-modules/TheliaBlocks:Controller/Admin/ConfigurationController.php:39
  - thelia-modules/TheliaBlocks:templates/backOffice/default-twig/item-configuration.html.twig
  - thelia-modules/TheliaBlocks:templates/backOffice/default/vendor/index.js
  - thelia-modules/TheliaBlocks:templates/frontOffice/default/blocks/blockFullWidthImage.html.twig:3
  - thelia-modules/TheliaBlocks:templates/frontOffice/default/blocks/blockFullWidthImage.html.twig:8
  - thelia-templates/flexy:components/Organisms/BlocksToc/Base.php:94
  - thelia-templates/default-twig:catalog/product/edit.html.twig:22
  - thelia-templates/default-twig:catalog/category/edit.html.twig:22
  - thelia-templates/default-twig:content/edit.html.twig:22
  - thelia-templates/default-twig:folder/edit.html.twig:24
  - thelia-templates/default-twig:catalog/brand/edit.html.twig:19
  - thelia-templates/flexy:product.html.twig:91
  - thelia-templates/flexy:category.html.twig:78
  - thelia-templates/flexy:content.html.twig:27
  - thelia-templates/flexy:folder.html.twig:27
  - thelia-templates/flexy:brand.html.twig:74
  - thelia-templates/flexy:page.html.twig:27
  - thelia-templates/flexy:page.html.twig:33
  - thelia-templates/flexy:content.html.twig:33
  - thelia-modules/TheliaBlocks:templates/frontOffice/default/blocks/blockList.html.twig:1
  - thelia-modules/TheliaBlocks:templates/frontOffice/default/blocks/blockGroup.html.twig
---

Les blocs sont des éléments de page prêts à l'emploi : un titre, un texte, un bouton, un tableau. Vous les empilez dans l'ordre voulu pour enrichir une fiche sans écrire de code, par exemple ajouter à une fiche produit un titre **Entretien du fauteuil** suivi d'un bouton de téléchargement de la notice.

**Avant de commencer :** le module **TheliaBlocks** doit être installé et activé, car il n'est pas livré avec une installation standard. Voir [Installer, activer ou désactiver un module](/settings/manage-modules/). Il vous faut aussi l'objet à enrichir, ici le produit **Horatio**. Le même éditeur existe sur les fiches des rubriques, des contenus, des dossiers, des marques et sur l'onglet **Bloc** d'une [page libre](/content/manage-pages/).

## Étape 1 : ouvrir l'onglet des blocs

1. Dans le menu de gauche, cliquez sur **Catalogue**, puis sur **Produits**.
2. Cliquez sur le nom du produit, par exemple **Horatio**.
3. Dans la barre d'onglets de la fiche, cliquez sur **Blocs de contenus**. Si vous ne le voyez pas dans la barre, ouvrez le menu **Plus** à droite des onglets.

![Onglet Blocs de contenus d'une fiche produit](../../../assets/captures/fr/content/content-blocks/product-tab.png)

L'éditeur s'ouvre dans l'onglet. À droite, la colonne **Contenus** liste les types de blocs disponibles.

![Éditeur de blocs vide, avec la colonne Contenus à droite](../../../assets/captures/fr/content/content-blocks/editor.png)

## Étape 2 : nommer le groupe et choisir la langue

Un groupe est l'ensemble des blocs d'une fiche. Il porte un nom, qui sert à le retrouver dans la liste des groupes (étape 6).

1. Dans **Nom de votre Thelia Blocks**, saisissez un nom, par exemple `Fiche Horatio`. Sans nom, l'enregistrement est refusé avec le message « Vous devez indiquer un nom pour votre Thelia Blocks ».
2. Dans **Langue**, choisissez la langue dans laquelle vous écrivez, par exemple **Français**.

Les blocs s'écrivent langue par langue, donc ce que vous enregistrez en français n'apparaît pas dans la version anglaise du site. L'éditeur propose d'abord la dernière langue choisie pour modifier vos fiches, ou à défaut celle du back-office. Choisissez la langue avant d'ajouter des blocs, car changer de langue recharge l'éditeur, et Thelia vous prévient que les modifications non enregistrées seront perdues.

## Étape 3 : ajouter des blocs

1. Dans la colonne **Contenus**, cliquez sur le type de bloc voulu, par exemple **Titre**. Le bloc s'ajoute à la fin de la liste.
2. Remplissez ses champs, comme dans les exemples ci-dessous.
3. Répétez pour chaque bloc : **Texte**, puis **Bouton**.

![Trois blocs ajoutés : un titre, un texte, un bouton](../../../assets/captures/fr/content/content-blocks/compose.png)

- **Titre** : dans **Niveau du titre**, choisissez **Niveau 2** pour un titre de section, puis saisissez le texte, par exemple `Entretien du fauteuil`. Sur une page libre ou un contenu, les titres jusqu'au niveau 3 alimentent un sommaire affiché à droite, comme décrit dans **Le résultat**. Un titre placé dans un bloc **Groupe**, **Colonnes** ou **Accordéon** n'y figure pas.
- **Texte** : un champ de saisie avec une barre d'outils. Les boutons permettent de mettre en gras, en italique, de souligner, d'aligner, de faire une liste numérotée ou à puces, et d'ajouter un lien.
- **Bouton** : dans **Texte du bouton**, saisissez le libellé, par exemple `Télécharger la notice`. Dans **URL du bouton**, saisissez l'adresse vers laquelle il mène, par exemple `/notice-horatio.pdf`. **Type de bouton** choisit son style, et **Type d'ouverture du lien** décide s'il s'ouvre dans la même fenêtre (`self`) ou dans une nouvelle (`blank`).

Les autres types de la colonne **Contenus** :

- **Mise en avant** : un bloc de texte mis en avant.
- **Liste** : une liste à puces ou numérotée.
- **Séparateur** : un séparateur entre deux blocs.
- **Accordéon** : des volets repliables, chacun avec son titre.
- **Produit** : un ou plusieurs produits de votre catalogue, affichés en cartes. Vous les cherchez par leur nom, ou par leur référence précédée d'un `#`.
- **Catégorie** : une rubrique de votre catalogue.
- **Groupe** : un bloc qui contient d'autres blocs.
- **Tableau** : un tableau, dont vous choisissez le nombre de lignes et de colonnes.
- **HTML** : du code HTML libre. Réservé à qui connaît ce langage.
- **Vidéo** : une vidéo YouTube, à partir de son adresse.
- **Image** : une image de votre médiathèque, affichée sur toute la largeur de la page, avec un lien facultatif.
- **Colonnes** : des blocs répartis en plusieurs colonnes.

## Étape 4 : ordonner et supprimer

Chaque bloc affiche dans son en-tête les boutons **Monter**, **Descendre** et **Supprimer**. Sur un petit écran, et pour un bloc placé dans un **Groupe** ou des **Colonnes**, seules les icônes s'affichent : flèche vers le haut, flèche vers le bas, corbeille.

1. **Monter** et **Descendre** déplacent le bloc d'un cran. Le premier bloc ne peut pas monter, le dernier ne peut pas descendre.
2. **Supprimer** retire le bloc de l'éditeur. Cliquez ensuite sur **Enregistrer** (étape 5) pour que la suppression soit prise en compte.

## Étape 5 : enregistrer

1. Cliquez sur **Enregistrer** en bas de l'éditeur.
2. Attendez le message « Votre Thelia Blocks a été enregistré avec succès ».

Tant que vous n'avez pas enregistré, rien n'est publié. Quitter la page fait perdre le travail, après un avertissement du navigateur. Enregistrer depuis une fiche rattache le groupe à cette fiche.

## Étape 6 : retrouver ou réutiliser un groupe

1. Dans le menu de gauche, cliquez sur **Blocs de contenus**.

![Entrée Blocs de contenus du menu de gauche](../../../assets/captures/fr/content/content-blocks/menu.png)

La page **Thelia Blocks** liste tous les groupes, avec pour chacun son numéro, son nom, le nombre de contenus liés, les langues où il est écrit, ici **FR**, et des icônes d'action. Cliquez sur le nom d'un groupe pour l'ouvrir. Le bouton **CRÉER** ouvre un éditeur pour un groupe qui n'est encore rattaché à aucune fiche.

![Liste des groupes de blocs](../../../assets/captures/fr/content/content-blocks/list.png)

Sur une fiche sans groupe, le champ **Lier un groupe** de l'éditeur sert à rattacher un groupe existant : saisissez le début de son nom et une liste de groupes apparaît sous le champ. Sur une fiche déjà liée, le bouton **Délier** détache le groupe de la fiche.

## Le résultat

Avec le thème Flexy, les blocs s'affichent sur la fiche publique du produit, de la rubrique, de la marque, du contenu, du dossier ou de la page libre, dans l'ordre de l'éditeur. Sur une page libre ou un contenu, un sommaire à droite reprend les titres jusqu'au niveau 3, sauf ceux placés dans un bloc **Groupe**, **Colonnes** ou **Accordéon**.

![Page Livraison et retours avec un titre et un bouton](../../../assets/captures/fr/content/content-blocks/front.png)
