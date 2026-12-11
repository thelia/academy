---
title: Traduire les textes de votre thème
description: Changer un libellé de votre boutique, comme « Connexion » dans l'en-tête, depuis le back-office et sans toucher au thème.
sidebar:
  order: 95
thelia: '3.5.0'
verified: 2026-12-03
sources:
  - capture:settings/translate-theme
  - thelia-templates/default-twig:configuration/index.html.twig:29
  - thelia-templates/default-twig:configuration/index.html.twig:28
  - thelia-templates/default-twig:configuration/translations/edit.html.twig:33
  - thelia-templates/default-twig:configuration/translations/edit.html.twig:41
  - thelia-templates/default-twig:configuration/translations/edit.html.twig:66
  - thelia-templates/default-twig:configuration/translations/_framework_editor.html.twig:10
  - thelia-templates/default-twig:configuration/translations/_framework_editor.html.twig:14
  - thelia-templates/default-twig:configuration/translations/_framework_editor.html.twig:23
  - thelia-templates/default-twig:configuration/translations/_framework_editor.html.twig:34
  - thelia-templates/default-twig:configuration/translations/_framework_editor.html.twig:38
  - thelia-templates/default-twig:configuration/translations/_framework_editor.html.twig:41
  - thelia-templates/default-twig:configuration/translations/_framework_editor.html.twig:56
  - thelia-templates/default-twig:configuration/translations/_framework_editor.html.twig:74
  - thelia-templates/default-twig:configuration/translations/_framework_editor.html.twig:86
  - thelia-templates/default-twig:configuration/translations/_framework_editor.html.twig:110
  - thelia-templates/default-twig:src/Controller/Configuration/TranslationsController.php:93
  - thelia-templates/default-twig:src/Controller/Configuration/TranslationsController.php:112
  - thelia-templates/default-twig:src/Controller/Configuration/TranslationsController.php:117
  - thelia-templates/default-twig:src/Controller/Configuration/TranslationsController.php:187
  - thelia-templates/default-twig:src/Service/Translation/SymfonyTranslationSaver.php:48
  - thelia-templates/default-twig:src/Service/Translation/SymfonyTranslationSurfaceResolver.php:40
  - thelia/thelia:core/lib/Thelia/Core/Translation/Overlay/TranslationOverlayWriter.php:63
  - thelia/thelia:core/lib/Thelia/Core/Translation/Overlay/TranslationOverlayWriter.php:76
  - thelia/thelia:core/lib/Thelia/Core/Translation/Overlay/TranslationOverlayWriter.php:82
  - thelia/thelia:core/lib/Thelia/Core/Translation/Overlay/TranslationOverlayLoader.php:39
---

Chaque bouton et chaque phrase de votre boutique vient du thème, par exemple **Connexion** dans l'en-tête. Vous pouvez changer ces textes vous-même, sans développeur, et une mise à jour du thème ne les efface pas.

**Avant de commencer :** il vous faut un compte administrateur qui peut modifier les traductions, et le thème Flexy.

## Étape 1 : ouvrir l'éditeur du thème

1. Dans le menu, cliquez sur **Configuration**.
2. Dans le groupe **Votre boutique**, cliquez sur **Traductions**.
3. Dans **Modifier la langue**, choisissez la langue à changer, par exemple **Français**.
4. Dans **Elément à traduire**, choisissez **Templates Front-office**.
5. Dans **Template front-office à traduire**, choisissez **flexy**.

![Choix de la langue, de l'élément et du template](../../../assets/captures/fr/settings/translate-theme/choose-theme.png)

L'éditeur liste tous les textes du thème, un par ligne. Trois colonnes :

- **TEXTE** : le texte d'origine, en anglais.
- **THÈME FLEXY** : ce que le thème dit dans la langue choisie.
- **VOTRE TRADUCTION** : votre version, qui remplace celle du thème sur la boutique. Tant qu'elle est vide, le texte du thème s'affiche, et il apparaît en grisé dans la case.

Au-dessus du tableau, un compteur donne le nombre de textes affichés et de **Traductions manquantes**. Cochez **Afficher uniquement les traductions manquantes** pour ne voir que les textes sans traduction dans cette langue.

## Étape 2 : trouver le texte et saisir votre version

1. Dans **Rechercher un texte**, tapez le texte d'origine, par exemple `Login`. La liste se réduit pendant la frappe.
2. Dans la ligne **Login**, cliquez dans la case **VOTRE TRADUCTION**.
3. Saisissez votre texte, par exemple `Mon compte`.

![Le texte Login traduit par Mon compte](../../../assets/captures/fr/settings/translate-theme/edit-text.png)

Un texte peut contenir des éléments entre pourcentages, comme `%count%`, ou plusieurs formes séparées par `|` (le singulier et le pluriel). Gardez-les tels quels dans votre version : un texte qui en perd ou en ajoute est signalé pendant la saisie et refusé à l'enregistrement. Dans ce cas, rien n'est enregistré, même pour les autres lignes modifiées.

Une ligne marquée **Absent des templates** n'est repérée dans aucun gabarit du thème, ou son texte se construit à l'affichage. Vous pouvez la traduire, mais vérifiez sur la boutique qu'elle s'affiche.

## Étape 3 : enregistrer

1. Cliquez sur **Enregistrer et rester**.

![Message de confirmation](../../../assets/captures/fr/settings/translate-theme/saved.png)

Le message **Traductions enregistrées : 1.** confirme l'enregistrement. Vos traductions sont écrites dans le fichier `local/I18n/symfony/messages.fr_FR.yaml` de votre boutique, jamais dans les fichiers du thème. Le nouveau texte s'affiche tout de suite sur la boutique, sans vider le cache.

![En-tête de la boutique avec Mon compte à la place de Connexion](../../../assets/captures/fr/settings/translate-theme/shop.png)

Une erreur courante : la boutique tourne sur plusieurs serveurs. Le fichier n'existe alors que sur celui où vous avez enregistré. Copiez le dossier `local/I18n/symfony` sur chacun des autres, ou demandez-le à votre hébergeur.

## Étape 4 : retrouver le texte du thème

1. Revenez dans l'éditeur, comme à l'étape 1, et recherchez le texte.
2. Videz la case **VOTRE TRADUCTION**.
3. Cliquez sur **Enregistrer et rester**.

![Ligne Login avec la case de traduction vide](../../../assets/captures/fr/settings/translate-theme/restored.png)

Votre version disparaît et la boutique affiche de nouveau le texte du thème. Quand plus aucune traduction n'est enregistrée pour une langue, son fichier est supprimé.

## Le résultat

Le texte change sur la boutique dès l'enregistrement, et reste en place quand le thème est mis à jour. Les templates d'e-mail et de PDF ont le même éditeur : choisissez-les dans **Elément à traduire**.
