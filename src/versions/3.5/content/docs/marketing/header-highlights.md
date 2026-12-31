---
title: Modifier les encarts de la page d'accueil
description: Choisir les images, les textes et les boutons de la bannière en haut de votre boutique, pour l'ordinateur et pour le téléphone.
sidebar:
  order: 90
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:marketing/header-highlights
  - thelia-modules/HeaderHighlights:Hook/BackHook.php:45
  - thelia-modules/HeaderHighlights:HeaderHighlights.php:29
  - thelia-modules/HeaderHighlights:Controller/ConfigurationController.php:136
  - thelia-modules/HeaderHighlights:Controller/ConfigurationController.php:147
  - thelia-modules/HeaderHighlights:Form/AbstractHeaderHighlightsImageForm.php:72
  - thelia-modules/HeaderHighlights:Form/AbstractHeaderHighlightsImageForm.php:104
  - thelia-modules/HeaderHighlights:Form/AbstractHeaderHighlightsImageForm.php:132
  - thelia-modules/HeaderHighlights:Form/AbstractHeaderHighlightsImageForm.php:140
  - thelia-modules/HeaderHighlights:templates/backOffice/default-twig/HeaderHighlights/module_configuration.html.twig:62
  - thelia-modules/HeaderHighlights:templates/backOffice/default-twig/HeaderHighlights/module_configuration.html.twig:98
  - thelia-modules/HeaderHighlights:templates/backOffice/default-twig/HeaderHighlights/module_configuration.html.twig:126
  - thelia-modules/HeaderHighlights:templates/components/HeaderHighlights.html.twig:2
  - thelia-modules/HeaderHighlights:templates/components/HeaderHighlights.html.twig:9
  - thelia-modules/HeaderHighlights:templates/components/HeaderHighlights.html.twig:24
  - thelia-modules/HeaderHighlights:Twig/HeaderHighlights.php:56
  - thelia-modules/HeaderHighlights:Hook/Theme/HeaderHighlightsThemeHook.php:31
  - thelia-modules/HeaderHighlights:Hook/ConfigHook.php:52
  - thelia-modules/HeaderHighlights:Hook/ConfigHook.php:83
  - thelia/thelia:core/lib/Thelia/Core/HttpFoundation/Session/Session.php:67
  - thelia-modules/HeaderHighlights:Config/schema.xml:18
  - thelia-templates/flexy:base.html.twig:146
  - thelia-modules/HeaderHighlights:I18n/backOffice/default/fr_FR.php:9
  - thelia-modules/HeaderHighlights:I18n/backOffice/default/fr_FR.php:10
---

La bannière d'accueil est la zone d'images en haut de votre boutique, juste sous le menu. Vous y annoncez une nouvelle collection, une opération spéciale ou une catégorie à mettre en avant. Chaque encart associe une image, un texte et un bouton qui mène vers une page de votre boutique.

**Avant de commencer :** le module « Header highlights » doit être activé (menu **Modules**), votre profil doit avoir le droit de modifier ce module, et vous devez avoir sur votre ordinateur une image au format JPEG, PNG, GIF ou WebP.

## Étape 1 : ouvrir l'écran des encarts

1. Dans le menu à gauche, cliquez sur **Contenus et référencement**.
2. Cliquez sur **Bandeau d'en-tête**.

![Le menu Contenus et référencement avec l'entrée Bandeau d'en-tête](../../../assets/captures/fr/marketing/header-highlights/menu.png)

## Étape 2 : comprendre l'écran

L'écran propose trois blocs : le bloc 1, le grand, et les blocs 2 et 3, plus petits. Chaque bloc a son propre cadre de saisie. À droite de chaque cadre, un schéma colore en orange l'emplacement du bloc dans la bannière. L'emplacement est fixe : vous ne pouvez pas l'échanger avec un autre bloc.

Deux onglets, **Ordinateur** et **Mobile**, correspondent à deux manières de voir la boutique. **Ordinateur** est l'affichage sur un écran d'ordinateur, **Mobile** celui d'un téléphone. Commencez par **Ordinateur**.

![Les onglets Ordinateur et Mobile et le premier bloc](../../../assets/captures/fr/marketing/header-highlights/desktop.png)

