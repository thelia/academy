---
title: Modifier les encarts de la page d'accueil
description: Choisir les images, les textes et les boutons de la bannière en haut de votre boutique, pour l'ordinateur et pour le téléphone.
sidebar:
  order: 90
thelia: '3.5.0'
verified: 2026-12-11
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

La bannière d'accueil est la zone d'images en haut de votre boutique, juste sous le menu. Vous y annoncez une nouvelle collection, une opération spéciale ou une catégorie à mettre en avant : chaque encart associe une image, un texte et un bouton qui mène vers une page de votre boutique.

**Avant de commencer :** le module « Header highlights » doit être activé (menu **Modules**) et vous devez avoir une image prête sur votre ordinateur, au format JPEG, PNG, GIF ou WebP.

## Étape 1 : ouvrir l'écran des encarts

1. Dans le menu à gauche, cliquez sur **Contenus et référencement**.
2. Cliquez sur **Bandeau d'en-tête**.

![Le menu Outils avec l'entrée Modifier vos encarts d'accueil](../../../assets/captures/fr/marketing/header-highlights/menu.png)

## Étape 2 : comprendre l'écran

L'écran propose trois blocs : le bloc 1, le grand, et les blocs 2 et 3, plus petits. Chaque bloc a son propre cadre de saisie. À droite de chaque cadre, un schéma colore en orange l'emplacement du bloc dans la bannière. L'emplacement est fixe : vous ne pouvez pas l'échanger avec un autre bloc.

Deux onglets, **Desktop** et **Mobile**, correspondent à deux manières de voir la boutique. **Desktop** est l'affichage sur un écran d'ordinateur, **Mobile** celui d'un téléphone. Commencez par **Desktop**.

![Les onglets Desktop et Mobile et le premier bloc](../../../assets/captures/fr/marketing/header-highlights/desktop.png)

## Étape 3 : remplir un bloc

Dans le cadre du bloc que vous voulez afficher, remplissez les champs. Thelia accepte l'enregistrement même si des champs restent vides, mais un bloc sans image n'est pas affiché sur la boutique.

1. **Titre** : le titre de l'encart, 40 caractères au plus. Exemple : `Nouvelle collection`.
2. **Call to action** : le texte écrit sur le bouton, 50 caractères au plus. Exemple : `Voir les fauteuils`. Sans texte, le bouton n'apparaît pas.
3. **URL** : la page où mène le bouton. Vous pouvez indiquer l'adresse d'une page de votre boutique, par exemple `/fauteuils.html`. Seul le bouton mène à cette page : l'image n'est pas cliquable.
4. **Accroche** : une courte phrase sous le titre, 100 caractères au plus. Exemple : `Des assises pour le salon et la salle à manger`.
5. **Image** : cliquez sur **Choisir un fichier** et sélectionnez votre image.

Le champ **Catégorie** enregistre une catégorie du catalogue, mais le thème Flexy fourni avec Thelia ne l'utilise pas : le laisser sur **Choisissez une catégorie** ne change rien à l'affichage.

Quand une image est déjà envoyée, une miniature s'affiche dans le bloc. Cliquer dessus ouvre l'image en grand dans un nouvel onglet. Pour la remplacer, choisissez un autre fichier et enregistrez.

## Étape 4 : enregistrer

1. En bas de l'onglet, cliquez sur **Enregistrer**.

![Le bouton Enregistrer, en bas de l'onglet](../../../assets/captures/fr/marketing/header-highlights/save.png)

Le bouton enregistre les trois blocs de l'onglet d'un coup. L'enregistrement ne porte que sur l'onglet affiché : si vous avez aussi rempli l'autre onglet, enregistrez-le séparément.

Les textes et l'**URL** sont propres à chaque langue, l'image est commune à toutes les langues.

L'écran affiche les blocs dans la langue de la boutique que vous avez ouverte en dernier dans ce navigateur, et en anglais si vous ne l'avez pas ouverte. Un bloc apparaît alors vide, avec le message **Aucune image n'a été envoyée** à la place de la miniature, tant que rien n'a été enregistré dans cette langue. Votre image n'est pas perdue pour autant.

Pour voir vos blocs en français, ouvrez d'abord votre boutique en français dans le même navigateur, puis revenez sur cet écran.

## Étape 5 : régler l'affichage sur téléphone

L'onglet **Mobile** a les mêmes champs. Vous n'avez rien à y faire si l'encart doit être identique : un bloc sans image dans l'onglet **Mobile** reprend celui de l'onglet **Desktop**.

1. Cliquez sur l'onglet **Mobile**.
2. Remplissez les blocs qui doivent être différents, par exemple une image plus adaptée à un petit écran.
3. Cliquez sur **Enregistrer**.

Un bloc rempli seulement dans l'onglet **Mobile**, sans image dans **Desktop**, n'est pas affiché.

![L'onglet Mobile, ici sans image : l'encart reprend celui de l'onglet Desktop](../../../assets/captures/fr/marketing/header-highlights/mobile.png)

## Le résultat

La bannière apparaît en haut de la boutique, sous le menu. Avec le thème Flexy, elle s'affiche sur toutes les pages, pas seulement sur la page d'accueil : pages des catégories, des produits, panier. Si aucun bloc n'a d'image, la bannière n'est pas affichée.

![La page d'accueil avec la bannière](../../../assets/captures/fr/marketing/header-highlights/home.png)

Avec le thème Flexy livré dans cette version, la bannière n'a pas de mise en forme : l'image est en haut à gauche, les textes en dessous, et le titre, l'accroche et le bouton apparaissent en double, une fois pour l'ordinateur et une fois pour le téléphone. Le contenu que vous saisissez est le bon. Seule la présentation est à reprendre dans le thème de votre boutique.
