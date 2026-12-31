---
translatedFrom: '60c76e7c7bde'
title: Correct an order address
description: Change the delivery or billing address of an order when the customer made a mistake entering it.
sidebar:
  order: 44
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/edit-order-address
  - thelia-templates/default-twig:order/detail.html.twig:126
  - thelia-templates/default-twig:order/detail.html.twig:453
  - thelia-templates/default-twig:order/detail.html.twig:797
  - thelia-templates/default-twig:order/_address_card.html.twig:4
  - thelia-templates/default-twig:order/_address_modal.html.twig:15
  - thelia-templates/default-twig:src/Controller/Order/OrderController.php:729
  - thelia-templates/default-twig:assets/controllers/bo-order-address-modal_controller.js:105
  - thelia-templates/default-twig:src/Form/Order/OrderAddressType.php:35
  - thelia-templates/default-twig:src/Form/LegalIdentifierFieldsTrait.php:75
  - thelia/thelia:core/lib/Thelia/Domain/Legal/CompanyIdentifierRules.php:60
  - thelia/thelia:core/lib/Thelia/Action/Order.php:884
  - thelia/thelia:core/lib/Thelia/Domain/Order/EventListener/RecordOrderHistoryListener.php:199
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderHistoryRecorder.php:250
  - thelia-templates/default-twig:src/Service/Order/OrderHistoryEntryPresenter.php:276
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1152
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2402
---

An order keeps its own copy of the delivery address and the billing address the customer entered. You can correct this copy, for example when a street number is missing, before you ship the parcel.

**Before you start:** open the order (see [Read an order's details](/en/orders/read-order/)). Correct it before shipping if you can (see [Ship an order and enter the tracking number](/en/orders/ship-order/)).

## Step 1: open the address to correct

1. On the order page, click the **Invoice and Delivery** tab.
2. Find the **Invoice address** or **Delivery address** card.
3. Click **Edit**, at the top right of the card.

![Delivery address card with its Edit button](../../../../assets/captures/en/orders/edit-order-address/cards.png)

The billing address is the one printed on the invoice. The delivery address is where the parcel goes.

## Step 2: correct the fields

The **Edit order address** window opens. The fields already contain the current address, so change only what is wrong.

![Address correction form](../../../../assets/captures/en/orders/edit-order-address/form.png)

1. In **Street address**, correct the number and the street, for example `19 place Kléber` instead of `9 place Kléber`.
2. In **Address line 2** and **Address line 3**, add a detail if needed: building, floor, entry code.
3. In **Zip code** and **City**, correct them if needed, for example `67000` and `Strasbourg`.
4. In **Country**, choose the right country. **State** disappears for a country without regions.
5. In **Phone** and **Cellphone**, add a number the carrier can call.

These fields are required: **First name**, **Last name**, **Street address**, **Zip code**, **City** and **Country**. The browser refuses to send the form if one of them is empty.

The **Company**, **Company registration number** and **VAT number** fields are for purchases made by a business. Both numbers are optional. When **Company** is filled in, the format of the numbers is checked. For an address in France, the registration number is the SIRET, which has 14 digits. If the order was exempt from VAT, saving does not change these three fields.

## Step 3: confirm

1. Click **Confirm changes**, at the bottom of the window.

![Confirm changes button](../../../../assets/captures/en/orders/edit-order-address/confirm.png)

The page reloads on the **Ordered products** tab. The corrected address is in the **Invoice and Delivery** tab. If saving fails, a red message says: **The address could not be saved. See the system log for the details.** In that case, ask the person who administers the shop to read that log.

**Cancel**, to the left of the button, closes the window without saving anything.

## What this correction does not change

- The address is corrected on the order only. The addresses saved in the customer's account are not changed.
- Shipping costs are not recalculated. If the new country changes the rate, it is up to you to settle it with the customer. As long as the order can still be edited, you can [change the shipping cost](/en/orders/edit-order-lines/).

## Find the correction in the history

Each correction that changes at least one field adds a line to the **History** block, lower on the page. This line says **Delivery address updated** or **Invoice address updated**, with the login of the person who made it and the date. Confirming without changing anything adds nothing.

![History line after the correction](../../../../assets/captures/en/orders/edit-order-address/history.png)

The history does not keep the old address. To keep it, write it down before correcting (see [Add a note to an order](/en/orders/add-order-note/)).

## The result

The card shows the corrected address and the history contains the line for the correction.
