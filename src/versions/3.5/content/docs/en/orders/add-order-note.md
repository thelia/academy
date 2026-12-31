---
translatedFrom: '8cb3de928d9a'
title: Add a note to an order
description: Write a note on an order, for yourself or for the customer, and correct it afterwards.
sidebar:
  order: 46
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/add-order-note
  - thelia-templates/default-twig:order/_history_card.html.twig:23
  - thelia-templates/default-twig:order/_history_card.html.twig:67
  - thelia-templates/default-twig:order/_history_note_edit_modal.html.twig:19
  - thelia-templates/default-twig:src/Controller/Order/OrderHistoryController.php:74
  - thelia-templates/default-twig:src/Controller/Order/OrderHistoryController.php:108
  - thelia-templates/default-twig:src/Controller/Order/OrderHistoryController.php:201
  - thelia-templates/default-twig:order/_history_card.html.twig:30
  - thelia-templates/default-twig:src/Service/Order/OrderHistoryNotePolicy.php:33
  - thelia-templates/default-twig:src/Service/Order/OrderHistoryNotePolicy.php:40
  - thelia-templates/default-twig:src/Service/Order/OrderHistoryNotePolicy.php:52
  - thelia-templates/default-twig:src/Service/Order/OrderHistoryContextBuilder.php:42
  - thelia-templates/default-twig:src/Service/Order/OrderHistoryContextBuilder.php:73
  - thelia-templates/default-twig:src/Service/Order/OrderHistoryContextBuilder.php:82
  - thelia-templates/default-twig:src/Service/Order/OrderHistoryContextBuilder.php:84
  - thelia-templates/default-twig:src/Controller/Order/OrderHistoryController.php:167
  - thelia-templates/default-twig:order/_history_card.html.twig:78
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2558
  - thelia/thelia:core/lib/Thelia/Domain/Order/Twig/OrderCustomerNoteExtension.php:28
  - thelia-templates/flexy:account-order.html.twig:71
  - thelia-templates/flexy:components/Organisms/OrderNotes/Block.html.twig:3
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:542
  - thelia-templates/pdf:invoice.html.twig:316
  - thelia-templates/pdf:delivery.html.twig:325
  - thelia-templates/pdf:translations/pdf.fr_FR.php:32
---

A note is a message you write by hand on an order. It keeps a record, such as "the customer called, they want delivery on Thursday". You can also write it for the customer, who will read it in their account.

**Before you start:** open the order (see [Read an order's details](/en/orders/read-order/)). Your profile must be allowed to edit orders, otherwise the note form does not appear.

## Step 1: write the note

Notes are in the **History** block, at the bottom of the order page. This block also lists, line by line, what happened to the order, such as a status change, an address correction or a shipment. The number at the top right of the block counts all the lines.

![Form to add a note](../../../../assets/captures/en/orders/add-order-note/form.png)

1. Scroll down to the **History** block.
2. Click in the **Add a note** field.
3. Type your message, for example: `The customer called: they will be away on Tuesday, delivery to be moved to Thursday.`

A note can hold up to 2,000 characters. The field cannot stay empty. A note made only of spaces is refused with the message **A note cannot be empty.**

## Step 2: choose who can read it

By default, the note is internal, so only the shop administrators see it.

For the customer to read it, tick **Visible to the customer**. Then write as you would to a customer, for example: `Your order ships Thursday morning.`

![Visible to the customer box ticked](../../../../assets/captures/en/orders/add-order-note/visible.png)

A note visible to the customer appears in two places:

- in their account, on the order page, under the title **Messages from the shop**;
- on the invoice and on the PDF delivery slip, under the title **Notes:**.

The other history lines (statuses, addresses, emails) are not shown to the customer. A note does not send them an email, so they only see it when they open their order.

## Step 3: save

1. Click **Add the note**.

The page reloads, the message **The note has been added.** appears and the note is at the top of the list, because the newest lines come first. Each line shows the date and the login of the administrator who wrote it. A note visible to the customer carries the **Visible to the customer** tag.

![History with an internal note and a note visible to the customer](../../../../assets/captures/en/orders/add-order-note/timeline.png)

The history shows 10 lines per page. If there are more, pagination links appear below the block.

## Edit a note

Under each of your notes, an **Edit the note** link opens a window. Change the text or the **Visible to the customer** box there, then click **Save**.

![Window to edit a note](../../../../assets/captures/en/orders/add-order-note/edit.png)

The change replaces the text and does not create a second line. A few rules limit it:

- only the administrator who wrote the note can edit it;
- on an order that is **Canceled** or **Refunded**, the **Edit the note** link disappears, because the notes already written can no longer be edited. If the order was canceled or refunded after you opened the page, saving is refused with the message **This order is settled: its notes can no longer be edited.** You can still add a note.

There is no button to delete a note.

## The result

The note is in the order's history, with its date and author. If you made it visible, the customer reads it in their account.
