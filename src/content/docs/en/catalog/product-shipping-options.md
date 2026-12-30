---
translatedFrom: '4378a23738a4'
title: Set shipping for a single product
description: Make a product's shipping free, add a surcharge for a bulky item, or forbid a carrier for a product.
sidebar:
  order: 220
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/product-shipping-options
  - thelia-templates/default-twig:catalog/product/edit.html.twig:111
  - thelia-templates/default-twig:catalog/product/edit.html.twig:209
  - thelia-templates/default-twig:catalog/product/edit.html.twig:301
  - thelia-templates/default-twig:catalog/product/edit.html.twig:333
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:147
  - thelia-templates/default-twig:assets/controllers/bo-free-shipping_controller.js:15
  - thelia-templates/default-twig:src/Service/Catalog/ProductShippingContext.php:89
  - thelia-templates/default-twig:src/Service/Catalog/ProductShippingContext.php:96
  - thelia-templates/default-twig:src/Service/Catalog/ProductShippingContext.php:97
  - thelia-templates/default-twig:src/Controller/Catalog/ProductShippingController.php:53
  - thelia-templates/default-twig:src/Controller/Catalog/ProductShippingController.php:101
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ProductRule/CartShippingRules.php:163
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ProductRule/CartShippingRules.php:166
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ProductRule/CartShippingRules.php:174
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ProductRule/CartShippingRules.php:183
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ProductRule/CartShippingRuleSet.php:63
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ProductRule/CartShippingRuleSet.php:71
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ProductRule/ProductShippingRuleQuoter.php:80
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ProductRule/ProductShippingRuleQuoter.php:209
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Service/DeliveryModuleEligibilityChecker.php:44
---

By default, the shipping cost of an order depends on the delivery method the customer picks. For a single product, you can decide otherwise, for example ship it for free, add a surcharge for a bulky item, or forbid a carrier.

**Before you start:** you need an existing product (see [Create a product](/en/catalog/create-product/)) and at least one active delivery method (see [Enable a delivery method](/en/payment-delivery/enable-delivery/)).

Shipping cost is the amount the customer pays to have the order sent. A carrier is the delivery method the customer picks at checkout, for example **Custom Delivery** on the demo shop.

## Step 1: open the product page

1. In the left menu, click **Catalog**, then **Products**.
2. Click the product title.
3. Stay on the **General** tab.

The shipping settings are in the right-hand column, in the **Shipping** block. The excluded carriers are lower down, below the form.

![Right-hand column of the product page, with the Shipping block highlighted](../../../../assets/captures/en/catalog/product-shipping-options/shipping-card.png)

## Step 2: offer free shipping on a product

1. In the **Shipping** block, tick **Free shipping for this product**.
2. Click **Save**.

![Free shipping for this product ticked](../../../../assets/captures/en/catalog/product-shipping-options/free-shipping.png)

The surcharge fields disappear as soon as the box is ticked, since a product shipped for free has no surcharge. The amount you entered earlier is kept, but it is not applied.

Here is what this changes for the customer:

- If the order contains only free-shipping products, the shipping cost is 0.
- If it also contains other products, the carrier calculates the price on those other products only.
- On a virtual product, that is, a file to download, this box has no effect, and neither does the surcharge.

## Step 3: add a shipping surcharge

The surcharge is added to the shipping cost of the order. It suits heavy or fragile products. When the **Trade terms** of a customer give them free delivery from a given amount, the surcharge is waived too.

1. Check that **Free shipping for this product** is not ticked.
2. In **Shipping surcharge (excluding taxes)**, enter the amount, for example `12`. Excluding taxes means without VAT. The amount is in the shop's default currency, shown to the right of the field. Leave `0` for no surcharge.
3. In **Surcharge applies**, choose **Per cart line** or **Per unit**.
4. Click **Save**.

![A surcharge of 12 euros applied per unit](../../../../assets/captures/en/catalog/product-shipping-options/surcharge.png)

The difference between the two choices shows with the quantity. With a surcharge of 12:

- **Per unit**: a customer who orders 3 benches pays a surcharge of 36.
- **Per cart line**: the customer pays 12, whatever the quantity. A cart line is one product with its combination, that is, its variant, for example a color. The number of items does not change it.

## Step 4: forbid a carrier for this product

An excluded carrier is not offered for an order that contains the product, even if the other products in the cart can use it.

1. Below the form on the product page, find the **Excluded carriers** block.
2. In **Carrier**, open the **Select a carrier...** list and choose a delivery method.
3. Click **Exclude**.

![Excluded carriers block with a carrier in the list](../../../../assets/captures/en/catalog/product-shipping-options/excluded-carriers.png)

This block saves by itself, so there is no **Save** button. The page reloads after you add a carrier. Save your other changes first.

To allow a carrier again, click the bin icon on its row (**Allow again**), then **Confirm**.

If you exclude every active carrier that has a delivery zone, that is, a group of countries it serves, this message appears at the top of the product page. For a virtual product, it appears only if you exclude every active carrier:

![Warning shown when no carrier can ship the product any more](../../../../assets/captures/en/catalog/product-shipping-options/no-carrier-warning.png)

In that case, no customer can complete an order that contains this product. Allow a carrier again.

## The result

The settings are saved on the product page. They apply to every order that contains this product: shipping is free, increased by the surcharge, or limited to the carriers you left allowed.
