---
translatedFrom: '5c193a773e3d'
title: Define return reasons
description: Choose the reasons your customers can give when they ask to send a product back, add new ones, translate them or remove them from the list.
sidebar:
  order: 155
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:orders/return-reasons
  - thelia-templates/default-twig:configuration/index.html.twig:53
  - thelia-templates/default-twig:configuration/order-return-reason/list.html.twig:21
  - thelia-templates/default-twig:configuration/order-return-reason/list.html.twig:26
  - thelia-templates/default-twig:configuration/order-return-reason/list.html.twig:34
  - thelia-templates/default-twig:configuration/order-return-reason/list.html.twig:37
  - thelia-templates/default-twig:configuration/order-return-reason/list.html.twig:38
  - thelia-templates/default-twig:configuration/order-return-reason/list.html.twig:46
  - thelia-templates/default-twig:configuration/order-return-reason/list.html.twig:74
  - thelia-templates/default-twig:configuration/order-return-reason/list.html.twig:88
  - thelia-templates/default-twig:configuration/order-return-reason/edit.html.twig:24
  - thelia-templates/default-twig:configuration/order-return-reason/edit.html.twig:48
  - thelia-templates/default-twig:src/Form/OrderReturn/OrderReturnReasonType.php:42
  - thelia-templates/default-twig:src/Form/OrderReturn/OrderReturnReasonType.php:46
  - thelia-templates/default-twig:src/Form/OrderReturn/OrderReturnReasonType.php:50
  - thelia-templates/default-twig:src/Form/OrderReturn/OrderReturnReasonType.php:65
  - thelia-templates/default-twig:src/Controller/Configuration/OrderReturnReasonController.php:74
  - thelia-templates/default-twig:src/Controller/Configuration/OrderReturnReasonController.php:91
  - thelia-templates/default-twig:src/Controller/Configuration/OrderReturnReasonController.php:159
  - thelia-templates/default-twig:src/Controller/Configuration/OrderReturnReasonController.php:183
  - thelia-templates/default-twig:src/Controller/Configuration/OrderReturnReasonController.php:300
  - thelia/thelia:core/lib/Thelia/Action/OrderReturnReason.php:50
  - thelia/thelia:core/lib/Thelia/Action/OrderReturnReason.php:84
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/OrderReturnComposer.php:110
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/OrderReturnComposer.php:121
  - thelia/thelia:setup/insert.sql:2217
  - thelia/thelia:setup/insert.sql:15994
  - thelia-templates/flexy:components/Forms/OrderReturn/Request.php:93
  - thelia-templates/flexy:components/Forms/OrderReturn/Request.html.twig:58
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:460
  - thelia-templates/flexy:components/Forms/OrderReturn/Request.html.twig:65
---

A return reason is the reason a customer picks from a list when they ask to send a product back to you, for example "Defective product" or "Wrong size". The choice appears on every request, so you know why items come back.

**Before you start:** returns must be turned on, see [Turn on product returns](/en/orders/enable-returns/). While they are off, the **Return reasons** card does not appear and the list address shows a page not found.

Five reasons exist after installation: **Product not as described**, **Defective product**, **Wrong item received**, **No longer needed** and **Other**.

## Step 1: open the list of reasons

1. In the left menu, click **Configuration**.
2. In the **Order path** section, click the **Return reasons** card.

![The Return reasons card in the Configuration page](../../../../assets/captures/en/orders/return-reasons/configuration-card.png)

## Step 2: read the list

The **Return reasons management** page shows one reason per line.

![List of return reasons](../../../../assets/captures/en/orders/return-reasons/list.png)

- **Title**: the text the customer reads in the drop-down list.
- **Code**: a stable identifier, useful only if a tool connected to your store needs one, for example `defective`. It can stay empty.
- **Offered to the customer**: **Yes** if the reason appears in the customer's form, **No** if it is set aside.
- **Returns**: the number of return requests that chose this reason.
- **Position**: the order in which the customer sees the reasons.

To change the order, drag a line by the handle on its left and drop it in its new place. The customer sees the reasons in that order.

## Step 3: add a reason

1. Click **Add a new return reason**.
2. In **Return reason name**, type what the customer will read, for example `Wrong size`. This field is required.
3. In **Return reason code**, type a short code, for example `wrong_size`, or leave the field empty.
4. Leave **Offered to the customer** ticked so the reason appears in the customer's form right away.
5. Click **Create**.

![Window to create a return reason](../../../../assets/captures/en/orders/return-reasons/create.png)

The new reason goes last in the list. The title is saved in the language of the back office you are using at that moment, so translate it in the next step.

## Step 4: edit or translate a reason

1. On the reason's line, click the pencil icon in the **Actions** column.
2. At the top right, open the language menu (for example **EN**) and choose the language to fill in.
3. In **Return reason name**, type the title in that language, for example `Parcel damaged on arrival` for English.
4. Click **Save**.

![Page to edit a return reason](../../../../assets/captures/en/orders/return-reasons/edit.png)

Each customer sees the title in the language of their store. An English customer reads `Parcel damaged on arrival` and a French customer reads `Colis abîmé à l'arrivée`. Fill in the title in every language your store uses.

The **Detailed description** field is for your own notes. The customer's form does not show it.

## Step 5: remove a reason

- To hide it without losing it, open it, untick **Offered to the customer**, then click **Save**. Requests already made keep it, and you can tick it again later.
- To delete it, click the trash icon in the **Actions** column and confirm. Returns that had chosen it keep its label, so they do not lose their reason.

## The result

The reason appears in the **Return reasons** list. The customer picks it in the return request form of their order, in the **Reason for the return** list, and you then read it on the request, as described in [Handle a customer return](/en/orders/handle-return/).
