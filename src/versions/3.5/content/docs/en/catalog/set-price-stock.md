---
translatedFrom: '28897b884fec'
title: Set the price, VAT and stock of a product
description: Change a product's price before tax, sale price and stock quantity, and see where VAT is set.
sidebar:
  order: 30
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/set-price-stock
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:70
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:95
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:165
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:224
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:343
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:376
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:437
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:493
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:519
  - thelia-templates/default-twig:catalog/product/_combination_stock_fields.html.twig:12
  - thelia-templates/default-twig:catalog/product/_combination_sellable.html.twig:36
  - thelia-templates/default-twig:assets/controllers/bo-combinations-bulk-edit_controller.js
  - thelia-templates/default-twig:src/Service/Product/CombinationsTabContextBuilder.php:488
  - thelia-templates/default-twig:src/Service/Dashboard/DashboardStatsProvider.php:116
  - thelia-templates/default-twig:src/Repository/ProductRepository.php:155
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php
---

A product's price and stock are set in a single tab of its page, where you also choose the VAT. These settings decide what the customer pays and when the product is no longer available.

**Before you start:** you need an existing product (see [Create a product](/en/catalog/create-product/)). Taxes and tax rules are explained in [Set up VAT](/en/settings/tax-rules/), and this tutorial does not cover them again.

## Step 1: open the Prices & stock tab

Price and stock are not in the **General** tab, but in the **Prices & stock** tab.

1. In the left menu, click **Catalog**, then **Products**.
2. Click the product name, for example **Scarlett**.
3. Click the **Prices & stock** tab.

![Prices & stock tab of a product page](../../../../assets/captures/en/catalog/set-price-stock/pricing-tab.png)

The neighboring **Attributes & Features** tab is used for something else. A combination is a sellable variant of the product, for example the armchair in gray or in black, and each combination has its own price and its own stock.

The table shows one block per combination. A product without combinations has a single block, see [A product without combinations](#a-product-without-combinations).

## Step 2: change the price

![Price excl. taxes and Price incl. taxes of the combinations](../../../../assets/captures/en/catalog/set-price-stock/combinations.png)

1. In the combination's block, click in the field of the **Price excl. taxes** column.
2. Enter the new price, for example `950`, then click in another field. The **Price incl. taxes** column fills in.
3. For a sale, tick **On promotion**, on the line below. The sale price fields unlock.
4. Enter the reduced price excluding tax in the **Price excl. taxes** column of the same line, for example `899`.

Without the **On promotion** box, the customer pays the normal price. A sale scheduled in **Prices and promotions**, **Sales**, ticks this box itself.

A price excl. tax is a price before VAT is added. A price incl. tax is a price with all taxes included. You can enter either one, and the other is calculated with the product's **Tax rule**, shown above the table. The calculation uses the store's default country, and only the price excl. tax is saved.

If the store has several currencies, choose the currency of the price in **Prices in currency**, at the top of the table.

When the store knows the purchase cost of the combination, the margin is shown under the price.

## Step 3: change the stock

The stock is the number of units you have to sell.

![Stock field of the combinations](../../../../assets/captures/en/catalog/set-price-stock/stock.png)

1. In the combination's block, click in the **Stock** field.
2. Enter the number of units available, for example `20`.

For a gray armchair and a black armchair, edit both blocks. The icon on the right of the field gives what the store can still sell, once the units held in carts are taken off. Hover over it to read, for example, **Sellable: 20, like the stock** and the details.

Three other settings decide what happens when the stock runs out. Click **Show the other fields** to display them, or turn on **Show every field** at the top of the table.

- **At zero stock**: **Refuse the sale**, **Keep selling**, **Sell up to a limit (preorder)** or **Sell and order from the supplier**. See [Sell on preorder](/en/catalog/sell-on-preorder/).
- **Restock date**: the date you expect new stock. When the stock is low, this field moves to a warning line under the combination, next to **Restock planned on**.
- **Low stock threshold**: the stock level from which the combination is reported as low. Left empty, the store's threshold applies.

## Step 4: save

As soon as you change a field, a bar appears at the bottom of the screen.

1. Click **Save changes**.

The button saves all the blocks at once. **Cancel the changes** puts the fields back as they were.

## Change several combinations at once

1. Click **Bulk edit**, at the top of the table.
2. Tick the combinations to change.
3. In the panel, fill in only the fields to change, for example **Stock**.
4. Click **Apply to the selection**.
5. Click **Save changes**.

The panel fills in the fields of the table, and nothing is saved before the last step.

## A product's VAT

A product is linked to a tax rule, not to a tax. The **Tax rule** field is above the table. The rule chosen applies to the whole product, and changing it recalculates the prices incl. tax shown.

## A product without combinations

This is the case of a product created with the **Create a new product** window, until you add a combination to it. The table then has a single line, **This product, without combination**, with the same fields as a combination, but without **Bulk edit** or **Show every field**. Its reference follows the product's and cannot be changed here.

![Line of a product without combinations, with the excl. tax and incl. tax fields](../../../../assets/captures/en/catalog/set-price-stock/default-form.png)

## The result

After saving, the **Prices & stock** tab shows your new prices and quantities. The **Low stock** block of the dashboard lists the combinations whose stock is at or below the low stock threshold, the lowest first. It shows 5 of them at the start, and you change that number in **Store info** (see [Discover the back office](/en/getting-started/back-office-tour/)).

To get an e-mail when stock runs low, or tell customers when a product is back, see [Warn of a restock or a price drop](/en/catalog/stock-alerts/).
