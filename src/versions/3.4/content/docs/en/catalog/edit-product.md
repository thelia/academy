---
translatedFrom: '2538e66e53cc'
title: Edit or delete a product
description: Open a product sheet to correct it, save without losing anything, or delete the product.
sidebar:
  order: 70
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:catalog/edit-product
  - thelia-templates/default-twig:catalog/product/edit.html.twig:31
  - thelia-templates/flexy:components/Layouts/ProductDetails/Base.html.twig:47
  - thelia-templates/default-twig:catalog/product/edit.html.twig:60
  - thelia-templates/default-twig:catalog/product/edit.html.twig:128
  - thelia-templates/default-twig:catalog/product/edit.html.twig:140
  - thelia-templates/default-twig:catalog/product/edit.html.twig:244
  - thelia-templates/default-twig:catalog/product/edit.html.twig:499
  - thelia-templates/default-twig:catalog/product/edit.html.twig:512
  - thelia-templates/default-twig:catalog/product/edit.html.twig:547
  - thelia-templates/default-twig:catalog/product/list.html.twig:221
  - thelia-templates/default-twig:catalog/product/list.html.twig:454
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:236
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:295
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:396
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:724
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:46
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:70
  - thelia-templates/default-twig:src/Repository/ProductRepository.php:184
  - thelia-templates/default-twig:components/SaveModeToolbar/SaveModeToolbar.html.twig:36
  - thelia-templates/default-twig:components/ConfirmDialog/ConfirmDialog.html.twig:24
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1313
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2118
  - thelia-templates/default-twig:assets/controllers/bo-unsaved-changes_controller.js:142
  - thelia-templates/default-twig:catalog/product/edit.html.twig:118
  - thelia-templates/default-twig:catalog/product/edit.html.twig:462
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:77
  - thelia/thelia:core/lib/Thelia/Action/Product.php:516
  - thelia/thelia:core/lib/Thelia/Domain/Media/DeletedItemMedia.php:46
---

The product sheet gathers everything the customer sees on the product page: title, texts, category, brand. This tutorial explains how to correct it while keeping your changes, and how to delete a product you no longer want.

**Before you start:** you need an existing product (see [Create a product](/en/catalog/create-product/)). To find it in a long list, see [Find a product in the list](/en/catalog/find-products/).

## Step 1: open the sheet

1. In the menu, click **Catalog**, then **Products**.
2. On the product's row, click its title or its **Edit this product** button (the pencil, in the **Actions** column).

![Row of a product in the list](../../../../assets/captures/en/catalog/edit-product/list.png)

The sheet opens. It is shown here with the demo product **Travis**.

![Product sheet, General tab](../../../../assets/captures/en/catalog/edit-product/card.png)

At the top, the product title is followed by its number. On the right, the buttons let you:

- go to the previous or next product in its default category (the arrows);
- see the product page on the store (**Preview**);
- create a copy of the product (**Clone product**, see [Duplicate a product](/en/catalog/clone-product/));
- go back to the list (**Back to list**).

## Step 2: choose the tab

The tabs under the title split the sheet:

![Tabs of a product sheet](../../../../assets/captures/en/catalog/edit-product/tabs.png)

- **General**: reference, title, texts, category, brand, going online. This is the tab described below.
- **Combinations**: the variants you sell (a size, a color), with their price and stock. They cannot be changed in **General**: see [Set the price, VAT and stock of a product](/en/catalog/set-price-stock/).
- **Images**: see [Add images to a product](/en/catalog/add-product-images/).
- **Attributes & Features**, **Related**, **Documents**, **SEO**: see [Create a product](/en/catalog/create-product/).
- **More**: opens the tabs that do not fit on the line.

## Step 3: edit the General tab

In **General**, you can change, among other things:

- **Product reference**: the internal code of the product, for example `TSHIRT-ORGANIC-01`;
- **Product title**: the name shown to customers, for example "Organic cotton T-shirt";
- **Summary**: one or two sentences;
- **Detailed description**: the full text;
- **Conclusion**: a free text in addition to the description. The Flexy theme, the store appearance installed with Thelia, does not show it on a product page;
- **This product is online**: untick to hide the product from customers (see [Put a product online or offline](/en/catalog/publish-product/));
- **Default category** and **Brand / Supplier**: choose another value in the list.

The title, summary, description and conclusion are written language by language. The language being edited is the one of the flag to the right of the tabs (here EN): to correct the French text, click the flag, choose **Français**, then change the texts. The reference is the same in all languages.

The template is the model that tells which attributes and features can be used on the sheet. Change it in the **Attributes & Features** tab (see [Create a product template](/en/catalog/product-template/)). In the **General** tab, the **Product template** list opens a **Warning** message, but your choice is not saved there in this version.

## Step 4: save

![Save buttons at the bottom of the sheet](../../../../assets/captures/en/catalog/edit-product/save.png)

The same buttons are at the top and at the bottom of the tab.

1. Click **Save** to keep your changes and stay on the sheet.
2. Or click **Save and close** to keep them and go back to the list.

The **Close** button goes back to the list without saving.

Each tab that contains a form has its own button: **Save SEO** in the **SEO** tab, for example. Saving **General** therefore does not save what you typed in another tab.

## If you leave without saving

When you have typed something and you click **Close** or a previous or next arrow, the **Unsaved changes** window opens.

![Unsaved changes window](../../../../assets/captures/en/catalog/edit-product/unsaved.png)

- **Keep editing**: you stay on the sheet to finish.
- **Leave without saving**: you leave, your changes are lost.
- **Save**: your changes are kept and the sheet reloads. You stay on the sheet.

This window only watches the **General** tab and the **Combinations** tab. If you changed both, or two blocks of the **Combinations** tab, the **Save** button does not appear: click **Keep editing**, then save each part with its own button.

A change made in another tab, **SEO** for example, is not watched: save it with the button of its tab before you leave, otherwise it is lost without any warning.

If you close the browser tab or change the address, the browser also asks the question.

## Delete a product

Deletion is done from the list, not from the sheet.

1. In **Catalog**, **Products**, find the product's row.
2. Click the **Delete this product** button (the trash can, in the **Actions** column).
3. In the **Delete product** window, read the question: **Do you really want to delete this product?**
4. Click **Delete**. Click **Cancel** to give up.

![Deletion confirmation window](../../../../assets/captures/en/catalog/edit-product/delete.png)

Deletion is final: the product disappears from the store and its images, documents and videos are deleted with it. If you only want to take it off sale for a while, put it offline instead.

To delete several products at once, tick them in the list, then choose **Delete** in **Bulk actions**. A confirmation is requested. Bulk actions are detailed in [Edit several products at once](/en/catalog/bulk-edit-products/).

## The result

After **Save**, the sheet reloads with your changes. After a deletion, the product is no longer in the list under **Catalog**, **Products**.
