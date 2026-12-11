---
translatedFrom: '46737f6295fb'
title: Edit the highlights on your home page
description: Choose the images, texts and buttons of the banner at the top of your shop, for computers and for phones.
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

The home banner is the image area at the top of your shop, just under the menu. You use it to announce a new collection, a special offer or a category to feature. Each block combines an image, a text and a button that leads to a page of your shop.

**Before you start:** the "Header highlights" module must be enabled (**Modules** menu), and you need an image on your computer in JPEG, PNG, GIF or WebP format.

## Step 1: open the highlights screen

1. In the left menu, click **Content and SEO**.
2. Click **Site header highlights**.

![The Tools menu with the Edit your Header entry](../../../../assets/captures/en/marketing/header-highlights/menu.png)

## Step 2: understand the screen

The screen has three blocks: block 1, the large one, and blocks 2 and 3, which are smaller. Each block has its own input frame. To the right of each frame, a diagram colors the block's position in the banner in orange. The position is fixed: you cannot swap it with another block.

Two tabs, **Desktop** and **Mobile**, match two ways of viewing the shop. **Desktop** is the display on a computer screen, **Mobile** the display on a phone. Start with **Desktop**.

![The Desktop and Mobile tabs and the first block](../../../../assets/captures/en/marketing/header-highlights/desktop.png)

## Step 3: fill in a block

In the frame of the block you want to show, fill in the fields. Thelia accepts the save even if some fields are empty, but a block without an image is not shown in the shop.

1. **Title**: the title of the highlight, 40 characters at most. Example: `New collection`.
2. **Call to action**: the text written on the button, 50 characters at most. Example: `See the armchairs`. Without text, the button does not appear.
3. **url**: the page the button leads to. You can enter the address of a page of your shop, for example `/armchairs.html`. Only the button leads to this page: the image is not clickable.
4. **Catchphrase**: a short sentence under the title, 100 characters at most. Example: `Seats for the living room and the dining room`.
5. **Image**: click **Choose File** and select your image.

The **Category** field saves a catalog category, but the Flexy theme supplied with Thelia does not use it: leaving it on **Choose a category** changes nothing in the display.

When an image has already been uploaded, a thumbnail appears in the block. Clicking it opens the full image in a new tab. To replace it, choose another file and save.

## Step 4: save

1. At the bottom of the tab, click **Save**.

![The Save button, at the bottom of the tab](../../../../assets/captures/en/marketing/header-highlights/save.png)

The button saves the three blocks of the tab at once. It only saves the tab on display: if you also filled in the other tab, save it separately.

The texts and the **url** are specific to each language, while the image is shared by all languages.

The screen shows the blocks in the language of the shop you opened last in this browser, and in English if you have not opened it. A block then appears empty, with the message **No image uploaded** in place of the thumbnail, until something has been saved in that language. Your image is not lost.

To see your blocks in French, first open your shop in French in the same browser, then come back to this screen.

## Step 5: set the display on a phone

The **Mobile** tab has the same fields. You have nothing to do there if the highlight should be the same: a block without an image in the **Mobile** tab uses the one from the **Desktop** tab.

1. Click the **Mobile** tab.
2. Fill in the blocks that should be different, for example an image better suited to a small screen.
3. Click **Save**.

A block filled in only in the **Mobile** tab, with no image in **Desktop**, is not shown.

![The Mobile tab, here without an image: the highlight uses the one from the Desktop tab](../../../../assets/captures/en/marketing/header-highlights/mobile.png)

## The result

The banner appears at the top of the shop, under the menu. With the Flexy theme, it is shown on every page, not only on the home page: category pages, product pages, cart. If no block has an image, the banner is not shown.

![The home page with the banner](../../../../assets/captures/en/marketing/header-highlights/home.png)

With the Flexy theme supplied in this version, the banner has no styling: the image is at the top left, the texts are below it, and the title, catchphrase and button appear twice, once for computers and once for phones. The content you enter is correct. Only the presentation needs to be reworked in your shop's theme.
