---
translatedFrom: 'e515f363757f'
title: Read the conversion report
description: Open the conversion report, choose a period, read the rate and the checkout funnel, and export the daily detail.
sidebar:
  order: 105
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:orders/conversion-report
  - thelia-templates/default-twig:_side_nav.html.twig:131
  - thelia-templates/default-twig:_side_nav.html.twig:145
  - thelia-templates/default-twig:reports/conversion.html.twig:30
  - thelia-templates/default-twig:reports/conversion.html.twig:38
  - thelia-templates/default-twig:reports/conversion.html.twig:44
  - thelia-templates/default-twig:reports/conversion.html.twig:49
  - thelia-templates/default-twig:reports/conversion.html.twig:54
  - thelia-templates/default-twig:reports/conversion.html.twig:74
  - thelia-templates/default-twig:reports/conversion.html.twig:89
  - thelia-templates/default-twig:reports/conversion.html.twig:97
  - thelia-templates/default-twig:reports/conversion.html.twig:105
  - thelia-templates/default-twig:reports/conversion.html.twig:120
  - thelia-templates/default-twig:reports/conversion.html.twig:132
  - thelia-templates/default-twig:reports/conversion.html.twig:136
  - thelia-templates/default-twig:reports/conversion.html.twig:154
  - thelia-templates/default-twig:src/Controller/ReportsController.php:42
  - thelia-templates/default-twig:src/Controller/ReportsController.php:49
  - thelia-templates/default-twig:src/Service/Report/ConversionReportProvider.php:45
  - thelia-templates/default-twig:src/Service/Report/ConversionReportProvider.php:59
  - thelia-templates/default-twig:src/Service/Report/ConversionReportProvider.php:80
  - thelia-templates/default-twig:src/Service/Report/ConversionReportProvider.php:91
  - thelia-templates/default-twig:src/Service/Report/ConversionReportProvider.php:101
  - thelia-templates/default-twig:src/Service/Report/ConversionReportProvider.php:132
  - thelia-templates/default-twig:src/Service/Dashboard/PeriodOptions.php:41
  - thelia-templates/default-twig:src/DTO/Dashboard/DateRange.php:62
  - thelia-templates/default-twig:src/DTO/Report/FunnelCoverage.php:37
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:189
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:197
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:217
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:281
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:336
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:396
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:569
  - thelia/thelia:core/lib/Thelia/Domain/Report/ConversionFunnel/ConversionFunnelCalculator.php:30
  - thelia/thelia:core/lib/Thelia/Domain/Report/ConversionFunnel/ConversionFunnelCalculator.php:96
  - thelia/thelia:core/lib/Thelia/Domain/Report/ConversionFunnel/ConversionFunnelCalculator.php:101
  - thelia/thelia:core/lib/Thelia/Domain/Report/ConversionFunnel/ConversionFunnelCalculator.php:107
  - thelia/thelia:core/lib/Thelia/Domain/Report/ConversionFunnel/ConversionFunnelCalculator.php:126
  - thelia/thelia:core/lib/Thelia/Domain/Report/ConversionFunnel/FunnelStep.php:40
  - thelia/thelia:core/lib/Thelia/Domain/Report/ConversionFunnel/FunnelStep.php:49
  - thelia/thelia:core/lib/Thelia/Domain/Cart/Service/CartPurgeHorizon.php:28
  - thelia/thelia:core/lib/Thelia/Domain/Cart/Service/CartPurgeHorizon.php:29
  - thelia/thelia:core/lib/Thelia/Domain/Cart/Service/CartPurgeHorizon.php:68
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ConversionFunnelExport.php:31
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ConversionFunnelExport.php:36
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ConversionFunnelExport.php:40
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ConversionFunnelExport.php:124
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:215
  - thelia/thelia:setup/insert.sql:15881
  - thelia/thelia:setup/insert.sql:15882
  - thelia/thelia:setup/insert.sql:15883
  - thelia/thelia:core/lib/Thelia/Domain/Cart/Service/CartPurger.php:139
  - thelia/thelia:core/lib/Thelia/Command/MaintenancePurgeCommand.php:39
  - thelia-templates/default-twig:src/DTO/Dashboard/DateRange.php:64
---

The conversion report counts the carts that end in a paid order and shows the step where your customers stop. For example, out of 10 carts that contain an item, it says how many are finally paid.

The **conversion rate** is that percentage. If 8 carts out of 10 become paid orders, it is 80%.

**Before you start:** your profile must have the permission to view orders, otherwise the **Reports** menu does not show **Conversion**. The export button also needs the export permission.

## Step 1: open the report

1. In the left menu, click **Reports**.
2. Click **Conversion**.

![Reports menu expanded, Conversion entry highlighted](../../../../assets/captures/en/orders/conversion-report/menu.png)

The report opens on the last 30 days.

## Step 2: choose the period

