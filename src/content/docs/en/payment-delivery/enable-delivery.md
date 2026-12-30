---
translatedFrom: '9f77c89dfcda'
title: Enable a delivery method and attach zones to it
description: Enable a delivery method, then tell it which zones it delivers to, so your customers can choose it.
sidebar:
  order: 50
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/enable-delivery
  - thelia-templates/default-twig:module/list.html.twig:110
  - thelia-templates/default-twig:module/list.html.twig:191
  - thelia-templates/default-twig:src/Service/Module/ModuleListPresenter.php:94
  - thelia-templates/default-twig:configuration/index.html.twig:62
  - thelia-templates/default-twig:configuration/shipping-zone/list.html.twig:22
  - thelia-templates/default-twig:configuration/shipping-zone/list.html.twig:35
  - thelia-templates/default-twig:configuration/shipping-zone/edit.html.twig:32
  - thelia-templates/default-twig:configuration/shipping-zone/edit.html.twig:50
  - thelia-templates/default-twig:src/Controller/Configuration/ShippingZoneController.php:65
  - thelia-templates/default-twig:src/Controller/Configuration/ShippingZoneController.php:100
  - thelia-templates/default-twig:src/Controller/Configuration/ShippingZoneController.php:166
  - thelia-templates/default-twig:src/Controller/Configuration/ShippingZoneController.php:296
  - thelia-templates/default-twig:configuration/shipping-zone/edit.html.twig:119
  - thelia-templates/default-twig:configuration/area/edit.html.twig:29
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1867
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Service/DeliveryModuleEligibilityChecker.php:86
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Service/DeliveryModuleEligibilityChecker.php:95
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ShippingFacade.php:420
  - thelia/thelia:core/lib/Thelia/Domain/Cart/Service/CartGuard.php:168
  - thelia-modules/VirtualProductDelivery:VirtualProductDelivery.php:70
  - thelia/thelia-skeleton:composer.json
---

A delivery method is the way the customer receives their order, for example home delivery. To appear at checkout, it must be enabled and attached to the zones it delivers to.

**Before you start:** you need at least one shipping zone, that is, a group of countries such as "France". The demo store already has some. To create your own, follow [Create a shipping zone](/en/payment-delivery/create-shipping-zone/).

## Step 1: check that the delivery method is enabled

A delivery method is a module, a small program added to the store. The demo store has two: **CustomDelivery** (delivery at rates you set) and **VirtualProductDelivery** (downloadable products, no configuration). A standard installation also brings **LocalPickup**, in-store pickup, detailed in [Offer local pickup](/en/payment-delivery/local-pickup/).

1. In the left menu, click **Modules**, then **Modules**.
2. Above the list, click **Delivery**.
3. Look at the switch on the right of the module's row. If it is green, the module is enabled.

![Delivery modules in the list of modules](../../../../assets/captures/en/payment-delivery/enable-delivery/modules.png)

If the switch is gray, click it to enable the module. A disabled module is not in the list at first, because the **Active** filter is selected by default. Click **All**, on the right, to see it.

A disabled module is never offered to the customer, because the store only looks for delivery methods among enabled modules.

Some customers may only see some of the delivery methods, because of their [trade terms](/en/customers/set-up-pay-on-account/).

## Step 2: open the shipping configuration

1. In the left menu, click **Configuration**.
2. In the **Shipping** group, click the **Delivery modes per zone** card.

![The Shipping configuration card on the Configuration page](../../../../assets/captures/en/payment-delivery/enable-delivery/hub.png)

Do not confuse it with the neighboring **Shipping zones** card, which is used to create zones and choose their countries.

The **Delivery modes per zone** screen lists each delivery method and, next to it, the zones it delivers to.

![List of delivery methods and their zones](../../../../assets/captures/en/payment-delivery/enable-delivery/zones-list.png)

A method with no zone shows "There are no shipping zones attached to this module." In the screenshot, a **Warning** banner appears above the table and lists the zone **Suisse**, created for this example and not attached to any delivery method. It is explained in step 4.

## Step 3: attach a zone to the delivery method

1. On the delivery method's row, click the pencil icon.
2. In **Available shipping zones**, choose a zone, for example **France**.
3. Click **Add**.

![Add a zone to a delivery method](../../../../assets/captures/en/payment-delivery/enable-delivery/attach.png)

The zone moves to the table on the right. Repeat for each zone, for example **Europe**. Once all zones are attached, the screen shows "This delivery module handles all shipping zones." instead.

To remove a zone, click the trash icon on its row, then confirm with **Delete**.

The screenshot shows **VirtualProductDelivery**, the only demo module without a zone. On your store, attach the **CustomDelivery** zones the same way. That module then needs its rates: see [Set your delivery rates by price or weight](/en/payment-delivery/custom-delivery-rates/).

## Step 4: understand the warning about unattached zones

The banner appears when at least one zone is attached to no delivery method. It reads "**Warning**, some of your shipping zones are not attached to any delivery module:", followed by the list of the zones concerned.

![Warning banner listing the zone Suisse](../../../../assets/captures/en/payment-delivery/enable-delivery/warning.png)

The **Suisse** zone in the screenshot has no country, but the banner lists it anyway, because it only looks at the attachment to delivery methods.

For a customer whose country belongs only to those zones, no delivery method is offered for physical products, because the store offers a method only if the zone of the delivery country is attached to it. To fix it, attach the zone to a delivery method as in step 3. The zone name in the banner opens the screen of its countries, not the attachment screen.

The banner does not tell you whether the module is enabled, and a zone attached to a disabled module does not trigger it. Check step 1 as well.

The **VirtualProductDelivery** module does not need a zone, because the store does not check zones for a cart that contains only downloadable products.

## The result

The delivery method is enabled and each zone you deliver to is attached to it. The **Delivery modes per zone** table shows its zones and the **Warning** banner no longer lists those zones. Customers in the countries concerned can then choose it at checkout.
