---
translatedFrom: 'd4002af1bfaf'
title: Have an order approved before payment
description: Understand when the order of a business buyer waits for approval, follow it in the back office, accept or reject it, extend or close a request, and see what the buyer and the approver find in their account.
sidebar:
  order: 140
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - thelia/thelia:CHANGELOG.md:50
  - thelia/thelia:CHANGELOG.md:53
  - thelia/thelia:CHANGELOG.md:54
  - thelia/thelia:CHANGELOG.md:55
  - thelia/thelia:CHANGELOG.md:56
  - thelia/thelia:docs/order-approval.md
  - thelia/thelia:setup/update/sql/3.5.0.sql:279
  - thelia/thelia:setup/insert.sql:151
  - thelia/thelia:setup/insert.sql:152
  - thelia/thelia:setup/insert.sql:153
  - thelia/thelia:core/lib/Thelia/Domain/OrderApproval/Service/OrderApprovalApprovers.php:59
  - thelia/thelia:core/lib/Thelia/Domain/OrderApproval/Service/OrderApprovalDecider.php:107
  - thelia/thelia:core/lib/Thelia/Domain/OrderApproval/Service/OrderApprovalDecider.php:142
  - thelia/thelia:core/lib/Thelia/Command/OrderApprovalProcessCommand.php:28
  - thelia-templates/default-twig:src/Controller/OrderApproval/OrderApprovalController.php:50
  - thelia-templates/default-twig:src/Controller/OrderApproval/OrderApprovalController.php:125
  - thelia-templates/default-twig:order-approval/list.html.twig:38
  - thelia-templates/default-twig:order-approval/view.html.twig:195
  - thelia-templates/default-twig:order-approval/view.html.twig:203
  - thelia-templates/default-twig:order-approval/view.html.twig:214
  - thelia-templates/default-twig:order-approval/view.html.twig:226
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:221
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:4592
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:4621
  - thelia-templates/default-twig:company/_infos.html.twig:45
  - thelia-templates/default-twig:company/_buyers.html.twig:53
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:4099
  - thelia-templates/flexy:src/Controller/OrderApprovalController.php:89
  - thelia-templates/flexy:src/Controller/OrderApprovalController.php:151
  - thelia-templates/flexy:src/AccountMenu/OrderApprovalAccountMenuItemProvider.php:38
  - thelia-templates/flexy:translations/messages.fr_FR.yaml
  - thelia-templates/email:order_approval_requested.html.twig
  - thelia-templates/email:order_approval_decided.html.twig
  - thelia-templates/email:order_approval_reminder.html.twig
---

When the order of a business buyer goes over a rule of their company, they do not pay at once, because an approver of the company has to accept it first. The company keeps control over large amounts, for example an order of 3000 for a buyer limited to 500 per order.

This page covers the whole path, on the shop side, the approver side and the buyer side.

**Before you start:** the company exists with its buyers and their limits, see [Manage the company accounts of your business customers](/en/customers/manage-company-accounts/).

## Step 1: have an approver in the company

An approval request goes to the members of the company whose role grants the **Approve orders** permission. The built-in **Approver** role grants it. The **Company administrator** and **Buyer** roles do not.

1. Open the company, then the **Buyers** tab.
2. Attach or create a buyer with the **Approver** role.

The **Approver** role cannot place orders, so the approver is a different person from the buyer. A buyer never decides on their own request, unless the `order_approval_self_approval` setting is 1. It is 0 at installation.

If the company has no approver, the buyer reads "No approver is registered for your company yet: please contact the shop". The request exists anyway and you can decide it in step 4.

## Step 2: know what triggers an approval

The request is created when the buyer pays, never while they fill their cart. It is created when:

- the order goes over the buyer's **Limit per order**;
- the order makes the buyer go over their **Limit per period**;
- the order goes over the company's **Approval threshold**;
- **Always approve** is ticked for this buyer.

The **Approval threshold** is set on the company sheet, **Details** tab. It applies to the order amount, taxes and delivery included, in the default currency. If it is empty, there is no threshold. At 0, every order of a non-zero amount waits for approval.

