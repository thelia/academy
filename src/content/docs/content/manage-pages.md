---
title: Créer une page libre
description: Créer une page qui n'appartient pas au catalogue (livraison et retours, à propos), la remplir avec des blocs, choisir son adresse, puis la publier ou la retirer.
sidebar:
  order: 90
  badge:
    text: Module
    variant: note
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:content/manage-pages
  - thelia-modules/Page:Controller/Admin/PageController.php:34
  - thelia-modules/Page:Controller/Admin/PageController.php:130
  - thelia-modules/Page:Controller/Admin/PageController.php:276
  - thelia-modules/Page:Controller/Admin/PageController.php:444
  - thelia-modules/Page:Controller/Admin/PageController.php:495
  - thelia-modules/Page:Service/PageProvider.php:38
  - thelia-modules/Page:Service/PageProvider.php:72
  - thelia-modules/Page:Service/PageProvider.php:156
  - thelia-modules/Page:Service/PageProvider.php:161
  - thelia-modules/Page:Twig/PageTwigExtension.php:66
  - thelia-modules/Page:Service/PageService.php:32
  - thelia-modules/Page:Form/PageForm.php:100
  - thelia-modules/Page:EventListener/KernelViewListener.php:131
  - thelia-modules/Page:EventListener/KernelViewListener.php:142
  - thelia-modules/Page:templates/backOffice/default-twig/new-page.html.twig
  - thelia-modules/Page:templates/backOffice/default-twig/edit-page.html.twig
  - thelia-modules/Page:templates/backOffice/default-twig/Page/include/pages-table.html.twig
  - thelia-modules/Page:I18n/backOffice/default-twig/fr_FR.php
  - thelia-templates/flexy:page.html.twig
  - thelia-templates/flexy:page.html.twig:18
  - thelia-templates/flexy:page.html.twig:33
---

Une page libre est une page de votre site qui ne montre ni produit ni rubrique, par exemple **Livraison et retours** ou **À propos**. Vous l'écrivez une fois, elle a sa propre adresse, et vous la retrouvez dans le menu **Pages** du back-office.

Pour une page de texte rangée dans un dossier, comme des conditions de vente ou des mentions légales, voir [Rédiger un contenu](/content/create-content/).

**Avant de commencer :** le module **Page** doit être installé et activé, car il n'est pas livré avec une installation standard. Voir [Installer, activer ou désactiver un module](/settings/manage-modules/). Votre compte doit pouvoir modifier les pages. Les captures de cette page montrent la création de la page « Livraison et retours ».

## Étape 1 : ouvrir la liste des pages

1. Dans le menu de gauche, cliquez sur **Pages**.

![Entrée Pages du menu de gauche](../../../assets/captures/fr/content/manage-pages/menu.png)

La liste affiche une ligne par page : son numéro, son **Titre**, son **Code**, son **Thelia Block**, qui est le groupe de blocs affiché sur la page, son adresse, son **Étiquette**, et deux interrupteurs, **Visible** et **Page d'accueil**.

![Liste des pages](../../../assets/captures/fr/content/manage-pages/list.png)

## Étape 2 : créer la page

1. Cliquez sur **Ajouter une page**.
2. Dans **Titre de la page**, saisissez le nom qui s'affiche en haut de la page, par exemple `Livraison et retours`. Ce champ est obligatoire.
3. Dans **Code de la page**, saisissez un identifiant court sans espace, par exemple `delivery-returns`. Il sert à vous repérer dans la liste. Un développeur peut aussi s'en servir pour donner à cette page une mise en page particulière. Vous pouvez le laisser vide.
4. Laissez **Type de page** sur **Choisir un type de page**, sauf si votre développeur vous en a indiqué un.
5. Laissez **Thelia Block** sur **-- Créer un TheliaBlock --**. Thelia crée alors un groupe de blocs vide, du même nom que la page, qui recevra son contenu.
6. Dans **Description**, saisissez le texte principal de la page si vous le souhaitez. Vous pourrez le modifier plus tard.
7. Cliquez sur **Enregistrer**.

