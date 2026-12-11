---
translatedFrom: '9e32d8e953d9'
title: Translate the texts of your theme
description: Change a label of your store, such as Login in the header, from the back office without touching the theme.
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

Every button and sentence of your store comes from the theme, for example **Login** in the header. You can change these texts yourself, without a developer, and an update of the theme does not erase them.

**Before you start:** you need an administrator account that can edit translations, and the Flexy theme.

## Step 1: open the theme editor

1. In the menu, click **Configuration**.
2. In the **Your store** group, click **Translations**.
3. In **Edit language**, choose the language to change, for example **English**.
4. In **Items to translate**, choose **Front-office templates**.
5. In **Front-office template you want to translate**, choose **flexy**.

![Choice of the language, the item and the template](../../../../assets/captures/en/settings/translate-theme/choose-theme.png)

The editor lists every text of the theme, one per line. Three columns:

- **TEXT**: the original text, in English.
- **THEME FLEXY**: what the theme says in the chosen language.
- **YOUR TRANSLATION**: your version, which replaces the theme's on the store. While it is empty, the text of the theme is shown, and it appears in grey in the box.

Above the table, a counter gives the number of shown texts and of **Missing translations**. Tick **View only missing translations.** to see only the texts without a translation in this language.

## Step 2: find the text and type your version

1. In **Search a text**, type the original text, for example `Login`. The list narrows as you type.
2. In the **Login** line, click in the **YOUR TRANSLATION** box.
3. Type your text, for example `My account`.

![The Login text translated as My account](../../../../assets/captures/en/settings/translate-theme/edit-text.png)

A text can contain items between percent signs, such as `%count%`, or several forms separated by `|` (singular and plural). Keep them as they are in your version: a text that drops or adds one is flagged while you type and refused when you save. In that case nothing is saved, not even the other changed lines.

A line marked **Not found in the templates** is not spotted in any template of the theme, or its text is built at display time. You can translate it, but check on the store that it shows.

## Step 3: save

1. Click **Save and stay**.

![Confirmation message](../../../../assets/captures/en/settings/translate-theme/saved.png)

The message **Translations saved: 1.** confirms the save. Your translations are written to the file `local/I18n/symfony/messages.en_US.yaml` of your store, never to the theme's files. The new text shows on the store right away, without clearing the cache.

![Store header showing My account instead of Login](../../../../assets/captures/en/settings/translate-theme/shop.png)

A common mistake: the store runs on several servers. The file then exists only on the one where you saved. Copy the `local/I18n/symfony` folder to each of the others, or ask your host to do it.

## Step 4: get the theme's text back

1. Go back to the editor, as in step 1, and search for the text.
2. Empty the **YOUR TRANSLATION** box.
3. Click **Save and stay**.

![Login line with an empty translation box](../../../../assets/captures/en/settings/translate-theme/restored.png)

Your version goes away and the store shows the theme's text again. When no translation is left for a language, its file is deleted.

## The result

The text changes on the store as soon as you save, and stays in place when the theme is updated. E-mail and PDF templates have the same editor: choose them in **Items to translate**.
