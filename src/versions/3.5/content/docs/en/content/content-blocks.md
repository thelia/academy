---
translatedFrom: 'af671a1f0807'
title: Build the content of a record with blocks
description: Add titles, texts, buttons or tables to a product, category, brand or page record, put them in order and save them.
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

Blocks are ready-made page elements: a title, a text, a button, a table. You stack them in the order you want, and so enrich a record without writing code. For example, you can add a title **Chair care** to a product page, followed by a button to download the instructions.

**Before you start:** the **TheliaBlocks** module must be installed and enabled, because it is not shipped with a standard installation. See [Install, enable or disable a module](/en/settings/manage-modules/). You also need the item to enrich, here the product **Horatio**. The same editor exists on the records of categories, contents, folders, brands, and on the **Block** tab of a [free page](/en/content/manage-pages/).

## Step 1: open the blocks tab

1. In the left menu, click **Catalog**, then **Products**.
2. Click the name of the product, for example **Horatio**.
3. In the tab bar of the record, click **Content blocks**. If you do not see it in the bar, open the **More** menu to the right of the tabs.

![Content blocks tab of a product record](../../../../assets/captures/en/content/content-blocks/product-tab.png)

The editor opens in the tab. On the right, the **Contenus** column lists the available block types.

![Empty block editor, with the Contenus column on the right](../../../../assets/captures/en/content/content-blocks/editor.png)

The editor labels are in French even when the back office is in English. Only the names of the block types, such as **Title** or **Text**, are in English. This page gives the labels as they appear on screen, with the meaning of the French ones in brackets.

## Step 2: name the group and choose the language

A group is the set of blocks of a record. It has a name, which you use to find it in the list of groups (step 6).

1. In **Nom de votre Thelia Blocks** (name of your Thelia Blocks), enter a name, for example `Horatio page`. Without a name, saving is refused with the message "Vous devez indiquer un nom pour votre Thelia Blocks".
2. In **Langue** (language), choose the language you write in, for example **English**.

Blocks are written language by language, so what you save in French does not appear in the English version of the site. The editor first offers the last language you chose for editing your records, or failing that the language of the back office. Choose the language before adding blocks, because changing the language reloads the editor, and Thelia warns you that unsaved changes will be lost.

## Step 3: add blocks

1. In the **Contenus** column, click the block type you want, for example **Title**. The block is added at the end of the list.
2. Fill in its fields, as in the examples below.
3. Repeat for each block: **Text**, then **Button**.

![Three blocks added: a title, a text, a button](../../../../assets/captures/en/content/content-blocks/compose.png)

- **Title**: in **Niveau du titre** (title level), choose **Niveau 2** for a section title, then enter the text, for example `Chair care`. On a free page or a content item, titles up to level 3 feed a table of contents shown on the right, as described in **The result**. A title placed in a **Group**, **Columns** or **Accordion** block does not appear in it.
- **Text**: an input field with a toolbar. The buttons let you apply bold, italic, underline, align, make a numbered or bulleted list, and add a link.
- **Button**: in **Texte du bouton** (button text), enter the label, for example `Download the guide`. In **URL du bouton** (button URL), enter the address it leads to, for example `/notice-horatio.pdf`. **Type de bouton** (button type) sets its style, and **Type d'ouverture du lien** (link opening type) decides whether it opens in the same window (`self`) or in a new one (`blank`).

The other types in the **Contenus** column:

- **Highlight**: a block of text that stands out.
- **List**: a bulleted or numbered list.
- **Separator**: a separator between two blocks.
- **Accordion**: collapsible panels, each with its own title.
- **Product**: one or more products from your catalog, displayed as cards. You search for them by name, or by reference preceded by a `#`.
- **Category**: a category of your catalog.
- **Group**: a block that contains other blocks.
- **Table**: a table, for which you choose the number of rows and columns.
- **HTML**: free HTML code. Reserved for people who know this language.
- **Video**: a YouTube video, from its address.
- **Image**: an image from your media library, displayed across the full width of the page, with an optional link.
- **Columns**: blocks spread over several columns.

## Step 4: reorder and delete

The header of each block shows the buttons **Monter** (move up), **Descendre** (move down) and **Supprimer** (delete). On a small screen, and for a block placed in a **Group** or in **Columns**, only the icons are shown: up arrow, down arrow, trash can.

1. **Monter** and **Descendre** move the block by one position. The first block cannot move up, the last one cannot move down.
2. **Supprimer** removes the block from the editor. Then click **Enregistrer** (step 5) for the deletion to take effect.

## Step 5: save

1. Click **Enregistrer** (save) at the bottom of the editor.
2. Wait for the message "Votre Thelia Blocks a été enregistré avec succès".

Until you save, nothing is published. Leaving the page loses your work, after a browser warning. Saving from a record attaches the group to that record.

## Step 6: find or reuse a group

1. In the left menu, click **Content blocks**.

![Content blocks entry in the left menu](../../../../assets/captures/en/content/content-blocks/menu.png)

The **Thelia Blocks** page lists all the groups, each with its number, its name, the number of linked contents, the languages it is written in, here **FR**, and action icons. Click the name of a group to open it. The **CRÉER** button opens an editor for a group that is not yet attached to any record.

![List of block groups](../../../../assets/captures/en/content/content-blocks/list.png)

On a record without a group, the **Lier un groupe** (link a group) field of the editor attaches an existing group: enter the beginning of its name, and a list of groups appears under the field. On a record that is already linked, the **Délier** (unlink) button detaches the group from the record.

## The result

With the Flexy theme, the blocks are displayed on the public page of the product, category, brand, content, folder or free page, in the order of the editor. On a free page or a content item, a table of contents on the right lists the titles up to level 3, except those placed in a **Group**, **Columns** or **Accordion** block.

![Delivery and returns page with a title and a button](../../../../assets/captures/en/content/content-blocks/front.png)
