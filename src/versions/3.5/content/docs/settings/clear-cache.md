---
title: Vider le cache de la boutique
description: Utiliser les trois boutons de la page Configuration avancée et savoir ce que chacun vide.
sidebar:
  order: 120
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/clear-cache
  - thelia-templates/default-twig:src/Controller/Configuration/AdvancedConfigurationController.php:59
  - thelia-templates/default-twig:src/Controller/Configuration/AdvancedConfigurationController.php:69
  - thelia-templates/default-twig:src/Controller/Configuration/AdvancedConfigurationController.php:75
  - thelia-templates/default-twig:src/Controller/Configuration/AdvancedConfigurationController.php:85
  - thelia-templates/default-twig:src/Controller/Configuration/AdvancedConfigurationController.php:95
  - thelia-templates/default-twig:src/Controller/Configuration/AdvancedConfigurationController.php:45
  - thelia-templates/default-twig:configuration/advanced/index.html.twig:40
  - thelia-templates/default-twig:configuration/advanced/index.html.twig:82
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:826
  - thelia-templates/default-twig:src/Controller/Configuration/AdvancedConfigurationController.php:139
  - thelia-templates/default-twig:configuration/advanced/index.html.twig
  - thelia-templates/default-twig:configuration/index.html.twig:135
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php
  - thelia/thelia:core/lib/Thelia/Action/Cache.php:136
  - thelia/thelia:core/lib/Thelia/Action/Image.php:133
  - thelia/thelia:core/lib/Thelia/Action/Document.php:82
  - thelia/thelia:core/lib/Thelia/Core/EventListener/DeletedMediaCopiesListener.php:26
  - thelia/thelia:core/lib/Thelia/Core/Template/Assets/AssetManager.php:194
  - thelia-templates/default-twig:config/packages/asset_mapper.yaml:1
  - thelia-templates/flexy:docs/stimulus-and-assets.md:209
  - thelia-templates/flexy:components/Organisms/ProductCard/Base.html.twig:48
---

Le cache est une copie de pages et de fichiers que la boutique garde de côté pour s'afficher plus vite. Quand vous changez quelque chose, il arrive que l'ancienne copie reste affichée. Vider le cache la supprime, et la boutique la refait à la demande.

**Avant de commencer :** il vous faut un compte administrateur.

## Étape 1 : ouvrir la page

1. Dans le menu à gauche, cliquez sur **Configuration**.
2. Dans le groupe **Technique**, cliquez sur **Configuration avancée**.

![Les trois boutons de vidage de la Configuration avancée](../../../assets/captures/fr/settings/clear-cache/buttons.png)

La page propose trois cartes, chacune avec son bouton.

## Étape 2 : choisir le bon bouton

- **Vider le cache** (carte **Cache applicatif**) : supprime le répertoire de cache de l'application, c'est-à-dire les templates, le conteneur et le routage que cite la carte. Une fenêtre de confirmation prévient que les pages suivantes se chargent plus lentement le temps que le cache se reconstruise.
- **Vider les assets** (carte **Assets des modules et des thèmes**) : supprime les copies des assets des modules et des thèmes, rangées dans les dossiers `frontOffice`, `backOffice`, `pdf` et `email` de `public/assets`. La fenêtre de confirmation demande **Vider les copies des assets des modules et des thèmes ? Les assets compilés sont conservés.** Ces copies sont refaites quand une page en a besoin.
- **Vider les images/documents** (carte **Images et documents**) : supprime les copies d'images et de documents déjà générées, par défaut dans `public/cache/images` et `public/cache/documents`. Les fichiers d'origine sont conservés, comme le dit la fenêtre de confirmation. Les copies sont refaites à l'affichage suivant.

N'utilisez **Vider les assets** que si la personne qui s'occupe de votre site vous le demande. Ce bouton conserve les assets compilés, c'est-à-dire les styles et les scripts préparés à la mise en ligne pour la boutique et le back-office.

## Étape 3 : vider

1. Cliquez sur le bouton choisi.
2. Dans la fenêtre de confirmation, cliquez sur le bouton portant le même libellé.

Vous revenez sur la page, qui affiche **Cache de l'application vidé.**, **Cache des assets web vidé.** ou **Cache des images et des documents vidé.** selon le bouton. Si le vidage échoue, un message d'erreur apparaît à la place.

## Quand s'en servir

Quand une modification du thème faite par la personne qui s'occupe de votre site n'apparaît pas, essayez d'abord **Vider le cache**. Pour une image ou un document qui ne se met pas à jour, essayez **Vider les images/documents**. Dans les deux cas, rechargez ensuite la page de la boutique dans votre navigateur.

**Vider les images/documents** ne touche pas aux vignettes du dossier `public/media/cache`, comme celles des cartes produit de la boutique.

Ne videz pas à chaque modification, car après un vidage les pages sont plus lentes tant que le cache n'est pas reconstruit.

## Le résultat

Vous savez quel bouton vide quoi, et lequel essayer en premier. Après un vidage, le message de confirmation s'affiche en haut de la page. Le cache et les copies d'images se reconstruisent au fil des visites.
