---
translatedFrom: '327a79ece0f4'
title: Turn on product returns
description: Let your customers request a product return, and set the period, the restocking and the expiry of unanswered requests.
sidebar:
  order: 150
thelia: '3.5.0'
verified: 2026-12-30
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
  - thelia-templates/default-twig:src/Controller/Order/OrderReturnController.php:416
  - thelia-templates/flexy:components/Organisms/OrderReturn/Block.html.twig:15
  - thelia-templates/flexy:components/Organisms/OrderReturn/Block.php:74
  - thelia-templates/flexy:src/AccountMenu/OrderReturnsAccountMenuItemProvider.php:38
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:457
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:459
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/UnansweredRequestExpirer.php:46
  - thelia/thelia:core/lib/Thelia/Scheduler/TheliaSchedule.php:110
  - thelia/thelia:setup/insert.sql:168
  - thelia-templates/default-twig:configuration/index.html.twig:78
  - thelia-templates/default-twig:src/Controller/Configuration/OrderReturnSettingsController.php
  - thelia-templates/default-twig:src/Form/Configuration/OrderReturnSettingsType.php:50
---

A return is a request from a customer who sends back a product they already bought, for example shoes that are too small. This feature is off after installation, and this tutorial shows you how to turn it on and set its conditions. Your customers then get a request button, and you get the screens to handle those requests.

**Before you start:** you need an administrator account that can view and change return reasons. This right also opens the settings screen.

## Step 1: open the return settings

1. In the left menu, click **Configuration**.
2. In the **Checkout** group, click the **Returns** card.

![Returns card in the Checkout group of the configuration](../../../../assets/captures/en/orders/enable-returns/configuration-card.png)

The **Return settings** page opens. It has two blocks: **Who can ask for a return** and **What happens to a return**.

![Return settings page and its two blocks](../../../../assets/captures/en/orders/enable-returns/settings.png)

## Step 2: turn returns on

1. Tick **Let customers ask for a return**.
2. Click **Save**.

## Step 3: say who can ask for a return

In the **Who can ask for a return** block:

1. In **Return period (days)**, enter the number of days, for example `30`. It is 14 at the start. The days are counted from the last time the order went to **Sent**, or from its creation if it was never sent.
2. In **Order statuses that can be returned**, tick the statuses you want. With no box ticked, any paid status will do.
3. Leave **Units already returned can't be asked back** ticked. Untick it if you settle an exchange with a new shipment, so that the same units can be asked back again.
4. Click **Save**.

Whatever the setting, a **Virtual product**, meaning one with no physical shipping, cannot be returned.

## Step 4: say what happens next

In the **What happens to a return** block:

1. In **Putting returned goods back in stock**, choose one of the three options:
   - **Every item received goes back in stock**;
   - **Only the items marked resellable on reception go back in stock** (the starting choice);
   - **Nothing goes back in stock**.
2. In **Days before an unanswered request expires**, enter a number of days. It is 30 on a shop installed with 3.5 and `0` on an updated shop. With `0`, a request never expires.
3. Click **Save**.

## Unanswered requests

When a delay is set, a request left at **Requested** ends up expiring by itself. The days are counted from its last change. A request in **Information awaited** does not expire, and the days start again when you put it back in the queue.

The shop checks the requests once a day. The customer receives an e-mail and the items can be asked back again, if the return period allows it.

This daily check needs the [scheduled tasks](/en/settings/scheduled-tasks/) of your shop. Ask your host or your developer to make sure they run.

On an updated shop, old requests may be waiting. If you set a delay, those already past it expire at the next check, with one e-mail each. Handle them first.

## What your customers see

- On the page of one of their orders, a **Request a return** button, as long as the period has not passed, the order status allows it and at least one product can still be returned.
- In their account, a **My returns** menu entry.

## What you see

- In the left menu, under **Orders**, a **Returns** entry, which lists the requests received.
- In **Configuration**, in the **Checkout** group, the **Return reasons** card, where you set the reasons offered to customers. The **Return reasons** button on the settings page also leads there.

## The result

The **Returns** entry appears in your menu, and your customers see **Request a return** on their eligible orders. To turn the feature off, untick **Let customers ask for a return** and save. The returns screens are then no longer accessible, but the settings screen still is.
