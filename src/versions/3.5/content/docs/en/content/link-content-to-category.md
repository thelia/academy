---
translatedFrom: '7abd6e8e1a8e'
title: Link a content to a category
description: Connect a text page (care advice, guide) to a product category from the category sheet.
sidebar:
  order: 50
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:content/link-content-to-category
  - thelia-templates/default-twig:catalog/category/edit.html.twig:65
  - thelia-templates/default-twig:catalog/category/edit.html.twig:212
  - thelia-templates/default-twig:catalog/category/edit.html.twig:215
  - thelia-templates/default-twig:catalog/category/edit.html.twig:218
  - thelia-templates/default-twig:catalog/category/edit.html.twig:262
  - thelia-templates/default-twig:content/edit.html.twig:218
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryRelationsController.php:51
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryRelationsController.php:77
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryRelationsController.php:131
  - thelia-templates/default-twig:assets/controllers/bo-relation-picker_controller.js:9
  - thelia/thelia:core/lib/Thelia/Action/Category.php:155
  - thelia/thelia:core/lib/Thelia/Action/Category.php:171
  - thelia/thelia:core/lib/Thelia/Core/Template/Loop/AssociatedContent.php:58
  - thelia/thelia:core/lib/Thelia/Core/Template/Loop/AssociatedContent.php:73
  - thelia/thelia:core/lib/Thelia/Core/Template/Loop/AssociatedContent.php:84
  - thelia-templates/flexy:category.html.twig
---

Linking a content to a category connects a text page to a department of your store. For example, the advice **Maintenance of wood** can be linked to the category **Dining Room**.

The link is then available to the store's theme, meaning the look that displays your pages to customers. The Flexy theme delivered with Thelia does not show these pages on the category, but a custom theme can, as explained at the end of this page.

**Before you start:** you need a category (see [Create a category](/en/catalog/create-category/)) and a content already created (see [Write a content (terms, about us)](/en/content/create-content/)).

## Step 1: open the category

1. In the left menu, click **Catalog**, then **Categories**.
2. In the list, click the edit button (the pencil) of the category, for example **Dining Room**.

The list of categories is described in [Create a category](/en/catalog/create-category/).

## Step 2: open the related content tab

Click the **Related content** tab. The number next to the name is the number of contents already linked to the category.

![Tabs of a category sheet, with Related content](../../../../assets/captures/en/content/link-content-to-category/tabs.png)

The tab shows the **Content** field and, below it, the table of contents already linked, with their number (**ID**) and their **Content title**.

![Related content tab of a category](../../../../assets/captures/en/content/link-content-to-category/tab.png)

## Step 3: search for the content and add it

1. Click in the **Search by title…** field.
2. Type a few letters of the content's title, for example `maintenance`.
3. In the list that opens, click the content you want, for example **Maintenance of leather**.
4. Click the **+** button on the right of the field.

![Content suggestions while typing](../../../../assets/captures/en/content/link-content-to-category/search.png)

The search covers titles in all languages and offers at most 20 contents. A content already linked to the category is not offered. In the screenshot, **Maintenance of wood** is already in the table, so only **Maintenance of leather** appears.

If the list shows **No matching content.**, no title contains those letters. Try another word.

Choosing from the list is not enough. The content is added only when you click **+**, which stays greyed out until a content is chosen.

![Content chosen, + button to click](../../../../assets/captures/en/content/link-content-to-category/picked.png)

## Step 4: check the table

After you click **+**, the page reloads on the same tab and the content is added to the table.

![Contents linked to the Dining Room category](../../../../assets/captures/en/content/link-content-to-category/result.png)

To remove a link, click the bin on its row, then **Confirm**. Only the link disappears, and the content itself stays in its folder.

The **Associations** tab of a content's sheet is not for this, because it places the content in other folders.

## The result

The content appears in the table of the category's **Related content** tab, and the number on the tab goes up by one.

The link is saved in the store's database, but the store's theme decides whether to show it. The Flexy theme delivered with Thelia does not show these contents on a category page. On the demo store, the page of the category **Chairs** mentions none of the contents linked to it. A custom theme can list them.
