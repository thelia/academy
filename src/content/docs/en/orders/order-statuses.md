---
translatedFrom: 'a297bdc34c37'
title: Customize order statuses
description: Add an order status, set its color, choose where an order can move from and to, and attach an automatic action to it.
sidebar:
  order: 140
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/order-statuses
  - thelia-templates/default-twig:configuration/index.html.twig:69
  - thelia-templates/default-twig:configuration/index.html.twig:73
  - thelia-templates/default-twig:configuration/order-status/list.html.twig:23
  - thelia-templates/default-twig:configuration/order-status/list.html.twig:29
  - thelia-templates/default-twig:configuration/order-status/list.html.twig:42
  - thelia-templates/default-twig:configuration/order-status/list.html.twig:47
  - thelia-templates/default-twig:configuration/order-status/list.html.twig:100
  - thelia-templates/default-twig:configuration/order-status/edit.html.twig:76
  - thelia-templates/default-twig:configuration/order-status/_transitions_tab.html.twig:6
  - thelia-templates/default-twig:configuration/order-status/_transitions_tab.html.twig:13
  - thelia-templates/default-twig:configuration/order-status/_actions_tab.html.twig:5
  - thelia-templates/default-twig:configuration/order-status/_actions_tab.html.twig:22
  - thelia-templates/default-twig:configuration/order-status/_actions_tab.html.twig:68
  - thelia-templates/default-twig:src/Form/Order/OrderStatusType.php:41
  - thelia-templates/default-twig:src/Form/Order/OrderStatusType.php:50
  - thelia-templates/default-twig:src/Form/Order/OrderStatusType.php:67
  - thelia-templates/default-twig:src/Controller/Configuration/OrderStatusController.php:143
  - thelia-templates/default-twig:src/Controller/Configuration/OrderStatusController.php:341
  - thelia-templates/default-twig:src/Controller/Configuration/OrderStatusController.php:460
  - thelia-templates/default-twig:src/Controller/Configuration/OrderStatusController.php:519
  - thelia-templates/default-twig:src/Service/OrderStatus/OrderStatusTransitionsContextBuilder.php:57
  - thelia-templates/default-twig:src/Service/OrderStatus/OrderStatusActionPresenter.php:59
  - thelia-templates/default-twig:src/Service/OrderStatus/OrderStatusActionPresenter.php:131
  - thelia-templates/default-twig:src/Service/OrderStatus/OrderStatusActionPresenter.php:134
  - thelia-templates/default-twig:src/Repository/OrderStatusRepository.php:64
  - thelia/thelia:core/lib/Thelia/Action/OrderStatus.php:64
  - thelia/thelia:core/lib/Thelia/Action/OrderStatus.php:68
  - thelia/thelia:core/lib/Thelia/Action/OrderStatus.php:105
  - thelia/thelia:core/lib/Thelia/Action/OrderStatus.php:116
  - thelia/thelia:core/lib/Thelia/Action/OrderStatus.php:131
  - thelia/thelia:core/lib/Thelia/Model/OrderStatus.php:153
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderStatusTransitionGraph.php:39
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderStatusTransitionGraph.php:50
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderStatusTransitionGraph.php:97
  - thelia/thelia:core/lib/Thelia/Domain/Order/StatusAction/OrderStatusActionRunner.php:234
  - thelia/thelia:core/lib/Thelia/Domain/Order/StatusAction/Effect/AllocateInvoiceRefAction.php:12
  - thelia/thelia:core/lib/Thelia/Domain/Order/StatusAction/Effect/AbstractEmailAction.php:30
  - thelia/thelia:core/lib/Thelia/Domain/Order/StatusAction/Effect/AdjustStockAction.php:25
  - thelia/thelia:setup/thelia.sql:2047
  - thelia/thelia:core/lib/Thelia/Action/Order.php:589
  - thelia/thelia:core/lib/Thelia/Action/Order.php:434
  - thelia/thelia:core/lib/Thelia/Domain/Order/EventListener/SendShippingEmailListener.php:68
  - thelia-templates/default-twig:src/Service/Order/OrderStatusChangeContextBuilder.php:70
  - thelia-templates/default-twig:order/detail.html.twig:46
  - thelia/thelia:setup/insert.sql:2190
  - thelia/thelia:setup/insert.sql:2200
  - thelia/thelia:setup/insert.sql:2205
  - thelia/thelia:setup/insert.sql:2228
  - thelia-templates/default-twig:order/detail.html.twig:28
  - thelia-templates/default-twig:order/list.html.twig:78
  - thelia-templates/default-twig:order/list.html.twig:425
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:194
  - thelia-templates/default-twig:components/Dashboard/Dashboard.html.twig:91
  - thelia-templates/default-twig:customer/edit.html.twig:452
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderStatusCatalog.php:64
  - thelia-templates/default-twig:src/Service/OrderStatus/OrderStatusTransitionsContextBuilder.php:42
  - thelia/thelia:core/lib/Thelia/Domain/Order/EventListener/StockOperationActionListener.php