![The Approval threshold field on the Details tab of the company, outlined](../../../../assets/captures/en/orders/approve-company-orders/threshold.png)

The **Always approve** box is in the **Buyers** tab, on the buyer's row. Tick it, then click **Save** on the same row. Every order of this buyer then waits for an approver, whatever its amount.

![The Always approve box on the buyer's row, outlined](../../../../assets/captures/en/orders/approve-company-orders/always-approve.png)

An order over a limit waits for approval. It is only refused if the company is suspended, if it has no billing address or if the role cannot place orders. A customer without a company is not concerned.

## Step 3: see what the buyer gets

When the buyer pays an order that breaks a rule, nothing is charged and their cart is emptied. They land on the page **Your order is waiting for approval**, with the frozen summary, **Why your order needs an approval**, the **Approvers notified** and a field **Leave a comment for the approvers**.

The request keeps the lines, prices, addresses, carrier, postage, gift wrapping and discount of the cart. Stock is not held while it waits.

The approvers receive an e-mail with the details and a link to the request in the customer account. Nothing is decided from the e-mail.

## Step 4: follow and decide in the back office

1. In the **Orders** menu, open **Orders to approve**. The number of pending requests is shown next to it.
2. Filter by **Status**, **Company** or **Buyer**, then click **Filter**. **Reset** clears the filters.
3. Open a request.

The page shows the **Frozen lines** with the **Frozen unit price (excl. tax)**, the **Current unit price (excl. tax)** and the **Gap**, the availability of each line, the addresses, the carrier, the payment module, **Why it waits**, the buyer's comment and the history. A price gap is shown for information, because the order will be paid at the frozen price.

Under **Act on this request**, for a pending request:

1. To accept, add a comment if you want, then click **Accept in place of an approver**.
2. To reject, type the **Reason of the refusal (shown to the buyer)**, which is required, then click **Reject in place of an approver**.

A deleted or hidden product prevents the acceptance, and so does a product out of stock when the shop checks its stock. The page then lists the lines at fault. An administrator needs the right to edit orders. The decision is written in the history, in the name of the shop, and in the administration log. Two decisions at the same moment give a single decision.

## Step 5: decide from an approver's account

A signed-in approver sees the **Approvals** entry in their account. It lists the requests of their company, by page and by status.

1. Open a request.
2. Check the lines, the price gaps and the availability.
3. Click **Accept the order**, or **Reject the order** after typing the reason, which is required.

## Step 6: pay after the approval

The buyer receives an e-mail. If the request is accepted, it contains a payment link valid for 72 hours. If it is rejected, it contains the reason.

1. The buyer opens the link. If they are not signed in, they sign in and come back to the link.
2. Their cart is rebuilt at the frozen prices, and they reach the payment step.
3. They pay, or click **Pay my order** from their request.

The order only exists at that moment. It keeps the frozen postage, gift wrapping, taxes and discount, even if your rates changed since. Only the signed-in buyer who made the request can use the link, and using it twice does not create a second order. Any invalid link gets the same message: **This link is no longer valid.**

If the payment fails or the order is cancelled, the approval still stands and the buyer pays again without going back to the approver.

If the buyer changes their products, the currency, the carrier or the delivery address before paying, their cart goes back to today's prices and the accepted request stays without an order. The approval is requested again if the order still breaks a rule.

## Step 7: extend, close, or let it expire

With the original settings, a request expires after 7 days and the approvers are reminded 24 hours before. An expired request can no longer be decided.

1. To extend, open the request, type a number of days in **Extend the delay by (days)** (90 at most), then click **Extend**. The approvers are reminded again before the new date.
2. To close a request that no longer has a purpose, type the **Reason for closing (shown to the buyer)**, then click **Close this request**. The buyer is told. This also works on an accepted request whose order was not placed.

A [scheduled task](/en/settings/scheduled-tasks/) runs every hour to expire the requests past their delay and to send the reminder when it is due. Ask your developer to check that it runs. A buyer removed from their company has their open requests closed.

## The result

Every order that breaks a rule appears in **Orders to approve** with its status and history. Once accepted and paid, it becomes an ordinary order, at the prices the approver saw. Pending or rejected requests do not count in your orders or your statistics.
