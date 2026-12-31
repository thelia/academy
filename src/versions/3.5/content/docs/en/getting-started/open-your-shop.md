---
translatedFrom: '21d7fc053507'
title: Open your shop
description: The list to follow before the first sale, from your store information to the test order and going live.
sidebar:
  order: 2
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:getting-started/open-your-shop
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:362
  - thelia/thelia:setup/insert.sql:34
  - thelia/thelia:setup/insert.sql:1098
  - thelia/thelia:core/lib/Thelia/Domain/Invoice/EventListener/AllocateInvoiceRefListener.php:52
  - thelia/thelia:bin/install:333
  - thelia/thelia-skeleton:composer.json
  - thelia/thelia:core/lib/Thelia/Scheduler/TheliaSchedule.php
---

A new shop is installed with no products and no texts. Here is, in order, what to set up before a real order comes in, with the tutorial that explains each point.

**Before you start:** you need an administration account. To find your way around the menus, see [Discover the back office](/en/getting-started/back-office-tour/).

## Step 1: present your shop

1. Enter the name, address, e-mails and logo with [Fill in your store information](/en/getting-started/store-info/).
2. Check that the `url_site` parameter holds the full address of the shop, with [Edit a configuration parameter](/en/settings/system-variables/). The installation does not always fill it, and the links in the e-mails sent by scheduled tasks need it.
3. Set up VAT with [Set up VAT](/en/settings/tax-rules/) and, if you sell to other European Union countries, [Choose your VAT regime](/en/settings/vat-regime-oss/).
4. Write your terms of sale and legal notice with [Write a content](/en/content/create-content/).
5. Have customers accept the terms at payment with [Show the terms and conditions at payment](/en/settings/checkout-consents/).

![Folders that hold the contents of the shop](../../../../assets/captures/en/getting-started/open-your-shop/contents.png)

The screenshot shows the folders of the demo store. In a new shop the list is empty, so [create a folder first](/en/content/create-folder/) to hold your texts.

## Step 2: put a first product on sale

1. [Create a category](/en/catalog/create-category/) to hold the product.
2. [Create the product](/en/catalog/create-product/) with its price and stock quantity.
3. Check that it is [online](/en/catalog/publish-product/).

## Step 3: deliver

1. Check that the countries you deliver to are in a shipping zone. The installation creates several, including **France**, and you can [create your own](/en/payment-delivery/create-shipping-zone/).
2. [Enable a delivery method and attach the zone to it](/en/payment-delivery/enable-delivery/).
3. [Set your delivery rates](/en/payment-delivery/custom-delivery-rates/).

Without a delivery method attached to the customer's country, the customer cannot order a product that has to be shipped.

## Step 4: get paid

1. [Enable a payment method](/en/payment-delivery/enable-payment/).
2. Set it up, for example [cheque payment](/en/payment-delivery/cheque-payment/).

## Step 5: e-mails and scheduled tasks

1. A new installation sends no e-mail until sending is configured. Ask your host to do it, then [check that the store sends e-mails](/en/settings/mailing-test/).
2. Read over the [text of the e-mails sent to customers](/en/settings/email-templates/).
3. Ask your host to turn on the [scheduled tasks](/en/settings/scheduled-tasks/).

## Step 6: place a test order

1. On the shop, add your product to the cart and go all the way to payment, as a customer would.
2. In the back office, find the order with [Track your orders](/en/orders/list-orders/).
3. Open it and check the products, shipping cost and VAT with [Read an order's details](/en/orders/read-order/).
4. Check that the expected e-mail arrived.
5. Set the order to the **Canceled** status.

Use a payment settled later for this test, such as a check, and do not set the order to **Paid**, because it would take an invoice number.

## Step 7: go live

1. Ask your host to put the shop online on your domain name, with `https` and in production mode.
2. [Turn on two-step verification](/en/getting-started/two-factor/) for each administration account.

## The result

The shop is open, with a product that can be bought, delivered and paid for.