![Period buttons](../../../../assets/captures/en/orders/conversion-report/period.png)

Click **Today**, **7 days**, **30 days**, **90 days**, **This month** or **This year**. The chosen button is colored. This report has no field to enter exact dates.

To the right of the buttons, the two dates shown are the ones the report really used. They can be closer to today than the period you chose, as the blue box in the next step explains.

## Step 3: read the rate and the box about deleted carts

![Conversion report over 90 days](../../../../assets/captures/en/orders/conversion-report/report.png)

A blue box can appear above the rate: **The maintenance command purges the carts without order after 30 days**. It appears when the chosen period goes back further than that delay.

It means this:

- Here, "maintenance command" does not mean a customer order. It is a cleanup task run on the store's server.
- This task deletes the carts that did not lead to an order, once the delay has passed. By default, the delay is 30 days for the carts of visitors who are not logged in and 60 days for the others. The report uses the shorter one.
- The orders stay. Comparing orders with carts that no longer exist would distort the result.
- The report therefore starts at the cut-off date. The box gives the dates used, for example **from Nov 17, 2026 to Dec 17, 2026**.

With the default delays, the box does not appear on **Today**, **7 days** and **30 days**.

Under the box, the **Conversion rate** is written in large figures, with its calculation: **Paid orders ÷ carts with at least one line**. In the capture, 10 paid orders for 14 carts with an item give 71.4%.

An order counts as paid when its status is **Paid**, **Processing**, **Sent**, **Partially shipped** or a status you linked to one of them. A dash in place of the rate means there is no cart with an item over the period: the calculation is impossible.

## Step 4: read the checkout funnel

The checkout funnel is the path of a customer, from the cart to the paid order. Each row of the table is a step. Customers who stop on the way do not reach the next step.

![Checkout funnel table](../../../../assets/captures/en/orders/conversion-report/funnel.png)

The three columns:

- **Count**: how many carts or orders reached this step.
- **vs previous step**: the percentage compared with the row above. Example: 14 carts with an item out of 85 carts created give 16.5%.
- **vs carts with a line**: the percentage compared with the **Carts with at least one line** row, with a bar to see it at a glance.

A dash replaces the percentage when the calculation is impossible, for example when the row above is at 0.

The table has two blocks. The **Carts** block follows the carts:

- **Carts created**: all the carts of the period, even empty ones.
- **Carts with at least one line**: the carts that contain at least one item. An item given free by a promotion is not enough.
- **Delivery module chosen**: among them, the ones where the buyer chose a delivery method.
- **Payment module chosen**: among them, the ones where the buyer chose a delivery method and a payment method.

The **Orders** block follows the orders:

- **Orders placed**: the orders created over the period, wherever they come from. This row has no **vs previous step** percentage.
- **Orders paid**: among them, the ones that are paid (statuses seen in step 3).

Two rows need care:

- Under **Delivery module chosen** and **Payment module chosen**, the note **Lower bound: cleared when the shopper goes back to the cart.** warns that these two choices are cleared when the buyer goes back to the cart page. The real number can therefore be higher.
- **Orders placed** can exceed **Carts with at least one line**: for example 12 orders for 10 carts, or 120.0%. An order placed over the period can come from a cart created earlier. A sentence under the table reminds you of this when orders exceed the carts that hold a payment method.

This funnel does not count visits. To know how many people viewed a page, the gray sentence under the period buttons suggests a web analytics tool, for instance with the GoogleTagManager module.

## A second tab: searches without result

Under the grey sentence, the page has two tabs: **Checkout funnel**, open at first, and **Searches without result**. The second tab reads the log of the TntSearch module.

It lists the words your visitors searched for without finding anything, with their language and the number of searches, and offers **Manage the search synonyms** when the module allows it. If the module is not installed or not activated, the tab says so.

The daily detail puts the same figures in a file, one day per row.

1. At the top right, click **Export the daily detail**.
2. The export form opens. It does not reuse the report's period, so choose **Range date Start** and **Range date End**, then click **Do this export**. The steps are those of [Export your orders](/en/orders/export-orders/).

The CSV file is named `conversion_funnel.csv`. It has one row per day, including days without carts, with these columns: `date`, `carts_created`, `carts_with_items`, `carts_with_delivery_module`, `carts_with_payment_module`, `orders_created`, `orders_paid`. The last six columns repeat the six rows of the table, in the same order. There is no rate per day, because the orders of one day can come from carts created on other days and that rate would be misleading.

A start date older than the cart retention cut-off, explained in step 3, is brought back to that cut-off.

## Going further

For sales by category, product and customer, see [Read your sales by category, product and customer](/en/orders/read-sales-reports/).

## The result

You know what share of your carts ends in a paid order, and at which step your customers stop. Orders older than the cart cut-off date stay visible on the [dashboard](/en/getting-started/back-office-tour/).
