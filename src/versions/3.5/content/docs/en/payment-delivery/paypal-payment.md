---
translatedFrom: 'e4b39ad01a15'
title: Set up payment with PayPal
description: Enter the credentials of your PayPal application, work in test mode, then open PayPal to your customers.
sidebar:
  order: 24
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/paypal-payment
  - thelia-modules/PayPal:PayPal.php:136
  - thelia-modules/PayPal:PayPal.php:149
  - thelia-modules/PayPal:PayPal.php:162
  - thelia-modules/PayPal:PayPal.php:167
  - thelia-modules/PayPal:Form/ConfigurationForm.php:52
  - thelia-modules/PayPal:Form/ConfigurationForm.php:73
  - thelia-modules/PayPal:EventListeners/OrderListener.php:284
  - thelia-modules/PayPal:Controller/PayPalApiController.php:179
  - thelia-modules/PayPal:templates/frontOffice/default/paypal-payment.html.twig:218
  - thelia-modules/PayPal:Controller/ConfigurationController.php:63
  - thelia-modules/PayPal:Controller/ConfigurationController.php:65
  - thelia-modules/PayPal:Controller/PayPalWebHookController.php:145
---

PayPal lets your customers pay with their PayPal account. The **PayPal** module first offers a test mode, called sandbox, to check everything without real money.

**Before you start:** the **PayPal** module must be active (see [Enable a payment method](/en/payment-delivery/enable-payment/)) and you have a PayPal business account, which PayPal requires to take real payments.

## Step 1: open the settings

1. In the left menu, click **Modules**, then **Modules**.
2. Above the list, click **Payment**.
3. On the **PayPal** row, click the gear.

![The gear of the PayPal row](../../../../assets/captures/en/payment-delivery/paypal-payment/module-gear.png)

The page opens on the **General configuration** tab.

## Step 2: create the credentials

On `developer.paypal.com`, under **Apps & Credentials**, create an application. PayPal gives you a client ID and a secret for the sandbox, then another pair for real payments. The shop names them **login** and **password**.

## Step 3: fill in the test mode

1. Tick **Activate sandbox mode**.
2. Paste the sandbox client ID into **login** and the secret into **password**, in the first block.
3. In **Allowed IPs in test mode**, enter your IP address, one per line.
4. Under **Payment configuration**, tick **Activate payment with PayPal account**.
5. Also fill in the three fields of the **Production configuration** block, including **Merchant ID**, otherwise the shop saves nothing.
6. Click **Save**. The module list is shown again.

![The PayPal settings filled in for test mode](../../../../assets/captures/en/payment-delivery/paypal-payment/config.png)

In test mode, only visitors whose IP address is in the list see PayPal, and an empty list shows it to nobody. The two secrets are not shown again after saving, but a secret left empty keeps the saved value.

PayPal is not offered either outside the limits set by **Minimum order total**, **Maximum order total** and **Maximum items in cart**. A total of 0 means no limit, but a number of items set to 0 removes PayPal from every cart.

Keep **Capture of the payment** on **Take the payment at once**. With the other choice, PayPal only holds the money, and you then have to [collect it from the order](/en/orders/payment-journal/).

## Step 4: place a test order

1. From the allowed IP address, add a product to the cart in your shop.
2. At the payment step, choose PayPal and accept the terms of sale.
3. Click **Order and pay**, then the PayPal button on the next page.
4. Log in with a test buyer account provided by the PayPal sandbox.
5. In **Orders**, check that the order is now **Paid**.

A paid test order can take an invoice number, like a real one.

## Step 5: go live

1. Open the **PayPal** settings again and untick **Activate sandbox mode**.
2. Check that the production block holds the credentials for real payments, and enter its **password** again if in doubt.
3. Click **Save**.

Recurring payment relies on automatic messages from PayPal that the shop does not receive correctly today, so leave **Activate payment with planified payment** unticked.

## If the customer does not pay

The shop asks PayPal for the money only after the customer agrees. If they close the PayPal window without paying, the order moves to **Canceled** and they find their cart again. If they leave the shop before paying, it stays **Not paid**.

You and the customer receive the order e-mail as soon as the order is placed, so before the payment. Wait for the **Paid** status before you prepare it. The box **Send order confirmation on payment success** holds the customer's e-mail until the payment, but it also removes the one that announces the order to you.

PayPal is not offered for a [0 euro order](/en/payment-delivery/free-orders/).

## Refunding

The module does not refund from the back office. Refund from your PayPal account, then record the operation in the shop, as [Refund an order's payment](/en/orders/refund-order-payment/) shows.

## The result

PayPal is offered to the customers you chose for the test, then to everyone once test mode is off.
