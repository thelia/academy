---
translatedFrom: '90652229381a'
title: Show the terms and conditions at payment
description: Set the boxes the customer sees before paying, such as acceptance of the terms and conditions of sale.
sidebar:
  order: 116
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/checkout-consents
  - thelia-templates/default-twig:configuration/index.html.twig:75
  - thelia-templates/default-twig:configuration/consent/list.html.twig:35
  - thelia-templates/default-twig:configuration/consent/edit.html.twig:36
  - thelia-templates/default-twig:configuration/consent/edit.html.twig:62
  - thelia-templates/default-twig:src/Controller/Configuration/ConsentController.php:162
  - thelia-templates/default-twig:src/Controller/Configuration/ConsentController.php:178
  - thelia-templates/default-twig:src/Controller/Configuration/ConsentController.php:302
  - thelia-templates/default-twig:src/Controller/Configuration/ConsentController.php:370
  - thelia-templates/default-twig:src/Form/Configuration/ConsentType.php:41
  - thelia-templates/default-twig:src/Form/Configuration/ConsentType.php:57
  - thelia-templates/default-twig:order/detail.html.twig:609
  - thelia/thelia:core/lib/Thelia/Model/Consent.php:37
  - thelia/thelia:setup/thelia.sql:3975
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/ConsentProvider.php:29
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/ConsentProvider.php:51
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/ConsentProvider.php:109
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/ConsentGuard.php:47
  - thelia/thelia:core/lib/Thelia/Core/Content/Slot/NativeContentSlotResolver.php:139
  - thelia/thelia:core/lib/Thelia/Core/Content/Slot/NativeContentSlotResolver.php:169
  - thelia-templates/flexy:components/Organisms/Payment/Base.html.twig:136
  - thelia-templates/flexy:components/Organisms/Payment/Base.html.twig:155
  - thelia-templates/flexy:components/Organisms/Payment/Base.php:386
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:94
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:95
---

A consent is a box the customer must tick before paying, for example to accept your terms and conditions of sale. For each order, the store keeps a record of what the customer accepted.

**Before you start:** you need an administrator account. So that the customer can read the full text, first create a content page that holds it, such as **Terms and Conditions**, and publish it.

## Step 1: open the list

1. In the left menu, click **Configuration**.
2. In the **Checkout** group, click **Checkout consents**.

![Checkout consents card in the configuration](../../../../assets/captures/en/settings/checkout-consents/menu.png)

A first consent is installed with the store, the one for the terms and conditions of sale. Its code is `terms_and_conditions`.

![List of checkout consents](../../../../assets/captures/en/settings/checkout-consents/list.png)

Its columns:

- **Title**: the sentence the customer sees next to the box.
- **Code**: a short name, specific to the store, that identifies the consent.
- **Mandatory**: a tick means the customer cannot order without ticking the box.
- **Active**: a tick means the box is shown. Click the icon to turn it on or off, and the change is saved at once.
- **Position**: the display order. Drag a line by its handle to move it, and the new order is saved when you release.

## Step 2: edit a consent

1. On the consent's line, click the edit button (the pencil) in the **Actions** column.

![Edit page of the terms and conditions consent](../../../../assets/captures/en/settings/checkout-consents/edit.png)

2. In **Title**, write the sentence shown next to the box, for example `I have read and accept the terms and conditions of sale`.
3. In **Description**, add if needed a short text shown under the box, for example `You can also find these conditions in the store footer.` It is plain text, without formatting.
4. In **Linked content**, choose the page that holds the full text, for example **Terms and Conditions (#2)**. The list only offers published contents, but the one you have already chosen stays in it even if you take it offline.
5. Set the two switches:
   - **This consent is mandatory**: the customer must tick the box to order.
   - **This consent is active**: the box is shown.
6. Click **Save**.

The **Code** field is greyed out, because it can no longer be changed once the consent is created.

To write the text in another language, open the language selector under the page title, then repeat with **Title** and **Description**.

The store needs the terms and conditions consent, so you cannot delete it. You can still turn it off or make it optional.

## Step 3: add a consent

Add a consent for another box to tick, for example the confirmation of legal age for a wine shop.

1. On the list, click **Add a new consent**.
2. In **Code**, enter a short name, for example `legal_age`. You will not be able to change it later.
3. In **Title**, enter the sentence to display, for example `I certify that I am over 18`.
4. If needed, fill in **Description** and **Linked content**, as in the previous step.
5. Tick **This consent is mandatory** if the customer must absolutely tick the box.
6. Leave **This consent is active** ticked so that the box is shown.
7. Click **Create**.

![Create a new consent window](../../../../assets/captures/en/settings/checkout-consents/create.png)

To remove a box you created, turn it off in the **Active** column, or click the delete button in the list and confirm. In both cases, the answers already collected stay on past orders.

## What the customer sees

At the payment step, under the heading **Before placing your order**, the customer finds one box per active consent, in the order of the **Position** column. A mandatory box is marked as required.

If a content is linked and published, a **Read** link opens next to the box in a new tab. The **Description** appears under the box. As long as a mandatory box is not ticked, the store refuses the order.

This display is that of the Flexy theme. If your store uses another theme, check it by placing a test order.

## The result

The boxes you turned on appear at payment. To know what a customer accepted, open the page of their order, where the **Consents** block shows the text and the date of the answer.
