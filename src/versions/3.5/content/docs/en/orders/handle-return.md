---
translatedFrom: '230cad6fa3a1'
title: Handle a customer return
description: Read a return request, accept or refuse it, note the arrival of the parcel and close the file, or open a return yourself.
sidebar:
  order: 160
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/handle-return
  - thelia-templates/default-twig:src/Controller/Order/OrderReturnController.php:79
  - thelia-templates/default-twig:src/Controller/Order/OrderReturnController.php:153
  - thelia-templates/default-twig:src/Controller/Order/OrderReturnController.php:192
  - thelia-templates/default-twig:src/Controller/Order/OrderReturnController.php:260
  - thelia-templates/default-twig:src/Controller/Order/OrderReturnController.php:307
  - thelia-templates/default-twig:src/Controller/Order/OrderReturnController.php:416
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:230
  - thelia-templates/default-twig:order-return/list.html.twig:19
  - thelia-templates/default-twig:order-return/list.html.twig:45
  - thelia-templates/default-twig:order-return/list.html.twig:75
  - thelia-templates/default-twig:order-return/list.html.twig:94
  - thelia-templates/default-twig:order-return/list.html.twig:112
  - thelia-templates/default-twig:order-return/list.html.twig:124
  - thelia-templates/default-twig:order-return/list.html.twig:134
  - thelia-templates/default-twig:order-return/list.html.twig:176
  - thelia-templates/default-twig:order-return/detail.html.twig:51
  - thelia-templates/default-twig:order-return/detail.html.twig:86
  - thelia-templates/default-twig:order-return/detail.html.twig:129
  - thelia-templates/default-twig:order-return/detail.html.twig:165
  - thelia-templates/default-twig:order-return/detail.html.twig:205
  - thelia-templates/default-twig:order-return/detail.html.twig:211
  - thelia-templates/default-twig:order-return/reception.html.twig:27
  - thelia-templates/default-twig:order-return/reception.html.twig:42
  - thelia-templates/default-twig:order-return/reception.html.twig:50
  - thelia-templates/default-twig:order-return/reception.html.twig:51
  - thelia-templates/default-twig:order/_returns_card.html.twig:16
  - thelia-templates/default-twig:order/_return_open_modal.html.twig:25
  - thelia-templates/default-twig:order/_return_open_modal.html.twig:52
  - thelia-templates/default-twig:order/_return_open_modal.html.twig:71
  - thelia-templates/default-twig:src/Service/OrderReturn/OrderReturnDetailPresenter.php:50
  - thelia-templates/default-twig:src/Service/OrderReturn/OrderReturnDetailPresenter.php:200
  - thelia-templates/default-twig:src/Service/OrderReturn/OrderReturnListRowPresenter.php:345
  - thelia-templates/default-twig:src/Service/OrderReturn/OrderReturnFilters.php:53
  - thelia-templates/default-twig:src/Service/OrderReturn/OrderReturnFilters.php:128
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:324
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:454
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/OrderReturnStateMachine.php:37
  - thelia/thelia:core/lib/Thelia/Action/OrderReturn.php:144
  - thelia/thelia:core/lib/Thelia/Action/OrderReturn.php:214
  - thelia/thelia:core/lib/Thelia/Action/OrderReturn.php:236
  - thelia/thelia:core/lib/Thelia/Action/OrderReturn.php:282
  - thelia/thelia:core/lib/Thelia/Action/OrderReturn.php:308
  - thelia/thelia:core/lib/Thelia/Action/OrderReturn.php:313
  - thelia/thelia:core/lib/Thelia/Action/OrderReturn.php:494
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/EventListener/SendOrderReturnStatusEmailListener.php:49
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/RefundAmountCalculator.php:26
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/RefundAmountCalculator.php:40
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/RefundAmountCalculator.php:155
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/ReturnEligibilityChecker.php:165
  - thelia/thelia:core/lib/Thelia/Model/OrderReturn.php:34
  - thelia/thelia:setup/insert.sql:2208
  - thelia/thelia:setup/insert.sql:2325
  - thelia-templates/email:order_return_status_changed.html.twig:20
  - thelia-templates/flexy:components/Organisms/OrderReturn/Block.html.twig:15
  - thelia-templates/flexy:components/Forms/OrderReturn/Request.html.twig:20
  - thelia-templates/flexy:components/Forms/OrderReturn/Request.html.twig:75
---

A return is a request from a customer who is sending back a product they already received. This tutorial follows one request from start to finish. You read it, you answer yes or no, you note that the parcel arrived, then you close the file.

**Before you start:** returns must be turned on, see [Turn on product returns](/en/orders/enable-returns/). To complete the reasons offered to the customer, see [Define return reasons](/en/orders/return-reasons/). A request arrives when a customer clicks **Request a return** on their order page, or when you open it yourself (step 6).

## Step 1: open the list of returns

In the left menu, click **Orders**, then **Returns**.

![List of returns](../../../../assets/captures/en/orders/handle-return/list.png)

Each line is a request:

- **Order**: the order reference, then the return reference (it starts with `RET`) and the date of the request.
- **Customer**, **Products** and **Reason**: who sends back what and why.
- **Expected resolution**: what the customer wants. The three possible choices are **Refund**, **Credit note**, meaning credit to spend in your store, and **Exchange**.
- **Status**: where the request stands, see the table below.
- **Refundable**: the amount the return represents, taxes included.

To find a request, type a return or order reference, a name or an email address in **Search**, then click **Apply**. The **All returns**, **Today** and **Last 7 days** buttons limit the list to a period.

