---
translatedFrom: '08b9cc5e718a'
title: Follow your margin and set your selling prices
description: Read the margin of a combination, of an order and of a period, then set a selling price from its cost, for one combination or for several products at once.
sidebar:
  order: 400
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:purchasing/follow-margin
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:302
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:317
  - thelia-templates/default-twig:catalog/product/list.html.twig:257
  - thelia-templates/default-twig:catalog/product/price_from_cost_preview.html.twig:65
  - thelia-templates/default-twig:catalog/product/price_from_cost_preview.html.twig:74
  - thelia-templates/default-twig:catalog/product/price_from_cost_preview.html.twig:92
  - thelia-templates/default-twig:order/_margin_card.html.twig:6
  - thelia-templates/default-twig:reports/margin.html.twig:40
  - thelia-templates/default-twig:reports/margin.html.twig:63
  - thelia-templates/default-twig:reports/margin.html.twig:84
  - thelia-templates/default-twig:reports/margin.html.twig:119
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Cost/ReferenceCostProvider.php:27
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Margin/Margin.php:20
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Margin/MarginCalculator.php:34
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Margin/MarginCalculator.php:55
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Margin/MarginCalculator.php:111
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Margin/PriceFromCost.php:21
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Margin/BulkPriceFromCost.php:34
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Margin/BulkPriceFromCost.php:37
  - thelia/thelia:core/lib/Thelia/Core/Security/Resource/AdminResources.php:134
---

The margin is what you keep from a sale once the product is paid to your supplier. The shop computes it for a combination, for an order and for a period, and helps you set a price from what the product costs you.

For example, the Nigel sofa costs you 380 € excl. tax and sells for 638 € excl. tax.

**Before you start:** your suppliers and their purchase prices are entered. See [Create your suppliers and link them to your products](/en/purchasing/create-suppliers/). Purchase prices and margins are only shown to profiles that have the matching right (see [Create an administrator profile](/en/settings/admin-profiles/)).

## What the shop calls margin

Everything is excluding taxes, in the currency of the shop.

- The **cost** of a combination is its purchase price. Failing that, it is the price at its main supplier, converted into the currency of the shop if needed. Receiving a supplier order can recalculate the purchase price as an average cost, as explained in [Order from a supplier and receive the goods](/en/purchasing/order-from-supplier/). With no purchase price and no supplier price, the cost is unknown and no margin is computed. The shop never takes an unknown cost for a cost of zero.
- The **margin** is the price minus the cost: 638 € minus 380 € gives 258 €.
- The **markup rate** is the margin divided by the price: 258 over 638 gives 40.44 %.
- The **coefficient** is the price divided by the cost: 638 over 380 gives 1.68.

## Step 1: read the margin of a combination

1. Open the product, for example Nigel, then click the **Prices & stock** tab.
2. Look under the price of a combination.

![Price of a combination, with the margin, markup rate and coefficient below it](../../../../assets/captures/en/purchasing/follow-margin/product-margin.png)

The line under the price gives the margin, the **Markup rate** and the **Coefficient**. It is recomputed when you type another price, even before saving.

## Step 2: set the price of a combination from its cost

Under the price, the selector and the **From the cost** field compute the price for you.

1. In the selector, choose **Coefficient** or **Markup rate (%)**.
2. Type the value in the field, for example 40 for a markup rate of 40 %.
3. The price excluding taxes fills in. Check it, then click **Save changes**. Nothing is saved before.

![From the cost field: a markup rate of 40 % typed, the price is recomputed](../../../../assets/captures/en/purchasing/follow-margin/price-from-cost.png)

With a cost of 380 € and a markup rate of 40 %, the price is 633.33 €, that is the cost divided by 0.6. With a coefficient of 1.8, it would be 684 €, that is the cost multiplied by 1.8. The price is rounded to the cent.

If the price typed is under the cost, the screen shows **Price under the cost. Selling at a loss is regulated by law in France.** The price is saved all the same, because the screen warns you without blocking you.

## Step 3: set the prices of several products at once

1. In the left menu, click **Catalog**, then **Products**.
2. Tick the products concerned.
3. In the bulk actions list, choose **Set the price from the cost**.
4. In **Target**, choose **Coefficient** or **Markup rate (%)**.
5. Type the **Value**, for example 1.8.
6. Click **Preview the prices**.

![Set the price from the cost window, with the target and the value](../../../../assets/captures/en/purchasing/follow-margin/bulk.png)

A preview shows, for each combination, the **Cost excl. tax**, the **Current price** and the **New price**. Nothing is written until you confirm.

![Price preview: cost, current price and new price of each combination](../../../../assets/captures/en/purchasing/follow-margin/preview.png)

7. Review the preview. A **Warning** column flags the prices that fall under the cost.
8. Click **Apply** with the number of prices, for example **Apply 6 prices**.

Only the prices in the currency of the shop change, and sale prices are never touched. A combination whose cost is unknown or zero is left aside, as is a bundle whose price is computed from its components. The preview lists them separately with the reason.

The prices are all written together, and if one is refused, none changes.

## Step 4: read the margin of an order

On the page of an order, the **Margin** block gives what the order brought you.

![Margin block of an order: products excl. tax, cost, margin, markup rate and coefficient](../../../../assets/captures/en/purchasing/follow-margin/order-margin.png)

The block counts the products, discounts deducted, without shipping costs, and takes off what was refunded. The cost is the one in force when the order was placed, not today's. Changing a purchase price therefore does not change past margins.

A line without a known cost is left out of the margin and counted apart, with a message such as **1 line(s) without a known cost, left out of the margin**. If no line has a cost, the block says **Unknown cost: no margin can be computed for this order.** For an unpaid order, the block states **Unpaid order: indicative margin**.

## Step 5: follow the margin over a period

1. In the left menu, click **Statistics**, then **Margins**.
2. Choose the period with the buttons (**30 days**, **This year**…) or with the **From** and **to** fields, then click **Apply**.
3. Choose the grouping: **By product**, **By category** or **By main supplier**.

![Margins report: margin, markup rate and revenue, by category](../../../../assets/captures/en/purchasing/follow-margin/report.png)

At the top are the **Margin excl. tax**, the **Markup rate** and the **Revenue excl. tax with a known cost**. The **Revenue without a known cost** shows the share of sales whose margin cannot be computed, and the smaller it is, the more reliable the report. The table gives, per row, the quantity, the revenue, the cost, the margin, the markup rate and the coefficient.

Only paid orders count. The **Export** button downloads the margins of the period as a CSV file.

## The result

You see the margin of each combination next to its price, the margin of each order, and the margin of your business by product, category or supplier. Your prices are set from the cost, with a preview before any change.
