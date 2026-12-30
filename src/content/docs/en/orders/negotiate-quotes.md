---
translatedFrom: 'f28a5a1077f5'
title: Negotiate a quote with a business buyer
description: Turn quotes on, receive a buyer's request, price the quote line by line, send it, answer a counter-proposal, remind the buyer or extend a quote.
sidebar:
  order: 130
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/negotiate-quotes
  - thelia/thelia:CHANGELOG.md:87
  - thelia/thelia:CHANGELOG.md:88
  - thelia/thelia:CHANGELOG.md:89
  - thelia/thelia:CHANGELOG.md:97
  - thelia/thelia:core/lib/Thelia/Domain/Quote/QuoteTransitions.php:42
  - thelia/thelia:core/lib/Thelia/Domain/Quote/QuoteTransitions.php:99
  - thelia/thelia:core/lib/Thelia/Domain/Quote/QuoteFacade.php:274
  - thelia/thelia:core/lib/Thelia/Domain/Quote/QuoteFacade.php:437
  - thelia/thelia:core/lib/Thelia/Domain/Quote/QuoteFacade.php:479
  - thelia/thelia:core/lib/Thelia/Domain/Quote/QuoteFacade.php:656
  - thelia/thelia:core/lib/Thelia/Domain/Quote/QuoteFacade.php:705
  - thelia/thelia:core/lib/Thelia/Domain/Quote/QuoteFacade.php:863
  - thelia/thelia:core/lib/Thelia/Domain/Quote/QuoteFacade.php:869
  - thelia/thelia:core/lib/Thelia/Domain/Quote/Mail/QuoteMailSubscriber.php:75
  - thelia/thelia:core/lib/Thelia/Domain/Quote/Exception/CounterOfferRefusedException.php:41
  - thelia/thelia:setup/update/sql/3.5.0.sql:269
  - thelia/thelia:setup/update/sql/3.5.0.sql:273
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:215
  - thelia-templates/default-twig:configuration/index.html.twig:26
  - thelia-templates/default-twig:configuration/store/index.html.twig:154
  - thelia-templates/default-twig:src/Form/Configuration/ConfigStoreType.php:227
  - thelia-templates/default-twig:src/Form/Configuration/ConfigStoreType.php:238
  - thelia-templates/default-twig:quote/list.html.twig:34
  - thelia-templates/default-twig:quote/list.html.twig:87
  - thelia-templates/default-twig:quote/view.html.twig:29
  - thelia-templates/default-twig:quote/view.html.twig:42
  - thelia-templates/default-twig:quote/view.html.twig:50
  - thelia-templates/default-twig:quote/view.html.twig:70
  - thelia-templates/default-twig:quote/view.html.twig:114
  - thelia-templates/default-twig:quote/view.html.twig:166
  - thelia-templates/default-twig:quote/_negotiation.html.twig:34
  - thelia-templates/default-twig:quote/_negotiation.html.twig:38
  - thelia-templates/default-twig:quote/_negotiation.html.twig:83
  - thelia-templates/default-twig:quote/_negotiation.html.twig:100
  - thelia-templates/default-twig:quote/_negotiation.html.twig:123
  - thelia-templates/default-twig:quote/_negotiation.html.twig:151
  - thelia-templates/default-twig:quote/_negotiation.html.twig:167
  - thelia-templates/default-twig:quote/_history.html.twig:5
  - thelia-templates/default-twig:customer/edit.html.twig:47
  - thelia-templates/default-twig:src/Service/Quote/QuoteSheetContext.php:108
  - thelia-templates/default-twig:src/Service/Quote/QuoteSheetContext.php:109
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:479
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:4532
  - thelia-templates/flexy:components/Organisms/QuoteRequestButton/Base.html.twig:107
  - thelia-templates/flexy:account-quote-request.html.twig:30
  - thelia-templates/flexy:account-quote-request.html.twig:36
  - thelia-templates/flexy:account-quote-request.html.twig:56
  - thelia-templates/flexy:account-quote.html.twig:103
  - thelia-templates/flexy:components/Organisms/QuoteActions/Base.html.twig:138
  - thelia-templates/flexy:components/Organisms/QuoteActions/Base.html.twig:179
  - thelia-templates/flexy:components/Organisms/QuoteCounterOffer/Base.html.twig:21
  - thelia-templates/flexy:src/Service/QuoteOffer.php:87
  - thelia-templates/flexy:src/Service/QuoteReply.php:73
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:896
  - thelia/thelia:core/lib/Thelia/Domain/Quote/Acceptance/QuoteOrderCancellationListener.php:193
