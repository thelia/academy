---
translatedFrom: '0078289e7509'
title: Enter the barcode of a combination
description: Fill in the GTIN (the barcode number) of each combination, and understand why a code is refused.
sidebar:
  order: 170
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:catalog/product-gtin
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:241
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:247
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:255
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:567
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:854
  - thelia-templates/default-twig:catalog/product/_combination_more_fields.html.twig:10
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:845
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:931
  - thelia-templates/default-twig:src/Service/Product/CombinationIdentifierNotices.php:42
  - thelia-templates/default-twig:src/Service/Product/CombinationIdentifierNotices.php:62
  - thelia-templates/default-twig:translations/messages.fr_FR.php:2578
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Product/Identifier/Gtin.php:28
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Product/Identifier/Gtin.php:37
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Product/Identifier/Gtin.php:58
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Product/Identifier/Gtin.php:77
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Product/Identifier/InvalidGtinException.php:46
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:1049
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:1053
  - thelia/thelia:core/lib/Thelia/Model/ProductSaleElements.php:233
---

The GTIN is the number printed under a product's barcode, for example `3760123456784`. A combination is a variant of a product, for example a color. When the GTIN is filled in, you can find the product by its barcode in the search of the product list.

**Before you start:** the product has its combinations (see [Create the combinations of a product](/en/catalog/product-combinations/)). Each variant has its own barcode. Use the one printed on its packaging or supplied by your supplier.

## Step 1: open the combination row

1. In the left menu, click **Catalog**, then **Products**.
2. Click the product to edit.
3. Click the **Combinations** tab.

Each combination has its row, with a **GTIN** field under the **Ref.** reference. A product without combinations has no table. Its **GTIN** field is in the **Stock** block of the form, saved with the **Save** button.

## Step 2: enter the code

1. Click in the **GTIN** field of the combination, for example the one for **Colors: Blue**.
2. Type the code, for example `3760123456784`.
3. Repeat for each combination.
4. Click **Save changes**, at the bottom of the tab.

![Combinations grid, GTIN field of the first combination outlined](../../../../assets/captures/en/catalog/product-gtin/field.png)

Spaces and hyphens that you type are ignored, as on the packaging: `376 0123 456784` is saved as `3760123456784`. An empty field is accepted.

In **Combination builder**, the **GTIN** field gives the same code to all the combinations created. Leave it empty and enter the codes afterwards, row by row.

## Step 3: understand a refusal

The code is checked when you save. A GTIN has 8, 12, 13 or 14 digits. Its last digit is a check digit calculated from the others, which helps spot a typing mistake.

A refused code gives a red message that says why:

- the code contains something other than digits: **a GTIN is made of digits only**;
- the code does not have the right length: **a GTIN has 8, 12, 13 or 14 digits, this one has** followed by the number typed;
- the check digit does not match: **its check digit is wrong, the code was probably mistyped**.

For example, `3760123456785` is refused, because its check digit should be 4. Only the refused row is not saved: the product's other combinations are. Fix the code and save again.

The same code can be entered on two combinations. It is then saved, but a warning (**Also carried by:** followed by the combinations concerned) invites you to check that it is not a typing mistake.

## Not to be confused with the manufacturer part number

The GTIN identifies the product by its barcode. The **Manufacturer part number** is the number the manufacturer gives its item in its catalog. It is entered separately: click **Show the other fields** on the combination row, then fill in **Manufacturer part number**. For a product without combinations, this field comes after **GTIN** in the form.

![Other fields of a combination, Manufacturer part number outlined](../../../../assets/captures/en/catalog/product-gtin/more.png)

## The result

After saving, the code stays displayed in the **GTIN** field of the combination. You can then find the product by typing this code in the search of the product list (see [Find a product in the list](/en/catalog/find-products/)).
