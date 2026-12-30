---
translatedFrom: 'df722a271d83'
title: Set up cheque payment
description: Say who your customers must make their cheque out to and add your own payment instructions.
sidebar:
  order: 20
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/cheque-payment
  - thelia-modules/Cheque:templates/backOffice/default-twig/module_configuration.html.twig:12
  - thelia-modules/Cheque:templates/backOffice/default-twig/module_configuration.html.twig:23
  - thelia-modules/Cheque:templates/backOffice/default-twig/module_configuration.html.twig:30
  - thelia-modules/Cheque:Form/ConfigurationForm.php:41
  - thelia-modules/Cheque:Form/ConfigurationForm.php:57
  - thelia-modules/Cheque:Controller/ConfigureController.php:52
  - thelia-modules/Cheque:Controller/ConfigureController.php:53
  - thelia-modules/Cheque:Hook/HookManager.php:52
  - thelia/thelia:core/lib/Thelia/Controller/Admin/BaseAdminController.php:234
  - thelia/thelia:core/lib/Thelia/Core/HttpFoundation/Session/Session.php:64
  - thelia/thelia:core/lib/Thelia/Domain/Payment/EventListener/RecordImmediateCaptureListener.php:61
  - thelia-modules/Cheque:I18n/fr_FR.php:15
  - thelia-modules/Cheque:I18n/fr_FR.php:16
  - thelia-modules/Cheque:I18n/fr_FR.php:18
  - thelia-modules/Cheque:Cheque.php:43
  - thelia-modules/Cheque:Hook/Theme/OrderPlacedThemeHook.php:67
  - thelia-modules/Cheque:Hook/Theme/OrderPlacedThemeHook.php:78
  - thelia-modules/Cheque:Hook/Theme/OrderPlacedThemeHook.php:84
  - thelia-modules/Cheque:Hook/Theme/OrderPlacedThemeHook.php:87
  - thelia-modules/Cheque:Hook/Theme/OrderPlacedThemeHook.php:109
  - thelia-modules/Cheque:Hook/Theme/OrderPlacedThemeHook.php:121
  - thelia-modules/Cheque:templates/frontOffice/default/order-placed.additional-payment-info.html.twig:14
  - thelia-modules/Cheque:I18n/frontOffice/default/fr_FR.php:14
  - thelia-modules/Cheque:I18n/frontOffice/default/fr_FR.php:15
  - thelia-modules/Cheque:Listener/SendPaymentConfirmationEmail.php:46
  - thelia-modules/Cheque:Listener/SendPaymentConfirmationEmail.php:47
  - thelia-templates/flexy:checkout-confirm.html.twig:13
  - thelia-templates/flexy:checkout-confirm.html.twig:24
  - thelia-modules/Cheque:Config/setup.sql:28
---

With cheque payment, the customer places the order, then posts you a cheque. This tutorial sets what the customer reads on the confirmation page, that is, who to make the cheque out to, and any instructions of your own.

**Before you start:** the **Cheque** module must be active (see [Enable a payment method](/en/payment-delivery/enable-payment/)) and your store address filled in under [Fill in your store information](/en/getting-started/store-info/).

## Step 1: open the module settings

1. In the left menu, click **Modules**, then **Modules**.
2. Above the list, click **Payment**.
3. On the **Cheque** row, click the gear icon.

![The gear icon on the Cheque row](../../../../assets/captures/en/payment-delivery/cheque-payment/module-gear.png)

The **Configure: Cheque - Cheque** page opens, with the **Cheque instructions configuration** block.

## Step 2: enter who the cheque is payable to

This is the name written after "pay to the order of" on the cheque, either your company or your own name, as your bank accepts it.

1. In **Cheque is payable to:**, enter this name, for example `Atelier du Bois`.

![The Cheque is payable to field filled in](../../../../assets/captures/en/payment-delivery/cheque-payment/config-filled.png)

This field is required, so the store refuses to save if it is empty.

## Step 3: add your instructions

The **Cheque instructions** field is optional. Its text appears to the customer below the address, on the order confirmation page. For example: "Write your order reference on the back of the cheque. We ship once it is cashed."

1. Click in the area under **Cheque instructions**.
2. Enter your text. The toolbar lets you use bold, make a list or add a link.

The instructions are saved in the back-office language, the one shown at the top of the screen, for example **English**. The customer reads them in the language of the store they are browsing. For a store in several languages, change the back-office language (see [Change the back-office language](/en/getting-started/switch-language/)), then enter and save the text in each language. The name the cheque is payable to is the same in all languages.

## Step 4: save

1. Click **Save**, below the block. The page reloads on the settings.

**Cancel** only reloads the page, without saving anything.

## What the customer sees

After choosing cheque, the customer lands on the confirmation page of the order. The store shows, in this order:

- the sentence "Please make your cheque payable to" followed by the name you entered, then "and send it to the following address :";
- the store address: name, street, postal code and city, country. These lines come from [Fill in your store information](/en/getting-started/store-info/), and an empty line is left out;
- the reminder "Be sure to sign your cheque !";
- your instructions, if you entered any.

This block only appears for an order paid by cheque. The theme is the look of your store. With Flexy, the theme supplied by default, the block appears as described here. Another theme may word it differently.

Cheque is only offered when the amount to pay is above 0. See [Understand how 0 euro orders are paid](/en/payment-delivery/free-orders/).

## When the cheque arrives

The order stays awaiting payment until you set it to **Paid**. When the cheque arrives, change its status. See [Move an order forward (change its status)](/en/orders/process-order/). When the order becomes paid, the customer receives an e-mail confirming the payment. The order's payment journal then records a line (see [Follow an order's payments and capture an authorization](/en/orders/payment-journal/)).

## The result

The settings are saved, and every customer who chooses cheque sees who to make it out to, where to send it and your instructions.