---

An order status tells you where an order stands, for example paid or sent. Thelia ships eight. You can add your own, such as "Ready for pickup" if you hand parcels over in person, and decide what happens when an order enters it.

**Before you start:** you need an account with access to the configuration. To change the status of an order, see [Move an order forward](/en/orders/process-order/).

## Step 1: open the list of statuses

1. In the menu, click **Configuration**.
2. In the **Checkout** group, click **Order status**.

![List of order statuses](../../../../assets/captures/en/orders/order-statuses/list.png)

Each row is a status:

- **Title**: the name shown in the back office.
- **Code**: the technical name of the status, which Thelia and modules use to recognize it, for example `paid`. Two statuses cannot have the same code.
- **Color**: the color of the status label, wherever the back office shows it: order list, order page, customer page, menu and dashboard.
- **Orders**: the number of orders in this status. Clicking the number opens the list of those orders.
- **Position**: the order in which statuses are offered, for example in an order's drop-down list.

The first six statuses (from **Not paid** to **Refunded**) are protected, because Thelia relies on them to know whether an order is paid, sent or canceled. They have no delete button and their code does not change. **Partially shipped** and **Awaiting capture** are added at installation without being protected, so you can delete them.

## Step 2: create a status

1. Click **Add a new order status**.
2. In **Order status name**, enter the name, for example `Ready for pickup`.
3. In **Order status code**, enter a code in lowercase, with no accents or spaces, for example `ready_for_pickup`. Each code must differ from the existing ones.
4. In **Equivalent to**, choose how Thelia should treat this status (see below). For "Ready for pickup", choose **Processing**.
5. In **Color**, enter a color code, for example `#2e86de` (a blue).
6. Click **Create**.

![Dialog for creating a status](../../../../assets/captures/en/orders/order-statuses/create.png)

The color must have exactly six digits or letters from a to f after the hash sign, or the form refuses it. The new status goes last in the list.

### What "Equivalent to" is for

Thelia triggers some operations depending on what a status means. For example, the products of a paid order can leave the stock, and the customer is told when their order is sent. Thelia cannot guess the meaning of a status you invent, so this field tells it. If you choose **Processing**, orders in your status are handled as orders being processed.

The choices are **Not paid**, **Paid**, **Processing**, **Sent**, **Canceled** and **Refunded**. If you choose **Nothing, this status stands for itself**, Thelia gives it none of the meanings of the six base statuses.

Among the statuses shipped with Thelia, **Partially shipped** is equivalent to **Paid** and **Awaiting capture** is equivalent to **Not paid**.

## Step 3: edit a status

1. In the list, click the pencil on the status row.
2. In the **General** tab, change the fields you want.
3. Click **Save**.

![General tab of a status](../../../../assets/captures/en/orders/order-statuses/edit-general.png)

- The name and the three text areas (**Summary**, **Detailed description**, **Conclusion**) are saved per language. The language menu at the top right of the tab chooses the language you are editing. These three areas are optional and none of the bundled themes displays them.
- On a protected status, the **Equivalent to** field does not exist, and the code you enter is ignored, because the status keeps its original code.

![General tab of a protected status](../../../../assets/captures/en/orders/order-statuses/edit-protected.png)

## Step 4: choose where an order can go

By default, an order can move from any status to any other. The **Transitions** tab lets you limit this. A transition is a move from one status to another.

1. Open the status, then the **Transitions** tab.
2. Tick the statuses that an order in this status may move to.
3. Click **Save the transitions**.

While nothing is ticked, the **Free status** label is shown and the order can go anywhere.

![Transitions of a free status](../../../../assets/captures/en/orders/order-statuses/transitions-free.png)

