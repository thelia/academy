---
translatedFrom: '13d6b1ee7cf6'
title: Warn of a restock or a price drop
description: Set up the alerts customers ask for on the product page, and the low stock alerts for you.
sidebar:
  order: 350
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/stock-alerts
  - thelia-modules/StockAlert:README.md
  - thelia-modules/StockAlert:StockAlert.php:72
  - thelia-modules/StockAlert:Hook/StockAlertHook.php
  - thelia-modules/StockAlert:EventListeners/StockAlertManager.php:269
  - thelia-modules/StockAlert:Form/StockAlertConfig.php:32
  - thelia-modules/StockAlert:Form/PriceDropAlertConfig.php
  - thelia-modules/StockAlert:templates/theme_hook/productAlerts.html.twig
  - thelia-templates/flexy:components/Organisms/PseSelector/Base.html.twig:299
---

On the page of a sold out product, customers can leave their address to be told when it is back. They can also ask to be told when the price drops.

**Before you start:** you need the **StockAlert** module, part of a standard installation, and stock management turned on.

## What the customer sees

Below the choice of variant, the **Alerts on this variant** block appears. A customer looking at a sold out variant enters their address in **Email address**, then clicks **Alert me**. When the stock goes back above zero, the shop sends them one e-mail.

![Alert on a sold out product](../../../../assets/captures/en/catalog/stock-alerts/storefront.png)

## Step 1: set up stock alerts

1. In the menu, click **Customers**, then **Stock and price alerts**.
2. To receive an e-mail yourself when stock runs low, keep **Enabled products stock alert** and **Notify Customers when products are available again** ticked. They are ticked at installation. Despite its label, the second box controls your e-mail, not the customers'.
3. Under **Threshold**, enter the quantity, for example `3`.
4. Under **Email Address**, enter the recipients, separated by commas without spaces. At least one is required, even though the screen marks the field as optional.
5. Click **Save**.

![Stock alert settings](../../../../assets/captures/en/catalog/stock-alerts/settings.png)

You receive the alert when an order changes status and one of its products is at or below the threshold. A product with a weight of zero is left out, because this is how the alert skips virtual products. So remember to fill in the weight of the others.

Two boxes concern the customer. **Offer the newsletter** adds a sign-up box to their form, and **Send an acknowledgement** confirms their request. The **List of current subscriptions.** on the same page shows the pending requests.

## Step 2: turn on the price drop alert

This alert is off at first.

1. In the **Price drop alert** block, tick **Price drop alert enabled**.
2. Under **Price drop threshold (%)**, set the smallest drop that triggers an e-mail.
3. Adjust if needed how long a subscription lasts and the maximum subscriptions per address, then click **Save**.
4. Ask your host to add the `stockalert:price-drop:process` lines to the crontab, as shown in [Set up the automatic tasks](/en/settings/scheduled-tasks/). Without them, no price drop e-mail is sent.

![Price drop alert settings](../../../../assets/captures/en/catalog/stock-alerts/price-drop.png)

The **Followed products** button counts subscriptions per product, without showing the addresses.

## The result

When you set a product quantity to zero, its page offers the alert. When you add stock back, the e-mail goes out to subscribers.
