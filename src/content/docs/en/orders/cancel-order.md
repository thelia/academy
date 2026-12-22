---
translatedFrom: 'c54a916838b7'
title: Cancel an order
description: Cancel an order from its page, and learn what cancelling changes and what it does not.
sidebar:
  order: 42
thelia: '3.5.0'
verified: 2026-12-22
sources:
  - capture:orders/cancel-order
  - thelia/thelia:core/lib/Thelia/Domain/Order/UnpaidFollowup/UnpaidOrderFollowup.php:137
  - thelia/thelia:core/lib/Thelia/Domain/Order/UnpaidFollowup/UnpaidOrderPaymentLinkGenerator.php:47
  - thelia/thelia:core/lib/Thelia/Domain/Order/UnpaidFollowup/UnpaidFollowupSettings.php:31
  - thelia/thelia:core/lib/Thelia/Command/OrderUnpaidFollowupCommand.php:48
  - thelia/thelia:setup/insert.sql:166
  - thelia/thelia:UPDATE.md:132
  - thelia-templates/default-twig:order/detail.html.twig:109
  - thelia-templates/default-twig:order/detail.html.twig:807
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:342
  - thelia-templates/default-twig:src/Service/Order/OrderStatusChangeContextBuilder.php:90
  - thelia-templates/default-twig:src/Service/Order/OrderStatusChangeContextBuilder.php:100
  - thelia-templates/default-twig:src/Service/Order/OrderHistoryNotePolicy.php:40
  - thelia-templates/default-twig:src/Service/Order/OrderHistoryContextBuilder.php:82
  - thelia/thelia:core/lib/Thelia/Action/Order.php:573
  - thelia/thelia:core/lib/Thelia/Module/AbstractPaymentModule.php:161
  - thelia-modules/Cheque:Cheque.php:86
  - thelia-templates/default-twig:src/Service/Order/OrderListRowPresenter.php:482
  - thelia/thelia:setup/insert.sql:2226
  - thelia/thelia:setup/insert.sql:2315
  - thelia/thelia:core/lib/Thelia/Domain/Order/EventListener/RecordOrderHistoryListener.php:85
  - thelia/thelia:core/lib/Thelia/Domain/Payment/EventListener/VoidAuthorizationOnCancelListener.php:66
---

Cancelling an order puts it in the **Canceled** status: it no longer needs to be handled. You do it, for example, when a customer changes their mind before shipping, or when a payment never arrives.

**Before you start:** open the order (see [Read an order's details](/en/orders/read-order/)). Cancelling does not refund anything. If the customer has already paid, see [Refund an order's payment](/en/orders/refund-order-payment/).

## Step 1: click Cancel order

1. In the menu, click **Orders**.
2. Click the order to cancel, for example ORD000000000003.
3. At the top of the page, click the red **Cancel order** button.

![Cancel order button at the top of the order page](../../../../assets/captures/en/orders/cancel-order/button.png)

The button is not always there. It is missing in these cases, among others:

- the order is already **Canceled**;
- the status changes set up for your shop do not allow going from its current status to **Canceled** (see [Move an order forward](/en/orders/process-order/));
- the payment is authorized but not yet collected (the amount is only reserved on the customer's payment method) and your profile is not allowed to collect it. Collecting a payment is called "capturing" it.

In the order list, the **More actions** menu on each row also offers **Cancel order** (see [Track your orders](/en/orders/list-orders/)).

## Step 2: confirm

A window opens and shows the order reference.

![Cancellation confirmation window](../../../../assets/captures/en/orders/cancel-order/modal.png)

1. Check the order reference.
2. Click **Cancel this order**.

To back out, click **Close**: nothing is changed.

## What cancelling changes

- **Status:** the order becomes **Canceled**. This is the same change as choosing **Canceled** in the **Order status** list and clicking **Update**.
- **History:** the status change is recorded in the order's **History** block.
- **Stock:** if the order was paid, its products are put back in stock (see the **Stock** line in [Move an order forward](/en/orders/process-order/)). An unpaid order is also put back in stock when its payment method removes the stock at order time. Payment by cheque does not.
- **Reserved payment:** if the payment was only authorized at the payment provider, the reserved amount is released, when the payment module is able to do it.
- **Notes:** the notes already written on the order can no longer be edited. You can still add new ones (see [Add a note to an order](/en/orders/add-order-note/)).

Cancelling does not refund the customer. Thelia does not ship with a cancellation email: tell the customer yourself.

## Let the shop send reminders and cancel

The shop can remind the customer of an unpaid order, then cancel it if you wish. Cancelling puts the stock back on sale, as it does by hand. Nothing is sent while the schedule of steps is empty.

The reminder arrives by email. Its link takes the customer to the payment of their order when the theme of the shop allows it, otherwise to their account.

The schedule is counted in hours from the order. It is set in the `unpaid_order_followup_schedule` parameter (see [Edit a configuration parameter](/en/settings/system-variables/)). Ask your developer to fill it in and to schedule the task that sends the reminders.

Before turning it on, have the payments that arrive later, such as check or bank transfer, left out. Also ask for a dry run: old unpaid orders get their last step at once, cancellation included.

## Cancelling by mistake

If the status changes set up for your shop allow leaving **Canceled**, you can put the order back in another status with the **Order status** list (see [Move an order forward](/en/orders/process-order/)). Its products are taken out of stock again if the status you choose is a paid status.

## The result

The order shows the **Canceled** badge and the **Cancel order** button is gone.

![Canceled order](../../../../assets/captures/en/orders/cancel-order/cancelled.png)
