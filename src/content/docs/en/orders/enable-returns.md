---
translatedFrom: 'c977550801c3'
title: Turn on product returns
description: Let your customers request a product return from their account, and make the return management screens appear.
sidebar:
  order: 150
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:orders/enable-returns
  - thelia/thelia:setup/insert.sql:95
  - thelia/thelia:setup/insert.sql:96
  - thelia/thelia:setup/insert.sql:110
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/ReturnEligibilityChecker.php:50
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/ReturnEligibilityChecker.php:110
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/ReturnEligibilityChecker.php:118
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/ReturnEligibilityChecker.php:137
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/ReturnEligibilityChecker.php:165
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/ReturnEligibilityChecker.php:207
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/ReturnEligibilityChecker.php:291
  - thelia/thelia:core/lib/Thelia/Model/OrderStatus.php:91
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:230
  - thelia-templates/default-twig:configuration/index.html.twig:77
  - thelia-templates/default-twig:configuration/index.html.twig:134
  - thelia-templates/default-twig:configuration/variable/list.html.twig:38
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:350
  - thelia-templates/default-twig:src/Controller/Order/OrderReturnController.php:416
  - thelia-templates/flexy:components/Organisms/OrderReturn/Block.html.twig:15
  - thelia-templates/flexy:components/Organisms/OrderReturn/Block.php:74
  - thelia-templates/flexy:src/AccountMenu/OrderReturnsAccountMenuItemProvider.php:38
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:457
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:459
---

A return is a request from a customer who sends back a product they already bought, for example shoes that are too small. This feature is off after installation. This tutorial turns it on: your customers get a request button and you get the screens to handle those requests.

**Before you start:** you need an administrator account that can edit configuration settings.

## Step 1: open the system variables

A system variable is a shop setting, kept in a list. Turning on returns is one of them.

1. In the left menu, click **Configuration**.
2. On the page that opens, in the **Technical** group, click **Configuration parameters**.

The list is long and has no search box. To find the line you need, use your browser's search (`Ctrl` + `F`, or `Cmd` + `F` on a Mac) and type `order_return_enabled`. The **Name** column contains this text.

## Step 2: set the variable to 1

The **Purpose** column explains what the variable does. The **Value** column holds its current value: `0` means returns are off, `1` means they are on.

![Line of the order_return_enabled variable, value 0](../../../../assets/captures/en/orders/enable-returns/variables-list.png)

1. In the **order_return_enabled** line, click in the field of the **Value** column.
2. Replace `0` with `1`.
3. Scroll down to the bottom of the list.
4. Click **Save values**.

This button saves every value you changed in the list. If you edit the wrong line, the round arrow to the right of the field restores the original value before you save.

For more detail on this screen, see [Edit a configuration parameter](/en/settings/system-variables/).

## Step 3: set the return period

A customer can request a return for a limited number of days. The **order_return_window_days** variable sets it, to 14 days by default. The days are counted from the date the order was shipped, or from the date it was created if it was never marked as shipped.

![Line of the order_return_window_days variable, value 14](../../../../assets/captures/en/orders/enable-returns/window-days.png)

1. In the **order_return_window_days** line, click in the field of the **Value** column.
2. Enter the number of days you want, for example `30`.
3. Click **Save values**, at the bottom of the list.

By default, a customer can request a return on an order with the status **Paid**, **Processing**, **Sent** or **Partially shipped**, and on any status you created by linking it to one of these statuses. To limit returns to orders that have already shipped, enter `sent` as the value of the **order_return_order_statuses** variable (the code of the **Sent** status, in place of the original empty value).

Whatever the configuration, a **Virtual product** (one with no physical shipping) cannot be returned.

## What your customers see

- On the page of one of their orders, a **Request a return** button, as long as the period has not passed, the order status allows it and at least one product can still be returned.
- In their account, a **My returns** menu entry.

## What you see

- In the left menu, under **Orders**, a **Returns** entry, which lists the requests received.
- In **Configuration**, in the **Checkout** group, the **Return reasons** card, where you set the reasons offered to customers.

## The result

The **order_return_enabled** variable is `1`, the **Returns** entry appears in your menu, and your customers see **Request a return** on their eligible orders. To turn the feature off, set the value back to `0`: the returns screens are then no longer accessible.
