---
translatedFrom: 'f8c5b21f8a3e'
title: Change the text of the e-mails sent to customers
description: Change the subject and text of the store's automatic e-mails, preview them, then send yourself a test.
sidebar:
  order: 112
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/email-templates
  - thelia-templates/default-twig:configuration/index.html.twig:106
  - thelia-templates/default-twig:configuration/message/list.html.twig:21
  - thelia-templates/default-twig:configuration/message/list.html.twig:33
  - thelia-templates/default-twig:configuration/message/edit.html.twig:42
  - thelia-templates/default-twig:configuration/message/edit.html.twig:48
  - thelia-templates/default-twig:configuration/message/edit.html.twig:62
  - thelia-templates/default-twig:configuration/message/edit.html.twig:71
  - thelia-templates/default-twig:configuration/message/edit.html.twig:72
  - thelia-templates/default-twig:configuration/message/edit.html.twig:126
  - thelia-templates/default-twig:configuration/message/edit.html.twig:136
  - thelia-templates/default-twig:src/Controller/Configuration/MessageController.php:67
  - thelia-templates/default-twig:src/Controller/Configuration/MessageController.php:122
  - thelia-templates/default-twig:src/Controller/Configuration/MessageController.php:151
  - thelia-templates/default-twig:src/Controller/Configuration/MessageController.php:201
  - thelia-templates/default-twig:src/Form/Configuration/MessageType.php:39
  - thelia-templates/default-twig:src/Form/Configuration/MessageType.php:66
  - thelia-templates/default-twig:src/Form/Configuration/MessageType.php:76
  - thelia-templates/default-twig:src/Service/Configuration/EmailTemplateFileLister.php:34
  - thelia-templates/default-twig:src/Controller/Configuration/MessagePreviewController.php:85
  - thelia-templates/default-twig:src/Controller/Configuration/MessagePreviewController.php:143
  - thelia-templates/default-twig:src/Controller/Configuration/MessagePreviewController.php:182
  - thelia-templates/default-twig:assets/controllers/bo-message-preview_controller.js:28
  - thelia/thelia:core/lib/Thelia/Model/Message.php:31
  - thelia/thelia:core/lib/Thelia/Model/Message.php:182
  - thelia/thelia:core/lib/Thelia/Model/Message.php:214
  - thelia/thelia:core/lib/Thelia/Mailer/MailerFactory.php:173
  - thelia/thelia:core/lib/Thelia/Mailer/MailerFactory.php:497
  - thelia/thelia:core/lib/Thelia/Mailer/LegacyMessagePlaceholders.php:41
  - thelia/thelia:core/lib/Thelia/Action/Order.php:275
  - thelia/thelia:core/lib/Thelia/Action/Order.php:321
  - thelia/thelia:core/lib/Thelia/Domain/Order/EventListener/SendShippingEmailListener.php:46
  - thelia/thelia:setup/thelia.sql:3022
  - thelia/thelia:setup/thelia.sql:5673
  - thelia-modules/Cheque:Listener/SendPaymentConfirmationEmail.php:51
  - thelia-modules/TwigEngine:Template/Security/InlineTemplatePolicy.php:1
---

Your store sends some e-mails on its own, such as the order confirmation, the shipping notice or the forgotten password. This tutorial shows how to change their subject and text so they sound like your store.

**Before you start:** you need an administrator account. To receive a test, e-mail sending must work. See [Check that the store sends emails](/en/settings/mailing-test/).

## Step 1: choose the message

Each automatic e-mail matches one message in the list, for example the order confirmation sent to the customer.

1. In the left menu, click **Configuration**.
2. In the **E-mails** group, click **Email templates**.

![Email templates card in the configuration](../../../../assets/captures/en/settings/email-templates/menu.png)

The **Mail messages** page lists the messages. The **Purpose** column says what each one is for and who receives it. The **Name** column gives its code, which the store uses to find it. The **Type** column shows **User** or **System**, and the messages you add are always of the **User** type.

![List of mail messages](../../../../assets/captures/en/settings/email-templates/list.png)

3. On the line of the message you want, click the edit button (the pencil) in the **Actions** column.

A few useful messages:

- `order_confirmation`: order confirmation sent to the customer when they place the order, before payment.
- `order_shipped`: shipping notice sent to the customer when their order moves to the **Sent** status.
- `lost_password`: password reset link sent to the customer.
- `order_confirmation_cheque`: confirmation of payment by cheque, sent when the order is paid.