---

A negotiated quote lets a buyer ask for a price on their cart, and lets you answer line by line before they order. For example, a hotel wants ten armchairs and asks you for a rate.

**Before you start:** you need the access right on quotes, without which the **Quotes** entry of the **Orders** menu does not appear. On the shop side, this tutorial describes the Flexy theme. Quotes stay off until you turn them on.

## Step 1: turn quotes on

1. In the left menu, open **Configuration**, then, in the **Your store** group, click **Store info**.
2. In the **Quotes** block, open the **Quotes** list and choose the mode.
3. Type the **Validity of a quote (days)**, for example 30.
4. Click **Save**.

![Quotes setting](../../../../assets/captures/en/orders/negotiate-quotes/settings.png)

There are three modes:

- **Disabled**: no quote, carts are ordered as they are. This is the starting setting.
- **Alongside**: a buyer may ask for a quote or order the cart straight away.
- **Quote only**: a cart is only ordered through a quote.

The validity is the number of days a buyer can accept a quote after it is sent, unless you pick another date when you send it.

## Step 2: see how the buyer asks for a quote

This step happens in the shop, on the buyer's side. It shows you what you are going to receive.

1. In the shop, the buyer fills their cart and opens it.
2. They click **Request a quote**, below **Continue to delivery**.

![The Request a quote button in the cart](../../../../assets/captures/en/orders/negotiate-quotes/cart.png)

A visitor who is not signed in also sees the button and signs in on the way, because the request is always made in the name of a customer account. With the **Quote only** mode, the direct order of an ordinary cart is refused.

3. They can write a **Comment for the shop**, for example "We order every month: what is your price for ten pieces?".
4. They can enter the day they need the goods, and choose the **Delivery address** and the **Billing address**.
5. They click **Send my request**.

![The quote request form](../../../../assets/captures/en/orders/negotiate-quotes/request-form.png)

Their cart stays as it is. A promo code in the cart is not carried into the quote, because you set the prices. The page says so before the request is sent. A cart that holds a bundle or a subscription cannot be turned into a quote.

The shop receives an e-mail for each request, then for each answer of the buyer.

## Step 3: find the request

1. In the left menu, open **Orders**, then click **Quotes**.
2. Find the row whose **Status** is **Requested**. The **Total with taxes** column then carries the mention **Requested amount**, meaning the total of the buyer's cart.
3. For a shorter list, use **Reference or customer**, **Status**, **Total with taxes** or **Valid until**, then click **Filter**. A **Company** filter is added when quotes come from business customers.

![The list of quotes](../../../../assets/captures/en/orders/negotiate-quotes/list.png)

4. Click the reference of the quote to open it.

The sheet shows the customer, their addresses, the date they need the goods, their comment and the lines they asked for. The **History** tab lists the revisions.

![The sheet of a quote request](../../../../assets/captures/en/orders/negotiate-quotes/asked.png)

## Step 4: price the quote

You answer by writing a new version of the quote, called a revision. It starts from the lines of the previous revision, which you change.

1. On the sheet of the quote, click **Price the quote**.
2. In the **Proposed price without taxes** column, type the unit price without taxes of each line, for example 90 for a product listed at 98.
3. In the **Proposed quantity** column, type the quantity, for example 10.
4. To remove a line, click the trash button.
5. To add a product, type its title or reference in **Add a product** (two letters at least), then click **Add**.

![The lines of the quote to price](../../../../assets/captures/en/orders/negotiate-quotes/pricing.png)

The **Catalogue price** stays displayed for comparison. The totals are worked out as you type.

6. In the next block, type the **Discount with taxes** (for example 100). Sending is refused if the discount is above the total with taxes of the lines.
7. Type the **Postage without taxes** (for example 40) and choose the **Delivery module**.
8. Choose **Valid until**. Left empty, this field takes today's date plus the validity of the setting.
9. Write a **Note of the shop**: the buyer reads it with the quote. It is plain text, so tags are removed.

![The discount, postage, validity and note of the shop](../../../../assets/captures/en/orders/negotiate-quotes/terms.png)

