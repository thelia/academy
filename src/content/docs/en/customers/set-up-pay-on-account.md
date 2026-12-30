---
translatedFrom: 'd0c052d80e54'
title: Set up pay on account
description: Let business customers order now and pay later within a credit limit, then follow what they owe, enter their settlements and list the due payments.
sidebar:
  order: 70
  badge:
    text: Module
    variant: note
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:customers/set-up-pay-on-account
  - thelia-modules/PayOnAccount:Config/module.xml:5
  - thelia-modules/PayOnAccount:Config/module.xml:28
  - thelia-modules/PayOnAccount:PayOnAccount.php:35
  - thelia-modules/PayOnAccount:Hook/Theme/OrderPlacedThemeHook.php:36
  - thelia-modules/PayOnAccount:I18n/frontOffice/default/fr_FR.php:7
  - thelia/thelia:core/lib/Thelia/Core/Security/Resource/AdminResources.php:129
  - thelia/thelia:core/lib/Thelia/Domain/TradeTerms/TradeTermsResolver.php:106
  - thelia/thelia:core/lib/Thelia/Domain/Credit/Service/OnAccountEligibility.php:55
  - thelia/thelia:core/lib/Thelia/Domain/Credit/Service/OnAccountEligibility.php:64
  - thelia/thelia:core/lib/Thelia/Domain/Credit/Service/OnAccountEligibility.php:69
  - thelia/thelia:core/lib/Thelia/Domain/Credit/Service/OutstandingCalculator.php:51
  - thelia/thelia:core/lib/Thelia/Domain/Credit/Service/SettlementService.php:46
  - thelia/thelia:core/lib/Thelia/Domain/Credit/Service/SettlementService.php:107
  - thelia/thelia:core/lib/Thelia/Domain/Credit/Service/SettlementService.php:131
  - thelia/thelia:core/lib/Thelia/Domain/Credit/Service/SettlementService.php:330
  - thelia/thelia:core/lib/Thelia/Domain/Credit/EventListener/CountOnAccountOrderInOutstandingListener.php:37
  - thelia/thelia:core/lib/Thelia/Domain/Credit/EventListener/SetDueDateOnInvoicingListener.php:42
  - thelia/thelia:core/lib/Thelia/Domain/Credit/DTO/AgeingBracket.php:21
  - thelia-templates/default-twig:configuration/index.html.twig:91
  - thelia-templates/default-twig:credit/trade-terms/list.html.twig:20
  - thelia-templates/default-twig:credit/trade-terms/list.html.twig:98
  - thelia-templates/default-twig:credit/trade-terms/_settings.html.twig:26
  - thelia-templates/default-twig:credit/trade-terms/_settings.html.twig:75
  - thelia-templates/default-twig:credit/trade-terms/_assignments.html.twig:19
  - thelia-templates/default-twig:credit/trade-terms/_assignments.html.twig:114
  - thelia-templates/default-twig:src/Service/Credit/TradeTermsInput.php:54
  - thelia-templates/default-twig:customer/edit.html.twig:42
  - thelia-templates/default-twig:credit/account/view.html.twig:73
  - thelia-templates/default-twig:credit/account/view.html.twig:119
  - thelia-templates/default-twig:credit/account/view.html.twig:128
  - thelia-templates/default-twig:credit/account/view.html.twig:145
  - thelia-templates/default-twig:credit/account/view.html.twig:166
  - thelia-templates/default-twig:credit/_settle_form.html.twig:12
  - thelia-templates/default-twig:credit/_settlement_row.html.twig:11
  - thelia-templates/default-twig:credit/_settlement_row.html.twig:64
  - thelia-templates/default-twig:order/detail.html.twig:437
  - thelia-templates/default-twig:order/_settlements.html.twig:1
  - thelia-templates/default-twig:credit/due-payments/list.html.twig:14
  - thelia-templates/default-twig:credit/due-payments/list.html.twig:20
  - thelia-templates/default-twig:src/Service/Credit/DuePaymentsContext.php:79
  - thelia-templates/default-twig:export/edit.html.twig:36
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:264
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:754
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1984
  - thelia-templates/flexy:src/Service/OnAccountOffer.php:43
  - thelia-templates/flexy:checkout-confirm.html.twig:24
  - thelia-templates/flexy:components/Organisms/PaymentCard/Base.html.twig:22
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:832
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:833
---

