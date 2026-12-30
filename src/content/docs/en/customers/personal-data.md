---
translatedFrom: 'af02eed751ba'
title: Export or anonymize a customer's data (GDPR)
description: Download everything the shop knows about a customer in a file, or erase their identity while keeping the orders for accounting.
sidebar:
  order: 110
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - thelia-templates/flexy:src/Controller/AccountController.php:220
  - capture:customers/personal-data
  - thelia-templates/default-twig:customer/edit.html.twig:570
  - thelia-templates/default-twig:customer/edit.html.twig:581
  - thelia-templates/default-twig:customer/edit.html.twig:586
  - thelia-templates/default-twig:customer/edit.html.twig:632
  - thelia-templates/default-twig:customer/_section.html.twig:14
  - thelia-templates/default-twig:src/Controller/Customer/CustomerPersonalDataController.php:67
  - thelia-templates/default-twig:src/Controller/Customer/CustomerPersonalDataController.php:102
  - thelia-templates/default-twig:src/Controller/Customer/CustomerPersonalDataController.php:113
  - thelia-templates/default-twig:src/Controller/Customer/CustomerPersonalDataController.php:155
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:704
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2061
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerPersonalDataExporter.php:49
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerPersonalDataExporter.php:59
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerAnonymizer.php:54
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerAnonymizer.php:102
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerAnonymizer.php:420
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerAnonymizer.php:391
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerAnonymizer.php:465
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerAnonymizer.php:228
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerAnonymizer.php:254
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerAnonymizer.php:283
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderHistoryActorResolver.php:98
  - thelia/thelia:core/lib/Thelia/Domain/Quote/PersonalData/QuotePersonalDataProvider.php
  - thelia/thelia:core/lib/Thelia/Domain/Company/PersonalData/CompanyMembershipPersonalDataProvider.php
  - thelia/thelia:core/lib/Thelia/Domain/Credit/PersonalData/OrderSettlementPersonalDataProvider.php
  - thelia/thelia:core/lib/Thelia/Domain/OrderApproval/PersonalData/OrderApprovalPersonalDataProvider.php
---

A person can ask what you know about them, or ask you to forget them. The GDPR, the European data protection regulation, covers these requests. On a customer's page, two buttons answer them. One downloads their data and the other erases their identity.

**Before you start:** you need an administrator account that can view customers. The anonymize button only appears if your profile can also delete customers. To find the customer, see [Find a customer](/en/customers/find-customer/).

## Step 1: open the customer's page

1. In the left menu, click **Customers**, then **Customers**.
2. Search for the customer, then click their name to open their page.
3. Scroll down to the last section, **Personal data**. It is open by default.

![The Personal data section of a customer page](../../../../assets/captures/en/customers/personal-data/section.png)

The section has two buttons: **Download personal data** and **Anonymize this customer**.

## Step 2: download the customer's data

1. Click **Download personal data**.
2. Your browser saves a file named `personal-data-` followed by the customer reference and today's date, for example `personal-data-CUS000000000004-2026-12-11.json`.

The file is in JSON format. This is a plain text file that any text editor can open. It is not meant for a spreadsheet.

It holds these blocks:

- the account: reference, title, last name, first name, email, language, customer group, discount, creation date;
- the addresses in the address book;
- the orders, with their product lines, promo codes, billing and delivery addresses, consents and history;
- the returns;
- the carts;
- the newsletter subscription;
- the customer's lists;
- the saved payment methods;
- the subscriptions;
- the quotes, except those you have not sent yet;
- the company they buy for, with their role and their limits;
- the settlements entered on their orders, with their note;
- their order approval requests.

Installed modules that keep data about customers can add their own block to the file.

The history of an order includes the notes you wrote for internal use in the shop, and each settlement comes with its note. So read the file before you send it to the person.

## The customer can also download their data

On their account page in the store, the **My personal data** block has the **Download my data** button. They get a file whose name starts with `my-personal-data-`, with the same content as yours, internal notes included. So do not write anything in those notes that the customer should not read.

## Step 3: anonymize the customer

To anonymize is to erase what identifies the customer while keeping their orders. You keep your invoices and your figures, without the customer's name on them. The account stays in the list under the name **anonymous**.

1. First download their data (previous step) if the person asked for it, because it no longer exists after anonymization.
2. Click **Anonymize this customer**.
3. A window named **Anonymize this customer** opens. Read it, because it describes what will be erased.

![The anonymization confirmation window](../../../../assets/captures/en/customers/personal-data/anonymize.png)

4. Click **Anonymize** to confirm, or **Cancel** to back out.

The action cannot be undone, and there is no button to go back.

What is erased:

- the customer's last name and first name, replaced by `anonymous`;
- the email, replaced by an address of the form `anonymous-11@anonymous.invalid`, where 11 is the customer's number;
- the password;
- the addresses in the address book;
- the customer's carts and lists;
- the newsletter subscription;
- the tags put on the customer (see [Sort customers with tags](/en/customers/tag-customers/));
- the saved payment methods;
- on their orders, the title, name, company, SIRET, VAT number, address and phone number for billing and delivery;
- their customer reference, recorded as the author on the history lines of their orders;
- the IP address (the number that identifies an internet connection) from which they gave their consent when ordering;
- the text written on their product returns: their comment, the exchange they asked for and the reason for a refusal;
- the gift messages of their orders;
- on their quotes, their comment, and the name, company, VAT number and address, of which only the country stays;
- on their order approval requests, the addresses, their comments, the gift message and their name;
- the notes of the settlements entered on their orders, and the reason of the cancelled ones;
- the text of the administration activity log entries that contain their email address or full name, whatever screen they come from.

The account is also moved to the default customer group and deactivated. Its current subscriptions are stopped.

A company buyer leaves the company. The addresses they had shared go to a company administrator and now carry that administrator's name. If they were the last one, the oldest enabled buyer takes their place, and the company is suspended if nobody is left.

What is kept: the orders, their amounts, their taxes, their invoice numbers and their statuses. The country of each order address is kept too, because it justifies the tax applied.

The billing address of an order placed for a company stays whole, because it gives the identity of the company and not that of the buyer.

The customer's page keeps their reference, their title, their language, their discount, the reseller box and their registration date.

## The result

After you confirm, the customer's page reopens with the title **anonymous anonymous** and the email ending in `anonymous.invalid`.

![A customer page after anonymization](../../../../assets/captures/en/customers/personal-data/result.png)

Their orders stay in the shop's order list, under their usual references.
