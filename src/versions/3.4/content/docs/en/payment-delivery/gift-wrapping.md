---
translatedFrom: '6a27df9208bd'
title: Offer gift wrapping
description: Create a gift wrapping, set its price and activate it so the customer can add it to their order.
sidebar:
  order: 110
thelia: '3.4'
verified: 2026-12-11
sources:
  - capture:payment-delivery/gift-wrapping
  - thelia-templates/default-twig:configuration/index.html.twig:52
  - thelia-templates/default-twig:configuration/gift-wrapping/list.html.twig
  - thelia-templates/default-twig:configuration/gift-wrapping/list.html.twig:30
  - thelia-templates/default-twig:configuration/gift-wrapping/edit.html.twig
  - thelia-templates/default-twig:configuration/gift-wrapping/edit.html.twig:26
  - thelia-templates/default-twig:src/Form/Configuration/GiftWrappingType.php:45
  - thelia-templates/default-twig:src/Form/Configuration/GiftWrappingType.php:65
  - thelia-templates/default-twig:src/Controller/Configuration/GiftWrappingController.php:86
  - thelia-templates/default-twig:src/Controller/Configuration/GiftWrappingController.php:154
  - thelia-templates/default-twig:src/Controller/Configuration/GiftWrappingController.php:170
  - thelia-templates/default-twig:src/Controller/Configuration/GiftWrappingController.php:186
  - thelia-templates/default-twig:order/detail.html.twig:587
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/GiftWrappingProvider.php:56
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/GiftWrappingProvider.php:75
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/GiftWrappingProvider.php:162
  - thelia/thelia:core/lib/Thelia/Model/GiftWrapping.php:44
  - thelia/thelia:core/lib/Thelia/Model/GiftWrapping.php:55
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/GiftWrappingLineFactory.php:128
  - thelia/thelia:core/lib/Thelia/Core/Template/Loop/OrderProduct.php:84
  - thelia-templates/pdf:invoice.html.twig:245
  - thelia-templates/email:order_confirmation.html.twig:72
  - thelia-templates/flexy:components/Organisms/GiftWrapping/Base.html.twig
  - thelia-templates/flexy:components/Organisms/Payment/Base.html.twig:120
---

A gift wrapping is a service the customer adds to their order so that it arrives wrapped, for example "Kraft paper and ribbon". You offer it for free or at a price, and the customer can add a short message for the person who will receive the parcel.

**Before you start:** you need an administrator account with access to the configuration. As long as no wrapping is active, the buying path stays as it was before and nothing is shown to the customer.

## Step 1: open the list of wrappings

1. In the left menu, click **Configuration**.
2. In the **Order path** section, click **Gift wrappings**. The order path is the customer's buying path, from the cart to payment.

![Configuration page, Gift wrappings card](../../../../assets/captures/en/payment-delivery/gift-wrapping/menu.png)

The **Gift wrappings management** page lists your wrappings with their price excluding tax, their tax rule, their status (**Active**) and their **Position**.

![List of gift wrappings](../../../../assets/captures/en/payment-delivery/gift-wrapping/list.png)

## Step 2: create a wrapping

1. Click **Add a new gift wrapping**.
2. In **Code**, write a short identifier with no spaces. Example: `coffret-bois`. It appears as a reference on the invoice and in the order confirmation email, and it cannot be changed afterwards.
3. In **Title**, write the name the customer will see. Example: `Coffret en bois`.
4. In **Description**, write one sentence shown under the title. Example: `Coffret en bois gravé, fermeture par ficelle.` This field is optional.
5. In **Price (tax excluded)**, enter the price without tax. Example: `6.50`. Enter `0` to offer the wrapping for free.
6. In **Tax rule**, choose the rule that gives the tax to add to the price, for example **Default Tax Rule**.
7. Leave **This gift wrapping is offered at checkout** checked to offer it right away. Uncheck it to prepare the wrapping without showing it.
8. Click **Create**.

![Gift wrapping creation form](../../../../assets/captures/en/payment-delivery/gift-wrapping/create.png)

The **Code**, **Title**, **Price (tax excluded)** and **Tax rule** fields are required. The price cannot be negative.

The title and description are saved in the language of the back office you are using at that moment. To write them in another language, open the wrapping (step 3) and switch language with the language button (**EN**) under the page title.

## Step 3: edit a wrapping

1. In the **Actions** column, click the pencil on the row.
2. Change the **Title**, the **Description**, the **Price (tax excluded)**, the **Tax rule** or the activation switch.
3. Click **Save**.

![Editing a gift wrapping](../../../../assets/captures/en/payment-delivery/gift-wrapping/edit.png)

The **Code** field is greyed out: it can no longer be changed. It is marked "(optional)" on this screen, but you have nothing to do there. The price is shown with six digits after the decimal point, for example `3.900000` for 3.90. Renaming a wrapping does not change the label on orders already placed.

## Step 4: activate, order, delete

From the list:

1. To take a wrapping out of the shop without losing it, click the button in the **Active** column. Click a second time to offer it again.
2. To change the display order for the customer, drag a row using the dots on the left. The new order is saved.
3. To delete a wrapping, click the trash can on its row, then confirm. Orders that already carry it keep their line.

## The result

The wrapping appears for the customer at the payment step, under the heading **Wrap it as a gift**. They choose between **No gift wrapping** and your active wrappings, in the order of the **Position** column. Each choice shows its price followed by the tax mention, or **Free** if it is 0. Once a wrapping is chosen, a **Message for the recipient** field appears, limited to 500 characters.

On an order page in the back office, a **Gift** block shows the chosen wrapping and the message.