Pay on account lets a business customer order now and pay you later, for example 30 days after the invoice. You set a credit limit for each customer. Beyond it, pay on account is no longer offered to them.

**Before you start:** the **Pay on account** module is installed on the shop, but it ships turned off. You also need the right on the customers' credit accounts (`admin.customer.credit`), without which the screens of this tutorial do not appear. On the storefront side, this tutorial describes the Flexy theme.

## Step 1: turn the module on

1. In the left menu, open **Modules**, then **Modules**.
2. Find **Pay on account** and click its switch.

The steps are those of any payment method, see [Enable a payment method](/en/payment-delivery/enable-payment/). Turned on alone, the module offers nothing to anyone, because it waits for you to give a customer the right to pay on account (steps 2 to 4).

## Step 2: create trade terms

A set of trade terms describes what a customer or a group of customers gets from you: payment delay, credit limit, free delivery threshold, allowed payment methods. For example, "30 days payment" for your regular customers.

1. In the left menu, click **Configuration**.
2. In the **Customers** section, click **Trade terms**.
3. Click **Add trade terms**.
4. In the **Create new trade terms** window, enter the **Code** (for example net-30), then the **Title** (for example 30 days payment).
5. Click **Create**.

![List of the trade terms, Add trade terms button outlined](../../../../assets/captures/en/customers/set-up-pay-on-account/terms-list.png)

![Create new trade terms window](../../../../assets/captures/en/customers/set-up-pay-on-account/terms-create.png)

The code accepts letters, digits, dots, dashes and underscores. The sheet opens, and the delay and the limit are set on it. With no trade terms at all, the payment and delivery methods offered to every customer are unchanged.

## Step 3: set the delay and the credit limit

On the sheet, **Settings** tab:

1. In **Payment delay (days)**, enter the delay, for example 30.
2. In **The delay starts at**, choose **The invoice date** or **The end of the month**. With the end of the month, the due date is the end of the month the invoice date plus the delay falls in.
3. In **Credit limit**, enter the maximum credit in the currency of the shop, for example 5000. An empty field means no right to pay on account.
4. Click **Save**.

![Settings of the terms, Credit limit outlined](../../../../assets/captures/en/customers/set-up-pay-on-account/terms-settings.png)

The **Credit limit** field is the only rule that opens pay on account. The outstanding is what the customer owes you: the orders placed on account, minus what they have already settled.

The other fields are optional:

- **Priority**: when several sets apply to the same customer, the lowest number wins (100 by default). On a tie, the set assigned to the customer wins, then their company's, then their group's.
- **Free delivery from**: a free delivery threshold of its own for these terms. Empty, it is the threshold of the shop.
- **Early payment discount (%)**: shown to the customer, never applied by the shop.
- **Active**: a set turned off applies to nobody and keeps its assignments.

At the bottom of the sheet, **Payment modules** and **Delivery modules** give one rule per module: **No rule**, **Allow** or **Deny**. **Deny** always closes the module to the customers of these terms. As soon as a set allows one module of a kind, only the modules of that kind it allows stay open. Allowing **Pay on account** therefore removes the other payment methods for these customers.

## Step 4: assign the terms to customers

1. Open the **Assignments** tab of the sheet.
2. For a customer group: in **Groups the terms are assigned to**, select it, then click **Save the groups**. Hold the Ctrl key (Cmd on a Mac) while clicking to pick several.
3. For a customer: in **Assign to a customer**, enter at least 3 characters of their name, e-mail or reference, click **Search**, then click **Assign** next to the right customer.
4. For a company: do the same in **Assign to a company**, with its name or SIRET.

![Assignments tab, customer search outlined](../../../../assets/captures/en/customers/set-up-pay-on-account/assignments.png)

The **Assigned to** table lists the assignments. The **Remove** button removes one. A customer with no assignment, or whose terms have no limit, does not see pay on account.

## What the customer sees

When paying, a customer who has the right sees the **Pay on account** card with the delay of their terms, for example "Payment due 30 days from the invoice date". The shop never shows them their limit, their outstanding or an amount.

Pay on account is taken away from them in two cases: their account is blocked (step 6), or the total of the order is above what is left of their credit. The payment page then says: "Payment on account is not available for this order: choose another payment method."

An order placed on account takes no money at that point. It stays unpaid and counts in the customer's outstanding.

