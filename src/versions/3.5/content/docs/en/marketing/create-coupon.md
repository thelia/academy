---
translatedFrom: '5a7b16f518bb'
title: Create a coupon
description: Create a code that customers type in their cart to get a discount, with its validity period and number of uses.
sidebar:
  order: 10
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:marketing/create-coupon
  - thelia-templates/default-twig:coupon/edit.html.twig:48
  - thelia-templates/default-twig:coupon/list.html.twig:25
  - thelia-templates/default-twig:coupon/type-fragments/remove-x-percent.html.twig:2
  - thelia-templates/default-twig:coupon/type-fragments/remove-x-amount.html.twig:2
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:310
  - thelia-templates/default-twig:src/Controller/CouponController.php:411
  - thelia-templates/default-twig:src/Controller/CouponController.php:483
  - thelia-templates/default-twig:src/Controller/CouponController.php:694
  - thelia-templates/default-twig:src/Service/Coupon/CouponEditContextBuilder.php:56
  - thelia-templates/default-twig:src/Service/Coupon/CouponTriggerModeInput.php:77
  - thelia/thelia:local/config/schema.xml:2368
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/CouponFactory.php:60
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/CouponFactory.php:79
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Type/RemoveXPercent.php:52
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/BaseFacade.php:166
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Service/CouponFreeShippingEvaluator.php:37
  - thelia/thelia:core/lib/Thelia/Model/Coupon.php:136
  - thelia/thelia:core/lib/Thelia/Model/Coupon.php:288
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Service/CouponManager.php:595
  - thelia/thelia:core/lib/Thelia/Model/Cart.php:340
  - thelia/thelia:setup/insert.sql:3
  - thelia-templates/default-twig:src/Controller/CouponController.php:667
  - thelia-templates/default-twig:src/Service/Coupon/CouponEditContextBuilder.php:371
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:268
  - thelia/thelia:CHANGELOG.md:174
  - thelia/thelia:docs/sale-unit.md:146
---

A coupon is a word, for example `PRINTEMPS15`, that your customer types in their cart to get a discount. Here you create the code, the discount it gives, how long it is valid and how many times it can be used.

**Before you start:** you need an administrator account and an idea of the discount, either a percentage (15% off the cart) or a fixed amount (5 € off).

## Step 1: open the list of coupons

1. In the menu on the left, click **Prices and promotions**.
2. Click **Coupons**.

The list shows the coupons already created, with their code, title and status. On a narrow screen, other columns, such as the dates or the uses left, are folded away. Click the button at the start of a row to display them. On a computer screen, the table can be wider than the page. Scroll it to the right to see the last columns, such as the priority.

![List of coupons](../../../../assets/captures/en/marketing/create-coupon/list.png)

3. Click **Create a new coupon**.

## Step 2: choose how the promotion is triggered

At the top of the form, **How is this promotion triggered?** offers two choices:

![The two trigger modes](../../../../assets/captures/en/marketing/create-coupon/mode.png)

- **With a code**: the customer types the code in their cart. This tutorial uses this mode.
- **Automatic**: the discount applies on its own when the cart meets the conditions, with no code. The conditions are set after saving, as [Restrict a coupon with conditions](/en/marketing/coupon-conditions/) explains.

1. Leave **With a code** selected.

## Step 3: give a code, a type and a title

![Form filled in for a 15% coupon](../../../../assets/captures/en/marketing/create-coupon/type.png)

1. In **Coupon code**, type the code your customers will enter, for example `PRINTEMPS15`. Two coupons cannot have the same name.
2. In **Coupon type**, choose how the discount is calculated. Choose **Remove X percent to total cart** to take a percentage off the whole cart, or **Fixed Amount Discount** to take off an amount.
3. Under **COUPON PARAMETERS**, a field appears depending on the type. For the percentage, type `15` in **Percent Discount**. For the fixed amount, the field is called **Discount amount**, and you type for example `5` in it. This amount is entered in the store's default currency. For a cart in another currency, it is converted at that currency's rate.
4. In **Title**, type the name that will be displayed, for example `Printemps : 15 % sur la commande`.
5. Optional: fill in **Short description** and **Long description**.

The grey text under **Coupon type** explains how the chosen type is calculated. For the "total cart" discounts, the discount is calculated on the price of the products with taxes included, without shipping. If the discount is higher than the total of the products, the customer pays only the shipping.

The other types in the list limit the discount to specific products, categories or variants (a size, a color), or give products away. The types for variants appear in the list as "... for selected attribute values". The type **Buy X, get Y offered** has its own tutorial: [Give products away (buy X, get Y)](/en/marketing/buy-x-get-y/).

## Step 4: set the products concerned and stacking

In the left column:

1. Leave **Enabled** checked: an unchecked coupon is refused in the cart.
2. **Valid on special offers**: unchecked, the box makes the discount ignore products already on sale or on promotion in the cart. Checked, the discount counts them too.
3. **Combination with other promotions**, **Priority** and **Incompatible promotions** set what happens when the customer has several promotions. Keep the default values for a first coupon. The details are in [Choose the order and stacking of promotions](/en/marketing/promotion-priority/).

## Step 5: set the dates and the usage limits

![Dates, number of uses and free shipping](../../../../assets/captures/en/marketing/create-coupon/limits.png)

1. **Start Date** is prefilled with the time of creation. Before this date, the code is refused. Empty the field to have no start date.
2. **Expiration date** is required and prefilled two months ahead. After this moment, the code is refused.
3. To write a date, follow the form of the prefilled one. On the demo store, set to English, it is month, day, year, then the time on a 24-hour clock. December 11, 2026, at 3:26 pm is written `12-11-2026 15:26:33`.
4. A date the store cannot read is refused, for example `31-12-2026` on the demo store. The message quotes the expected format and gives an example.
5. A date written day before month is read without any message when the day is 12 or lower. After saving, check the dates in the list of coupons.
6. To limit the number of uses, uncheck **Unlimited number of uses**.
7. In **Maximum usage count**, type the cap, for example `100`.
8. Choose how it is counted:
   - **Per customer**: each customer can use the code 100 times.
   - **Overall**: the code can be used 100 times in total, all customers together.

A limited coupon is accepted only for a customer logged in to their account, because the account is what counts the uses.

## Step 6: give free shipping (optional)

1. Check **Provides free shipping**. Two lists appear.
2. **Free shipping to countries**: select the countries concerned. With no selection, shipping is free for all countries.
3. **Free shipping for methods**: select the delivery methods concerned, for example **All shipping methods**. With no selection, shipping is free whatever the method.

This setting adds to the discount type: a coupon can take 15% off the cart and give free shipping.

## Step 7: save

1. Click **Save** to stay on the page, or **Save and close** to go back to the list.
2. The fields marked with a star (**Coupon code**, **Coupon type**, **Title**, **Expiration date**) are required and the form is not sent while they are empty.

After **Save**, the page reopens in edit mode and shows the **Coupon conditions** block below. With no condition, the coupon is valid for all carts.

## Coupons and sale units

If your shop has several sale units, a promo code created here is national and is valid on all of them. This form cannot yet restrict a code to one sale unit. See [Manage several sale units](/en/catalog/sale-units/).

## The result

The coupon appears in the list of coupons, with its type and priority.

![The new coupon in the list](../../../../assets/captures/en/marketing/create-coupon/result.png)

To limit it to certain carts or customers, add conditions: [Restrict a coupon with conditions](/en/marketing/coupon-conditions/).
