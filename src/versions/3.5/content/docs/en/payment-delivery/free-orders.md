---
translatedFrom: '75952152fc33'
title: Understand how 0 euro orders are paid
description: Learn what happens when a promo code covers the whole order, and why the FreeOrder module must stay active.
sidebar:
  order: 30
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/free-orders
  - thelia-modules/FreeOrder:FreeOrder.php:27
  - thelia-modules/FreeOrder:FreeOrder.php:29
  - thelia-modules/FreeOrder:FreeOrder.php:32
  - thelia-modules/FreeOrder:FreeOrder.php:35
  - thelia-modules/FreeOrder:Config/module.xml:11
  - thelia-modules/FreeOrder:Config/module.xml:12
  - thelia-modules/FreeOrder:Readme.md:3
  - thelia-modules/Cheque:Cheque.php:41
  - thelia/thelia:core/lib/Thelia/Core/Template/Loop/Payment.php:69
  - thelia/thelia:core/lib/Thelia/Module/BaseModule.php:495
  - thelia/thelia:core/lib/Thelia/Module/BaseModule.php:506
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:504
  - thelia/thelia:core/lib/Thelia/Model/Cart.php:333
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Service/CouponFreeShippingEvaluator.php:41
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Service/CouponManager.php:371
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/RemoveXPercent.php:52
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/BaseFacade.php:166
  - thelia/thelia:core/lib/Thelia/Domain/Subscription/EventListener/SubscriptionPaymentOptionsListener.php:25
  - thelia-templates/flexy:checkout-confirm.html.twig:13
  - thelia-templates/flexy:checkout-confirm.html.twig:14
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:280
  - thelia-modules/WireTransfer:WireTransfer.php:86
---

A 0 euro order is an order the customer has nothing to pay for, for example when a promo code covers all the items and shipping is free. A module, that is an extension of Thelia, handles it: **FreeOrder**. This page explains what it does and what you need to check.

**Before you start:** there is nothing to set up. You only need to know where to find the module (see [Enable a payment method](/en/payment-delivery/enable-payment/)).

## When an order falls to 0 euro

The amount to pay is the order total after discounts, shipping and taxes included. With a promo code, it falls to 0 when both conditions are met:

- the code removes at least the price of all the items;
- delivery costs nothing.

Delivery is free if the promo code offers shipping (the **Provides free shipping** box, see [Create a promo code](/en/marketing/create-coupon/)) for the country and delivery method the customer chose. It is also free if the delivery method's rate is 0 for this order.

For the promo code type **Remove X percent to total cart**, the percentage applies to the price of the items, taxes included, but not to shipping. At 100%, the items are free, but the customer still pays for shipping, unless the promo code also offers shipping.

## What the customer sees at payment

Each payment method decides for itself whether it is offered, depending on the amount. The store only shows those that answer yes.

- **Cheque** answers yes only if the total is above 0.
- **WireTransfer**, the [bank transfer](/en/payment-delivery/bank-transfer/), answers yes only if the total is above 0 and your bank details are entered.
- **FreeOrder** answers yes only if the total is exactly 0.

In the demo store, the customer of a 0 euro order is therefore offered **FreeOrder** alone, titled "There's nothing to pay for this order". No payment screen appears and the order goes straight on to the confirmation page.

## What FreeOrder does with the order

As soon as the order is placed, FreeOrder sets it to **Paid**. You have nothing to collect or confirm, because the order reaches your list already paid. For what comes next, see [Move an order forward (change its status)](/en/orders/process-order/). On the confirmation page of the Flexy theme, the customer reads "Your payment has been confirmed" for a paid order.

## Step 1: check that FreeOrder is active

1. In the left menu, click **Modules**, then **Modules**.
2. Above the list, click **Payment**.
3. On the **FreeOrder** row, check that the switch is green.

![The FreeOrder row in the list of payment methods](../../../../assets/captures/en/payment-delivery/free-orders/free-order-module.png)

The row has no gear icon, because the module has no settings. That is why this page has no other step.

In the demo store, if FreeOrder is switched off, no payment method is offered for a 0 euro order, since **Cheque** refuses it. The customer therefore cannot complete it. Keep it active as long as you hand out promo codes that can cover everything. To activate it, follow [Enable a payment method](/en/payment-delivery/enable-payment/).

## Subscriptions

A cart that contains a subscription cannot be paid with FreeOrder, even at 0 euro, because the store needs a payment method that can collect the later instalments (see [Follow and manage subscriptions](/en/orders/follow-subscriptions/)).

## The result

When FreeOrder is active, an order covered by a promo code is completed without payment and reaches you with the **Paid** status.