As soon as a box is ticked, the label becomes **Restricted** and only the ticked statuses remain possible. For example, from a "Fraud check" status, you only allow **Paid** and **Canceled**.

![Transitions of a restricted status](../../../../assets/captures/en/orders/order-statuses/transitions-restricted.png)

- The rule applies wherever a status can change: back office, API (the software connected to your shop), payment modules and scheduled tasks (the jobs the shop runs by itself). To free the status, untick all the boxes, then click **Save the transitions**. A status that has an **Equivalent to** also follows the transitions of that base status. It becomes free again only if no box is ticked on that base status either.
- Allowing a base status also allows the statuses that declare themselves equivalent to it. In the screenshot, **Paid** is ticked and so is **Partially shipped**, because it is equivalent to **Paid**.
- If no transition leads to a status and no other status is free, a **No transition leads to: …** warning appears on the list and on this tab. No order could then reach that status. Add a transition to it, or leave a status free.

To move an order along a path this rule forbids, see [Force a status outside the allowed transitions](/en/orders/force-status/).

## Step 5: add an automatic action

An action is a task that Thelia performs by itself when an order enters the status. You set it in the **Actions** tab.

![Actions tab of a status](../../../../assets/captures/en/orders/order-statuses/actions.png)

The table lists the status actions: **Run order**, **Trigger**, **Action**, **Settings**, **Failures** and **Active**. Actions run in this order, once the status is saved. Drag a row to change the order.

1. Click **Add an action**.
2. In **Trigger**, choose when the action starts:
   - **When an order enters this status, whatever it comes from**;
   - **Only when an order comes from a given status**: a **Coming from** list appears to choose that status;
   - **When an order in this status is edited (e-mail only)**.
3. In **Action**, choose what should happen.
4. Fill in the setting that appears, if there is one.
5. Click **Add**.

![Dialog for adding an action](../../../../assets/captures/en/orders/order-statuses/add-action.png)

The available actions:

| Action | What it does | Setting |
|---|---|---|
| **Send an e-mail to the customer** | Sends a message to the customer, in their language | **Message**: one of the shop's e-mail templates |
| **Send an e-mail to the shop managers** | Sends a message to the shop team | **Message**: one of the shop's e-mail templates |
| **Adjust the stock** | Puts the ordered quantities back in stock, takes them out or leaves the stock as it is | **Stock operation**, and payment or delivery modules if needed |
| **Number the invoice** | Gives the order an invoice number, if it has none | none |
| **Give the coupons back** | Gives back to their promo codes the uses the order consumed | none |

The **Adjust the stock** action replaces Thelia's usual rule for the status changes it covers. It offers three choices in **Stock operation**: **Put the ordered quantities back in stock**, **Take the ordered quantities out of stock** and **Leave the stock as it is**.

Two optional lists limit it to some orders: **Only for the orders paid with** and **Only for the orders delivered by**. An action limited to a module that was deleted or switched off is ignored, and the back office says so.

To know in advance what will happen to the stock, use the **Check the stock operation of a status change** block, under the table:

1. In **Order reference**, choose or type an order.
2. In **Move it to**, choose the status.
3. Click **Check**.

The result appears under these fields. Neither the stock nor the order changes.

The **Message** field lists the e-mail templates by their internal name. Their text is edited in [Change the text of the e-mails sent to customers](/en/settings/email-templates/).

The **Active** column turns an action on or off without deleting it. Thelia ships four actions already created, which reproduce what it does by itself: number the invoice on entering **Paid**, and give the coupons back on entering **Not paid**, **Canceled** and **Refunded**. They are inactive so that nothing is done twice. Do not turn them on without a reason.

An action that fails, such as an e-mail that is not sent, does not undo the status change, and the following actions still run. The failure appears in the **Failures** column and in the **Latest failures** block under the table. **Adjust the stock** is the exception, because this action applies together with the status change. If there is not enough stock, the change is refused.

## Step 6: change the order or delete a status

- **Order:** in the list, drag a row by the handle on the left. The new position is saved at once.
- **Deletion:** click the trash can on the row, then confirm. A protected status has no trash can. Thelia also refuses to delete a status that still has orders, and shows a message that explains why. Deleting a status also removes the transitions and actions that mention it.

## The result

The new status appears in the list, with its color. It is offered in an order's drop-down list, unless the transitions of the order's current status do not allow it. The moves you limited apply as soon as you save.
