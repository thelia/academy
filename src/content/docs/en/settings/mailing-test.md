---
translatedFrom: '610f1589910c'
title: Check that the store sends emails
description: Send a test email from the back office to find out whether the store's emails go out.
sidebar:
  order: 110
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/mailing-test
  - thelia-templates/default-twig:src/Controller/Configuration/MailingSystemController.php:71
  - thelia-templates/default-twig:src/Controller/Configuration/MailingSystemController.php:105
  - thelia-templates/default-twig:src/Controller/Configuration/MailingSystemController.php:125
  - thelia-templates/default-twig:src/Controller/Configuration/MailingSystemController.php:137
  - thelia-templates/default-twig:src/Controller/Configuration/MailingSystemController.php:153
  - thelia-templates/default-twig:configuration/mailing-system/index.html.twig
  - thelia-templates/default-twig:assets/controllers/bo-mailing-system-test_controller.js:24
  - thelia-templates/default-twig:assets/controllers/bo-mailing-system-test_controller.js:57
  - thelia-templates/default-twig:configuration/mailing-system/index.html.twig:23
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2345
  - thelia-templates/default-twig:configuration/index.html.twig:107
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php
  - thelia/thelia:core/lib/Thelia/Model/ConfigQuery.php:418
  - thelia/thelia:core/lib/Thelia/Config/Resources/services.php:111
  - thelia/thelia:.env:33
  - thelia/thelia:core/lib/Thelia/Mailer/MailerFactory.php:120
  - thelia/thelia:core/lib/Thelia/Mailer/MailerFactory.php:133
  - thelia/thelia:core/lib/Thelia/Config/Resources/packages/framework.php:192
  - thelia-templates/default-twig:src/Form/Configuration/ConfigStoreType.php:182
---

Your store sends emails to your customers, for example to confirm an order. This tutorial shows you how to send a test email to your own address, so you know sending works before a customer is waiting for one.

**Before you start:** you need an administrator account. The store's email address must be entered in the store information, because it is used as the sender of the test message.

## Step 1: open the page

1. In the left menu, click **Configuration**.
2. In the **E-mails** group, click **Mailing system**.

![Mailing system configuration page](../../../../assets/captures/en/settings/mailing-test/page.png)

At the top of the page, the **Configuration mailing system** block holds the sending settings, such as the host, the port, the username and the password. You do not need to change anything there to run the test.

If the message **Your mailing system has been configured in .env file and cannot be changed here.** appears, the form is greyed out, because these settings are handled by whoever hosts your site.

Without that message, the form can be edited, but the page always shows the warning **Be careful, we do not advise to use this interface. It's safer to put your smtp informations in your environement variables.** So leave the form as it is and ask whoever hosts your site to set up sending.

## Step 2: send the test email

1. Scroll down to the **Test your configuration** block.
2. The **Your email** field already contains the store's email address. Replace it with the address where you want to receive the test, for example `you@my-store.com`.
3. Click **Send**.

![Test your configuration block with an address entered](../../../../assets/captures/en/settings/mailing-test/test-form.png)

The message goes out right away, with no confirmation step. Each administrator can send ten tests in ten minutes. Beyond that, the page answers **Too many test mails in a short time: wait a few minutes before the next one.**

## Step 3: read the answer

The result appears to the right of the button, without leaving the page.

- Sent successfully, in green: **Your configuration seems to be ok. Checked out your mailbox : you@my-store.com**. The message you receive has the subject **Email test from : Your store name**.
- Sending switched off, in red: **No mail left the shop: sending is switched off (MAILER_DSN=null://null in its environment).** This is the value of a freshly installed store. Ask whoever hosts your site to set up a mail server.
- Store address missing, in red: **You have to configure your store email first !** Enter it in the store information, then try again.
- Empty field: the page shows **Please enter an email**.
- Malformed address, in red: a message reproduces the address you typed, for example `Email "you@" does not comply with addr-spec of RFC 2822.` Correct the address, then try again.
- Sending refused, in red: the page shows the mail server's answer, or **The test mail could not be sent. The details are in the server log.** Pass this text on to whoever hosts your site.

The green message only means that sending was not refused, so also open the inbox of the address you entered. If the message is not there, check the spam folder. If it still does not arrive, tell whoever hosts your site.

## When a store e-mail does not go out

If the test works but a customer does not receive their e-mail, check in this order:

1. Ask the customer to look in their spam folder.
2. If your store has a queue, open [Background jobs](/en/settings/background-jobs/). An e-mail that failed appears there with the reason. If the **Waiting** number does not go down, the program that sends the e-mails is probably not running. Tell whoever hosts your site.
3. Open the message in [Email templates](/en/settings/email-templates/) and preview it. If it shows an error or has no text, it is not sent.
4. For a shipping notice, check in **Store info** that **Send the customer an email when their order is shipped** is ticked.

## The result

A green message and a received email confirm that your store can send emails. Otherwise, you have an exact text to pass on to whoever hosts your site.
