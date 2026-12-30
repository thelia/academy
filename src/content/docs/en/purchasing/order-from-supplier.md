---
translatedFrom: '13cc39a2652b'
title: Order from a supplier and receive the goods
description: Prepare a purchase order, send it to the supplier by e-mail, note its confirmation, then receive the goods to bring your stock up to date.
sidebar:
  order: 200
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:purchasing/order-from-supplier
  - thelia-templates/default-twig:purchasing/supplier-order/list.html.twig:50
  - thelia-templates/default-twig:purchasing/supplier-order/list.html.twig:101
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:53
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:58
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:64
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:70
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:98
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:104
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:122
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:188
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:216
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:220
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:236
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:244
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:267
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:284
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:319
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:336
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:347
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:385
  - thelia-templates/default-twig:catalog/product/_suppliers_tab.html.twig:140
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Enum/SupplierOrderState.php:23
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SupplierOrderService.php:79
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SupplierOrderService.php:343
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SupplierOrderSender.php:29
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SupplierOrderSender.php:67
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SupplierOrderReceiver.php:42
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SupplierOrderReceiver.php:68
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SupplierOrderReceiver.php:144
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/ExpectedQuantityReader.php:26
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/RestockDateUpdater.php:20
---

A supplier order is the purchase order you send to a supplier to restock. The shop prepares it, sends it by e-mail, then updates your stock when the goods arrive.

For example, you order 4 blue Nigel sofas from Maison Dupont, and they arrive in two deliveries.

**Before you start:** the supplier exists, with its order e-mail, and is linked to the combinations to order. See [Create your suppliers and link them to your products](/en/purchasing/create-suppliers/).

## Step 1: create the order

1. In the left menu, click **Purchasing**, then **Supplier orders**.
2. Click **New order**.
3. In **Supplier**, choose the supplier.
4. Click **Create**.

![New supplier order window, with the supplier chosen](../../../../assets/captures/en/purchasing/order-from-supplier/create.png)

The order is written in the currency of the supplier. It has a reference and the **Draft** state: nothing is sent yet. The **To order** screen also creates these drafts for you (see [Know what to order](/en/purchasing/know-what-to-order/)). The shop can also create them at each sale, as the same page explains.

## Step 2: add the articles

1. In **Add an article**, type a reference, a name or an EAN code (the barcode of the product). Choose the combination in the list that opens.
2. If needed, type the **Quantity (optional)** before choosing the article.
3. To change a quantity afterwards, edit it on the row.

![Draft order, with the article search field highlighted](../../../../assets/captures/en/purchasing/order-from-supplier/draft.png)

The supplier reference and the price come from the link of the combination. The quantity is raised to the minimum of the supplier, then rounded up to its pack. If you ask for 3 pieces from a supplier that sells by 2, the row carries 4.

Under the rows, the total excluding taxes updates. When the supplier has a minimum order, a message warns you that you are under it, but the order can still be sent. With a free shipping threshold, the screen shows what is left to reach it.

## Step 3: send the purchase order

1. At the top of the order, click **Purchase order (PDF)** to check the document.
2. Click **Send**.
3. In the window, write a **Message** for the supplier if needed.
4. Leave **Send a copy to the shop** ticked if you want to receive the same e-mail.
5. Click **Send**.

![Send the purchase order window](../../../../assets/captures/en/purchasing/order-from-supplier/send.png)

The purchase order goes as a PDF to the supplier's **Order e-mail** address. The order moves to **Sent**, with its sending date, and the expected arrival date of each row is computed. The shop takes the own lead time of the row, else the one of the supplier, else the default lead time of the shop. The closure days of the supplier are not counted.

If you entered and saved a date in **Expected on** before sending, all the rows take that date instead.

Without an order e-mail, sending is refused and you need to add it on the supplier sheet. If you placed the order another way (phone, supplier portal), click **Mark as sent**. The order changes state without sending any e-mail.

## Step 4: note the supplier's confirmation

When the supplier confirms, note its quantities and dates, because the shop uses them to know what is coming and when.

1. In the **Confirmation of the supplier** block, click **Show**.
2. Fill in the **Date of the acknowledgement** and the **Reference of the acknowledgement**.
3. On each row, fill in the **Confirmed quantity** and the **Confirmed date**.
4. Click **Save the confirmation**.

![Confirmation of the supplier block opened, with the confirmed date of a row](../../../../assets/captures/en/purchasing/order-from-supplier/confirmation.png)

A row expects the confirmed quantity, or the ordered one when nothing is confirmed, minus what is already received. Its arrival date is the confirmed date. When this date differs from the planned one, the row carries the **Confirmed** tag.

## Step 5: receive the goods

1. Open the order in **Supplier orders**.
2. In the **Reception** block, type on each row what arrived in **Received now**. You can also scan an EAN code, and each scan adds one piece to the row.
3. Click **Receive**.

If everything arrived, click **Receive everything**.

![Reception block: ordered, already received, still expected and received now](../../../../assets/captures/en/purchasing/order-from-supplier/reception.png)

Before you confirm, look at the **Recalculate the average cost** box. It is ticked at the start. The cost of each article becomes the average of your stock and of what arrives, according to the quantities.

For example, you have 100 pieces at €3.00 and you receive 10 at €4.50. The cost becomes about €3.14, not €4.50.

- Untick the box to keep the cost as it is.
- A line without a price does not change the cost.
- Without a known cost, or with an empty or negative stock, the price received becomes the cost.
- A price in another currency is first converted into the shop's currency.
- The calculation does not count the stock held by a single point of sale.

The box only appears with the right to change purchase prices.

The stock of the combinations goes up by what you typed. You can type more than expected, because the surplus is accepted. Each reception is dated and signed in the **Receptions** block.

![Receptions block: date, person, rows and state](../../../../assets/captures/en/purchasing/order-from-supplier/received.png)

To undo a typing mistake, click **Cancel the last reception**. It takes the added stock back out, even if it has been sold since, and puts the order back in the state it was in. The cost from before the reception comes back too, unless it has changed since.

## Step 6: follow the state of the order

The order goes through these states, which you can filter in the list of orders:

- **Draft**: being prepared, nothing is sent.
- **Sent**: sent to the supplier, nothing is received.
- **Partially received**: part of it arrived, the rest is expected.
- **Fully received**: everything that was ordered, or confirmed, arrived.
- **Closed**: a partially received order whose remainder you gave up.
- **Cancelled**: given up before anything was received.

![List of supplier orders, with their state, total and expected date](../../../../assets/captures/en/purchasing/order-from-supplier/list.png)

To give up what will not arrive, click **Close the order** on a partially received order. To give up an order where nothing arrived, click **Cancel the order**.

An order whose expected date has passed carries the **Late** tag. The **Late only** box of the list shows only those.

## Tell your customers when the stock is back

If customers ordered on preorder (see [Sell on preorder and follow your stock](/en/catalog/sell-on-preorder/)), the restock date they see can follow your supplier orders. In the header of the order, the **Update the restock date of the preorder articles** box is ticked by default. The restock date of the combinations of the order becomes the nearest expected arrival date among your sent orders.

On a product sheet, the **Suppliers** tab shows **Ordered** next to a combination, followed by the quantity on its way. What is still only in a draft is tagged **in draft**.

## The result

Your order is in **Supplier orders** with its state, and the stock of your products reflects what you received.
