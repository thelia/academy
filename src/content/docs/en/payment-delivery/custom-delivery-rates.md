---
translatedFrom: 'e8b30091d6fa'
title: Set your delivery rates by price or weight
description: Set the shipping costs of the CustomDelivery method with slices of cart price or weight, zone by zone.
sidebar:
  order: 60
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/custom-delivery-rates
  - thelia-templates/default-twig:module/configure.html.twig:17
  - thelia-templates/default-twig:src/Service/Module/ModuleListPresenter.php:178
  - thelia-modules/CustomDelivery:templates/backOffice/default-twig/CustomDelivery/module-configuration.html.twig:10
  - thelia-modules/CustomDelivery:templates/backOffice/default-twig/CustomDelivery/module-configuration.html.twig:84
  - thelia-modules/CustomDelivery:templates/backOffice/default-twig/CustomDelivery/module-configuration.html.twig:88
  - thelia-modules/CustomDelivery:templates/backOffice/default-twig/CustomDelivery/module-configuration.html.twig:141
  - thelia-modules/CustomDelivery:templates/backOffice/default-twig/CustomDelivery/module-configuration.html.twig:173
  - thelia-modules/CustomDelivery:Hook/HookManager.php:77
  - thelia-modules/CustomDelivery:Form/ConfigurationForm.php:111
  - thelia-modules/CustomDelivery:templates/backOffice/default-twig/CustomDelivery/module-config-js.html.twig:110
  - thelia-modules/CustomDelivery:Controller/BackController.php:86
  - thelia-modules/CustomDelivery:Controller/BackController.php:99
  - thelia-modules/CustomDelivery:Controller/BackController.php:111
  - thelia-modules/CustomDelivery:Service/DecimalInput.php:26
  - thelia-modules/CustomDelivery:CustomDelivery.php:236
  - thelia-modules/CustomDelivery:Controller/BackController.php:199
  - thelia-modules/CustomDelivery:CustomDelivery.php:324
  - thelia-modules/CustomDelivery:CustomDelivery.php:394
  - thelia-modules/CustomDelivery:CustomDelivery.php:432
  - thelia-modules/CustomDelivery:CustomDelivery.php:437
  - thelia-modules/CustomDelivery:CustomDelivery.php:448
  - thelia-modules/CustomDelivery:CustomDelivery.php:462
  - thelia-modules/CustomDelivery:I18n/backOffice/default/fr_FR.php:15
  - thelia/thelia:core/lib/Thelia/Model/Cart.php:424
  - thelia/thelia:core/lib/Thelia/Model/Cart.php:365
  - thelia-templates/default-twig:catalog/product/_create_modal.html.twig:67
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:261
  - thelia-templates/default-twig:catalog/product/edit.html.twig:217
---

With the **CustomDelivery** delivery method, you set the delivery price yourself. It depends on the cart total or its weight, and can differ from one zone to another. For example: €5.90 up to 2 kg, €9.90 up to 5 kg.

**Before you start:** the **CustomDelivery** module must be enabled and attached to your shipping zones (see [Enable a delivery method and attach zones to it](/en/payment-delivery/enable-delivery/)). With no zone attached, the screen shows no table of slices.

## Step 1: open the module configuration

1. In the left menu, click **Modules**, then **Modules**.
2. Above the list, click **Delivery**.
3. On the **CustomDelivery** row, click the gear icon (**Configure this module**).

![The CustomDelivery module row](../../../../assets/captures/en/payment-delivery/custom-delivery-rates/modules.png)

The **Configure: CustomDelivery - Custom Delivery** screen has two blocks: **Configuration** at the top, **Slices.** below.

## Step 2: choose how the rate is calculated

![CustomDelivery module settings](../../../../assets/captures/en/payment-delivery/custom-delivery-rates/configure.png)

1. In **Method**, choose what makes the price vary:
   - **Price**: the cart total;
   - **Weight**: the weight of the products;
   - **Price and weight**: both at once (the default).
2. In **Tax rule**, choose the VAT rule applied to shipping costs. Rules are created in [Set up VAT](/en/settings/tax-rules/).
   - **Default delivery tax rule** is the default: the module then follows the rule chosen in [Choose the VAT applied to postage](/en/payment-delivery/postage-tax/).
   - **No taxes** charges delivery without VAT, even if the store has a rule for postage.
3. Click **Save**, below the block.

The **Tracking URL** field and the checkbox about the shipping e-mail do not affect rates, so leave them as they are.

After saving, the table of slices adapts: the **Weight up to ... kg** column disappears with the **Price** method, and the **Untaxed price up to ... €** column with the **Weight** method.

## Step 3: add slices

Each zone attached to the module has its own table, with its name under the table, for example **Area : France**. A slice says: "up to this limit, the delivery price is this amount".

1. In the zone's table, find the empty row at the bottom.
2. In **Untaxed price up to ... €**, enter the maximum cart total excluding tax, for example `50`.
3. In **Weight up to ... kg**, enter the maximum weight, for example `2`.
4. In **Price (€)**, enter the delivery price excluding tax, for example `5.90`.
5. Click the **+** button at the end of the row.

![A new slice, filled in before adding it](../../../../assets/captures/en/payment-delivery/custom-delivery-rates/slices.png)

The slice is added above the empty row, which empties for the next one. Only the columns of your method are shown. With **Weight**, fill in only the weight and the price.

To change a slice, edit its fields then click the floppy disk icon. To delete it, click the trash icon. The slice disappears at once, with no confirmation.

- Decimals can be written with a comma or a period: `5,90` and `5.90` give the same price. A saved value is displayed with a period (`5.9`).
- Before version 4.2.1 of the module, the period was ignored and `5.90` became 590. If your store has run an older version, check your slices, because the update does not correct the values already saved.
- A limit must be greater than 0. Otherwise a **Message** window appears, for example "The weight max value is not valid".
- A price of `0` is accepted and makes delivery free for that slice.

## Step 4: understand which slice applies

When the customer chooses their delivery, the store compares their cart with the slices of the zone for their country.

- It picks the smallest slice whose limits are **strictly** greater than the cart. With a slice "up to €50", a cart of €50.00 falls into the next slice.
- The cart total is the total of the products excluding tax, after discounts. The weight is the weight of the products multiplied by their quantities.
- A product's weight is entered when you create it, in **Weight (kg)** (see [Create a product](/en/catalog/create-product/)), or later in the **Prices & stock** tab of its page, in the **Stock and weight** column, **Weight** field (see [Set the price, VAT and stock of a product](/en/catalog/set-price-stock/)). A product with no weight counts as 0 kg.
- With **Price and weight**, the slice must fit both the price and the weight.
- If no slice fits, **CustomDelivery is not offered** to that customer, because there is no default rate. If your slices stop at 5 kg, a cart of 8 kg does not get this delivery method.
- A zone with no slice does not get this method either.
- A product page can offer its delivery or add a surcharge to the price of the slice. See [the delivery settings of a product](/en/catalog/product-shipping-options/).

In the demo store, each zone has a single, very wide slice (up to 1000000 € and 1000000 kg) at €9.90, so delivery costs €9.90 whatever the cart.

## The result

Each zone shows its slices, from the smallest to the largest. At checkout, a customer whose cart fits a slice sees the **Custom Delivery** method with its price.
