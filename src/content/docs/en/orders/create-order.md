---
translatedFrom: '60c3bed877bf'
title: Create an order for a customer
description: Enter from the back office the order of a customer on the phone or at the counter, with its products, addresses and payment.
sidebar:
  order: 25
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/create-order
  - thelia/thelia-skeleton:composer.json:30
  - thelia-modules/AdminOrderCreation:Hook/Back/OrderHook.php:21
  - thelia-modules/AdminOrderCreation:Controller/OrderController.php:80
  - thelia-modules/AdminOrderCreation:Model/Order.php:13
  - thelia/thelia:core/lib/Thelia/Action/Order.php:784
  - thelia-modules/AdminOrderCreation:templates/backOffice/default-twig/AdminOrderCreation/order-create-modal.html.twig:59
  - thelia-modules/AdminOrderCreation:templates/backOffice/default-twig/AdminOrderCreation/product-line.html.twig:6
  - thelia-modules/AdminOrderCreation:templates/backOffice/default-twig/admin-order-creation/hook/orders.js.html.twig:600
  - thelia-modules/AdminOrderCreation:I18n/backOffice/default/fr_FR.php:8
  - thelia-modules/Cheque:Cheque.php:86
---

A customer orders on the phone, at the counter or by e-mail. You enter the order for them, and it joins the other orders of the store with its reference.

**Before you start:** the customer must have an account with at least one address, otherwise the search does not find them. To create it, see [Create or edit a customer by hand](/en/customers/create-customer/). You also need the right to create orders. This screen comes from the **AdminOrderCreation** module, installed with the store. If it is missing, see [Manage modules](/en/settings/manage-modules/).

## Step 1: open the window

1. In the menu, click **Orders**, then **All orders**.
2. Click **Create new order**.

![Create new order button](../../../../assets/captures/en/orders/create-order/button.png)

The window that opens recalculates after each choice. Nothing is saved before the **Create order** button, at the very bottom.

## Step 2: choose the customer and the addresses

![Customer and addresses](../../../../assets/captures/en/orders/create-order/customer.png)

1. In **Customer :**, type the customer's name, reference, e-mail, company or phone, then pick them in the list.
2. At the top of the window, check the currency and the country. The country is used to compute VAT. It does not follow the delivery address, so change it if the customer has the order delivered elsewhere.
3. Under **Invoice address**, choose one of the customer's addresses, or **Other** to type one.
4. Under **Delivery address**, do the same.

## Step 3: add the products

![Product line](../../../../assets/captures/en/orders/create-order/products.png)

1. In the **Products** block, click the **+** button.
2. In the search field, type the title or the reference, then pick the product.
3. If the product has combinations (size, color), pick the right one under its name.
4. Enter the **Quantity**, a whole number.
5. If needed, correct the **Unit price with tax** you grant.

The trash button removes the line.

## Step 4: delivery, discount, payment

![Delivery, discount and total](../../../../assets/captures/en/orders/create-order/totals.png)

1. In **Delivery module :**, check the delivery method.
2. In **Payment module :**, choose how the customer pays, for example **Cheque**. None is selected beforehand, and the order is not created until you choose one.
3. Under **Shipping**, enter the **Price without tax :** or the **Price with tax :** and choose the **Tax rule :**. Shipping costs are not computed for you.
4. Under **Global reduction**, **Value :** is a discount percentage on the whole order, shipping included, for example `10`.
5. Check **Total without tax :**, **Total tax :** and **Total with tax :** under **Order Informations :**.

## Step 5: choose the status and create

1. At the top of the window, in **Status :**, keep **Not paid** if the customer has not paid yet. Choose **Paid** if they have, for example in cash at the counter.
2. Click **Create order**.
3. Click **View order**.

No payment is taken from this screen, and the store sends no order confirmation. When you choose **Paid**, the invoice gets its number, the stock is taken out, and the payment module may send its payment e-mail, as the check module does. If a product does not have enough stock, a **Paid** order is not created.

If a red message appears, the customer (**Please select a customer**), a complete address, the payment module or a product (**Please select a product**) is missing.

The order is saved in the language of the customer, and so are its documents and e-mails.

## The result

The order has its reference and appears in **All orders**. An order left **Not paid** can be [changed](/en/orders/edit-order-lines/) as long as no invoice has been issued.
