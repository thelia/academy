---
translatedFrom: '40e056499030'
title: Restrict a coupon with conditions
description: Reserve a coupon for certain carts, countries or customers by adding one or more conditions, for example a cart of at least 100 €.
sidebar:
  order: 20
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:marketing/coupon-conditions
  - thelia-templates/default-twig:coupon/edit.html.twig:226
  - thelia-templates/default-twig:coupon/conditions.html.twig:1
  - thelia-templates/default-twig:coupon/conditions.html.twig:9
  - thelia-templates/default-twig:coupon/conditions.html.twig:15
  - thelia-templates/default-twig:coupon/condition-fragments/cart-total-amount-condition.html.twig:7
  - thelia-templates/default-twig:coupon/condition-fragments/countries-condition.html.twig:9
  - thelia-templates/default-twig:assets/controllers/bo-coupon-form_controller.js:160
  - thelia-templates/default-twig:assets/controllers/bo-coupon-form_controller.js:222
  - thelia-templates/default-twig:src/Controller/CouponController.php:291
  - thelia-templates/default-twig:src/Controller/CouponController.php:322
  - thelia-templates/default-twig:src/Service/Coupon/CouponConditionsRenderer.php:170
  - thelia/thelia:core/lib/Thelia/Condition/ConditionEvaluator.php:32
  - thelia/thelia:core/lib/Thelia/Condition/Implementation/MatchForTotalAmount.php:86
  - thelia/thelia:core/lib/Thelia/Condition/Implementation/MatchDeliveryCountries.php:33
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/BaseFacade.php:166
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Service/PromotionSelector.php:198
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/CouponFactory.php:99
  - thelia/thelia:core/lib/Thelia/Model/Coupon.php:127
  - thelia-templates/default-twig:assets/controllers/bo-coupon-form_controller.js:187
  - thelia-templates/default-twig:assets/controllers/bo-coupon-form_controller.js:198
  - thelia-templates/default-twig:src/Controller/CouponController.php:313
  - thelia-templates/default-twig:coupon/condition-fragments/cart-item-count-condition.html.twig:7
---

A condition decides when a coupon works, for example from 100 € of purchases, for delivery in France or for certain customers. With no condition, the coupon works for all carts.

**Before you start:** the coupon must already exist and be saved, as in [Create a coupon](/en/marketing/create-coupon/). Conditions are added on the coupon's edit page, not on the creation page.

## Step 1: open the coupon

1. In the menu on the left, click **Prices and promotions**, then **Coupons**.
2. In the list, click the pencil on the row of the coupon to restrict.
3. Scroll down to the **Coupon conditions** block.

The list of the coupon's conditions is on the left. A newly created coupon has only the **Unconditional usage** row. It is always true, so the coupon is valid for all carts.

![Conditions block of a coupon with no condition](../../../../assets/captures/en/marketing/coupon-conditions/empty.png)

## Step 2: add a condition on the cart amount

In this example, the coupon `PANIER100` (10% off) works only from 100 € of purchases.

1. On the right, in **Condition category**, choose **Cart total amount**. The grey text under the list explains the condition.
2. In the first list, choose **Greater than or equal**. The list opens on **Less than**, and if you leave it, the coupon works only for small carts.
3. In the next field, type the amount, for example `100`.
4. In the last list, check the currency, for example **€**. The condition is met only for a cart in that currency.
5. Click **Save this condition**.

![Condition "cart total amount greater than or equal to 100 €"](../../../../assets/captures/en/marketing/coupon-conditions/add.png)

The condition is saved right away and added to the list, with no other button to click. When a field is empty or filled in wrongly, the message "Please check your coupon conditions parameters, some of them are missing or invalid." is shown. Correct the field and click again.

The amount compared is that of the products in the cart, taxes included. Free products are not counted, products on promotion are.

## Step 3: add a condition on the delivery country

With the same coupon, now limit the discount to delivery to mainland France.

1. In **Condition category**, choose **Delivery country**.
2. In the first list, leave **In** so that the coupon is valid for the chosen countries. **Not in** does the opposite.
3. In **Filter...**, type the beginning of the country name to shorten the list. Country names are displayed in the language of your administration.
4. Click the country in the list. To choose several, hold Ctrl (Cmd on a Mac) while clicking. After saving, check the sentence in the list.
5. Click **Save this condition**.

![Condition "delivery country"](../../../../assets/captures/en/marketing/coupon-conditions/country.png)

This condition is checked only once the customer is logged in and has chosen their delivery address. Until then, the condition is not met and the discount does not apply.

## The other conditions

The **Condition category** list also offers the following, each with its explanation shown under the list:

- **Cart item count** and **Cart item include quantity count**.
- **Cart contains specific products** and **Cart contains categories condition**.
- **For one or more customers** and **For one or more customer groups**. A visitor without an account belongs to the default group.
- **Billing country** and **Delivery method**.
- **Start date**: the coupon is valid from a given date.

They are added like the previous two. Choose the category, fill in the fields that appear, then click **Save this condition**.

In their lists of products, categories, customers, groups or delivery methods, you can choose several items with Ctrl (Cmd on a Mac). The customer list shows the 50 latest ones. Type at least 3 characters to search all customers.

## Step 4: understand how conditions combine

All the conditions in the list must be true at the same time. The word **And** in front of each added row is a reminder. In the example, the coupon works for a cart of at least 100 € delivered to mainland France, and not for a 150 € cart delivered to Belgium.

So do not create two **Delivery country** conditions, one for France and one for Belgium. A delivery goes to only one country, and no cart would meet both.

## Step 5: edit or delete a condition

1. To edit a condition, click the pencil on its row (tooltip **Change this condition**). Its fields appear on the right. Change them, then click **Save this condition**.
2. To delete it, click the trash can (**Delete this condition**) and confirm.

The trash can appears only when the list has several conditions, because a coupon always keeps at least one condition. The **Unconditional usage** row stays in the list after the others are added. Since it is always true, it changes nothing.

## The result

The list in the **Coupon conditions** block shows each condition as a sentence, for example "If cart total amount is Greater than or equals 100 EUR", followed by a sentence naming the delivery country.

![List of conditions of the PANIER100 coupon](../../../../assets/captures/en/marketing/coupon-conditions/result.png)
