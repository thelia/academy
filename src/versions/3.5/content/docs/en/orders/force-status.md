---
translatedFrom: 'd7a824a45ba0'
title: Force a status outside the allowed transitions
description: Change an order to a status that the transitions you set do not allow, and find the trace of that forced change.
sidebar:
  order: 145
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/force-status
  - thelia-templates/default-twig:order/detail.html.twig:38
  - thelia-templates/default-twig:order/detail.html.twig:54
  - thelia-templates/default-twig:order/detail.html.twig:126
  - thelia-templates/default-twig:order/detail.html.twig:376
  - thelia-templates/default-twig:order/detail.html.twig:385
  - thelia-templates/default-twig:order/detail.html.twig:388
  - thelia-templates/default-twig:order/detail.html.twig:409
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:356
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:368
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:372
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:384
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:396
  - thelia-templates/default-twig:src/Service/Order/OrderStatusChangeContextBuilder.php:70
  - thelia-templates/default-twig:src/Service/Order/OrderStatusChangeContextBuilder.php:77
  - thelia-templates/default-twig:src/Service/Order/OrderStatusChangeContextBuilder.php:82
  - thelia-templates/default-twig:src/Service/Order/OrderStatusChangeContextBuilder.php:128
  - thelia-templates/default-twig:src/Service/Order/OrderStatusChangeContextBuilder.php:108
  - thelia-templates/default-twig:src/Service/Order/ForcedStatusChangeLog.php:38
  - thelia-templates/default-twig:src/Repository/AdminLogRepository.php:34
  - thelia-templates/default-twig:configuration/profile/edit.html.twig:97
  - thelia/thelia:core/lib/Thelia/Core/Security/Resource/AdminResources.php:100
  - thelia/thelia:core/lib/Thelia/Action/Order.php:437
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderStatusTransitionGuard.php:54
  - thelia/thelia:core/lib/Thelia/Domain/Payment/EventListener/OrderPaymentPartPaidStatusGuardListener.php:50
  - thelia/thelia:core/lib/Thelia/Domain/Payment/Service/OrderPaymentPartSettlement.php:325
  - thelia/thelia:core/lib/Thelia/Core/Event/Order/OrderEvent.php:321
  - thelia/thelia:setup/insert.sql:2225
---

When moves between statuses are limited, an order cannot always go where you need it. Forcing a status moves it anyway, to correct a mistake or to get an order out of a status it can no longer leave.

**Before you start:** you need an order whose status has limited transitions (see [Customize order statuses](/en/orders/order-statuses/)), and an account that is allowed to force a status.

## Step 1: spot a blocked order

1. In the menu, click **Orders**.
2. Click the order concerned.
3. At the top of the page, look at the **Order status** line.

![Status of an order whose transitions are limited](../../../../assets/captures/en/orders/force-status/header.png)

The drop-down list offers only the statuses allowed from the current status, and a line reminds you: **Only the statuses allowed from the current status are listed.** If no move is allowed, the list and the **Update** button are grayed out, with the line **No transition is allowed from the current status.**

If the status you want is not in the list, go to the next step. For a normal change, see [Move an order forward](/en/orders/process-order/).

## Step 2: open the force block

1. Click the **Invoice and Delivery** tab.
2. In the **Order management** block, click **Force a status outside the allowed transitions**. The line opens and shows a list and a button.

![Block for forcing a status](../../../../assets/captures/en/orders/force-status/force-block.png)

This line appears only if both of the following conditions are met:

- the current status has limited transitions, so there are statuses that the list at the top does not offer;
- your profile is allowed to force a status. This right is the `admin.order.status-force` row in the **Resources** tab of an administrator profile, **Update** column (see [Limit access with an administrator profile](/en/settings/admin-profiles/)).

On an order whose status is free, there is nothing to force, because every status is already offered at the top of the page.

## Step 3: force the status

1. In the **Choose the status to force** list, choose the status you want. No status is chosen beforehand.
2. Click **Force**.

The list contains all statuses except the current one and those that the list at the top already offers. **Canceled** may be missing in the same cases as for a normal change, for example when the payment is authorized but not captured and your profile is not allowed to capture payments (see [Move an order forward](/en/orders/process-order/)).

The message under the list warns: **The transition graph is bypassed for this order only. The override is written to the administration log.** The transition graph is the set of allowed moves that you set in the statuses.

## What forcing does

- It lifts the transition rule, for this order and this change. The status transitions themselves are not modified.
- The rest of the change happens as in a normal change, with the same effects on the order history, the stock, the shipping e-mail and the invoice number. These effects are described in [Move an order forward](/en/orders/process-order/).
- Forcing to **Paid** marks the order as paid, whether or not the money has arrived. Thelia normally refuses to move an order to a paid status when the order relied on a gift card or a credit note that has not been debited. Forcing lifts that refusal too. Check the payment first.

## Find the forced changes

Each forced change leaves two traces:

- In the administration log, a line written in English, in the form `Forced order <reference> from status "<code>" to status "<code>", outside the allowed transitions`. It gives the author and the date. The log is read in [View the administration log](/en/settings/admin-logs/).
- On the order, in the **Order management** block, a **Statuses forced on this order** list: one line per forced change, with the date, the starting status and the final one. The administrator's name appears only if your profile can read the administration log. Beyond 100 forced changes on the same order, the list says so with **older override(s) are not listed here**.

## The result

The order shows the forced status at the top of the page, and the forced change appears in the **Statuses forced on this order** list.
