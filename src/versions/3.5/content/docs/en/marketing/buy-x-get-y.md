---
translatedFrom: '1e3545b8d155'
title: Give products away (buy X, get Y)
description: Create a coupon that gives away items, in full or with a discount, when the cart contains a certain number of them, for example 3 chairs bought and 1 free.
sidebar:
  order: 30
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:marketing/buy-x-get-y
  - thelia-templates/default-twig:coupon/type-fragments/buy-x-get-y.html.twig:30
  - thelia-templates/default-twig:coupon/type-fragments/buy-x-get-y.html.twig:96
  - thelia-templates/default-twig:coupon/type-fragments/buy-x-get-y.html.twig:132
  - thelia-templates/default-twig:coupon/type-fragments/buy-x-get-y.html.twig:179
  - thelia-templates/default-twig:src/Service/Coupon/CouponInputsRenderer.php:352
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/BuyXGetY.php:155
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/BuyXGetY.php:185
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/BuyXGetY.php:192
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/BuyXGetY.php:246
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/BuyXGetY.php:250
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/BuyXGetY.php:408
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/BuyXGetY.php:462
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/BuyXGetY.php:608
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/BuyXGetY.php:611
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Service/OfferedCartLineService.php:54
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:993
---

This type of coupon gives away items when the customer puts a certain number of them in their cart, for example "for 3 chairs bought, 1 chair free". It is used to sell more units of the same product or to make customers discover another product.

**Before you start:** you know how to create a coupon, with its code, title, dates and usage limits, as in [Create a coupon](/en/marketing/create-coupon/). This page covers only what changes with this type.

## Step 1: choose the "Buy X, get Y offered" type

1. In the menu on the left, click **Prices and promotions**, then **Coupons**.
2. Click **Create a new coupon**.
3. In **Coupon type**, choose **Buy X, get Y offered**.

The grey text under the list summarizes the type, and three blocks appear under **COUPON PARAMETERS**.

![The Buy X, get Y offered type chosen](../../../../assets/captures/en/marketing/buy-x-get-y/type.png)

4. Fill in **Coupon code** and **Title** as for a standard coupon, for example `CHAISES3POUR2` and `Beech chairs: buy 3, get 1 free`.

## Step 2: say what triggers the offer

The first block, **TRIGGERING LOT**, describes what the customer must buy. A lot is the group of items that triggers the offer. If the offer asks for three chairs, three chairs make a lot.

1. In **What triggers the offer**, choose what counts to form the lot:
   - **One product**: a single product, chosen in **Triggering product**.
   - **One or more categories**: all the products of the categories chosen in the list that appears. Hold the Ctrl key to choose several.
   - **A selection of products**: the products chosen in the list that appears (hold the Ctrl key to choose several).
   - **The whole cart**: any item.
2. In **Quantity needed to trigger the offer**, type the number of items in the lot, for example `3`.

The product and category names in the lists are displayed in the language of your administration.

The offer repeats for each complete lot. With a "3 bought, 1 free" rule, a cart of 6 chairs gives 2 free chairs. With **The whole cart**, the offer applies only once, and the quantity becomes the minimum number of items.

Items already given away by a promotion do not count in the lot. Products on promotion count only if **Valid on special offers** is checked.

## Step 3: say what is offered

The second block, **WHAT IS OFFERED**, offers three choices.

1. Choose what is offered:
   - **Items of the triggering products**: items taken from the lot itself (3 chairs bought, 1 of those chairs free).
   - **The cheapest items of the lot**: same principle, on a lot of several different products.
   - **Another product**: a different product is added to the cart, for example a second item from the catalog for 2 chairs bought.
2. In **Offered quantity per lot**, type how many items are offered for each lot, for example `1`.

![Form filled in: 3 chairs trigger 1 free chair](../../../../assets/captures/en/marketing/buy-x-get-y/lot.png)

In the first two cases, the offered items are taken from the lot, the cheapest first. The form therefore refuses an **Offered quantity per lot** equal to or higher than the **Quantity needed to trigger the offer**, with the message "The offered quantity must be lower than the triggering quantity when the offer is taken from the triggering products".

## Step 4: offer another product

With **Another product**, an **Offered product** field appears.

1. In **Offered product**, choose the product to give away.
2. Set **Offered quantity per lot**.

This product is added to the customer's cart automatically, and the customer cannot change it. If the offered product is out of stock, it is not added.

## Step 5: set the discount on what is offered

The third block, **DISCOUNT APPLIED TO WHAT IS OFFERED**, says whether the item is given away entirely or only discounted.

1. Choose one of the three lines:
   - **Free**: the offered item costs nothing.
   - **Percentage off**: in **Discount value**, type a percentage above 0 and at most 100, for example `50` for an item at half price.
   - **Amount off**: in **Discount value**, type an amount, taken off the price of each offered item, never going above its price. This amount is entered in the default currency and converted at the rate of the cart's currency.

![Another product (Travis) at half price for 2 chairs bought](../../../../assets/captures/en/marketing/buy-x-get-y/other-product.png)

Under the three blocks, a grey box restates the rule in one sentence, for example "For every 2 item(s) of the selected product, 1 unit(s) of the offered product get a 50 percent discount." Read it. If it does not say what you want, a field is filled in wrongly.

## Step 6: set the rest and save

Dates, usage limit, free shipping and stacking with other promotions are set as for a standard coupon. See [Create a coupon](/en/marketing/create-coupon/) and [Choose the order and stacking of promotions](/en/marketing/promotion-priority/).

1. Click **Save** or **Save and close**.
2. If a field is incomplete, a message says so, for example "Please select the offered product". Correct it and save again.

## The result

The coupon appears in the list of coupons with the type **Buy X, get Y offered**. A customer who enters the code with the required number of items in their cart sees the offered items deducted from the total.

![The CHAISES3POUR2 coupon in the list of coupons](../../../../assets/captures/en/marketing/buy-x-get-y/result.png)
