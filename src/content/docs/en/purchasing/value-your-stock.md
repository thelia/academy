---
translatedFrom: '8267bd338714'
title: Value your stock and measure its rotation
description: Read the three Stock reports (valuation, rotation, dormant stock), enter the purchase price that feeds them, export the figures or receive them by e-mail.
sidebar:
  order: 600
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:purchasing/value-your-stock
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:394
  - thelia-templates/default-twig:src/Service/Report/StockReportProvider.php:57
  - thelia-templates/default-twig:src/Service/Report/StockReportProvider.php:97
  - thelia-templates/default-twig:src/Controller/ReportsController.php:173
  - thelia-templates/default-twig:src/Controller/ReportsController.php:190
  - thelia-templates/default-twig:reports/stock.html.twig:48
  - thelia-templates/default-twig:reports/stock.html.twig:58
  - thelia-templates/default-twig:reports/stock.html.twig:67
  - thelia-templates/default-twig:reports/stock.html.twig:104
  - thelia-templates/default-twig:reports/stock.html.twig:140
  - thelia-templates/default-twig:reports/stock.html.twig:164
  - thelia-templates/default-twig:catalog/product/_combination_stock_fields.html.twig:33
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:327
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:330
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/AbstractStockReportExport.php:40
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/AbstractStockReportExport.php:42
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/AbstractStockReportExport.php:54
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/StockValuationExport.php:51
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/StockRotationExport.php:26
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/DormantStockExport.php:32
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/DormantStockExport.php:88
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Cost/ReferenceCostProvider.php:98
  - thelia/thelia:core/lib/Thelia/Domain/Reporting/Mailing/ReportMailer.php:95
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/ExportHandler.php:210
  - thelia-templates/default-twig:src/Service/Report/StockReportProvider.php:209
---

The three **Stock report** tabs tell you what your stock is worth, how fast it turns over and what no longer sells. You decide where to order less and what to clear.

For example, a shop that keeps 50 units of an item and has sold none for six months finds it under **Dormant stock**, with the money it ties up.

**Before you start:** to value the stock at purchase cost, a cost must be known and you need the right to see purchase prices and margins. See step 5. Without a cost the report still works and gives the value at the selling price.

## Step 1: open the reports

1. In the left menu, click **Statistics**, then **Stock report**.

Four tabs share the screen: **Stock value**, **Stock rotation**, **Dormant stock** and **Overstock**, the last one covered in [Spot the articles in overstock](/en/purchasing/spot-overstock/). Each line is a combination, that is a variant of the product, for example a color. Virtual products and bundles are not listed, as they have no stock of their own. Lists show 25 lines per page.

## Step 2: read the valuation

![Stock value tab: total stock value and value of each combination](../../../../assets/captures/en/purchasing/value-your-stock/valuation.png)

The **Stock value** tab shows the **Total stock value** at cost, the **Total at the selling price excl. tax**, then the list of combinations in stock, biggest value at cost first. A combination at zero is not listed.

The columns:

- **Stock**: the quantity available.
- **Unit value**: the cost of the combination.
- **Value at cost**: the quantity times the cost.
- **Value at the selling price excl. tax**: the quantity times the selling price.

Two buttons choose the method:

- **Cost**: the starting method.
- **Selling price excl. tax**: the cost is ignored, and one value is left.

The cost of a combination is its purchase price. Failing that, it is the price of its main supplier. If neither is known, the value at cost shows "-" and the combination is left out of the total at cost. It goes to the end of the list.

The **24 articles without cost** link, above the totals, lists only these combinations so that you can complete them. **Show all articles** brings the whole list back.

In the capture, combination PROD024-3 is worth 45 units at a cost of €845.53, that is €38,048.85. At the selling price excl. tax, the same line is worth €80,955.00.

The value uses today's cost, not the cost of a year ago. It is not an accounting value.

## Step 3: measure the rotation

![Stock rotation tab: quantity sold and estimated rotation of each combination](../../../../assets/captures/en/purchasing/value-your-stock/rotation.png)

1. Click the **Stock rotation** tab.
2. Choose the period with the buttons (**Today**, **7 days**, **30 days**, **90 days**, **This month**, **This year**) or with the **From** and **to** dates, then **Apply**.

The rotation is the quantity sold divided by the average stock of the period. It says how many times the stock was renewed, and 0.35 means a little over a third of the stock was sold.

The average stock is an **estimate**, equal to today's stock plus half of the sales of the period. The shop does not keep the stock level day by day.

Only orders that are **paid, in processing or sent** count. A combination with no sale stays listed with a rotation of 0, unless its stock is empty too.

The list starts with the slowest. Click **Rotation (estimate)** to reverse the order.

## Step 4: spot the dormant stock

![Dormant stock tab: combinations with no sale for 180 days](../../../../assets/captures/en/purchasing/value-your-stock/dormant.png)

1. Click the **Dormant stock** tab.
2. In **Days without sale**, enter the number of days, from 1 to 3,650, then click **Apply**.

The tab lists the combinations with no sale at all for that number of days, the biggest stock first. The report opens on 180 days. A combination with an empty stock is listed too. When the number typed is outside the limits, the screen says so and applies 180 days.

In the capture, PROD006-4 has 50 units at a cost of €357.28, that is €17,864.00 tied up.

The **Cost, else selling price** and **Selling price excl. tax** buttons value the stock that is left. Sales are counted as for the rotation: orders paid, in processing or sent.

## Step 5: enter the purchase price of a combination

1. Open the product, then the **Prices & stock** tab.
2. On the row of the combination, click **Show the other fields**.
3. In **Own cost excl. tax**, enter what one unit costs you, excl. tax, in the currency of the shop.
4. Save.

![Own cost excl. tax field of a combination](../../../../assets/captures/en/purchasing/value-your-stock/purchase-price.png)

Left empty, this field means the cost is the price of the main supplier. It is only shown if you have the right to see purchase prices, and can only be changed with the right to write them. The purchase price never appears on the shop.

It is also recalculated when a supplier order is received. In the **Reception** block, the **Recalculate the average cost** box is ticked at the start, so the purchase price becomes the average of your stock and of what arrives. Untick it to leave the price as it is. The box is only offered with the right on purchase prices. See [Order from a supplier and receive the goods](/en/purchasing/order-from-supplier/).

## Step 6: export or schedule the sending

1. Click **Export**, at the top right of the tab.

You receive a CSV file with the lines of the tab on display. For the rotation, these are the lines of the period chosen, and for the dormant stock, those of the number of days entered.

The valuation file gives the value at cost, empty without a cost, and the value at the selling price. The dormant stock file gives the value at cost else selling price, and the value at the selling price.

To receive a report every week, create a scheduled report in **Statistics**, **Scheduled reports**, **New report**, then choose **Stock valuation**, **Stock rotation** or **Dormant stock** in **Export to send**. See [Schedule reports by e-mail](/en/orders/schedule-email-reports/).

A scheduled dormant stock report has no duration setting: it always takes 180 days.

## What the right on purchase prices changes

Without the right to see purchase prices and margins:

- the screen values the stock at the selling price excl. tax, with no method button.
- the exported file no longer has the cost and value-at-cost columns.
- the valuation file is sorted by value at the selling price, so that the order does not give the costs away.

A report received by e-mail never has these columns, whatever the right of its author.

## The result

You see what your stock is worth, what turns fast or slowly and what sleeps. The figures are management guides, not an accounting value.
