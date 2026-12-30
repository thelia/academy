---
translatedFrom: '89dcca7e82b5'
title: Change the back-office language
description: Switch the admin interface to French, English, or another available language.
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

The back office can be shown in several languages. The menus, buttons and messages change, but your store content does not. This helps if you work with someone who reads another language, or if you prefer labels in your own.

**Before you start:** you need to be logged in to the back office (see [Discover the back office](/en/getting-started/back-office-tour/)).

## Step 1: open the language menu

1. In the top bar, find the current language: a flag followed by its name, for example **English**.
2. Click it. The list of available languages opens.

![Language list in the top bar](../../../../assets/captures/en/getting-started/switch-language/menu.png)

In the demo, the list offers **Français**, **English**, **Castellano** and **Italiano**. The current language is highlighted.

## Step 2: choose the language

1. Click the language you want, for example **Français**.
2. The page reloads in that language.

Thelia saves your choice in your account, and the next time you log in, the back office opens in that language. The choice applies to your account only, so the other administrators keep their language.

## What the change does not affect

- **Your store**: the language your customers see does not change. It is set separately (see [Add a language to the store](/en/settings/languages/)).
- **The text of your products and pages**: it stays in the language you wrote it in.

Records (product, category, content) open in an editing language, that is, the language in which you read and edit their text. It follows the interface language, and each visit to the dashboard sets it back to the interface language.

To write in another language, pick it with the language selector on the record. This choice holds for the next records you open, until you go back to the dashboard.

Before editing a text, check the language code in the record's selector, for example **FR** (see [Add a language to the store](/en/settings/languages/)).

## If the language you want is missing

The list only shows languages marked **Active** in **Configuration**, **System** section, **Languages and URLs**. To add or activate one, follow [Add a language to the store](/en/settings/languages/).

An activated language is not always fully translated. Spanish and Italian are less complete than French. Texts without a translation appear in English.

## The result

The back-office menus and buttons appear in the chosen language, and the flag in the top bar has changed.
