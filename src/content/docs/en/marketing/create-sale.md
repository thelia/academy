---
translatedFrom: '720d1c0ed3ea'
title: Run a promotion on products
description: Prepare seasonal sales or a promotion by lowering the price of a selection of products for a given period, without touching the product pages.
sidebar:
  order: 40
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:marketing/create-sale
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:306
  - thelia-templates/default-twig:sale/list.html.twig:22
  - thelia-templates/default-twig:sale/list.html.twig:65
  - thelia-templates/default-twig:sale/list.html.twig:77
  - thelia-templates/default-twig:sale/edit.html.twig:67
  - thelia-templates/default-twig:sale/edit.html.twig:87
  - thelia-templates/default-twig:sale/edit.html.twig:290
  - thelia-templates/default-twig:sale/edit.html.twig:355
  - thelia-templates/default-twig:src/Form/Sale/SaleType.php:59
  - thelia-templates/default-twig:src/Form/Sale/SaleType.php:101
  - thelia-templates/default-twig:assets/controllers/bo-sale-product-picker_controller.js:35
  - thelia-templates/default-twig:assets/controllers/bo-sale-product-attributes_controller.js:49
  - thelia-templates/default-twig:assets/controllers/bo-date-range_controller.js:18
  - thelia/thelia:core/lib/Thelia/Action/Sale.php:96
  - thelia/thelia:core/lib/Thelia/Action/Sale.php:393
  - thelia/thelia:core/lib/Thelia/Action/Sale.php:456
  - thelia/thelia:core/lib/Thelia/Action/Sale.php:479
  - thelia/thelia:core/lib/Thelia/Action/Sale.php:550
  - thelia/thelia:core/lib/Thelia/Action/Sale.php:591
  - thelia/thelia:core/lib/Thelia/Domain/Sale/SaleDiscountCalculator.php:53
  - thelia/thelia:core/lib/Thelia/Config/Resources/parameters/messenger.php:48
  - thelia/thelia:core/lib/Thelia/Scheduler/TheliaSchedule.php:26
  - thelia-templates/flexy:components/Organisms/ProductCard/Base.php:195
  - thelia-templates/flexy:components/Organisms/ProductCard/Base.php:103
  - thelia/thelia:core/lib/Thelia/Api/EventListener/EffectivePriceListener.php:135
  - thelia/thelia:core/lib/Thelia/Action/Sale.php:623
---

A promotion lowers the price of a selection of products for a period, for example 20% off all the chairs in January. The starting price stays untouched on each product page: the promotion replaces it while it is active, then gives it back when it ends. This is the page to follow to prepare your seasonal sales.

**Before you start:** you need an administrator account, and you need to know which products (or categories) are concerned, how much the price drops and for how long.

## Step 1: open the list of promotions

1. In the left menu, click **Prices and promotions**.
2. Click **Sales**.

The list shows the promotions already created, with their **Title**, their **Label**, the dates, the **Discount type**, the number of **Products** concerned and their **Status**. On a narrow screen, the **Label**, date, **Discount type** and **Products** columns are folded away. Click the button at the start of a row to show them. The **Status** column is always visible.

![List of promotions, New sale button highlighted](../../../../assets/captures/en/marketing/create-sale/list.png)

3. Click **New sale**.

## Step 2: name the promotion

![New sale window, filled in](../../../../assets/captures/en/marketing/create-sale/create-modal.png)

1. In **Sale name or title**, enter the name that lets you recognize it, for example `January sale`. This field is required.
2. In **Sale label**, enter the short text shown on the discounted products, for example `-20%`. This field is optional.
3. Click **Create and configure**.

The promotion now exists, but it is switched off and covers no product, so nothing changes in the store yet. The settings form opens.

## Step 3: describe the promotion

The **General information** block repeats the name and the label, and adds three optional texts.

![General information block](../../../../assets/captures/en/marketing/create-sale/general.png)

1. In **Summary**, enter a sentence that describes the offer, for example `Up to 20% off a selection of products, from January 6 to February 2.`
2. **Description** and **Conclusion** are for longer texts. Leave them empty if you do not need them.

Each language of the store has its own texts. To translate the promotion, switch the language with the selector above the form, enter the texts, then save.

## Step 4: choose the products

The **Products covered by this sale** block works by category. You choose categories, Thelia lists their products, then you remove the ones you want to leave out.

