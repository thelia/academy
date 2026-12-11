---
translatedFrom: 'a91b07d84f08'
title: View and export newsletter subscribers
description: See the list of people signed up to your newsletter, download it as a file and stop new sign-ups.
sidebar:
  order: 80
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:marketing/newsletter-subscribers
  - thelia-templates/default-twig:newsletter/list.html.twig:20
  - thelia-templates/default-twig:components/DataTable/DataTable.html.twig:86
  - thelia-templates/default-twig:newsletter/list.html.twig:38
  - thelia-templates/default-twig:newsletter/list.html.twig:44
  - thelia-templates/default-twig:src/Controller/NewsletterController.php:69
  - thelia-templates/default-twig:src/Controller/NewsletterController.php:71
  - thelia-templates/default-twig:src/Controller/NewsletterController.php:126
  - thelia-templates/default-twig:src/Controller/NewsletterController.php:156
  - thelia-templates/default-twig:src/Controller/NewsletterController.php:169
  - thelia-templates/default-twig:src/Controller/NewsletterController.php:171
  - thelia-templates/default-twig:src/Controller/NewsletterController.php:186
  - thelia-templates/default-twig:src/Controller/NewsletterController.php:196
  - thelia-templates/default-twig:components/DataTable/cells/actions.html.twig:86
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:3483
  - thelia/thelia:core/lib/Thelia/Action/Newsletter.php:39
  - thelia/thelia:core/lib/Thelia/Action/Newsletter.php:67
  - thelia-templates/flexy:src/Form/CustomerInformationsForm.php:98
  - thelia/thelia:core/lib/Thelia/Domain/Marketing/Service/NewsletterSubscriber.php:44
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:299
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:325
  - thelia-templates/flexy:src/Controller/CustomerController.php:251
---

A newsletter is an information e-mail you send to customers who asked to receive it, for example to announce a sale. Thelia keeps the list of these people and lets you download it to use in your e-mail sending tool. Thelia does not write or send the newsletter itself.

**Before you start:** you need an administrator account with access to the **Customers** menu.

## Step 1: open the list

1. In the left menu, click **Customers**.
2. Click **Newsletter sign-ups**.

![The Customers menu with the Newsletter sign-ups entry outlined](../../../../assets/captures/en/marketing/newsletter-subscribers/menu.png)

## Step 2: read the list

The **Newsletter subscribers** page shows one line per person signed up.

![List of newsletter subscribers](../../../../assets/captures/en/marketing/newsletter-subscribers/list.png)

The columns:

- **ID**: the number Thelia gives to the sign-up.
- **EMAIL**, **FIRST NAME**, **LAST NAME**: what the person entered when signing up.
- **LOCALE**: a flag showing the language of the shop the person was using when they signed up. Hover over it to read the code, for example `fr_FR`.
- **SUBSCRIBED ON**: the date and time of the sign-up.

To sort, click the name of a column: **ID**, **EMAIL**, **FIRST NAME**, **LAST NAME** or **SUBSCRIBED ON**. A second click reverses the order. By default, the most recent sign-ups are at the top.

People who have unsubscribed no longer appear in this list.

## Step 3: export the list

The export creates a CSV file, which you open in a spreadsheet (Excel, LibreOffice Calc) or import into your e-mail sending tool.

1. Click **Export CSV**, at the top right.
2. Save the file. It is named `newsletter-subscribers-` followed by today's date, for example `newsletter-subscribers-2026-12-11.csv`.

![Export CSV button](../../../../assets/captures/en/marketing/newsletter-subscribers/export.png)

The file contains one line per sign-up, with the columns `email`, `firstname`, `lastname`, `locale` and `created_at`. The values are separated by commas. If your spreadsheet shows everything in a single column or garbles the accents, use its text import function and choose the comma as separator and UTF-8 as encoding.

Note: the file also contains the people who have unsubscribed, although the list on screen hides them. The file has no column that tells them apart. Do not use it as it is for a mailing without first removing these people on your side.

## Step 4: remove a subscriber

1. On the person's line, click the red button shaped like a trash can. Its name on hover is **Unsubscribe**.

There is no confirmation question: the click is enough. The person disappears from the list, but Thelia keeps their record, marked as unsubscribed.

## Step 5: stop or resume sign-ups

At the top of the page, a sentence shows the state: **Newsletter sign-up is on** or **Newsletter sign-up is off**. The button next to it changes this state. It only appears if your account is allowed to edit the newsletter.

![Newsletter sign-up switch](../../../../assets/captures/en/marketing/newsletter-subscribers/switch.png)

What the **Turn newsletter sign-up off** button changes:

- the box "I agree to receive promotional offers by newsletter" disappears from the account creation form of the shop;
- a new sign-up request is not saved;
- the subscribers already signed up are kept.

The page then shows the warning "The shop no longer offers newsletter sign-up. Existing subscribers are kept." The button becomes **Turn newsletter sign-up on** to go back.

## Where subscribers come from

A customer signs up by ticking the box "I agree to receive promotional offers by newsletter" when creating an account on the shop, at the **Your informations** step. Their first name, last name and the language of the shop they were using are taken over at sign-up.
