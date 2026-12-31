---
translatedFrom: '609d45c1f3f3'
title: Create the combinations of a product (sizes, colors)
description: Offer the same product in several colors or sizes, each variant having its own stock, price and reference.
sidebar:
  order: 160
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/product-combinations
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:36
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:213
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:227
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:449
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:712
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:758
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:774
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:808
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:827
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:839
  - thelia-templates/default-twig:catalog/product/_combination_row_actions.html.twig:14
  - thelia-templates/default-twig:catalog/product/_combination_row_actions.html.twig:51
  - thelia-templates/default-twig:assets/controllers/bo-combination-creation_controller.js:21
  - thelia-templates/default-twig:assets/controllers/bo-combination-default_controller.js:19
  - thelia-templates/default-twig:src/Service/Product/CombinationsTabContextBuilder.php:351
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:702
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:746
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:920
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:1103
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:1124
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:1153
  - thelia/thelia:core/lib/Thelia/Action/ProductSaleElement.php:85
  - thelia/thelia:core/lib/Thelia/Action/ProductSaleElement.php:100
  - thelia/thelia:core/lib/Thelia/Action/ProductSaleElement.php:433
  - thelia/thelia:core/lib/Thelia/Model/Product.php:216
  - thelia-templates/flexy:components/Organisms/ProductCard/Base.php:86
  - thelia-templates/flexy:components/Organisms/ProductCard/Base.php:94
---

A combination is a variant of a product that the customer can buy separately, for example "Beech chair, color Blue". Each combination has its own stock, price and reference, so you do not need to create one product per color or size.

**Before you start:** the product exists and its template contains at least one attribute, for example **Colors**. An attribute is a choice offered to the customer (see [Create an attribute](/en/catalog/create-attribute/)). The template groups the attributes of a type of product (see [Create a product template](/en/catalog/product-template/) to create it, and [Fill in a product's features](/en/catalog/product-features/) to apply it to the product).

## Step 1: open the Prices & stock tab

1. In the left menu, click **Catalog**, then **Products**.
2. Click the product to edit.
3. Click the **Prices & stock** tab.

A product without combinations shows a single row, **This product, without combination**. This row holds its price and its stock.

![Prices & stock tab of a product without combinations, with the Add a combination and Combination builder buttons](../../../../assets/captures/en/catalog/product-combinations/empty.png)

The **Add a combination** and **Combination builder** buttons appear only if the product's template contains an attribute. If they are missing, apply a template first.

## Step 2: generate all the combinations at once

The builder creates one combination for each ticked value. It is the fastest way when the product exists in several colors or sizes.

1. Click **Combination builder**.
2. Tick the values to offer, for example `Blue`, `Red` and `Green` for **Colors**.
3. In **Reference**, type the reference, for example `CHAISE-HETRE`. All the combinations created get this same reference, which you can change row by row in step 4. If left empty, the product's reference is used.
4. In **Price (excl. taxes)**, type the price before tax, for example `79`.
5. In **Stock**, type the quantity of each combination, for example `10`. The minimum is 1.
6. Check the counter, here **3 combinations will be generated.**
7. Click **Create combinations**.

![Combination builder window with three colors ticked and the counter outlined](../../../../assets/captures/en/catalog/product-combinations/builder.png)

The other fields are optional: **Sale price (excl. taxes)**, **Weight**, **GTIN**, which is the barcode (see [Enter the barcode of a combination](/en/catalog/product-gtin/)), **On sale** and **New product**. Whatever you type here applies to all the combinations created. The **Create combinations** button stays greyed out until a value is ticked.

With several attributes, the builder crosses all the ticked values: 3 colors and 2 sizes give 6 combinations.

The first combination created is the default combination.

If the product already has combinations, the window shows a warning, because they are deleted, then recreated from the ticked values. Their current prices, stocks and references are therefore lost.

![Builder warning on a product that already has combinations](../../../../assets/captures/en/catalog/product-combinations/warning.png)

## Step 3: add a single combination

To add a variant without touching the others, for example a new color:

1. Click **Add a combination**.
2. In the list of each attribute, choose the value, for example `Blue` for **Colors**. **- Not used -** leaves the attribute aside.
3. Click **Create this combination**.

![Add a combination window with the Colors list](../../../../assets/captures/en/catalog/product-combinations/add.png)

**Create this combination** stays greyed out until a value is chosen.

What the button does depends on the product:

- Product without combinations: the **This product, without combination** row becomes the chosen combination and keeps its price and stock.
- Product that already has combinations: a new row is added with a price of 0, a stock of 0 and the product's reference. Fill them in the grid (see step 4).

## Step 4: set each combination

The grid lists one row per combination, named after its values, for example **Colors: Blue**.

![Combinations grid with the By default marker and the eye button outlined](../../../../assets/captures/en/catalog/product-combinations/grid.png)

1. Edit **Ref.**, **Stock**, **Weight**, **Price excl. taxes** or **Price incl. taxes** on the row. The price including taxes is the price before tax plus VAT. VAT is set with **Tax rule** (see [Set a product's price, VAT and stock](/en/catalog/set-price-stock/)).
2. To remove a combination from the store without deleting it, click the eye button (**Visible in the shop**) on its row.
3. Click **Save changes**, at the bottom of the tab. This button appears as soon as you change a field.

The other fields of a row, such as the manufacturer part number, what happens at zero stock or the low stock threshold, are folded away. To show them, click **Show the other fields** on the row, or turn on **Show every field** above the grid.

To give the same value to several combinations, click **Bulk edit**, tick the rows, fill in the fields, then click **Apply to the selection**. Then save the grid with **Save changes**.

The combination marked **By default** provides the price shown on the product thumbnail, that is, its small card in the store's lists. To change it:

1. Click the three dots of the combination you want.
2. Click **Set as default**.
3. Click **Save changes**.

![Combination menu with Set as default and Delete combination outlined](../../../../assets/captures/en/catalog/product-combinations/menu.png)

The same menu offers to associate images, documents, videos or a virtual document with the combination, and **Delete combination**. Deletion asks for confirmation (**Are you sure you want to delete this combination?**) and applies right away, without going through **Save changes**.

## The result

The **Prices & stock** tab lists one row per variant, with its stock and price, and the **By default** marker on one of them. A product that keeps a single **This product, without combination** row has no variant.