On the confirmation page, they read "Payment due on" followed by the due date, or "Payment due 30 days from the invoice date" while the invoice is not issued yet. A customer with no terms or no limit sees none of this.

## Step 5: follow a customer's account

1. Open the customer's sheet (menu **Customers**, then **Customers**).
2. Click the **Account** button.

![Account button of the customer sheet, outlined](../../../../assets/captures/en/customers/set-up-pay-on-account/customer-account-link.png)

The **Account** screen gives the essentials at the top:

- **Credit limit**: the credit granted;
- **Outstanding**: what the customer owes;
- **Available**: what is left to them, which turns red when the outstanding is over the limit;
- **Recalculate**: redoes the calculation from the orders and the settlements.

![A customer's account: limit, outstanding, available, terms, age of the debt, orders and settlements](../../../../assets/captures/en/customers/set-up-pay-on-account/account.png)

Below, **Applicable trade terms** says which set applies and where it comes from (**Coming from**: the customer, their company or their group). **Age of what is owed** sorts what is due by lateness: **Not due**, **1 to 30 days late**, **31 to 60 days late**, **61 to 90 days late**, **Over 90 days late**.

**Orders making up the outstanding** lists the orders to settle, with their **Due date**, their **Balance** and the **Days late**. The due date is filled in when the order is invoiced. Until then, the order counts as not due. By default, orders not shipped yet already count in the outstanding.

## Step 6: block a customer or accept an overrun

The **Decisions of the shop** card gives two levers.

![Decisions of the shop card](../../../../assets/captures/en/customers/set-up-pay-on-account/decisions.png)

1. To take pay on account away from a customer who is late, click the red **Block** button. The customer then carries the **Blocked** badge, and the button becomes **Unblock**.
2. To accept an order above the limit once, enter a date in **Allow a one-off overrun until**, then click **Allow**. The **One-off overrun** badge appears. **Revoke the overrun** cancels it.

A blocked customer cannot pay on account, even with an overrun allowed and even if they have credit left. The date of the overrun cannot be in the past.

## Step 7: enter a settlement

When the customer pays you (transfer, cheque), note it on the order.

1. Open the order, then the **Invoice and Delivery** tab.
2. In the **Settlements** card, click **Enter a settlement**.
3. Check the **Amount**, which proposes the whole balance. Enter less for a partial settlement.
4. Choose the date in **Paid on**, then fill in the **Method** (for example Bank transfer). The **Reference** and the **Note** are optional.
5. Click **Enter the settlement**.

![Settlements card of an order, entry form open](../../../../assets/captures/en/customers/set-up-pay-on-account/settle.png)

The same form exists on each line of **Orders making up the outstanding** on the **Account** screen.

- An amount above the balance is refused.
- The settlement that brings the balance to zero moves the order from unpaid to paid.
- A settlement is never deleted: **Edit** asks for a **Reason of the change**, **Cancel** for a **Reason of the cancellation**. A cancelled settlement stays in the list, struck through, with the **Cancelled** badge, who cancelled it and why.
- Cancelling a settlement does not move a paid order back to unpaid. That decision is yours.

## Step 8: list the due payments

1. In the left menu, open **Customers**, then **Payment due dates**.
2. To see only the late payments of one bracket, choose it in **Lateness**, then click **Filter**.
3. For a single customer or company, look it up in **Find a customer** or **Find a company**.

![Due payments: orders still to be settled, from the oldest due date to the newest](../../../../assets/captures/en/customers/set-up-pay-on-account/due-payments.png)

The screen lists the orders paid on account that are not settled yet, from the oldest due date to the newest. An order with no due date is not invoiced yet and counts as not due. Above the table, the total to settle is shown, for example **3 order(s) to settle, €2,680.80**.

To keep the list, click **Export**. The export screen opens with the same filters.

![Export screen of the due payments](../../../../assets/captures/en/customers/set-up-pay-on-account/export.png)

Choose the **File format**, then click **Export**. The steps of the export screen are described in [Export your sales for accounting](/en/orders/export-accounting/). This export needs the export right on top of the right on the credit accounts.

## The result

A customer you have assigned terms with a limit to sees **Pay on account** when paying, as long as their account is not blocked and their order fits in their credit. Their **Account** screen shows what they owe you, and **Due payments** sorts the orders to collect by date. Each settlement you enter lowers the outstanding.
