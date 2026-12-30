---
translatedFrom: 'f29c9993df2d'
title: Allow checkout without an account
description: Choose who can order without creating an account, and know how the guest follows the order.
sidebar:
  order: 115
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/guest-checkout
  - thelia/thelia:setup/insert.sql:94
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/CheckoutPaymentService.php:172
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/GuestCheckoutPolicy.php:30
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/GuestOrderAccessService.php:46
  - thelia-templates/flexy:src/Controller/GuestCheckoutController.php:194
  - thelia-templates/flexy:guest-order.html.twig:71
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:425
  - thelia-templates/email:order_confirmation.html.twig:171
  - thelia-templates/default-twig:catalog/product/edit.html.twig:180
---

Some customers give up when they are forced to choose a password. With guest checkout, they enter their details, pay, then follow the order with a link received by e-mail.

**Before you start:** the shop address, with its zip code and country, is filled in under [Store information](/en/getting-started/store-info/), otherwise the form refuses to save.

## Step 1: choose the mode

1. In the left menu, click **Configuration**.
2. In the **Your store** group, click **Store info**.
3. Go to the **Checkout** block.
4. In **Guest checkout**, choose a value.
5. Click **Save**.

![The Guest checkout list of the Checkout block](../../../../assets/captures/en/settings/guest-checkout/setting.png)

The list offers three values. By default, the shop requires an account.

- The value starting with **Disabled** requires an account.
- The value **any cart may be ordered without an account** opens guest checkout to everyone.
- The value **except for products that require an account** also opens it, but not if the cart holds one of those products.

With the third value, tick **Requires an account (no guest checkout)** on the product concerned.

A [subscription](/en/orders/follow-subscriptions/) always requires an account, whatever the mode chosen.

## What the guest sees

After the cart, the customer reaches the page **How would you like to order?**. It offers to log in, create an account or order without one.

![The identification page with the guest block](../../../../assets/captures/en/settings/guest-checkout/identify.png)

Under **I order without an account**, they enter their name, e-mail and delivery address, accept the privacy policy, then click **Continue without an account**. If the e-mail address already has an account, the shop asks them to sign in.

They then choose delivery and payment like any other customer.

## Tracking and invoice

The confirmation page says a tracking link has been sent by e-mail. The order confirmation e-mail contains this link.

![The confirmation page with the Follow my order button](../../../../assets/captures/en/settings/guest-checkout/confirmation.png)

The link opens a page with the progress of the order, the products, the amounts and the addresses. The **Download invoice** button appears there once the order is paid, being prepared or shipped.

![The tracking page of a guest order](../../../../assets/captures/en/settings/guest-checkout/tracking.png)

The link stays valid for 30 days. From the confirmation or tracking page, the customer can also create an account. Once that account is open, the link asks them to sign in.

## The result

Your customers order without a password, and they keep access to their order and invoice. In the customer list, the **Guest checkout** filter shows those who have no account (see [Find a customer](/en/customers/find-customer/)).