The postage and the carrier you choose are imposed on the buyer when they pay.

10. Check the totals at the bottom of the page.

![The totals of the quote](../../../../assets/captures/en/orders/negotiate-quotes/totals.png)

**Discount granted on the lines** compares your prices with the catalogue. To keep your work without sending it, click **Save the draft** and the revision stays a **Draft**.

## Step 5: send the quote

1. Click **Send to the buyer**.
2. In the **Send the quote to the buyer** window, click **Send to the buyer**.

![The sending confirmation](../../../../assets/captures/en/orders/negotiate-quotes/send.png)

The draft is saved as it is on the screen, then the buyer is told by e-mail. The quote moves to the **Quoted** state and its revision cannot be changed any more. You can write a new one once the buyer has made a counter-proposal, or once the quote has expired.

Check your prices before you send the quote, because the buyer can accept it as it is. If you made a mistake, **Duplicate** creates another quote to correct, but the first one stays valid until its date.

![A quote that was sent](../../../../assets/captures/en/orders/negotiate-quotes/sent.png)

## Step 6: read the buyer's answer

In their account, the buyer finds the quote under **My quotes**, with the state **Quote received**. They have three answers.

![The quote as the buyer sees it](../../../../assets/captures/en/orders/negotiate-quotes/buyer-quote.png)

- **Accept the quote and pay**: they go on to payment, at the prices of the quote. An accepted quote gives a single order.
- **Make a counter-proposal**: they propose another quantity or another unit price on one or several lines, without adding or removing any. A line left empty is not discussed.
- **Decline the quote**: after **Yes, decline this quote**, the quote is closed and can no longer be accepted.

They can also click **Download the quote** to get the document.

![The buyer's counter-proposal](../../../../assets/captures/en/orders/negotiate-quotes/buyer-counter.png)

You follow the state of the quote in the list: **Accepted** then **Ordered** once the order is placed, **Rejected**, or **Counter-proposal**.

## Step 7: answer a counter-proposal

1. Open the quote whose state is **Counter-proposal**.
2. Click **Price the quote**.
3. Read the **Price asked by the buyer** and **Quantity asked by the buyer** columns next to your own prices.
4. Change your prices or keep them, then send as in step 5.

![The buyer's requests next to your prices](../../../../assets/captures/en/orders/negotiate-quotes/countered.png)

You do not have to follow the request. Each sending creates one more revision. Open the **History** tab to read them. Each row says who wrote it (**Shop** or **Buyer**), its date, its state and its total.

![The history of the revisions](../../../../assets/captures/en/orders/negotiate-quotes/history.png)

On a revision that was sent, **Open** reads it as it left. **Use as the base of a new revision** starts again from its lines, when the quote is in the **Counter-proposal** or **Expired** state.

## Step 8: remind, extend or write a quote yourself

A quote that was sent stays valid until its date, that day included. The next day, the [scheduled tasks](/en/settings/scheduled-tasks/) of the shop move it to **Expired** and the buyer can no longer accept it. They then see **Ask the shop for an extension**.

1. Open the quote.
2. To extend it, choose a later date in **Extend the validity until**, then click **Extend**. This works on a **Quoted** or **Expired** quote, and an expired quote goes back to the buyer, who receives the e-mail of the quote again. Extending a quote that is still valid sends no e-mail.

![Extending the validity](../../../../assets/captures/en/orders/negotiate-quotes/extend.png)

3. To nudge the buyer about a **Quoted** quote, click **Remind the buyer**. The e-mail of the quote is sent again and the date appears in **Last reminder**. A reminder never leaves by itself.
4. To start from an existing quote, click **Duplicate**.

You can also write a quote for a customer who did not ask for one.

5. Open the sheet of the customer in **Customers**.
6. Click **Create a quote**, then price it as in step 4.

![The Create a quote button on a customer sheet](../../../../assets/captures/en/orders/negotiate-quotes/customer-quote.png)

A guest customer, with no account, has no quote, and neither has an anonymized customer. For a customer attached to a company, the role must give the permission to ask for quotes. The **Company administrator** and **Buyer** roles have it.

## The result

Each quote appears in **Orders**, **Quotes** with its state, its total and its validity date. When the buyer accepts and pays, a single order is created at the prices of the last revision sent, and the sheet of the quote links to it. If that order is cancelled, the quote becomes **Accepted** again and the buyer can place it again.
