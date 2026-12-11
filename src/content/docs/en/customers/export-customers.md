---
translatedFrom: 'ca70ef8e1b4b'
title: Export your customers
description: Download the list of your customers, or of your newsletter subscribers, in a file you open in a spreadsheet.
sidebar:
  order: 120
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:customers/export-customers
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:384
  - thelia-templates/default-twig:export/list.html.twig:44
  - thelia-templates/default-twig:export/edit.html.twig:73
  - thelia-templates/default-twig:export/edit.html.twig:82
  - thelia-templates/default-twig:export/edit.html.twig:93
  - thelia-templates/default-twig:src/Controller/ExportController.php:67
  - thelia-templates/default-twig:src/Service/Admin/ExportLaunchAction.php:67
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1057
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:35
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:46
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/CustomerExport.php:32
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/CustomerExport.php:59
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/CustomerExport.php:83
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/CustomerExport.php:85
  - thelia/thelia:core/lib/Thelia/Action/Newsletter.php:73
  - thelia-templates/default-twig:export/job.html.twig:46
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/MailingExport.php:31
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/MailingExport.php:49
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Job/ExportJobLauncher.php:31
  - thelia/thelia:core/lib/Thelia/Config/Resources/packages/framework.php:350
  - thelia-templates/default-twig:src/Repository/DataTransferRepository.php:208
---

To export is to save information from the shop in a file that you open on your computer, for example in a spreadsheet (Excel, LibreOffice Calc). For your customers, it helps to prepare a mailing, to feed a bulk email tool or to keep a copy of your customer file.

**Before you start:** you need an administrator account allowed to export. The export does not change any customer.

## What you can export

The **Customers** category holds two exports (it is called **Clients** if the shop is in French by default, see step 2). Statistics about your customers (sales per customer, cohorts, customer lifetime value, segments) are in another category, **Reports**.

- **Customers**: one row per customer. Columns: `ref` (the customer reference), `title` (their title), `first_name`, `last_name`, `email`, `discount`, `customer_group` and `customer_group_title` (their customer group), `is_registered_to_newsletter` (a number if their email is in the newsletter list, empty otherwise; a subscriber who unsubscribed keeps their number in this column), `sign_up_date` (their sign-up date), then their default address: `company`, `address1`, `address2`, `address3` (the address lines), `zipcode` (the postal code), `city`, `country`, `phone` and `cellphone` (the landline and mobile numbers). Only the default address is exported, not the customer's other addresses. The password is not exported.
- **Mailing**: one row per newsletter subscriber who has not unsubscribed. Columns: `Identifier`, `Email`, `FirstName`, `LastName`, `Locale` (the subscriber's language).

The **Customers** export includes every account in the shop, including those that were anonymized (see [Export or anonymize a customer's data](/en/customers/personal-data/)): their name is `anonymous` and their email ends in `anonymous.invalid`.

## Step 1: open the list of exports

1. In the left menu, click **Tools**.
2. Click **Export**.

![The Tools menu, with the Export entry outlined](../../../../assets/captures/en/customers/export-customers/menu.png)

The **Available exports** page opens. The exports are sorted by category.

## Step 2: choose the export

1. Find the card for the customers category.
2. Click the download button at the right of the line you want: **2 - Customers** for all customers, **1 - Mailing** for the newsletter subscribers.

![The customer exports](../../../../assets/captures/en/customers/export-customers/list.png)

The number before the name is the number of the export. The names and descriptions follow the shop's default language. In the screenshot it is English, hence **Customers**. With French as the default, the export is called **Clients** and its description is "Exporter toutes les informations à propos de vos clients".

## Step 3: set up the file

![The export form](../../../../assets/captures/en/customers/export-customers/form.png)

1. In **File format**, keep **CSV (.csv)** to open the file in a spreadsheet. The list also offers **JSON**, **XML** and **YAML**, formats meant for other software.
2. In **Language**, choose the language of the file. It is used for translated texts: the title, the customer group title and the country name. The shop's default language is preselected.
3. To receive an archive instead of the bare file, turn on **Compress the output** and choose its format. The details are in [Export your catalog](/en/catalog/export-products/).

## Step 4: run the export

1. Click **Do this export**.
2. Get the file. What happens depends on a technical setting of your shop, the queue: when it is in place, long tasks run in the background without blocking your screen. Without a queue, the download starts right away. With a queue, a tracking page opens, then offers a **Download** button followed by the file name. To follow exports in progress, see [Follow background jobs](/en/settings/background-jobs/).

## The result

A file downloads to your browser's folder. Opened in a spreadsheet, it shows one row per customer, or per subscriber for **Mailing**, with the columns described above.

To export the data of a single customer with their whole history, see [Export or anonymize a customer's data](/en/customers/personal-data/).
