---
translatedFrom: '8fdb544dcc2a'
title: Know what to order and in what quantity
description: Read the To order screen, choose the sales forecast method, create the supplier orders in one go, or order from the supplier at each sale.
sidebar:
  order: 300
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:purchasing/know-what-to-order
  - thelia-templates/default-twig:components/Dashboard/Dashboard.html.twig:201
  - thelia-templates/default-twig:purchasing/replenishment/list.html.twig:91
  - thelia-templates/default-twig:purchasing/replenishment/list.html.twig:140
  - thelia-templates/default-twig:purchasing/replenishment/list.html.twig:213
  - thelia-templates/default-twig:purchasing/replenishment/list.html.twig:222
  - thelia-templates/default-twig:purchasing/replenishment/list.html.twig:228
  - thelia-templates/default-twig:purchasing/supplier/view.html.twig:137
  - thelia-templates/default-twig:order/_supplier_orders_card.html.twig:8
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:343
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Replenishment/ReplenishmentCalculator.php:28
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Replenishment/ReplenishmentCalculator.php:34
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Replenishment/ReplenishmentCalculator.php:38
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Forecast/SeasonalSalesForecast.php:24
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Forecast/SeasonalSalesForecast.php:34
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SaleTriggeredSupplierOrders.php:38
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SaleTriggeredSupplierOrders.php:173
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SaleTriggeredSupplierOrdersListener.php:85
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Enum/SupplierSendingMode.php:23
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Stock/OutOfStockPolicy.php:33
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Replenishment/ReplenishmentCalculator.php:181
---

The **To order** screen lists what needs restocking, supplier by supplier, with a suggested quantity. You avoid stockouts without watching every product.

For example, it tells you to order 12 purple Haley chairs from Atelier Moreau before you run out.

**Before you start:** your suppliers exist and are linked to their combinations, with a price and a lead time. See [Create your suppliers and link them to your products](/en/purchasing/create-suppliers/). A combination is a variant of the product, for example a color.

## Step 1: open the screen

1. In the left menu, click **Purchasing**, then **To order**.

The home page of the administration also has a **Purchasing** block, with the number of **Articles to order** and the number of **Late supplier orders**. Clicking one of these titles opens the matching screen.

![Purchasing block of the home page: articles to order, late orders](../../../../assets/captures/en/purchasing/know-what-to-order/dashboard.png)

## Step 2: read the suggestion

![To order screen: one group per supplier, with the Stock, Ordered, sales per day, lead time and quantity columns](../../../../assets/captures/en/purchasing/know-what-to-order/screen.png)

A combination appears when one of these two things is true:

- its stock, plus what is already expected, is at the **low stock threshold** or below it. This threshold is the **threshold** value written under the stock.
- this same total does not cover the forecast sales until the delivery of an order placed today.

The columns:

- **Stock**: what is left, with its low stock threshold.
- **Ordered**: what your sent supplier orders have not delivered yet. The quantity of the drafts is shown below, for example **2 in draft**.
- **Sales per day**: the average the shop forecasts (see step 4).
- **Lead time**: the one of the supplier, or the **own lead time** of the combination. It counts delivery days without the closures of the supplier. When neither the combination nor the supplier has a lead time, the shop counts the default lead time and writes **(estimated)** after the number of days.
- **Quantity**: the suggested quantity. It covers the sales until the delivery, then the coverage days that follow (30 by default, see step 4), minus the stock, what is already ordered and what is in draft. It at least brings the stock back above the threshold.
- This quantity is raised to the minimum of the supplier, then rounded up to its pack. Under it, **min. 12 by 6** means a minimum of 12 pieces, in lots of 6.
- **Order from** and **Unit price**: the main supplier of the combination, and the price it gives you.

When a closure of the supplier starts before the delivery, the group title says **Closed from … to …, order before …**.

The list leaves out products that are offline, product bundles, virtual products, combinations hidden from the shop, combinations you order at each sale (step 5), and those whose suppliers are all marked **Do not reorder**.

A combination ordered at each sale that has no supplier left shows up again when its stock goes below zero.

A combination with no active supplier goes in the **Without supplier** group. Click **Link a supplier** to open its product and choose one.

## Step 3: create the orders

1. Untick the rows you do not want to order now.
2. Edit a **Quantity** if needed, or the supplier in **Order from** when the combination has several.
3. Click **Create the orders**.

![Create the orders button under the supplier groups](../../../../assets/captures/en/purchasing/know-what-to-order/create-orders.png)

The shop creates one supplier order per supplier, as a **Draft**. Nothing is sent. You check each draft, then send it as in [Order from a supplier and receive the goods](/en/purchasing/order-from-supplier/).

As long as the draft is not sent, its quantity does not count as expected, so the combination stays in the list, with a tag such as **2 in draft**. So you do not order twice without seeing it.

## Step 4: choose the sales forecast

Under the groups, the **Settings** block sets how sales are forecast.

1. In **Sales forecast**, choose **Simple** or **Seasonal**.
2. In **Days of sales averaged**, type the period observed, 90 by default.
3. In **Days of sales covered after the delivery**, type how long the order must cover once delivered, 30 by default.
4. In **Default lead time (days)**, type the lead time to count when none is filled in, 7 at the start.
5. Click **Save**.

![Settings block: sales forecast, days of sales averaged, days covered after delivery and default supplier lead time](../../../../assets/captures/en/purchasing/know-what-to-order/settings.png)

**Simple** takes the average of the last days. **Seasonal** takes the sales of the same period last year, corrected by how sales have moved since. It suits a product that sells by season, such as a parasol.

A product created less than fifteen months ago, or one that did not sell in one of the two periods of last year, keeps the simple forecast.

## Step 5: order from the supplier at each sale

For a product you do not stock, or that you bring in on demand, the shop can order from the supplier each time it sells.

1. Open the product, then the **Prices & stock** tab.
2. On the row of the combination, click **Show the other fields**.
3. In **At zero stock**, choose **Sell and order from the supplier**.
4. Save.

![Fields of the combination, with At zero stock](../../../../assets/captures/en/purchasing/know-what-to-order/policy.png)

The sale goes on even without stock. When a customer order is paid, the shop orders from the supplier of the combination what brings it back to zero, taking into account what your supplier orders already expect. It respects the minimum and the pack of the supplier.

It creates one order per supplier, linked to the customer order, which you find in the **Supplier orders** block of the customer order.

What becomes of this order is set on the supplier sheet, in **Purchasing terms**, with **Orders created at a sale**:

- **Left as drafts**: you check and send it yourself. This is the starting setting.
- **Sent at once**: the purchase order goes to the supplier as soon as the order is paid.

Automatic sending needs an **Order e-mail** on the supplier sheet. If the e-mail does not go out, the order stays in draft with the **Sending failed** tag.

Before turning this option on, link an active supplier to the combination, as in [Create your suppliers and link them to your products](/en/purchasing/create-suppliers/). A combination with no supplier cannot be ordered this way.

If the customer cancels the order or is refunded, the supplier orders still in draft are cancelled. A draft that other paid orders count on keeps only what they are short of. Orders already sent carry the **Tell the supplier** tag, and you need to write to the supplier yourself.

When you reduce a paid order, the draft is cut down to what is still short. An order already sent is flagged in the same way if it now brings too much.

## The result

The **To order** screen tells you what to order, from whom and in what quantity, and your draft orders are ready to check and send.