![Products block, products of the Chairs category loaded](../../../../assets/captures/en/marketing/create-sale/products.png)

1. In **Product categories**, click a category, for example **Chairs**. To choose several, hold Ctrl (Cmd on Mac) while clicking.
2. Click **Load products**. The products of these categories are added to the list, all ticked. The counter shows how many are kept, for example **14 product(s) selected**.
3. Untick the products that must not be on promotion.
4. To find a product in a long list, enter its reference or its title in **Filter the loaded products**. The filter hides rows without changing the selection. **Select all** and **Deselect all** act on the rows displayed.

Loading a second category adds its products without undoing the boxes you ticked or unticked.

### Limit the promotion to certain combinations

An attribute value is a choice offered for a product, for example the color Red or Blue. By default, the promotion covers all the combinations of the product. To keep only a few:

1. On the product row, click the slider button on the right.
2. In the **Attribute values** window, tick the values concerned. Leave everything unticked to keep all the combinations.
3. Click **Save selection**.

![Attribute values window of a product](../../../../assets/captures/en/marketing/create-sale/attributes.png)

This choice is only sent with the form. It counts when you then click **Save** at the top of the page (step 7).

## Step 5: set the discount

![Discount block: percentage, 20 in each currency](../../../../assets/captures/en/marketing/create-sale/discount.png)

1. In **Discount type**, choose **Percentage** (20 takes 20% off the price) or **Constant amount** (20 takes 20 euros off).
2. Under **Discount value per currency**, enter the discount for each currency of the store, one line per currency, here **EUR**, **USD** and **GBP**. For a percentage, enter the same number everywhere, for example `20`. For a constant amount, enter each amount in its own currency.

The discount is calculated on the price with tax included. A product at 50 euros with 20% off goes down to 40 euros. With a constant amount, the price never goes below zero.

Two public promotions active on the same product do not add up, because each discount starts from the normal price of the product page. The last one activated or saved wins.

## Step 6: set the period

![Settings block: start and end dates](../../../../assets/captures/en/marketing/create-sale/settings.png)

1. In **Start date**, enter the first moment of the promotion, in the form `2027-01-06 00:00:00` (year, month, day, then time).
2. In **End date**, enter the last moment, for example `2027-02-02 23:59:59`.
3. If the end is before the start, the **End date** field turns red and the form refuses to save.

Both dates are optional. A promotion with no date stays active until you switch it off yourself.

**Display initial product prices on the front-office** is ticked by default. The front office is the store your customers see. With the Flexy theme, the store shows the old price struck through next to the new one, with a discount badge. Untick the box to hide the old price.

## Step 7: save and activate

1. To put the promotion online right away, tick **Activate this sale** in the **Settings** block.
2. Click **Save** at the top right.

A promotion activated by hand applies its new prices as soon as you save, even if the start date is in the future.

To make it follow its dates, fill in the start date and the end date, then leave **Activate this sale** unticked. A check then compares the dates with the current time. It activates the promotions whose period is running and deactivates those whose end has passed, but it never activates a promotion that is missing one of the two dates.

There are two ways to run this check:

- The **Check activation** button, above the list, runs it immediately.
- A [scheduled task](/en/settings/scheduled-tasks/) of the store runs it every minute, but only if the program that runs your store's scheduled tasks is started. Ask the person who manages your hosting whether it is.

Be careful: this check also reactivates a promotion you deactivated by hand if today's date falls within its period. To stop a running promotion, set its end date to a moment in the past.

## Manage the promotion afterwards

- Click **Active** or **Inactive** in the **Status** column to switch the promotion from one to the other. The product prices follow immediately.
- **Reset status**, above the list, deactivates all promotions at once and gives every concerned product its normal price back. It also removes the promotional prices you entered by hand on product pages.
- In the **Actions** column, the three-dot menu offers **Convert to a catalog price rule** (see [Apply a price rule to part of the catalog](/en/marketing/catalog-price-rules/)).

To reserve the promotion for certain customers or to show a countdown, see [Reserve a promotion for certain customers](/en/marketing/private-sale/). To offer a discount by code, see [Create a coupon](/en/marketing/create-coupon/).

## The result

The promotion appears in the list, with its label, its dates, its discount type, the number of products and its status.

![The January sale promotion in the list](../../../../assets/captures/en/marketing/create-sale/result.png)

Once it is active, the concerned products show the new price in the store.
