---
translatedFrom: 'c368b554a03b'
title: Set up payment by bank transfer
description: Enter your bank details, see what the customer reads and set the order to Paid when the transfer arrives.
sidebar:
  order: 26
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/bank-transfer
  - thelia-modules/WireTransfer:WireTransfer.php:65
  - thelia-modules/WireTransfer:WireTransfer.php:86
  - thelia-modules/WireTransfer:WireTransfer.php:134
  - thelia-modules/WireTransfer:Service/ChargedAmount.php
  - thelia-templates/email:order_confirmation.html.twig
  - thelia-modules/WireTransfer:Controller/ConfigureController.php:75
  - thelia-modules/WireTransfer:Service/WireTransferBankInfoRenderer.php:35
  - thelia-modules/WireTransfer:Listener/SendPaymentConfirmationEmail.php:59
  - thelia-modules/WireTransfer:Listener/SendPaymentConfirmationEmail.php:68
  - thelia-templates/flexy:checkout-confirm.html.twig
---

With bank transfer, the customer orders, then sends you the money from their bank. This tutorial records the details they will read and shows how to close the order when the money arrives.

**Before you start:** the **WireTransfer** module must be active (see [Enable a payment method](/en/payment-delivery/enable-payment/)) and you have your IBAN and BIC code at hand.

## Step 1: open the settings

1. In the left menu, click **Modules**, then **Modules**.
2. Above the list, click **Payment**.
3. On the **WireTransfer** row, click the gear.

![The gear of the WireTransfer row](../../../../assets/captures/en/payment-delivery/bank-transfer/module-gear.png)

## Step 2: enter your bank details

The IBAN is the international number of your account and the BIC identifies your bank. Both appear on your bank details statement.

1. Enter the account name in **Account holder name**.
2. Enter the **IBAN (International Bank Account Number)**, without spaces.
3. Enter the **BIC (Bank Identifier Code)**.
4. If you wish, write an instruction in **Message displayed to your customer when order is placed**.
5. Click **Save changes**.

![The bank details filled in](../../../../assets/captures/en/payment-delivery/bank-transfer/config.png)

The message appears on the confirmation page as soon as the order is placed, so before any payment. A sentence asking the customer to put the order reference in the description of the transfer will help you find the money. The same message is used for every language.

Bank transfer is offered only if the holder, the IBAN and the BIC are filled in and if the amount to pay is above 0. See [Understand how 0 euro orders are paid](/en/payment-delivery/free-orders/).

## What the customer sees

After choosing **Wire transfer payment**, the customer reaches the confirmation page. It says the order is waiting for its payment, then shows the amount to transfer, the account holder, the IBAN, the BIC code and your message.

![The confirmation page with the bank details](../../../../assets/captures/en/payment-delivery/bank-transfer/confirmation.png)

The order confirmation e-mail does not repeat these details, and the customer does not find them in their account. So ask them in your message to write the details down, or send them again on request.

## When the transfer arrives

The shop cannot see your bank account, so the order stays waiting until you change its status.

1. In **Orders**, open the order whose reference appears on the transfer.
2. Check that the amount received is the one the shop asked for. It is lower than the total when a credit note or a gift card paid a part of it.
3. In **Order status**, choose **Paid**.
4. Click **Update**.

![The Paid status chosen on the order](../../../../assets/captures/en/payment-delivery/bank-transfer/order-paid.png)

The customer then receives an e-mail confirming the payment, provided the shop e-mail address is filled in. The product stock only goes down at that point, and the [payment journal](/en/orders/payment-journal/) of the order records a line.

If the money does not arrive, you can [send the customer a reminder, then cancel the order](/en/orders/cancel-order/).

## The result

Your customers read your details after ordering, and you decide when the order becomes **Paid**. To carry on preparing it, see [Process an order](/en/orders/process-order/).