## Étape 3 : remplir un bloc

Dans le cadre du bloc que vous voulez afficher, remplissez les champs. Thelia accepte l'enregistrement même si des champs restent vides, mais un bloc sans image n'est pas affiché sur la boutique.

1. **Titre** : le titre de l'encart, 40 caractères au plus. Exemple : `Nouvelle collection`.
2. **Appel à l'action** : le texte écrit sur le bouton, 50 caractères au plus. Exemple : `Voir les fauteuils`. Sans texte, le bouton n'apparaît pas.
3. **URL** : la page où mène le bouton. Vous pouvez indiquer l'adresse d'une page de votre boutique, par exemple `/fauteuils.html`. Seul le bouton mène à cette page : l'image n'est pas cliquable.
4. **Accroche** : une courte phrase sous le titre, 100 caractères au plus. Exemple : `Des assises pour le salon et la salle à manger`.
5. **Image** : cliquez sur **Choisir un fichier** et sélectionnez votre image. Sous le champ, l'écran rappelle la taille recommandée, 780 x 480.

Le champ **Catégorie** sert quand **URL** reste vide. Le bouton mène alors à la catégorie choisie, si elle est visible. Le bouton n'apparaît toujours que si **Appel à l'action** est rempli.

Quand une image est déjà envoyée, une miniature s'affiche dans le bloc. Cliquer dessus ouvre l'image en grand dans un nouvel onglet. Pour la remplacer, choisissez un autre fichier et enregistrez.

## Étape 4 : enregistrer

1. En bas de l'onglet, cliquez sur **Enregistrer**.

![Le bouton Enregistrer, en bas de l'onglet](../../../assets/captures/fr/marketing/header-highlights/save.png)

Le bouton enregistre les trois blocs de l'onglet d'un coup. L'enregistrement ne porte que sur l'onglet affiché : si vous avez aussi rempli l'autre onglet, enregistrez-le séparément.

Les textes et l'**URL** sont propres à chaque langue, l'image est commune à toutes les langues.

L'écran affiche et enregistre les textes dans la langue de votre administration. Dans une langue où rien n'a encore été saisi, les champs de texte sont vides et l'image est conservée.

## Étape 5 : régler l'affichage sur téléphone

L'onglet **Mobile** a les mêmes champs. Vous n'avez rien à y faire si l'encart doit être identique : un bloc sans image dans l'onglet **Mobile** reprend celui de l'onglet **Ordinateur**.

1. Cliquez sur l'onglet **Mobile**.
2. Remplissez les blocs qui doivent être différents, par exemple une image plus adaptée à un petit écran.
3. Cliquez sur **Enregistrer**.

Un bloc rempli seulement dans l'onglet **Mobile**, sans image dans **Ordinateur**, n'est pas affiché.

![L'onglet Mobile, ici sans image : l'encart reprend celui de l'onglet Ordinateur](../../../assets/captures/fr/marketing/header-highlights/mobile.png)

## Le résultat

La bannière apparaît en haut de la boutique, sous le menu. Avec le thème Flexy, elle s'affiche sur toutes les pages, y compris les pages des catégories, des produits et le panier. Si aucun bloc n'a d'image, la bannière n'est pas affichée.

![La page d'accueil avec la bannière](../../../assets/captures/fr/marketing/header-highlights/home.png)

Avec le thème Flexy, un grand écran montre le contenu de l'onglet **Ordinateur** et un téléphone celui de l'onglet **Mobile**.

## Les meilleures ventes et les produits récemment consultés

Le bandeau montre uniquement ce que vous y saisissez. Une installation standard de Thelia n'affiche pas de bloc qui calcule les meilleures ventes. Le module « Produits récemment consultés » est installé, mais le thème Flexy n'affiche pas de bloc pour lui.

Avec le module TheliaCMS, la page d'accueil créée à l'installation a un encart **Meilleures ventes**. C'est un texte et un bouton que vous modifiez dans **CMS** > **Pages**, sans lien avec vos ventes. Le module BestSellers, qui s'installe à part, ajoute un tri **Meilleures ventes** aux listes de produits de la boutique.
