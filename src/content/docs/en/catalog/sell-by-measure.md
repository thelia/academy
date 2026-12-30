---
translatedFrom: '45ccf9c70e95'
title: Sell by pack, with a minimum or by measure
description: Require a minimum quantity, sell by packs of 6 or by weight, and show the unit and the price per litre or per kilo.
sidebar:
  order: 320
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - thelia-templates/default-twig:catalog/product/_combination_quantity_rules.html.twig
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig
  - thelia-templates/default-twig:src/Service/Product/ReferencePriceLineWriter.php:47
  - thelia-templates/default-twig:assets/controllers/bo-combinations-bulk-edit_controller.js
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Quantity/QuantityRule.php:35
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Quantity/QuantityRule.php:49
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Quantity/QuantityScale.php:27
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Quantity/UnitCode.php:21
---

By default, a customer orders any number of units. You can set a rule for each combination: a minimum quantity, sale by pack, or sale by weight or measure.

A combination is a variant of the product, for example a volume. Examples: glasses sold by 6, a paint with a minimum of 3 tins, a fabric sold by the metre, a cheese sold by the kilo.

**Before you start:** the product exists. See [Create a product](/en/catalog/create-product/) and [Set the price, VAT and stock of a product](/en/catalog/set-price-stock/). A shop that is updated does not change until you set something, since the starting values are a minimum of 1, sold by 1, no decimals and no unit.

## Step 1: show the quantity settings

1. In the left menu, click **Catalog**, then **Products**.
2. Open the product.
3. Click the **Prices & stock** tab.
4. In the combination's block, click **Show the other fields**.
5. Find the **Quantities and units** part.

For a product without combinations, the same part is on the **This product, without combination** line.

## Step 2: sell by pack or from a minimum

1. In **Minimum quantity**, enter the smallest quantity a customer can order, for example `6`.
2. In **Sold by**, enter the selling step, for example `6`. Every quantity is then a multiple of that number: 6, 12, 18.
3. Leave **Decimals of a quantity** on **0, sold by the piece**.
4. Save with the **Save changes** button.

For a minimum only, enter `3` in **Minimum quantity** and leave **Sold by** at `1`. The customer can order 3, 4, 5 and more.

If the minimum quantity is not a multiple of the step, the shop starts at the first multiple above it. With a minimum of 4 and a step of 6, the smallest quantity is 6.

The minimum and the step must be greater than zero. If one of them is zero, or has more decimals than the combination accepts, saving is refused and the message names the combination.

## Step 3: sell by measure

A sale by measure accepts quantities with decimals, for example 4.25 kg.

1. In **Decimals of a quantity**, choose **1, sold by measure**, **2, sold by measure** or **3, sold by measure**. The figure is the number of decimals, three at most, for example 2 for quantities to the hundredth.
2. In **Unit**, choose the unit: piece, kilogram, gram, litre, millilitre, metre, centimetre, square metre or cubic metre. **No unit** writes the quantity without a unit.
3. In **Sold by**, enter the step, for example `0.25`.
4. In **Minimum quantity**, enter the minimum, for example `0.5`.
5. Save.

The step and the minimum cannot have more decimals than the **Decimals of a quantity** setting. With 2 decimals, `0.25` is accepted and `0.125` is refused.

## Step 4: show the price per litre or per kilo

The reference unit price lets you compare different packagings. A 75 cl bottle at 9.99 € shows as 13.32 € / l.

1. Choose the combination's **Unit**, here litre.
2. In **Content of one unit sold**, enter what one unit holds, here `0.75`.
3. In **Price shown per**, enter the reference quantity, here `1`. The grayed `1` in the field is only an example, and nothing shows if the field stays empty.
4. Click **Save changes**.

A line appears under the combination, with **Price per unit of measure** and the result including tax, calculated with the current tax and sale. Its **Edit** link opens the settings again. The line does not appear as long as one of these settings is missing.

## Apply the same settings to several combinations

1. At the top of the table, click **Bulk edit**.
2. Tick the combinations to change.
3. In the panel, under **Quantities and units**, fill in the fields to change.
4. Click **Apply to the selection**.
5. Click **Save changes**.

## What the customer sees

- On the product page, the quantity starts at the minimum. A pack is chosen from a list (6, 12, 18). A quantity sold by measure moves by step, with its decimals and its unit.
- The price per reference unit appears under the price, on the product page and on product cards.
- In the cart, the plus and minus buttons change the quantity by one step. The customer can type `1,5` or `1.5`.
- A quantity that breaks the rule is refused, with the list of allowed quantities.
- The cart, the order summary, the customer account, the order e-mails, the invoice, the delivery note and the return document write "1.25 kg" for a sale by measure. A sale by the piece stays written "1".

When you change a rule, a cart that is already filled is corrected the next time it is read. A line outside the rule goes down to the valid quantity below it, or disappears. The customer is told, and the checkout stops once so they see the new quantities before paying.

The order keeps the unit and the decimals of the time of purchase, so an invoice always reads "1.25 kg", even if the rule changes later.

## What this feature does not do

- It sets no maximum quantity per line, and no rule per customer or customer group.
- The quick order and the purchase lists do not accept decimals, so a combination sold by measure is ordered from its product page.
- The components of a bundle keep their raw quantity on PDF documents.

## The result

Each combination sells by its rule. The customer sees the unit and the price per litre or per kilo, and your invoice writes the quantity as you sold it.