![Formulaire de création d'une page](../../../assets/captures/fr/content/manage-pages/new-form.png)

La page est visible sur le site dès son enregistrement. Si vous voulez la préparer avant de la montrer, repassez tout de suite son interrupteur **Visible** à l'état éteint (étape 6).

La page est créée dans la langue en cours d'édition du back-office. Pour la décrire dans une autre langue, ouvrez-la ensuite et changez la langue avec le menu **FR** en haut à droite de la fiche.

## Étape 3 : composer le contenu avec des blocs

1. Dans la liste, cliquez sur le titre de la page.
2. Ouvrez l'onglet **Bloc**.
3. Ajoutez vos blocs (titres, textes, boutons) dans l'éditeur, puis cliquez sur **Enregistrer**.

![Onglet Bloc d'une page](../../../assets/captures/fr/content/manage-pages/tab-block.png)

Le détail de l'éditeur est dans [Composer le contenu d'une fiche avec des blocs](/content/content-blocks/).

## Étape 4 : compléter les textes de la page

1. Ouvrez l'onglet **Configuration**.
2. Dans **Résumé**, saisissez une ou deux phrases. Le thème de la boutique les affiche sous le titre de la page.
3. Dans **Description**, saisissez le texte principal. Il s'affiche avant vos blocs.
4. Dans **Conclusion**, saisissez une mention en fin de page, en petits caractères, par exemple `Dernière mise à jour : décembre 2026`.
5. Cliquez sur **Enregistrer** en bas du formulaire.

![Onglet Configuration d'une page](../../../assets/captures/fr/content/manage-pages/tab-general.png)

Les champs **Titre de la page**, **Code de la page** et **Type de page** sont ceux de l'étape 2. Laissez **Étiquette de la page** vide : ce champ sert aux développeurs, pour retrouver des pages dans le thème.

## Étape 5 : choisir l'adresse et le référencement

1. Ouvrez l'onglet **SEO**. SEO désigne le référencement, c'est-à-dire la façon dont les moteurs de recherche trouvent et présentent votre page.
2. Dans **URL réécrite**, saisissez la fin de l'adresse de la page, par exemple `livraison-et-retours.html`. Elle sera visible à l'adresse `https://www.ma-boutique.fr/livraison-et-retours.html`. Ce champ est obligatoire.
3. Dans **Titre de la page**, vérifiez le titre. Il remplace celui de l'onglet **Configuration** quand vous enregistrez.
4. Dans **Méta titre**, saisissez le titre proposé aux moteurs de recherche, par exemple `Livraison et retours | Ma boutique`.
5. Dans **Méta description**, saisissez une phrase qui résume la page, par exemple `Délais de livraison, frais de port et conditions de retour`.
6. Cliquez sur **Enregistrer**.

![Onglet SEO d'une page](../../../assets/captures/fr/content/manage-pages/tab-seo.png)

L'adresse et le titre dépendent de la langue : changez la langue de la fiche avant de les saisir pour une autre langue. **Méta mots-clés** est facultatif.

## Étape 6 : publier, retirer ou mettre en page d'accueil

Les interrupteurs se trouvent dans la liste des pages. Ils s'appliquent tout de suite, sans bouton **Enregistrer**.

![Interrupteurs Visible et Page d'accueil de la liste](../../../assets/captures/fr/content/manage-pages/list-right.png)

- **Visible** : cliquez sur le cercle pour montrer ou cacher la page. Une page cachée affiche une erreur « page introuvable » à qui tape son adresse.
- **Page d'accueil** : cliquez sur l'étoile pour que cette page remplace l'accueil de votre site. Une seule page peut être la page d'accueil, donc en choisir une retire l'étoile de la précédente. Si la page d'accueil est cachée, le site affiche son accueil habituel.
- L'icône crayon ouvre la fiche, l'icône corbeille supprime la page. Une fenêtre vous demande de confirmer, car les sous-pages de la page sont supprimées avec elle.

Le tableau déborde de l'écran sur les petites fenêtres : faites-le défiler vers la droite pour voir **Page d'accueil** et les actions.

## Le résultat

La page apparaît dans la liste avec son adresse. Ouvrez cette adresse dans votre navigateur : le titre, le résumé, la description puis vos blocs s'affichent, avec à droite un sommaire qui reprend les titres de vos blocs.

![Page Livraison et retours sur le site](../../../assets/captures/fr/content/manage-pages/front.png)
