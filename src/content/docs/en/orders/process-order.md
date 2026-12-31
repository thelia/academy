---
translatedFrom: '4f731026dc2f'
title: Move an order forward (change its status)
description: Change an order's status, for example from Paid to Sent, and know what that change triggers.
sidebar:
  order: 30
thelia: '3.5'
verified: 2026-12-30
sources:
  - capture:orders/process-order
  - thelia-templates/default-twig:order/detail.html.twig:38-58
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:249
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:276
  - thelia-templates/default-twig:src/Service/Order/OrderStatusChangeContextBuilder.php:74
  - thelia-templates/default-twig:src/Service/Order/OrderStatusChangeContextBuilder.php:100
  - thelia/thelia:setup/insert.sql:2184
  - thelia/thelia:setup/insert.sql:15688
  - thelia-templates/default-twig:order/_history_card.html.twig:17
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderStatusTransitionGraph.php:20
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderStatusTransitionGraph.php:39
  - thelia/thelia:core/lib/Thelia/Action/Order.php:365
  - thelia/thelia:core/lib/Thelia/Action/Order.php:421
  - thelia/thelia:core/lib/Thelia/Model/OrderStatus.php:65
  - thelia/thelia:core/lib/Thelia/Model/OrderStatus.php:81
  - thelia/thelia:core/lib/Thelia/Model/OrderStatus.php:161
  - thelia/thelia:setup/insert.sql:2160
  - thelia/thelia:core/lib/Thelia/Domain/Order/EventListener/SendShippingEmailListener.php:65
  - thelia/thelia:core/lib/Thelia/Domain/Order/EventListener/RecordOrderHistoryListener.php:94
  - thelia/thelia:core/lib/Thelia/Domain/Order/EventListener/SendShippingEmailListener.php:60
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/EventListener/ShipEverythingOnSentListener.php:45
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Service/OrderShipmentManager.php:226
  - thelia/thelia:core/lib/Thelia/Domain/Invoice/EventListener/AllocateInvoiceRefListener.php:58
  - thelia/thelia:setup/insert.sql:85
  - thelia/thelia:setup/insert.sql:15520
  - thelia-templates/default-twig:src/Form/Configuration/ConfigStoreType.php:171
  - thelia-modules/CustomDelivery:EventListeners/CustomDeliveryEvents.php:75
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Service/OrderShipmentManager.php:230
---

An order's status tells you where it stands, for example to be paid, paid, being prepared or shipped. You change it by hand as you process the order, so that you and your customer know where the order stands.

**Before you start:** you need at least one order in the store. To find it, see [Track your orders](/en/orders/list-orders/).

## Step 1: open the order

1. In the menu, click **Orders**.
2. Click the order to process, for example ORD000000000001.

The order page opens. To understand its blocks, see [Read an order's details](/en/orders/read-order/).

## Step 2: choose the new status

The status is changed at the top of the page, under the order reference.

![Status change block at the top of the order](../../../../assets/captures/en/orders/process-order/header.png)

1. Find the **Order status** line.
2. Open the dropdown list. It first shows the current status (here **Paid**), then the statuses you can choose.
3. Click the status you want, for example **Processing** to say you are preparing the parcel.

The statuses shipped with Thelia are **Not paid**, **Paid**, **Processing**, **Sent**, **Canceled**, **Refunded**, **Partially shipped** and **Awaiting capture**. The last one is used when the payment provider has authorized the payment without taking the money yet. A payment module puts the order there.

## Step 3: save the change

1. Click **Update**, to the right of the list.

The page reloads with the new status in the list. Check it in the next step.

If the parcel is leaving, the tutorial [Ship an order and enter the tracking number](/en/orders/ship-order/) adds the tracking number.

## Step 4: check the history

Further down the page, the history block keeps one line per event on the order, including each status change. In the first screenshot, it is empty and shows **Nothing has been recorded on this order yet.**

![Order history](../../../../assets/captures/en/orders/process-order/history.png)

The second screenshot shows another order, ORD000000000005, shipped for this example. The status change appears on the line **Status changed from Processing to Sent**, with the author and the date.

![History of a shipped order](../../../../assets/captures/en/orders/process-order/history-shipped.png)

## Change the status of several orders

1. In the order list, tick the orders you want. A bar appears above the list.
2. In the **Move the selected orders to** list, choose the status.
3. Click **Apply**, in that bar.

An order whose current status does not allow this move is skipped, and a message gives its reference.

## Which statuses are offered

Depending on the store's configuration, the list does not always offer every status.

- As long as no transition is set from the current status, the order can go to any status.
- As soon as at least one transition is set from that status, only the allowed statuses are listed. A line under the list says so: **Only the statuses allowed from the current status are listed.**
- If no transition is allowed, the list and the button are grayed out and the line reads: **No transition is allowed from the current status.**
- **Canceled** is not offered when the payment is authorized but not yet taken and your profile does not have the right to capture payments, because cancelling would release the authorization at the provider. It is not offered either when the provider accepts a single capture and that capture is still waiting for its answer.

These moves are set status by status, see [Customize order statuses](/en/orders/order-statuses/). If you have no access to the configuration, ask the person who administers the store.

## What the change triggers

- **History:** each change is recorded in the order's history.
- **E-mail to the customer:** when the order moves to **Sent**, Thelia sends the customer a shipping e-mail, unless the **Send the customer an email when their order is shipped** box is unticked in [Store information](/en/getting-started/store-info/). A delivery module can send its own, which this box does not control. The details are in [Ship an order and enter the tracking number](/en/orders/ship-order/).
- **Shipment:** when the order moves to **Sent**, the parcels in **Draft** leave first, each as a separate parcel. Everything left to ship then leaves in a single parcel, which takes over the order's tracking reference. To enter the tracking number first, use the **Shipments** tab (see the same tutorial).
- **Invoice number:** with the default setting, an order that moves to a paid status (**Paid**, **Processing**, **Sent** or **Partially shipped**) without an invoice number gets one.
- **Stock:** Thelia counts an order as paid when it is **Paid**, **Processing**, **Sent** or **Partially shipped**. When it leaves these statuses, for example for **Canceled**, its products are put back in stock. When the order later returns to a paid status, they are taken out of stock again.

## The result

The order shows its new status at the top of the page, and the history keeps a record of it.
