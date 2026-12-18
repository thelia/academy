---
translatedFrom: '3d3a3d553315'
title: Act on behalf of a customer
description: Open the shop as a customer of your portfolio to help them or prepare their cart, set what can be paid, and read the log of these actions.
sidebar:
  order: 36
thelia: '3.5.0'
verified: 2026-12-18
sources:
  - capture:customers/act-on-behalf-of-a-customer
  - thelia/thelia:CHANGELOG.md:116
  - thelia/thelia:CHANGELOG.md:117
  - thelia/thelia:CHANGELOG.md:118
  - thelia/thelia:docs/sales-rep-impersonation.md
  - thelia/thelia:core/lib/Thelia/Domain/Sales/Impersonation/ImpersonationService.php:77
  - thelia/thelia:core/lib/Thelia/Domain/Sales/Impersonation/EventListener/ImpersonationGuardListener.php:56
  - thelia/thelia:setup/update/sql/3.5.0.sql:2625
  - thelia-templates/default-twig:customer/edit.html.twig:57
  - thelia-templates/default-twig:customer/edit.html.twig:654
  - thelia-templates/default-twig:configuration/index.html.twig:93
  - thelia-templates/default-twig:configuration/impersonation-log/list.html.twig:19
  - thelia-templates/default-twig:configuration/impersonation-log/list.html.twig:87
  - thelia-templates/default-twig:order/detail.html.twig:588
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:5283
  - thelia-templates/flexy:components/Molecules/ImpersonationBanner/Base.html.twig
  - thelia-templates/flexy:translations/messages.fr_FR.yaml
  - thelia-templates/email:order_placed_by_sales_rep.html.twig
  - thelia-templates/pdf:invoice.html.twig
---

Acting on behalf of a customer means opening the shop signed in as them, without knowing their password. For example, a representative checks what their customer sees, or prepares their cart during a call.

**Before you start:** you need an administrator whose profile gives the right **Acting on behalf of a customer**, and a customer of their portfolio (see [Set up a sales representative](/en/customers/set-up-sales-representatives/)). The update grants this right to no profile: tick it yourself in **Configuration**, **Administration profiles**, **Resources** tab. An administrator without a profile already has it and reaches every customer.

## Step 1: open the shop as the customer

1. In the menu, click **Customers**, then **Customers**, and open the customer's sheet.
2. At the top of the sheet, click **View the shop as this customer**.

![The button on the customer sheet](../../../../assets/captures/en/customers/act-on-behalf-of-a-customer/customer-button.png)

3. Read the window that opens, then click **View the shop**.

![The confirmation window](../../../../assets/captures/en/customers/act-on-behalf-of-a-customer/confirm.png)

The shop opens with the customer's account, their empty cart, their prices and their range. You stay signed in to the back office in the same browser. The link used is valid for two minutes and only once.

## Step 2: work under the banner

A banner stays displayed at the top of every page of the shop: **You are using the shop on behalf of** followed by the customer's name. It has no close button.

![The shop opened on behalf of a customer, with its banner](../../../../assets/captures/en/customers/act-on-behalf-of-a-customer/banner.png)

You can browse the catalog and fill their cart. Refused meanwhile: changing their password, their e-mail address or their identity, downloading their personal data, inviting someone to their company or accepting an invitation, and signing in to another account. On the account page, these forms are replaced by a message.

If you sign the customer out from the shop, the action ends, as with the button of the banner.

## Step 3: set what can be paid

By default, no payment is possible: the representative prepares the cart, the customer pays it. To change this:

1. Click **Configuration**, then, in the **Technical** group, **Configuration parameters**.
2. Open the `impersonation_payment_mode` parameter and enter a value: `forbidden` (no payment), `deferred` (deferred payments only) or `allowed` (every payment method of the customer). Any other value counts as `forbidden`.

With `deferred`, only payment on account is offered for now: cheque and wire transfer are not yet classed as deferred payments.

The `impersonation_notify_customer` parameter is 1 by default: the customer receives an e-mail when an order is placed on their behalf. Set it to 0 not to send it.

## Step 4: take your identity back

1. In the banner, click **Back to the back office**.

You land on the customer's sheet in the back office, without signing in again. The action also ends by itself if the customer leaves your portfolio, if your right is taken away, or if you sign out of the back office.

## Step 5: find what was done

An order placed during the action keeps the administrator's name: **Placed by:** on the order sheet, and **Placed by** on the invoice. The customer receives the e-mail that tells them.

Each action is also written to the log:

1. Click **Configuration**, then, in the **Customers** group, **Impersonation log**.
2. Filter by **Sales representative**, by customer or by start date, then read the columns **Started at**, **Ended at**, **End reason**, **IP address** and **Orders**.
3. Click **Export** to get the list.

![The impersonation log](../../../../assets/captures/en/customers/act-on-behalf-of-a-customer/log.png)

To read the log, the profile needs the right **Log of the actions on behalf of customers**. A sales representative only reads their own lines.

## The result

The customer finds their account intact, with no trace of your visit other than the log and the orders you placed. You stayed signed in to the back office throughout.
