---
translatedFrom: '6f17db3f7d3a'
title: Send a password reset link
description: Send a customer who forgot their password an e-mail with a link to choose a new one.
sidebar:
  order: 16
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:customers/send-password-link
  - thelia-templates/default-twig:customer/edit.html.twig:31
  - thelia-templates/default-twig:customer/edit.html.twig:104
  - thelia-templates/default-twig:src/Controller/Customer/CustomerPasswordResetController.php:57
  - thelia-templates/default-twig:src/Controller/Customer/CustomerPasswordResetController.php:103
  - thelia-templates/default-twig:src/Service/Customer/CustomerPasswordResetLinkSender.php:50
  - thelia-templates/default-twig:config/packages/rate_limiter.yaml:8
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2511
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/PasswordResetService.php:43
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/PasswordResetService.php:109
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/PasswordResetService.php:187
  - thelia-templates/email:password.html.twig:13
  - thelia-templates/email:password.html.twig:25
  - thelia-templates/email:I18n/fr_FR.php:58
  - thelia-templates/flexy:reset-password.html.twig:16
  - thelia-templates/flexy:reset-password.html.twig:25
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:518
---

A customer has forgotten their password and writes or calls you. From their page, you send them an e-mail with a link. They open it and choose a new password themselves, without you ever needing to know it.

**Before you start:** the customer must have an account on the store and an e-mail address. The store must be able to send e-mails.

## Step 1: open the customer's page

1. In the left menu, click **Customers**, then **Customers**.
2. Find the customer in the list (see [Find a customer](/en/customers/find-customer/)).
3. Click their name or reference to open their page.

## Step 2: send the link

1. At the top of the page, to the right of the customer's name, click **Send a password reset link**.

![Button that sends the link, at the top of the customer page](../../../../assets/captures/en/customers/send-password-link/button.png)

A confirmation message appears: **A password reset link was sent to** followed by the customer's e-mail address.

The button does not appear in four cases:

- the customer ordered without creating an account (the page then shows the **Ordered without creating an account** badge), since there is no password to reset;
- the customer has no e-mail address;
- the customer has been anonymized, so there is nobody left to write to;
- your administrator profile does not have the right to edit customers.

## What the customer receives

The customer receives an e-mail titled **Reset your password on** followed by your store's name. It contains a link to click or to copy into the browser's address bar.

The link works only once. It stops working 60 minutes after it was sent, unless the duration was changed in the store. The e-mail always states the actual duration.

The link opens a page of your store where the customer types their new password, twice. It must be at least 12 characters long (default value), with a lowercase letter, an uppercase letter, a digit and a special character.

If the link has expired or was already used, the page shows **This link cannot be used any more** and a button **Ask for a new link**. You can also send them a new link from their page.

## If sending is refused

An error message appears:

- **A password reset link was already sent to this customer several times in the last hour.** Each customer can receive 3 links per hour. Wait, then try again.
- **The password reset link could not be sent: check the mail settings of the shop.** The e-mail did not go out. The store's e-mail sending settings need checking.
- **The form has expired. Reload the page and try again.** The page stayed open too long. Reload it, then click the button again.

## Choose the password yourself

Further down the page, the **Reset password** card contains the **Password** and **Confirm password** fields. If you fill them in and click **Save**, you choose the customer's password, under the same requirements. For a customer who forgot theirs, the link saves you from choosing it for them.

![Fields to choose a customer's password yourself](../../../../assets/captures/en/customers/send-password-link/password-fields.png)

## The result

The customer receives the e-mail, opens the link, chooses a new password and can sign in to your store again.
