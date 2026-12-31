---
translatedFrom: '1cc0ac74d9bc'
title: Track your orders
description: Find the orders you have received, spot the ones waiting for payment or shipment, and filter the list.
sidebar:
  order: 10
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/list-orders
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:73
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:103
  - thelia-templates/default-twig:order/list.html.twig:21
  - thelia-templates/default-twig:order/list.html.twig:36
  - thelia-templates/default-twig:order/list.html.twig:73
  - thelia-templates/default-twig:order/list.html.twig:349
  - thelia-templates/default-twig:order/list.html.twig:379
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:184
  - thelia-templates/default-twig:src/Twig/SidebarCountersExtension.php:27
  - thelia-templates/default-twig:src/Repository/OrderRepository.php:193
  - thelia-templates/default-twig:src/Repository/OrderRepository.php:470
  - thelia-templates/default-twig:src/Service/Order/OrderFilters.php:33
  - thelia-templates/default-twig:src/Service/Order/OrderFilters.php:56
  - thelia-templates/default-twig:src/Service/Order/OrderFilters.php:393
  - thelia-templates/default-twig:src/Service/Order/OrderFilters.php:547
  - thelia-templates/default-twig:src/Service/Order/OrderListRowPresenter.php:43
  - thelia-templates/default-twig:src/Service/Order/OrderListRowPresenter.php:308
  - thelia-templates/default-twig:src/Service/Order/OrderListRowPresenter.php:325
  - thelia-templates/default-twig:translations/messages.fr_FR.php:2083
  - thelia/thelia:core/lib/Thelia/Model/OrderStatus.php:36
  - thelia/thelia:core/lib/Thelia/Model/OrderStatus.php:81
  - thelia/thelia:core/lib/Thelia/Model/Order.php:149
  - thelia-templates/default-twig:order/list.html.twig:303
  - thelia-templates/default-twig:order/list.html.twig:398
  - thelia-templates/default-twig:src/Service/Order/OrderListRowPresenter.php:258
  - thelia-templates/default-twig:src/Service/Order/OrderListRowPresenter.php:275
  - thelia-templates/default-twig:src/Service/Order/OrderListRowPresenter.php:433
  - thelia-templates/default-twig:src/Service/Order/OrderFilters.php:39
  - thelia-templates/default-twig:components/DataTable/cells/actions.html.twig:49
  - thelia/thelia:setup/insert.sql:2184
  - thelia/thelia:setup/insert.sql:15686
  - thelia-templates/default-twig:src/Service/Order/UnpaidFollowupThreshold.php:35
---

An order arrives as soon as a customer confirms their cart on your store. The order list tells you which orders are waiting for payment, which ones are to be processed and which ones have shipped.

**Before you start:** you need access to the [back office](/en/getting-started/back-office-tour/) and, to see any rows, at least one order in the store.

## Step 1: open the list

1. In the menu on the left, click **Orders**.
2. Click **All orders**.

The **Orders** submenu shows a counter on the right of each line. In the demo store, 65 orders have been placed.

![Orders menu and its counters](../../../../assets/captures/en/orders/list-orders/menu.png)

A line's counter gives the number of orders with that status. A status is the stage an order has reached, for example **Paid** or **Sent**. A status with no orders does not appear in the menu.

## Step 2: understand the statuses

Each order has a status, shown in the **Status** column as a colored badge. These are the ones you see with a new store:

- **Not paid**: the order is recorded, but payment has not been received yet. An order that is still unpaid has a red triangle in front of its reference from the first step of the [follow-up](/en/orders/cancel-order/). If the follow-up has no step, or leaves out the payment method of the order, the triangle appears after 48 hours.
- **Paid**: payment is recorded. The invoice date is set at that moment.
- **Processing**: the order is paid and being processed. Thelia counts it as paid.
- **Sent**: the parcel has left. Thelia also counts it as paid.
- **Canceled**: the order has been canceled.
- **Refunded**: the order is marked as refunded to the customer.
- **Partially shipped**: some of the parcels have left, the rest are still to come. Thelia also counts it as paid.
- **Awaiting capture**: the payment is authorized, but not collected yet. Thelia counts it as not paid.

In the demo store, no order has either of the last two statuses, so they do not appear in the menu.

The statuses you added appear in the menu too, as soon as an order has them. To move an order from one status to another, see [Move an order forward](/en/orders/process-order/).

## Step 3: read the list

The list shows 25 orders per page, most recent first.

![Order list](../../../../assets/captures/en/orders/list-orders/list.png)

Each row contains:

- a tick box at the start of the row, if you can edit orders or print picking slips;
- **Order**: the order reference, which opens its detail, and the date it was placed;
- **Customer**: the customer's name, preceded by the flag of their delivery country, and their e-mail address. This column disappears on a narrow screen;
- **Total**: the total amount of the order, with the number of items underneath. An item is one line of the order, so a product ordered in 3 copies counts as 1. Hover over the number of items to read the reference and title of each product. A **Preorder** badge is shown below it when the order contains a preorder product;
- **Status**: the status;
- **Payment / Delivery**: the payment method chosen, for example Cheque, the delivery method and, if there is one, the parcel tracking number. This column disappears on a medium screen;
- at the end, the **More actions** button, which opens a menu: **View order**, **Download invoice PDF** (only once the order is paid), **Download delivery slip PDF**, **Picking slip** and **Cancel order**, which is missing when the order can no longer be canceled.

Click the **Order** header to sort the list by order date.

To see only one status, click that status in the menu, for example **Paid**.

To read what an order contains, see [Read an order's details](/en/orders/read-order/). To enter the order of a customer on the phone yourself, see [Create an order for a customer](/en/orders/create-order/).

## Step 4: find an order

At the top of the page, three buttons filter by date:

- **All orders**: no limit;
- **Today**: today's orders;
- **Last 7 days**: orders from today and the six previous days.

To look for a specific order:

1. Click the **Search** field.
2. Enter a reference, a customer name or an e-mail address, for example `Rossi`.
3. Click **Apply**.

![Order search field](../../../../assets/captures/en/orders/list-orders/search.png)

To go back to the full list, click **Reset**.

## Step 5: narrow down with advanced filters

1. Click **Advanced filters**. The panel opens.
2. Choose one or more criteria.
3. Click **Apply**.

![Advanced filters](../../../../assets/captures/en/orders/list-orders/advanced.png)

The available criteria:

- **Status**: tick one or more statuses;
- **Created between**: a start date and an end date;
- **Total amount (TTC)**: a minimum and a maximum. TTC means taxes included. The amount includes shipping costs and discounts;
- **Payment method** and **Delivery method**: tick the ones you want;
- **Delivery country**: a country from the list;
- **Sale unit**: tick the sale units you want, when the shop has some;
- **Number of items**: a minimum and a maximum of different products;
- **Coupon**: **All**, **With** or **Without** a promo code;
- **Preorder**: **All**, **With** or **Without** a preorder product;
- **Tracking**: **All**, **With** or **Without** a parcel tracking number.

The filters in use appear in an **Active filters** strip. Click the cross on a filter to remove it, or **Clear all** to remove them all.

![Active filter on the Paid status](../../../../assets/captures/en/orders/list-orders/status-filter.png)

If nothing matches, the list shows **No order matches the current filters.**

To print the picking slips of several orders, see [Print the invoice and the delivery slip](/en/orders/print-documents/).

To change the status of several orders at once, tick their boxes in the list. A **Move the selected orders to** bar appears. The details are in [Move an order forward](/en/orders/process-order/).

## The result

You find an order by its number, its customer, its date or its status. The counters in the **Orders** menu show you at a glance what is waiting for payment or shipment.
