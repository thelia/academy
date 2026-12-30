---
translatedFrom: 'cc50d8b9a032'
title: Offer local pickup
description: Activate pickup, link it to your shipping zones, set its price and the texts the customer reads.
sidebar:
  order: 55
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/local-pickup
  - thelia-modules/LocalPickup:LocalPickup.php:102
  - thelia-modules/LocalPickup:LocalPickup.php:159
  - thelia-modules/LocalPickup:EventListeners/APIListener.php:73
  - thelia/thelia:core/lib/Thelia/Domain/Order/EventListener/SendShippingEmailListener.php
  - thelia-modules/LocalPickup:Controller/ConfigurationController.php
  - thelia-modules/LocalPickup:Hook/HookManager.php
  - thelia-modules/LocalPickup:EventListeners/NotificationListener.php:89
  - thelia-modules/LocalPickup:EventListeners/UpdateDeliveryAddress.php:59
  - thelia-modules/LocalPickup:templates/backOffice/default-twig/LocalPickup/module_configuration.html.twig
  - thelia-templates/flexy:components/Organisms/Delivery/Base.html.twig
---

Local pickup lets the customer collect the order at your shop or workshop, without paying a carrier. A craftsman who opens on Saturdays can, for example, offer it for free.

**Before you start:** the shop address is filled in under [Store information](/en/getting-started/store-info/) and your [shipping zones](/en/payment-delivery/create-shipping-zone/) exist.

## Step 1: activate the module

1. In the left menu, click **Modules**, then **Modules**.
2. Above the list, click **Delivery**.
3. On the right, click **All**, because the list first shows only the active modules.
4. On the **LocalPickup** row, turn the module on if it is off, then click its gear.

![The gear of the LocalPickup row](../../../../assets/captures/en/payment-delivery/local-pickup/module-gear.png)

## Step 2: set the price and the texts

1. Enter the price excluding tax in **Price without taxes**, or `0` for free pickup.
2. In the first text box, give the place and opening hours the customer will read when choosing this method.
3. In the second one, write the text of the e-mail saying the order is ready.
4. Click **Save changes**.

![The price and the two pickup texts](../../../../assets/captures/en/payment-delivery/local-pickup/config.png)

If you chose a [VAT for postage](/en/payment-delivery/postage-tax/), it is added to this price in the order total. The delivery choice still shows the price excluding tax.

The texts are saved in the language of the back office. For French, [switch the back office to French](/en/getting-started/switch-language/), enter the text, then save. The text boxes may then show another language again, so check the result in your shop.

## Step 3: link the zones

On activation, the module is linked to the zones that contain the shop country. Check the list.

1. Open **Configuration**, then the **Delivery modes per zone** card of the **Shipping** group.
2. On the **LocalPickup** row, check the zones shown.
3. If needed, click the pencil of the row to add or remove zones.

![The zones linked to local pickup](../../../../assets/captures/en/payment-delivery/local-pickup/zones.png)

The details of this setting are in [Enable a delivery method](/en/payment-delivery/enable-delivery/).

## What the customer sees

At the delivery step, the customer sees **Local Pickup** with your text, the price or **Free**, then the shop address.

![Local pickup among the delivery methods](../../../../assets/captures/en/payment-delivery/local-pickup/delivery-step.png)

Once the order is placed, its delivery address becomes the shop address, if the shop street and city are filled in.

## Telling the customer

When the order is ready, set it to **Sent**, as [Process an order](/en/orders/process-order/) explains. The customer then receives an e-mail titled "Order to pick up in store", with your text.

They also receive the shop's shipping e-mail, which announces a parcel. The box **Send the customer an email when their order is shipped**, in [Store information](/en/getting-started/store-info/), stops this second e-mail for every delivery method.

The box **Send an sms to the customer when the command status is sent** adds a text message, but a sending service must be configured first, with the help of whoever manages your site.

## The result

Your customers can choose pickup, and they know where and when to come.
