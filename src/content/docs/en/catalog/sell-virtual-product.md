---
translatedFrom: 'cdde57be9c97'
title: Sell a downloadable product
description: Mark a product as virtual, attach a file to download, and see how the customer gets it after payment.
sidebar:
  order: 240
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/sell-virtual-product
  - thelia-templates/default-twig:catalog/product/edit.html.twig:170
  - thelia-templates/default-twig:catalog/product/edit.html.twig:267
  - thelia-templates/default-twig:catalog/product/edit.html.twig:269
  - thelia-templates/default-twig:catalog/product/edit.html.twig:280
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:66
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:112
  - thelia-templates/default-twig:file/_card_actions.html.twig:4
  - thelia-templates/default-twig:catalog/product/_combination_row_actions.html.twig:46
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:1167
  - thelia-templates/default-twig:catalog/product/_pse_assoc.html.twig:14
  - thelia/thelia:core/lib/Thelia/Model/Cart.php:457
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Service/DeliveryModuleEligibilityChecker.php:96
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ProductRule/CartShippingRules.php:166
  - thelia-modules/VirtualProductDelivery:VirtualProductDelivery.php:43
  - thelia-modules/VirtualProductDelivery:VirtualProductDelivery.php:62
  - thelia-templates/flexy:components/Layouts/OrderProducts/Base.html.twig:29
  - thelia-templates/flexy:src/Controller/AccountOrderController.php:332
  - thelia-templates/flexy:src/Controller/AccountOrderController.php:352
---

A downloadable product is a file the customer collects from their account after paying, for example a PDF guide, a printable template or a pattern. There is nothing to ship. This tutorial shows how to mark the product as virtual and attach its file.

**Before you start:** you need the file ready on your computer and the **Virtual Products Delivery** delivery method active, which is the case on the demo shop (see [Enable a delivery method](/en/payment-delivery/enable-delivery/)). This method needs no delivery zone and no setting.

## Step 1: mark the product as virtual

A virtual product is a product that is not shipped.

1. Open the product page: **Catalog**, **Products**, then its title. For a new product, see [Create a product](/en/catalog/create-product/).
2. On the **General** tab, right-hand column, tick **Virtual product (no physical shipping)**.
3. Click **Save**.

![Virtual product box ticked on the product page](../../../../assets/captures/en/catalog/sell-virtual-product/virtual-box.png)

The box also exists in the product creation window, so you can tick it from the start.

Leave the product weight at 0, in the **Weight (kg)** field at creation and then in the **Weight** field of each combination on the **Prices & stock** tab. If a combination has a weight, the cart that contains it is no longer treated as containing only virtual products.

## Step 2: upload the file

1. Click the **Documents** tab.
2. In **Document file**, click **Choose File** and select the file on your computer.
3. Click **Upload documents**.
4. On the document card, click the eye (tooltip **Hide**). The eye becomes crossed out (tooltip **Show**) and the card carries the **Hidden** badge.

![Documents tab, with the document hidden](../../../../assets/captures/en/catalog/sell-virtual-product/documents-tab.png)

The document must stay hidden, because only documents that are not visible can be chosen as the file to download.

## Step 3: choose the file to sell

1. Go back to the **General** tab.
2. In **Virtual document**, open the list and choose your document. **- No document -** removes the file.
3. Click **Save**.

![Virtual document list with the document chosen](../../../../assets/captures/en/catalog/sell-virtual-product/virtual-document.png)

If the list is empty, the text under the field tells you to add a document on the **Documents** tab and leave it not visible. In that case, go back to step 2.

## A product with several combinations

A combination is a variant of the product, for example a color or a size. When a product has several, the **Virtual document** list is replaced by a message, because each combination gets its own file.

![Message asking to attach a document to each combination](../../../../assets/captures/en/catalog/sell-virtual-product/per-combination-note.png)

1. Click the **Prices & stock** tab.
2. On the combination's row, click the three vertical dots.
3. Click **Associate virtual document**.
4. In the window, click the card of the document you want: the **✓ Associated** label appears on the card. Clicking the same card again removes the association.

![Combination menu with Associate virtual document](../../../../assets/captures/en/catalog/sell-virtual-product/associate-document.png)

This capture shows the menu on a demo product that is not virtual, but the entry is the same for a virtual product.

## What the customer does

- At checkout, the shop offers **Virtual Products Delivery** only if the cart contains nothing but virtual products. Shipping is then 0. A cart that mixes virtual and physical products uses the other delivery methods. A product's shipping surcharge (see [Set shipping for a single product](/en/catalog/product-shipping-options/)) never applies to a virtual product.
- Once the order is paid, the customer opens the order in their account. Under the product, the **Download my file** button appears. It appears only if the order status is **Paid**, **Processing** or **Sent**, and if a file is attached to the product.

## The result

The product is sold as a file, with no delivery to organize and no shipping cost. To find a product's file, open its page. It is in **Virtual document**, on the **General** tab, and on the **Documents** tab.
