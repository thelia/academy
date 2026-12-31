---
translatedFrom: 'b31332226fab'
title: Cancel an order
description: Cancel an order from its page, and learn what cancelling changes and what it does not.
sidebar:
  order: 42
thelia: '3.5.0'
verified: 2026-12-30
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
  - thelia-templates/default-twig:configuration/unpaid-followup/index.html.twig:52
  - thelia-templates/default-twig:src/Service/Order/UnpaidFollowupThreshold.php:35
  - thelia/thelia:core/lib/Thelia/Action/Coupon.php:639
  - thelia/thelia:core/lib/Thelia/Domain/Payment/EventListener/OrderPaymentPartReleaseListener.php:53
---

Cancelling an order puts it in the **Canceled** status, so that it no longer needs to be handled. You do it, for example, when a customer changes their mind before shipping, or when a payment never arrives.

**Before you start:** open the order (see [Read an order's details](/en/orders/read-order/)). Cancelling does not refund a payment already collected. If the customer has paid, see [Refund an order's payment](/en/orders/refund-order-payment/).

## Step 1: click Cancel order

1. In the menu, click **Orders**.
2. Click the order to cancel, for example ORD000000000003.
3. At the top of the page, click the red **Cancel order** button.

![Cancel order button at the top of the order page](../../../../assets/captures/en/orders/cancel-order/button.png)

The button is not always there. It is missing in these cases, among others:

- the order is already **Canceled**;
- the status changes set up for your shop do not allow going from its current status to **Canceled** (see [Move an order forward](/en/orders/process-order/));
- the payment is authorized but not yet collected, so the amount is only reserved on the customer's payment method, and your profile is not allowed to collect it. Collecting a payment is called "capturing" it.

In the order list, the **More actions** menu on each row also offers **Cancel order** (see [Track your orders](/en/orders/list-orders/)).

## Step 2: confirm

A window opens and shows the order reference.

![Cancellation confirmation window](../../../../assets/captures/en/orders/cancel-order/modal.png)

1. Check the order reference.
2. Click **Cancel this order**.

To back out, click **Close** and nothing is changed.

## What cancelling changes

- **Status:** the order becomes **Canceled**. This is the same change as choosing **Canceled** in the **Order status** list and clicking **Update**.
- **History:** the status change is recorded in the order's **History** block.
- **Stock:** if the order was paid, its products are put back in stock (see the **Stock** line in [Move an order forward](/en/orders/process-order/)). An unpaid order is also put back in stock when its payment method removes the stock at order time. Payment by cheque does not.
- **Supplier orders:** if products had to be ordered from a supplier for this order, the supplier orders still in draft are cancelled or cut down. Those already sent are flagged so that you tell the supplier.
- **Returns:** an item already brought back by a return is not put back in stock a second time.
- **Promo codes:** the use counted for this order is given back to the code.
- **Credit note or gift card:** the part of the order paid this way is given back to the customer.
- **Reserved payment:** if the payment was only authorized at the payment provider, the reserved amount is released, when the payment module is able to do it.
- **Notes:** the notes already written on the order can no longer be edited. You can still add new ones (see [Add a note to an order](/en/orders/add-order-note/)).

Cancelling does not refund what the customer paid by card, cheque or bank transfer. Thelia does not ship with a cancellation email, so tell the customer yourself.

## Let the shop send reminders and cancel

The shop can email a reminder to the customer of an unpaid order, then cancel the order if you wish. Cancelling gives back the stock and the promo codes. Nothing is sent until you set at least one step.

In the menu, click **Configuration**, then **Follow-up of unpaid orders**. This screen needs the right on the shop configuration.

![Follow-up of unpaid orders screen with two reminders, a cancellation after 7 days and cheque left out](../../../../assets/captures/en/orders/cancel-order/followup.png)

1. Under **Remind the customer by e-mail**, click **Add a reminder**. Choose the email and the delay, in days or hours after the order. Add as many reminders as you need. The bin removes one.
2. To cancel as well, tick **Cancel the order if it stays unpaid** and type its delay. Cancelling is optional.
3. Under **Never follow up these means of payment**, tick those whose money arrives days later, such as a cheque or a bank transfer.
4. Click **Save**.

At the top of the screen, a timeline shows the steps in order and a badge says **Follow-up running**, **Follow-up switched off** or **Follow-up stopped**. Lower down, the shop announces the next run, for example **1 customer reminded and 2 orders cancelled**.

Settings that cannot be applied are not saved, and the screen names the line at fault. This happens with two reminders at the same delay, a cancellation placed before the last reminder, or a delay over 365 days.

Some orders are neither reminded nor cancelled: those placed on account, those partly settled, those of a subscription, and those whose payment is authorized or waiting for the provider's answer.

The reminder arrives by email. Its link takes the customer to the payment of their order when the theme of the shop allows it, otherwise to their account.

:::caution
Orders that are already unpaid count too. At the next run, each one gets the last step it has gone past, cancellation included. Read the announcement before you let it run.
:::

Reminders and cancellations are sent by a [scheduled task](/en/settings/scheduled-tasks/) on your server. Ask your developer to check that it runs.

To turn the follow-up off, remove the reminders, untick the cancellation and save.

## Cancelling by mistake

If the status changes set up for your shop allow leaving **Canceled**, you can put the order back in another status with the **Order status** list (see [Move an order forward](/en/orders/process-order/)). Its products are taken out of stock again if the status you choose is a paid status.

## The result

The order shows the **Canceled** badge and the **Cancel order** button is gone.

![Canceled order](../../../../assets/captures/en/orders/cancel-order/cancelled.png)
