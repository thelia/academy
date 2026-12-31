---
translatedFrom: '688cb005c5dd'
title: Set up card payment with Stripe
description: Enter the keys of your Stripe account, declare the notification address and place a test order.
sidebar:
  order: 22
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/stripe-payment
  - thelia-modules/StripePayment:Form/Base/StripePaymentConfigForm.php:106
  - thelia-modules/StripePayment:Form/Base/StripePaymentConfigForm.php:159
  - thelia-modules/StripePayment:Hook/StripePaymentHook.php:46
  - thelia-modules/StripePayment:StripePayment.php:220
  - thelia-modules/StripePayment:StripePayment.php:521
  - thelia-modules/StripePayment:Controller/StripeWebHooksController.php:67
  - thelia-modules/StripePayment:Controller/StripeWebHooksController.php:73
  - thelia-modules/StripePayment:Controller/StripePaymentController.php:136
  - thelia-modules/StripePayment:EventListeners/SendConfirmationEmailListener.php:83
  - thelia-modules/StripePayment:EventListeners/OrderCancellationListener.php
  - thelia-modules/StripePayment:StripePayment.php:463
  - thelia-modules/StripePayment:StripePayment.php:668
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/CheckoutPaymentService.php:569
  - thelia/thelia:UPGRADE-3.5.md:26
---

Stripe is a card payment service. With the **StripePayment** module, your customer pays the order online, and the shop sets it to **Paid** on its own when Stripe confirms the payment.

**Before you start:** the **StripePayment** module must be active (see [Enable a payment method](/en/payment-delivery/enable-payment/)), you have a Stripe account and your shop runs on https.

## Step 1: open the settings

1. In the left menu, click **Modules**, then **Modules**.
2. Above the list, click **Payment**.
3. On the **StripePayment** row, click the gear.

![The gear of the StripePayment row](../../../../assets/captures/en/payment-delivery/stripe-payment/module-gear.png)

## Step 2: enter the test keys

Stripe gives you test keys in its dashboard, starting with `sk_test_` and `pk_test_`, and live keys. Start with the test keys, because no money moves.

During the test, every visitor to the shop sees Stripe, and a test card is enough to set an order to **Paid** with no money received. So run this test before you open the shop, or untick **Activate payment with stripe ?** as soon as it is over.

1. Tick **Activate payment with stripe ?**.
2. Enter the secret key in **Your secret key** and the public key in **Your publishable key (test or live)**.
3. In **Your chain of char for secure return webhook**, enter a string of letters and digits that only you know.
4. In **Your webhooks key**, enter a temporary text for now, for example `to-replace`.
5. Click **Save**.

The four fields marked with a star are required. Leave **Activate Element ?** unticked so that the customer pays on Stripe's page. Ticked, it shows the card form inside your shop.

## Step 3: declare the webhook

A webhook is a message Stripe sends to your shop when a payment changes state. Without it, an order paid on Stripe's page stays waiting for payment. After saving, **Webhooks endpoint url** shows the address to give Stripe.

![The Stripe settings with the notification address](../../../../assets/captures/en/payment-delivery/stripe-payment/config.png)

1. Copy the address in **Webhooks endpoint url**.
2. In the Stripe dashboard, create a webhook with this address.
3. Select the events listed under **Webhooks event to activate**.
4. Copy the signing secret Stripe gives you, starting with `whsec_`.
5. Paste it into **Your webhooks key**, then click **Save**.

The two events `checkout.session.async_payment_succeeded` and `checkout.session.async_payment_failed` are for payment methods that confirm after several days, such as a bank debit. Without the first one, the order stays unpaid. So if you [send reminders for unpaid orders](/en/orders/cancel-order/), give these payments time to arrive.

## Step 4: place a test order

1. Add a product to the cart in your shop and go on to the payment step.
2. Choose **Stripe** and accept the terms of sale.
3. Click **Order and pay**.
4. Pay with a test card listed in the Stripe documentation.

![The Stripe choice in the shop](../../../../assets/captures/en/payment-delivery/stripe-payment/payment-step.png)

Then check in **Orders** that the order is now **Paid**. The customer then receives the confirmation e-mail, and you receive the one announcing the order. Neither is sent before the payment. A paid test order can take an invoice number, like a real one.

## Step 5: switch to real payments

1. In the Stripe dashboard, copy the live keys, starting with `sk_live_` and `pk_live_`. Keep the secret key somewhere safe, because Stripe shows it only once.
2. Paste them in place of the test keys.
3. Create a second webhook in live mode, with the same address and the same events.
4. Paste its signing secret into **Your webhooks key**, because it differs from the test one.
5. Click **Save**.

## If the customer does not pay

When the customer uses the return link of Stripe's page without paying, the order moves to **Canceled** and they find their cart again. If they close the page, the order stays **Not paid**. The stock only goes down when the order becomes **Paid**.

Stripe is not offered for a [0 euro order](/en/payment-delivery/free-orders/).

## Saved cards and refunds

The module does not let the customer save a card for a later order. It does not refund from the back office either. Refund in the Stripe dashboard, then record the operation in the shop, as [Refund an order's payment](/en/orders/refund-order-payment/) explains.

## The result

Card payment is offered to your customers, and every order Stripe confirms moves to **Paid**.
