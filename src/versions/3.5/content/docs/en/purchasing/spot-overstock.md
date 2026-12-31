---
translatedFrom: 'ebe904609630'
title: Spot the articles in overstock
description: Read the Overstock report to see what you hold beyond what you sell, set the duration, export the list or receive it by e-mail every week.
sidebar:
  order: 500
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:purchasing/spot-overstock
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:397
  - thelia-templates/default-twig:src/Service/Purchasing/OverstockScreens.php:39
  - thelia-templates/default-twig:src/Service/Purchasing/OverstockScreens.php:75
  - thelia-templates/default-twig:src/Form/Reporting/ScheduledReportType.php:104
  - thelia-templates/default-twig:reports/_stock_tabs.html.twig:6
  - thelia-templates/default-twig:reports/overstock.html.twig:49
  - thelia-templates/default-twig:reports/overstock.html.twig:59
  - thelia-templates/default-twig:reports/overstock.html.twig:75
  - thelia-templates/default-twig:reports/overstock.html.twig:81
  - thelia-templates/default-twig:reports/overstock.html.twig:112
  - thelia-templates/default-twig:reports/overstock.html.twig:123
  - thelia-templates/default-twig:reports/overstock.html.twig:148
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Replenishment/OverstockCalculator.php:79
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Replenishment/OverstockCalculator.php:91
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Replenishment/OverstockCalculator.php:93
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Replenishment/ReplenishmentSettings.php:36
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Replenishment/ReplenishmentSettings.php:39
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OverstockExport.php:44
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OverstockExport.php:111
---

The **Overstock** report lists the articles you hold in a larger quantity than you sell. It tells you which orders to slow down, or which stock to clear.

For example, a shop that sells one shirt a day and keeps 400 in stock has more than a year of sales ahead of it: that shirt is in the report.

**Before you start:** your sales are the base of the calculation, with the forecast set in [Know what to order and in what quantity](/en/purchasing/know-what-to-order/). To see the value of the surplus, you need the right to see purchase prices and margins, and a known cost for the article (see [Create your suppliers and link them to your products](/en/purchasing/create-suppliers/)).

## Step 1: open the report

1. In the left menu, click **Statistics**, then **Stock report**, and open the **Overstock** tab.

![Overstock report: duration, totals and list of articles](../../../../assets/captures/en/purchasing/spot-overstock/screen.png)

The screenshot shows a duration of 730 days. The report opens on 180 days.

## Step 2: read the list

An article is in the report when its stock, plus what your supplier orders already sent have not delivered yet, covers more days of forecast sales than the duration you chose. Supplier orders still in draft do not count, since they are not placed yet.

The columns:

- **Article**: the title, and under it the reference of the combination. Click the title to open the product.
- **Stock** and **Ordered**: what you have, and what your sent supplier orders still expect. The quantity in draft is shown below and does not enter the calculation.
- **Sales per day**: the average the shop forecasts, with the method chosen on the **To order** screen.
- **Days of coverage**: how long the stock and the ordered quantity last at that sales rate.
- **Surplus**: the quantity beyond the chosen duration, rounded down to the unit.
- **Value of the surplus**: that quantity at the purchase cost of the article, excluding tax.
- **Supplier orders in progress**: the orders to review, with their number, the supplier, the quantity and the expected delivery date. Click the number to open it.

In the screenshot, the article Zoe has 45 in stock and 30 ordered. One piece was sold in 90 days, a rate the screen rounds to 0.01 per day. The stock and the order in progress therefore cover 6,750 days. Beyond the 730 days chosen, the surplus is 66 pieces, or €825.00 at €12.50 each.

A value of **Unknown** means the article has neither a purchase price nor a price from a supplier. The shop does not invent one and does not count it as zero. These articles are counted in **Articles without a known cost**, and are left out of **Value of the surplus**.

An article with no forecast sales is never listed, whatever its stock, because it is a dormant article and not an overstocked one.

## Step 3: set the duration

1. In **Days of sales an article may cover**, type the number of days, from 1 to 3,650.
2. Click **Apply**.

![Duration field of the Overstock report](../../../../assets/captures/en/purchasing/spot-overstock/duration.png)

A duration outside these limits is refused. The shop says so and applies the default duration. The **Back to 180 days** link restores the starting duration.

The duration typed here applies to this screen and to the export started from it. It is not saved for the shop.

## Step 4: export the list

1. Click **Export**, at the top right.

You get a CSV file with the same lines and the same duration as the screen, one line per article. The unit cost and the value of the surplus are in it only if you have the right to see purchase prices and margins.

## Step 5: receive the list every week

1. In the left menu, click **Statistics**, then **Scheduled reports**.
2. Click **New report**.
3. In **Name of the report**, type for example **Monday overstock**.
4. In **Export to send**, choose **Overstock**.
5. In **Frequency**, choose **Every week**, then in **Day of the week**, **Monday**.
6. In **Sent from**, choose the hour, then tick the recipients and click **Save**.

![Message of the form when the Overstock export is chosen](../../../../assets/captures/en/purchasing/spot-overstock/schedule.png)

Choosing **Overstock** shows the message in the screenshot. The report is about today's stock and therefore has no period. The e-mail keeps the shop's starting duration, 180 days, and it carries no cost.

For the other sending settings, see [Schedule reports by e-mail](/en/orders/schedule-email-reports/).

## The result

The **Overstock** report tells you which articles go beyond the duration you find reasonable, what that surplus is worth and which supplier orders to review. The shop never discounts or orders anything by itself.
