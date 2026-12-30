---
translatedFrom: '60a064fd8e43'
title: Reserve a promotion for certain customers
description: Limit a promotion to named customers or to customer groups, hide the products from the others and show a countdown before the end.
sidebar:
  order: 50
thelia: '3.4'
verified: 2026-12-11
sources:
  - capture:marketing/private-sale
  - thelia-templates/default-twig:sale/edit.html.twig:106
  - thelia-templates/default-twig:sale/edit.html.twig:136
  - thelia-templates/default-twig:sale/edit.html.twig:184
  - thelia-templates/default-twig:sale/edit.html.twig:208
  - thelia-templates/default-twig:sale/edit.html.twig:311
  - thelia-templates/default-twig:sale/list.html.twig:44
  - thelia-templates/default-twig:src/Form/Sale/SaleType.php:101
  - thelia-templates/default-twig:src/Form/Sale/SaleType.php:204
  - thelia-templates/default-twig:src/Form/Sale/SaleType.php:236
  - thelia/thelia:core/lib/Thelia/Action/Sale.php:152
  - thelia/thelia:core/lib/Thelia/Domain/Sale/SaleAudienceChecker.php:58
  - thelia/thelia:core/lib/Thelia/Domain/Sale/ReservedSaleVisibility.php:16
  - thelia/thelia:core/lib/Thelia/Domain/Sale/ReservedSalePriceResolver.php:24
  - thelia/thelia:core/lib/Thelia/Model/Sale.php:90
  - thelia/thelia:core/lib/Thelia/Model/Sale.php:102
  - thelia-templates/flexy:components/Layouts/ProductDetails/Base.html.twig:52
  - thelia-templates/flexy:components/Organisms/ProductCard/Base.html.twig:111
  - thelia-templates/flexy:components/Layouts/SaleShowcase/Base.html.twig:15
  - thelia-templates/default-twig:fragments/customer-multiselect.html.twig:21
  - thelia-templates/default-twig:assets/controllers/bo-multiselect-search_controller.js:11
  - thelia-templates/default-twig:src/Service/Customer/CustomerChoiceProvider.php:32
  - thelia-templates/default-twig:src/Repository/SaleRepository.php:67
  - thelia/thelia:core/lib/Thelia/Domain/Sale/SaleAudienceChecker.php:216
---

A promotion can concern only certain customers, for example a private sale at 15% off for your business customers. Other customers see the products at their normal price, or do not see them at all if you decide so.

**Before you start:** you need a promotion that already exists, with its products and its discount, as in [Run a promotion on products](/en/marketing/create-sale/). You also need the right to view customers in your administrator account. To reserve the promotion for a group, the group must exist (see [Create customer groups](/en/customers/customer-groups/)).

## Step 1: open the promotion

1. In the left menu, click **Tools**.
2. Click **Sales**.
3. In the list, click the title of the promotion.

The two blocks of this tutorial, **Targeting** and **Countdown**, are on the promotion page.

## Step 2: choose who it is for

The **Targeting** block asks **Who this sale is for** with three answers:

- **Public**: all visitors, logged in or not. This is the choice for an ordinary promotion.
- **Reserved for named customers**: only the customers you designate.
- **Reserved for customer groups**: all the customers of the groups you designate.

### Reserve for named customers

![Targeting block: reserved for named customers, one customer selected](../../../../assets/captures/en/marketing/private-sale/audience.png)

1. Tick **Reserved for named customers**. The **Customers this sale is reserved for** list appears.
2. To find a customer, enter part of their name, reference or email in **Filter (name, ref, email)…**. The list shows only the 50 latest customers and those already selected, and the filter searches in this list only: an older customer does not appear in it. To target older customers, reserve the promotion for a group.
3. Click a customer to select them. To choose several, hold Ctrl (Cmd on Mac) while clicking.

The **Currently targeted** text shows how many customers were kept at the last save. You need at least one. With no customer, saving is refused and a message asks you to select customers or to leave the promotion public.

### Reserve for customer groups

A group gathers customers who have the same terms, for example business customers. Each customer is placed in a group from their own page.

![Targeting block: reserved for customer groups](../../../../assets/captures/en/marketing/private-sale/groups.png)

1. Tick **Reserved for customer groups**. The list of groups appears.
2. Click a group, for example **Professionals**. To choose several, hold Ctrl (Cmd on Mac) while clicking.

A group is required, just as a customer is for the other mode. A customer added to the group later gets the promotion right away, and a customer removed from the group loses it.

### What each visitor sees

- A designated customer, or a member of a designated group, must be logged in to their account to get the reserved price. A visitor without an account does not get it.
- A customer who ordered without creating an account (guest account) belongs to no group, so a promotion reserved for groups does not apply to them.
- The reserved price is calculated for each customer at the moment they browse the store. It is not written on the product page, which keeps its normal price for everyone.
- Other visitors see the products at their normal price.

### Hide the products from other customers

Under the list, the **Hide the discounted products from customers the sale is not reserved for** setting is unticked by default. When ticked, the products of the promotion no longer exist in the store for everyone who is not designated, which makes it a private sale in the strict sense. When unticked, the products stay visible at their normal price.

## Step 3: show a countdown

A countdown is a timer shown in the store until the end of the promotion. It pushes customers to buy before the deadline.

![Countdown block: a number of hours before the end date, 48](../../../../assets/captures/en/marketing/private-sale/countdown.png)

1. In **Countdown**, choose one of the three settings:
   - **No countdown** (the default setting).
   - **A number of hours before the end date**: the timer appears during the last hours only.
   - **As soon as the sale opens**: the timer appears as soon as the promotion starts.
2. With the second choice, an **Hours before the end date** field appears. Enter for example `48`: the timer is shown during the last 48 hours. The minimum is 1.

The countdown needs an **End date** in the **Settings** block (see step 6 of [Run a promotion on products](/en/marketing/create-sale/)). Without an end date, saving is refused with a message that tells you so.

It never appears before the **Start date**. With the Flexy theme, it shows on the product page, on its thumbnail in the lists and on the promotion page.

## Step 4: save

1. Tick **Activate this sale** (**Settings** block) when you want to put it online, or let the activation check follow the dates, as for any promotion.
2. Click **Save** at the top right.

A reserved promotion changes no price in the catalog and activating it does not modify the product pages.

## If the designated customer disappears

If you delete the last designated customer, the promotion stays reserved but nobody is entitled to it any more. The list then shows it with the red **Reserved · no customer** mention, and the page offers to select customers again or to make the promotion public.

If you delete the last designated group, the page shows a warning of the same kind: no group is targeted any more. It offers to choose groups again or to make the promotion public.

## The result

In the list of promotions, the row carries a yellow badge, for example **Reserved · 1 customer(s)**, which reminds you that the promotion is reserved and for how many customers.

In version 3.4, a promotion reserved for groups wrongly carries the red **Reserved · no customer** badge, even when a group is chosen: check its targeting on its page.

![The reserved promotion in the list, with the Reserved badge](../../../../assets/captures/en/marketing/private-sale/result.png)

Designated customers who log in see the discounted price. To check, log in to the store with the account of one of these customers.
