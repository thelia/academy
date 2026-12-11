---
translatedFrom: 'c20682fc1dbd'
title: Fill in a product's features
description: Fill in a product's technical sheet (material, composition) from the Attributes & Features tab.
sidebar:
  order: 150
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:catalog/product-features
  - thelia-templates/default-twig:catalog/product/edit.html.twig:66
  - thelia-templates/default-twig:catalog/product/edit.html.twig:427
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:11
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:14
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:28
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:34
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:64
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:80
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:98
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:113
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:121
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:140
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:615
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:637
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:1400
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:1762
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:1788
  - thelia-templates/default-twig:assets/controllers/bo-product-feature-batch_controller.js
  - thelia/thelia:core/lib/Thelia/Action/Product.php:903
  - thelia/thelia:core/lib/Thelia/Action/Product.php:927
  - thelia-templates/flexy:product.html.twig:63
  - thelia-templates/flexy:product.html.twig:71
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:633
  - thelia-templates/default-twig:src/Service/Admin/AdminFormAction.php:165
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:270
---

A feature describes a product without the customer having to choose anything, for example **Material: Tissue**. This information forms the technical sheet shown on the product page in your store.

**Before you start:** the features and their values must exist (see [Create a product feature](/en/catalog/create-feature/)). A product template must group them (see [Create a product template](/en/catalog/product-template/)). A template is a list of features and attributes that you apply to a product.

## Step 1: open the tab

1. In the left menu, click **Catalog**, then **Products**.
2. Click the product to edit.
3. Click the **Attributes & Features** tab.

![Product page tabs, Attributes & Features outlined](../../../../assets/captures/en/catalog/product-features/tab.png)

## Step 2: choose the product template

Without a template, the tab shows no features: it first asks you to choose one. If the product already has one, go to step 3.

1. In **Current product template**, choose the template, for example `demo template`.
2. Click **Apply**.

![Current product template list and Apply button](../../../../assets/captures/en/catalog/product-features/template.png)

**Apply** saves the template right away, without going through **Save**. The page reloads on the **General** tab: click the **Attributes & Features** tab again. The **Manage templates** link opens the list of templates in a new browser tab.

Changing the template of a product that already has one deletes data. The values of the features missing from the new template are deleted. The product's combinations that use an attribute missing from the new template are deleted too. To remove the template, choose **Do not use a product template**.

## Step 3: fill in the values

The **Product attributes** block lists the template's attributes (for example Colors). It is a reminder: they are set in the **Combinations** tab (see [Create the combinations of a product](/en/catalog/product-combinations/)).

The **Product features** block lists the template's features, one per row.

![Product features block with the product's material](../../../../assets/captures/en/catalog/product-features/features.png)

The names appear in the store's default language. The screenshot shows **Material** for the material and **Tissue** for the fabric.

For a feature that offers a list of values, such as **Material**:

1. Click a value, for example `Tissue`.
2. To choose several, hold the Ctrl key and click the others, for example `Metal`. The chosen values are greyed.
3. To deselect everything on the row, click **Clear selected values**.

At the top of the block, **Select all values** chooses every value of every row, and **Clear all** deselects them all.

A feature created without a list of values shows a text field instead, with **Feature value** as a hint. Type the value, for example `100% organic cotton`. This text is saved in the store's default language.

## Step 4: save

Nothing is kept until you save.

1. Click **Save**, at the bottom right of the block.

![Cancel, Save and stay and Save buttons](../../../../assets/captures/en/catalog/product-features/save.png)

**Save and stay** does the same thing: both buttons bring you back to this tab. **Cancel** opens the product list without saving anything.

A feature left without a value is removed from the product.

## The result

On the product page in the store, a **Features** section appears under the description. It is closed: the customer clicks it to open it. It lists each chosen value, one per row: with two materials ticked, the **Material** row appears twice, once per value. A product with no value at all has no such section.

![Features section open on a store product page](../../../../assets/captures/en/catalog/product-features/shop.png)