![Advanced filters of the list of returns](../../../../assets/captures/en/orders/handle-return/filters.png)

**Advanced filters** adds criteria: **Status** (one or several), **Created between** two dates, **Customer**, **Order** and **Expected resolution**. **Customer** and **Order** only accept a number, the internal number of the record, for example `16`. A reference such as `ORD000000000016` is searched in **Search**.

### The statuses of a return

| Status | What it means | What you can do next |
|---|---|---|
| **Requested** | The customer made the request and you have not handled it yet. | **Accept the return**, **Refuse the return**, **Ask for more information** or **Mark as expired** |
| **Information awaited** | You are waiting for an answer from the customer. | **Put back in the queue** |
| **Accepted** | You said yes, the customer can send the product back. | **Record the reception** or **Mark as expired** |
| **Received** | The parcel has arrived. | **Mark as settled** |
| **Refused**, **Settled**, **Expired** | The file is closed. | Nothing: no more buttons |

Only these transitions exist, so you cannot skip a status or go back after a final one.

A request left at **Requested** without an answer can expire by itself. A shop installed with 3.5 does it after 30 days. An updated shop does not until you set a delay.

When it expires, the customer receives an e-mail and can ask to return the items again, if the return period allows it. You set the number of days in [Turn on product returns](/en/orders/enable-returns/).

## Step 2: read the request

Click the eye icon at the right of the line.

![Return in the Requested status](../../../../assets/captures/en/orders/handle-return/detail-requested.png)

- **What happens next**: the buttons for the next step. They change with the status.
- **Returned items**: each product with the **Requested** quantity, the **Received** quantity, which stays at 0 until the parcel arrives, its **Unit price** and the **Refundable** amount.
- **The customer request**: the **Reason** chosen, the **Expected** resolution and the **Comment**.
- **Refundable amount**: the planned total. It uses the prices actually paid, taxes included, with the share of any discount, a promo code for example, that applied to the returned products. **Postage included** tells you whether delivery costs are refunded too. **On the received quantities** stays at €0.00 until step 4, then the total recorded on the return is recalculated from what actually arrived.
- **Customer**: the name and email address. **View the order** opens the original order.

## Step 3: answer the customer

You have three answers.

1. **Accept the return**: the customer is told by email that they can send the items back. The return moves to **Accepted**.
2. **Ask for more information**: use it when you are missing something, for example a photo. The return moves to **Information awaited** and the email invites the customer to contact you. Once they have answered, click **Put back in the queue** to resume the request.
3. **Refuse the return**: a window opens.

![Window to refuse a return](../../../../assets/captures/en/orders/handle-return/refuse.png)

In **Motive sent to the customer**, explain why, for example `The product has been used, we cannot take it back.` This text is included in the customer's email. Then click **Refuse the return**. A refused return cannot be reopened.

Every status change sends an email to the customer, as long as your store's email sending works: request received, more information asked, accepted, refused, parcel received, file settled, return expired.

## Step 4: note the arrival of the parcel

When the customer's parcel arrives, open the accepted return.

![Return in the Accepted status](../../../../assets/captures/en/orders/handle-return/detail-accepted.png)

1. Click **Record the reception**.
2. In the **Received** column, check the quantity that arrived. It is prefilled with the requested quantity. Lower it if the customer sent back less. It cannot exceed the requested quantity.
3. In the **Condition** column, choose **Good condition** or **Damaged**.
4. In the **Put back in stock** column, leave the box ticked if the product can be resold and has to go back in stock. Untick it otherwise, because choosing **Damaged** does not untick it.
5. Click **Record the reception**.

![Page to record the reception of a return](../../../../assets/captures/en/orders/handle-return/reception.png)

The return moves to **Received** and the refundable amount is recalculated on the received quantities.

The **Put back in stock** box is ticked by default. A store setting, `order_return_restock_mode`, can lock it. Set to `auto`, everything received goes back into stock, and set to `never`, nothing does. A message at the top of the page says so. You find this setting in **Configuration**, on the **Returns** card, as described in [Turn on product returns](/en/orders/enable-returns/).

If the parcel never arrives, click **Mark as expired** from the accepted return. The file is closed.

## Step 5: refund and close the file

On a return in the **Received** status, the **Mark as settled** button moves the return to **Settled** and informs the customer. It does not refund anything and only records that you are done. Make the refund first, from the order, as described in [Refund an order's payment](/en/orders/refund-order-payment/). If the customer asked for a credit note, see [Grant a credit note and let customers spend it](/en/orders/pay-with-credit-notes/).

## Step 6: open a return yourself

If a customer tells you by phone that they are sending a parcel back, you can create the request for them.

1. Open the order, then find the **Returns** block.
2. Click **Open a return**.
3. In **Quantity**, type the number of items sent back, line by line. **Still returnable** shows what remains possible.
4. In **Reason**, choose the reason, or leave **No reason given**.
5. In **Comment**, note what the customer told you.
6. Tick **Refund the postage too** if you also refund delivery costs.
7. Click **Open the return**.

![Returns block of an order](../../../../assets/captures/en/orders/handle-return/order-card.png)

![Window to open a return](../../../../assets/captures/en/orders/handle-return/open-return.png)

The button only appears if a product is still returnable on the order. The return deadline only applies to the customer, so you can open a return even if it has passed. The return carries the mention **Opened by the merchant**. It starts in the **Requested** status, so you still have to accept it.

## The result

The request appears in **Returns** with its status, the customer receives an email at each step, and the original order shows the return in its **Returns** block.
