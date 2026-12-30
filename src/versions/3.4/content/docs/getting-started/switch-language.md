---
title: Changer la langue du back-office
description: Passer l'interface d'administration en français, en anglais ou dans une autre langue proposée.
sidebar:
  order: 72
thelia: '3.4'
verified: 2026-12-11
sources:
  - capture:getting-started/switch-language
  - thelia-templates/default-twig:_top_nav.html.twig:58
  - thelia-templates/default-twig:_top_nav.html.twig:64
  - thelia-templates/default-twig:src/Twig/BackOfficeUrlExtension.php:50
  - thelia-templates/default-twig:configuration/index.html.twig:77
  - thelia-templates/default-twig:configuration/lang/list.html.twig:38
  - thelia-templates/default-twig:src/Service/I18n/EditLocaleResolver.php:76
  - thelia-templates/default-twig:components/LanguageSwitcher/LanguageSwitcher.html.twig:26
  - thelia/thelia:core/lib/Thelia/Domain/Localization/Service/LangService.php:70
  - thelia/thelia:core/lib/Thelia/Domain/Localization/Service/LangService.php:82
  - thelia/thelia:core/lib/Thelia/Domain/Localization/Service/LangService.php:130
  - thelia/thelia:core/lib/Thelia/Domain/Localization/Service/LangService.php:151
  - thelia/thelia:core/lib/Thelia/Domain/Localization/Service/LangService.php:219
  - thelia/thelia:core/lib/Thelia/Controller/Admin/SessionController.php:566
  - thelia-templates/default-twig:_top_nav.html.twig:59
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php
  - thelia-templates/default-twig:translations/backoffice.es_ES.php
  - thelia-templates/default-twig:translations/backoffice.it_IT.php
  - thelia/thelia:config/packages/translation.yaml:5
  - thelia/thelia:core/lib/Thelia/Controller/Admin/BaseAdminController.php:234
  - thelia/thelia:core/lib/Thelia/Controller/Admin/BaseAdminController.php:318
  - thelia-modules/HookAdminHome:Controller/HomeController.php:118
---

Le back-office peut s'afficher en plusieurs langues. Les menus, les boutons et les messages changent, mais pas le contenu de votre boutique. C'est utile si vous travaillez avec quelqu'un qui lit une autre langue, ou si vous préférez les libellés dans la vôtre.

**Avant de commencer :** il vous faut être connecté au back-office (voir [Découvrir le back-office](/getting-started/back-office-tour/)).

## Étape 1 : ouvrir le menu des langues

1. Dans la barre du haut, repérez la langue actuelle : un drapeau suivi de son nom, par exemple **Français**.
2. Cliquez dessus. La liste des langues proposées s'ouvre.

![Liste des langues dans la barre du haut](../../../assets/captures/fr/getting-started/switch-language/menu.png)

Dans la démo, la liste propose **Français**, **English**, **Castellano** et **Italiano**. La langue en cours est surlignée.

## Étape 2 : choisir la langue

1. Cliquez sur la langue voulue, par exemple **English**.
2. La page se recharge dans cette langue.

Thelia retient votre choix dans votre compte, et à la prochaine connexion le back-office s'ouvre dans cette langue. Le choix ne concerne que votre compte, donc les autres administrateurs gardent leur langue.

## Ce que le changement ne touche pas

- **Votre boutique** : la langue que voient vos clients ne change pas. Elle se règle séparément (voir [Ajouter une langue à la boutique](/settings/languages/)).
- **Les textes de vos produits et de vos pages** : ils restent écrits dans la langue où vous les avez saisis.

Les fiches (produit, rubrique, contenu) s'affichent dans une langue de saisie, c'est-à-dire celle dans laquelle vous lisez et modifiez leurs textes. Elle prend la langue de l'interface, et chaque passage par le tableau de bord la remet sur la langue de l'interface.

Pour saisir dans une autre langue, choisissez-la avec le sélecteur de langue de la fiche. Ce choix vaut pour les fiches suivantes, jusqu'à votre prochain retour au tableau de bord.

Avant de modifier un texte, regardez le code de langue du sélecteur de la fiche, par exemple **FR** (voir [Ajouter une langue à la boutique](/settings/languages/)).

## Si la langue voulue n'apparaît pas

La liste ne montre que les langues marquées **Actif** dans **Configuration**, section **Système**, **Langues et URLs**. Pour en ajouter ou en activer une, suivez [Ajouter une langue à la boutique](/settings/languages/).

Une langue activée n'est pas forcément traduite en entier. L'espagnol et l'italien le sont moins que le français. Les textes sans traduction s'affichent en anglais.

## Le résultat

Les menus et les boutons du back-office s'affichent dans la langue choisie, et le drapeau de la barre du haut a changé.
