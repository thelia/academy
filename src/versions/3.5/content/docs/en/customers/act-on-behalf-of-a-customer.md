---
translatedFrom: '960cd6835351'
title: Act on behalf of a customer
description: Open the shop as a customer of your portfolio to help them or order in their place, set what can be paid, and read the log of these actions.
sidebar:
  order: 36
thelia: '3.5.0'
verified: 2026-12-30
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

Acting on behalf of a customer means opening the shop signed in as them, without knowing their password. For example, a representative checks during a call what their customer sees, or orders in their place when the shop allows it.

**Before you start:** you need an administrator whose profile gives the right **Acting on behalf of a customer**, and a customer of their portfolio (see [Set up a sales representative](/en/customers/set-up-sales-representatives/)). The update grants this right to no profile, so tick it yourself in **Configuration**, **Administration profiles**, **Resources** tab. An administrator without a profile already has it and reaches every customer.

## Step 1: open the shop as the customer

1. In the menu, click **Customers**, then **Customers**, and open the customer's sheet.
2. At the top of the sheet, click **View the shop as this customer**.

![The button on the customer sheet](../../../../assets/captures/en/customers/act-on-behalf-of-a-customer/customer-button.png)

3. Read the window that opens, then click **View the shop**.

![The confirmation window](../../../../assets/captures/en/customers/act-on-behalf-of-a-customer/confirm.png)

The shop opens with the customer's account, their prices, their range and an empty cart. You stay signed in to the back office in the same browser. The link used is valid for two minutes and only once.

The button is not offered for a customer without an account, for an [anonymized](/en/customers/personal-data/) customer, or for one whose account is waiting for the confirmation of their e-mail address. You only act for one customer at a time.

## Step 2: work under the banner

A banner stays displayed at the top of every page of the shop: **You are using the shop on behalf of** followed by the customer's name. It has no close button.

![The shop opened on behalf of a customer, with its banner](../../../../assets/captures/en/customers/act-on-behalf-of-a-customer/banner.png)

You can browse the catalog and fill a cart. That cart stays in your visit, and the customer does not find it in their account.

These actions are refused meanwhile:

- changing their password, their e-mail address or their identity;
- downloading their personal data;
- editing their company or its buyers, inviting someone or accepting an invitation;
- answering an approval request;
- pausing, resuming or cancelling a subscription, or changing its payment method;
- signing in to another account.

On the account page, these forms are replaced by a message.

Other changes go through and are written to the administration log, under your name.

If you sign the customer out from the shop, the action ends, as with the button of the banner.

## Step 3: set what can be paid

By default, no payment is possible, so no order can be placed. The shop shows **Payment is not allowed while you act on behalf of a customer. The customer places their order from their own account.** To change this:

1. Click **Configuration**, then, in the **Technical** group, **Configuration parameters**.
2. Open the `impersonation_payment_mode` parameter and enter one of these values. Any other value counts as `forbidden`.
   - `forbidden`: no payment;
   - `deferred`: deferred payments only;
   - `allowed`: every payment method of the customer.

With `deferred`, only payment on account is offered for now, because cheque and wire transfer are not yet classed as deferred payments.

The `impersonation_notify_customer` parameter is 1 by default, so the customer receives an e-mail when an order is placed on their behalf. Set it to 0 not to send it.

## Step 4: take your identity back

1. In the banner, click **Back to the back office**.

You land on the customer's sheet in the back office, without signing in again. The action also ends by itself if the customer leaves your portfolio, if your right is taken away, or if you sign out of the back office.

## Step 5: find what was done

An order placed during the action keeps the administrator's name, under **Placed by:** on the order sheet and **Placed by** on the invoice. The customer receives the e-mail that tells them.

Each action is also written to the log:

1. Click **Configuration**, then, in the **Customers** group, **Impersonation log**.
2. Filter by **Sales representative**, by customer or by start date, then read the columns **Started at**, **Ended at**, **End reason**, **IP address** and **Orders**.
3. Click **Export** to get the list.

![The impersonation log](../../../../assets/captures/en/customers/act-on-behalf-of-a-customer/log.png)

To read the log, the profile needs the right **Log of the actions on behalf of customers**. A sales representative only reads their own lines.

## The result

The customer finds their account again, with the orders you placed and the changes you made to it, all written to the log. You stayed signed in to the back office throughout.
