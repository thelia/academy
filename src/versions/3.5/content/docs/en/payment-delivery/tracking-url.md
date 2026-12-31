---
translatedFrom: '95455bdd3d63'
title: Set up the parcel tracking link
description: Enter the address of your carrier's tracking page so your customers can follow their parcel in one click.
sidebar:
  order: 70
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/tracking-url
  - thelia-templates/default-twig:configuration/index.html.twig:62
  - thelia-templates/default-twig:configuration/shipping-zone/edit.html.twig:54
  - thelia-templates/default-twig:configuration/shipping-zone/edit.html.twig:56
  - thelia-templates/default-twig:configuration/shipping-zone/edit.html.twig:59
  - thelia-templates/default-twig:configuration/shipping-zone/edit.html.twig:65
  - thelia-templates/default-twig:configuration/shipping-zone/edit.html.twig:67
  - thelia-templates/default-twig:src/Controller/Configuration/ShippingZoneController.php:135
  - thelia-templates/default-twig:src/Controller/Configuration/ShippingZoneController.php:157
  - thelia-templates/default-twig:src/Controller/Configuration/ShippingZoneController.php:159
  - thelia-templates/default-twig:src/Service/Configuration/DeliveryModuleTrackingUrl.php:64
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2588
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2590
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2591
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2592
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2593
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderTrackingUrlResolver.php:58
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderTrackingUrlResolver.php:121
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderTrackingUrlResolver.php:134
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderTrackingUrlResolver.php:143
  - thelia/thelia:core/lib/Thelia/Domain/Order/EventListener/SendShippingEmailListener.php:87
  - thelia-modules/CustomDelivery:Form/ConfigurationForm.php:85
  - thelia-modules/CustomDelivery:Form/ConfigurationForm.php:93
  - thelia-modules/CustomDelivery:Controller/BackController.php:214
  - thelia-modules/CustomDelivery:CHANGELOG.md:13
  - thelia-modules/CustomDelivery:CHANGELOG.md:16
  - thelia-templates/flexy:account-order.html.twig:56
  - thelia-templates/flexy:account-order.html.twig:59
  - thelia-templates/flexy:components/Organisms/DeliveryTracking/Base.html.twig:14
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:197
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:198
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:203
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderTrackingUrlResolver.php:105
  - thelia-templates/default-twig:order/_shipments_tab.html.twig:58
---

The tracking link lets your customer open your carrier's page for their parcel, without retyping the number. For Thelia to build this link, you give it once the address of the carrier's tracking page, with a marker in place of the number.

**Before you start:** you need an enabled delivery method (see [Enable a delivery method and attach zones to it](/en/payment-delivery/enable-delivery/)) and the address of your carrier's tracking page. The tracking number of each parcel is entered at shipping: see [Ship an order and enter the tracking number](/en/orders/ship-order/).

## How the tracking address works

The address you save is a template. In place of the parcel number, you write `%ID%`. Thelia replaces `%ID%` with the number entered on the order.

For example, with the template `https://tracking.example.com/?n=%ID%` and the number `6A12345678901`, the customer's link is `https://tracking.example.com/?n=6A12345678901`.

To find this template on your carrier's website, open the tracking page for a parcel, look at the address in the browser bar, and replace the parcel number with `%ID%`.

## Step 1: open the delivery modes per zone

1. In the left menu, click **Configuration**.
2. In the **Shipping** group, click the **Delivery modes per zone** card (the card is shown in [Enable a delivery method and attach zones to it](/en/payment-delivery/enable-delivery/)).
3. On the row of your delivery method, for example **CustomDelivery - Custom Delivery**, click the pencil icon, **Actions** column.

![The pencil on the CustomDelivery row on the Delivery modes per zone page](../../../../assets/captures/en/payment-delivery/tracking-url/carriers-list.png)

## Step 2: enter the tracking address

The page opens on **Shipping configuration of delivery module** followed by the module name. On the left, the **Parcel tracking** block holds the field to fill in.

1. In **Tracking address**, enter your template, for example `https://suivi.exemple.fr/?n=%ID%`.
2. Click **Save**.

![The Parcel tracking block with an address entered](../../../../assets/captures/en/payment-delivery/tracking-url/tracking-card.png)

Under the field, Thelia reminds you: "%ID% is replaced by the tracking number of the order. Leave empty when the carrier has no tracking page."

The address is accepted when it starts with `http://` or `https://` and contains `%ID%` after the domain name. The domain name is the name of the site, for example `suivi.exemple.fr`.

Otherwise nothing is saved and an error message repeats this rule: "The tracking address must start with http:// or https:// and contain %ID% after the domain name. %ID% is replaced by the tracking number." When the address is correct, the page shows "The tracking address has been saved."

To remove the link, empty the field and save.

Some delivery modules build their own link. Their page then shows "This module builds the tracking link of its parcels itself." in place of the field, and you have nothing to enter.

## Another place: the CustomDelivery module page

The **CustomDelivery** module has the same setting on its own configuration page, named **Tracking URL**. Both fields change the same address, so the one saved in one place also appears in the other.

1. In the left menu, click **Modules**, then **Modules**.
2. Above the list, click **Delivery**.
3. On the **CustomDelivery** row, click the gear icon.
4. In **Tracking URL**, enter your template.
5. Click **Save**.

![The Tracking URL field on the CustomDelivery module page](../../../../assets/captures/en/payment-delivery/tracking-url/module-page.png)

This page also saves the calculation method, the tax rule and the box for the shipping e-mail. See [Set your delivery rates by price or weight](/en/payment-delivery/custom-delivery-rates/).

## Where the customer finds the link

The link is built from the order's tracking number. Without a tracking number, or without an address saved for this delivery method, there is no link.

- In the shipping e-mail, sent when the order moves to **Sent**. If the order leaves in several parcels, the e-mail gives the number and the link of each one.
- In the customer's account, on their order, in the **Delivery tracking** block: the number appears next to **Tracking number** and the **Track my package** button opens the carrier's page. These labels are those of the Flexy theme.
- In the back office, on the order's **Shipments** tab: the parcel number is clickable.

## The result

Every parcel shipped with a tracking number on this delivery method gives a link to your carrier's page, for your customer and for you.
