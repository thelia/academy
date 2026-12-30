---
translatedFrom: '28ae523fcc27'
title: Change the products of an order
description: Add, remove or change an item, a price, a discount or the shipping of an order already placed.
sidebar:
  order: 43
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/edit-order-lines
  - thelia-templates/default-twig:order/detail.html.twig:162
  - thelia-templates/default-twig:order/_edit_panel.html.twig:11
  - thelia-templates/default-twig:src/Service/Order/OrderEditContextBuilder.php:40
  - thelia-templates/default-twig:src/Controller/Order/OrderEditController.php:52
  - thelia-templates/default-twig:src/Repository/SearchRepository.php:61
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:966
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:3851
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/EditableOrderStatuses.php:22
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderEditor.php:330
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderEditor.php:356
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderEditor.php:763
  - thelia/thelia:core/lib/Thelia/Domain/Payment/Service/OrderPaymentPartSettlement.php:333
  - thelia/thelia:core/lib/Thelia/Domain/Order/StatusAction/OrderStatusActionRunner.php:104
  - thelia/thelia:core/lib/Thelia/Domain/Invoice/EventListener/AllocateInvoiceRefListener.php:52
  - thelia/thelia:setup/insert.sql:85
  - thelia-modules/Cheque:Cheque.php:86
---

A customer picked the wrong size, wants one more item, or you promised a discount on the phone. You can correct the order instead of canceling it and placing a new one.

**Before you start:** a **Not paid** order and the **Editing the lines of an order** right, ticked in the **Update** column of the [profile](/en/settings/admin-profiles/). The super administrator already has it.

## How long an order stays editable

An order can be edited as long as no invoice has been issued and its status is **Not paid**, **Paid** or **Processing**. A new store numbers the invoice as soon as the order moves to **Paid**, so in practice you edit orders that are not paid yet.

When the order can no longer be edited, a line gives the reason instead of the button: **This order can no longer be edited: an invoice has been issued for it.** or **This order can no longer be edited: its status does not allow it.**

## Step 1: open the edit mode

1. In the menu, click **Orders**, then **All orders**.
2. Click the reference of the order.
3. In the **Ordered products** tab, click **Edit order**.

![Edit order button](../../../../assets/captures/en/orders/edit-order-lines/edit-button.png)

Nothing is saved until you click **Save the changes**.

## Step 2: change the lines

![Order edit form](../../../../assets/captures/en/orders/edit-order-lines/edit-form.png)

1. In **Quantity**, enter the new number of items.
2. In **Unit price (excl. tax)**, enter the new price of one unit, without VAT.
3. To take an item out, tick **Remove** on its line.

An order must keep at least one line. A line already shipped or returned, a bundle line or a service line, such as gift wrapping, cannot be edited. A line whose price you changed then carries the **Promo** badge with the old price struck through, even if you raised it.

## Step 3: add an item

1. Under **Add a product**, type at least two characters of the title or reference.
2. Each combination has its own line in the results, with its stock. On the right one, click **Add**.
3. In the **Added products** list, adjust the quantity, which starts at 1.
4. Leave the price empty to apply the catalog price, or enter a price without tax.

![Searching for a product to add](../../../../assets/captures/en/orders/edit-order-lines/add-product.png)

The search offers neither offline products nor bundles.

## Step 4: change the discount or the shipping

These two fields are at the top of the form.

1. In **Discount (incl. tax)**, enter the amount of the discount, taxes included.
2. In **Postage (excl. tax)**, enter the shipping cost without VAT.

The discount cannot exceed the total of the items.

## Step 5: check and save

The table at the bottom compares the order **Before** and **After** your change. The last line, **Amount due**, is the new total.

![Totals before and after](../../../../assets/captures/en/orders/edit-order-lines/totals.png)

1. Compare the two columns.
2. Click **Save the changes**, or **Abandon the changes** to cancel everything.

## What is left to pay, and the stock

- On an order not paid, the **Amount due** is what the customer now has to pay, less the part a gift card or a credit note already covers. The new total must stay above that part, otherwise the change is refused.
- The customer gets no e-mail, unless you added an [action](/en/orders/order-statuses/) that sends a message when an order is edited.
- Stock follows the change when the order had already taken these items out of stock. With payment by check, stock only leaves on payment, so nothing moves.
- If the order has already taken its items out of stock and there is not enough left for what you add, the change is refused with the message **Not enough stock for product**, followed by the reference.

If your settings do not number invoices, a paid order can be edited too. Thelia then charges and returns nothing by itself. When the total goes down, [refund the difference](/en/orders/refund-order-payment/) from the order page.

## The result

The message **The order has been edited.** appears, and the lines and totals of the order are up to date. To correct an address, see [Correct an order address](/en/orders/edit-order-address/).