## Step 2: choose the language

A customer receives the e-mail in their own language, so each language has its own subject and its own text.

1. On the message page, open the language selector, to the right of the tabs.
2. Choose the language to edit, for example **EN**.

Do the next steps for each language your customers use.

## Step 3: change the subject

The subject is the line shown in the customer's inbox before they open the message.

![Edit page of a mail message](../../../../assets/captures/en/settings/email-templates/edit.png)

1. In **Mail subject**, edit the text, for example `Thank you for your order {{ order_ref }}`.
2. Do not change **Message code**, because the store finds the message by this code. The **Title** field only helps you spot the message, because it is what appears in the **Purpose** column of the list. The customer does not see it.

In the subject and in the text, items between double curly braces are replaced by the store when the e-mail is sent:

- `{{ order_ref }}` becomes the order reference, for example `ORD000000000005`.
- `{{ config("store_name") }}` becomes your store's name.

Copy them exactly, with the braces and the spaces. The available variables depend on the message, so reuse the ones it already contains in its subject.

## Step 4: change the message text

A message exists in two versions. The **HTML** version has formatting, colors and a logo. The **text** version is plain and serves mail apps that do not show formatting.

For each version, the text comes from one of two places:

- a file from the store's e-mail theme, chosen in the **HTML template file** list (or **Text template file**). When a file is chosen, the text entered below is ignored;
- the text you enter in the area under the list, when the list is set to **Use HTML message defined below** (or **Use text message defined below**).

Some messages, such as the cheque payment confirmation, hold their text in the entry area, where you edit it directly. Most others show an empty area, because their text comes from a file that this screen does not show. The list then gives the name of that file, for example `order_confirmation.html`, and saving keeps it.

![Message whose text area is empty](../../../../assets/captures/en/settings/email-templates/edit-file.png)

To change a few sentences of a message taken from a file without touching its layout, go to **Configuration**, **Translations**, and choose **E-mail templates** in **Items to translate** (see [Translate the texts of your theme](/en/settings/translate-theme/)).

To replace it with your own text:

1. In the **HTML template file** list, choose **Use HTML message defined below**. Do the same in **Text template file** with **Use text message defined below**.
2. In the area under **HTML version of this message**, write the full text, for example:

   ```html
   <p>Hello,</p>
   <p>Thank you for your order {{ order_ref }} at {{ config("store_name") }}.</p>
   <p>We are preparing it and will write to you as soon as it ships.</p>
   ```

   Each `<p>` and `</p>` wraps a paragraph. Copy these marks exactly.
3. In the area under **Text version of this message**, write the same message without marks:

   ```
   Hello,
   Thank you for your order {{ order_ref }} at {{ config("store_name") }}.
   We are preparing it and will write to you as soon as it ships.
   ```

4. Click **Save**.

Watch three points before you save:

- The choice of file is shared by all languages, but the text you enter belongs to one language. So enter it in every language of the store, otherwise customers of a language left empty receive the text of the default language.
- If no file is chosen and you have entered no text in any language, the e-mail is not sent.
- Twig is the language of templates, and the text entered here accepts only part of it. You can use the variables of the send, conditions, loops, date and number formatting and translations, but you cannot include another file. A message that contains a refused instruction is not sent, and the preview shows an error.

## Step 5: preview and send yourself a test

The preview shows the saved message, so save your changes first.

1. Open the **Preview** tab.
2. In the **Variables to inject** table, enter a variable name in the **Name** column, for example `order_ref`, and its value in the **Value** column, for example `ORD000000000005`. Click **Add a variable** to add another.
3. Click **Preview HTML** to see the formatted version, or **Preview text** for the plain version.

![Preview tab with one variable filled in](../../../../assets/captures/en/settings/email-templates/preview-tab.png)

A window shows the message as the customer will see it. If it shows an error that mentions a missing variable, add that variable to the table. An account limited by a profile may also read there **This message shows data you are not allowed to read.**

To receive a real test e-mail, replace the store's address, in the field to the left of the **Send** button, with yours, then click **Send**. The result appears under the buttons. If no mail server is set up, the send is refused (see [Check that the store sends emails](/en/settings/mailing-test/)).

## The result

The next e-mails of this type go out with your subject and your text, in each language you filled in.
