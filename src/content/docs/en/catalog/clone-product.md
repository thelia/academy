---
translatedFrom: '72e55ff35ea9'
title: Duplicate a product
description: Create a new product from an existing one, with its texts, combinations and images.
sidebar:
  order: 80
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/clone-product
  - thelia-templates/default-twig:catalog/product/edit.html.twig:49
  - thelia-templates/default-twig:catalog/product/edit.html.twig:566
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:198
  - thelia-templates/default-twig:src/Form/Product/ProductCloneType.php:34
  - thelia-templates/default-twig:src/Service/Admin/AdminFormAction.php:174
  - thelia-templates/default-twig:src/Service/Admin/AdminFormErrorRenderer.php:79
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:834
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1499
  - thelia/thelia:core/lib/Thelia/Action/Product.php:162
  - thelia/thelia:core/lib/Thelia/Action/Product.php:213
  - thelia/thelia:core/lib/Thelia/Action/Product.php:235
  - thelia/thelia:core/lib/Thelia/Action/Product.php:272
  - thelia/thelia:core/lib/Thelia/Action/ProductSaleElement.php:508
  - thelia/thelia:core/lib/Thelia/Action/ProductSaleElement.php:660
  - thelia/thelia:core/lib/Thelia/Action/File.php:43
  - thelia/thelia:core/lib/Thelia/Model/ProductI18n.php:33
  - thelia/thelia:core/lib/Thelia/Model/Tools/UrlRewritingTrait.php:92
  - thelia/thelia:setup/thelia.sql:60
  - thelia/thelia:core/lib/Thelia/Action/Product.php:356
---

Duplicating a product creates a new product identical to an existing one. It helps when you sell similar items, for example the same model in another material, because you do not retype the texts, the images or the combinations, that is, the variants you sell such as a size or a color.

**Before you start:** you need an existing product (see [Create a product](/en/catalog/create-product/)). The duplicate button is on the product sheet, not in the list.

## Step 1: open the sheet of the product to copy

1. In the menu, click **Catalog**, then **Products**.
2. Click the title of the product to copy. The tutorial uses the demo product **Ron**.
3. At the top right of the sheet, click **Clone product**.

![Clone product button on the sheet](../../../../assets/captures/en/catalog/clone-product/button.png)

## Step 2: give the copy a reference

A **Clone product** window opens.

![Clone product window](../../../../assets/captures/en/catalog/clone-product/modal.png)

1. In **New product reference (must be unique)**, type the code of the future product, for example `PROD030-COPIE`.
2. Click **Clone product**.

The reference is the internal code that identifies a product. It must differ from that of every other product. If it is already used, the copy is not created and an error message appears. The field cannot stay empty.

To close the window without creating anything, click **Cancel**.

## Step 3: find the copy

After the duplication, you return to the product list. The sheet of the copy does not open by itself.

1. In **Search**, type the reference you chose, for example `PROD030-COPIE`.
2. Click **Apply**.

![The original product and its copy in the list](../../../../assets/captures/en/catalog/clone-product/result.png)

The copy keeps the same title as the original, here **Ron**, so only the reference tells them apart. It is **offline**, so customers cannot see it yet. Correct its sheet (see [Edit or delete a product](/en/catalog/edit-product/)), then put it online (see [Put a product online or offline](/en/catalog/publish-product/)).

## What is copied

The copy takes from the original product:

- the title, summary, description and conclusion, in all languages;
- the title and description for search engines (**SEO** tab), but not the address of the page on the store. The copy gets its own address, created automatically from the title;
- the default category and the additional categories, the brand and the template;
- the price, the tax rule and the weight;
- the shipping settings specific to the product;
- the features and the associated contents;
- the related products and, for a bundle, its composition;
- the images, the documents and the videos;
- the combinations, with their price, stock, purchase price, suppliers and settings;
- the price display, the obligation to have an account to buy, the destination restrictions and the assortments that concern the product.

The stock is copied as it is: if the original product has 86 units in total, the copy has 86 too. Correct it before going online if that is not right.

The references of the combinations are rebuilt from the new reference: `PROD030-COPIE-1`, `PROD030-COPIE-2`, and so on.

![Combinations of the copy](../../../../assets/captures/en/catalog/clone-product/combinations.png)

## The result

A new offline product is in the list with the reference you chose. What remains is to change what differs from the original product, such as the title, then put it online.
