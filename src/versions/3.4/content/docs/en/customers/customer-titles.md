---
translatedFrom: 'b2cb09e447dd'
title: Manage customer titles
description: Add, edit, translate or delete the titles offered for your customers, such as Mr., Mrs or Doctor.
sidebar:
  order: 90
thelia: '3.4'
verified: 2026-12-11
sources:
  - capture:customers/customer-titles
  - thelia-templates/default-twig:src/Controller/Configuration/CustomerTitleController.php:41
  - thelia-templates/default-twig:src/Controller/Configuration/CustomerTitleController.php:69
  - thelia-templates/default-twig:src/Controller/Configuration/CustomerTitleController.php:162
  - thelia-templates/default-twig:src/Controller/Configuration/CustomerTitleController.php:238
  - thelia-templates/default-twig:src/Form/Configuration/CustomerTitleType.php:39
  - thelia-templates/default-twig:configuration/customer-title/list.html.twig:21
  - thelia-templates/default-twig:configuration/customer-title/edit.html.twig:21
  - thelia-templates/default-twig:configuration/customer-title/_delete_modal.html.twig:5
  - thelia-templates/default-twig:_side_nav.html.twig:329
  - thelia-templates/default-twig:_side_nav.html.twig:341
  - thelia-templates/default-twig:configuration/index.html.twig:79
  - thelia-templates/default-twig:src/Controller/Configuration/TranslationsCustomerTitleController.php:39
  - thelia-templates/default-twig:src/Controller/Configuration/TranslationsCustomerTitleController.php:51
  - thelia-templates/default-twig:src/Controller/Configuration/TranslationsCustomerTitleController.php:95
  - thelia-templates/default-twig:src/Controller/Configuration/TranslationsCustomerTitleController.php:115
  - thelia-templates/default-twig:configuration/translations/customer-title.html.twig:34
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:234
  - thelia-templates/default-twig:src/Form/Customer/CustomerType.php:64
  - thelia-templates/default-twig:src/Form/Customer/AddressType.php:53
  - thelia-templates/default-twig:src/Form/Customer/CustomerType.php:68
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:445
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:744
  - thelia-templates/default-twig:src/Controller/Customer/AddressController.php:221
  - thelia-templates/default-twig:src/Controller/Customer/AddressController.php:281
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerTitleService.php:32
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:943
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2138
  - thelia/thelia:core/lib/Thelia/Action/CustomerTitle.php:32
  - thelia/thelia:core/lib/Thelia/Action/CustomerTitle.php:94
  - thelia/thelia:core/lib/Thelia/Model/CustomerTitle.php:24
  - thelia/thelia:core/lib/Thelia/Action/Customer.php:223
  - thelia/thelia:core/lib/Thelia/Action/Customer.php:436
  - thelia/thelia:core/lib/Thelia/Action/Address.php:77
  - thelia/thelia:core/lib/Thelia/Domain/Customer/Service/CustomerTitleService.php:28
  - thelia/thelia:setup/thelia.sql:541
  - thelia/thelia:setup/thelia.sql:601
  - thelia/thelia:setup/thelia.sql:1966
  - thelia/thelia:setup/thelia.sql:3320
  - thelia/thelia:setup/thelia.sql:5350
---

A customer title is the form of address for a customer: "Mr.", "Mrs", "Doctor". You pick it in the **Title** field when you create a customer or an address (see [Create or edit a customer by hand](/en/customers/create-customer/)). This page explains how to change the list of titles on offer.

**Before you start:** you need an administrator account with access to the configuration.

## Step 1: open the list of customer titles

The **Configuration** menu does not always lead to this list. On a basic installation, it opens a page of cards, and none of them is for customer titles.

1. In the address bar of your browser, type the address of your store followed by `/admin/configuration/customer-titles`, for example `https://www.my-store.com/admin/configuration/customer-titles`.
2. Press the Enter key.

If the **Configuration** menu opens a submenu (a module can add one), you can also click **Customer titles** in that submenu.

![List of customer titles](../../../../assets/captures/en/customers/customer-titles/list.png)

The table has one row per title:

- **ID**: the internal number of the title.
- **Short**: the abbreviated form, for example "Mrs".
- **Long**: the full form, for example "Misses".
- **Default**: the **Default** badge marks the title used when none is chosen (step 4).
- **Position**: the order in which the titles are offered in forms. Thelia gives a new title the next position, after the existing ones. This screen does not let you change it.
- **Actions**: the pencil edits, the bin deletes.

You can click the column headings **ID**, **Short**, **Long** and **Position** to sort the table.

## Step 2: add a customer title

1. Click **Add a customer title**.
2. In **Short form**, enter the short text, for example `Dr`. It can have 10 characters at most.
3. In **Long form**, enter the full text, for example `Doctor`. It can have 45 characters at most.
4. If this title should become the default title, tick **Set as default customer title**.
5. Click **Create**.

![New customer title window, filled in](../../../../assets/captures/en/customers/customer-titles/create.png)

Both fields are required. The title is saved for the back-office language you are using, the one shown at the top right (for example **English**). For the other languages, follow step 3.

## Step 3: edit or translate a customer title

Each title has one text per language. To correct a text or add a language:

1. In the row of the title, click the pencil.
2. Under the heading, click the language selector (for example **EN**) and choose the language to edit.
3. Edit **Short form** and **Long form**.
4. Click **Save**.

![Editing the customer title Misses](../../../../assets/captures/en/customers/customer-titles/edit.png)

The page stays open after you save. Click **Cancel** to go back to the list.

### Translate all titles into one language at once

To fill in one language for all the titles, use the **Translations of customers titles** page. In **Configuration**, section **System**, click the **Customer title translations** card.

1. Choose the language with the selector at the top right.
2. Fill in the **Short** and **Long** columns of each row. No row can stay empty.
3. Click **Save**, or **Save and close** to go back to the **Configuration** page.

![Translations of customer titles](../../../../assets/captures/en/customers/customer-titles/translations.png)

The same limits apply: 10 characters at most in **Short**, 45 in **Long**. If a text is too long, the page tells you and nothing is saved.

## Step 4: choose the default customer title

Only one title is the default. Thelia uses it when a customer or an address is saved without a title chosen.

When you create a customer or an address in the back office, the **Title** field first offers the first title of the **Position** column, even if it is not the default title. When you edit a customer or an address, it shows the title already saved.

1. Open the title you want with the pencil.
2. Tick **Set as default customer title**.
3. Click **Save**.

The previous default title loses its badge, because the list shows only one.

## Step 5: delete a customer title

1. In the row of the title, click the bin.
2. In the **Delete customer title** window, click **Delete**.

![Delete confirmation](../../../../assets/captures/en/customers/customer-titles/delete.png)

Thelia refuses to delete a title already chosen for a customer, an address or an order. In that case, edit its text instead of deleting it.

## The result

The **Customer titles** list shows your titles, with the **Default** badge on one of them. The **Title** field of the customer and address forms offers them in their long form, in the order of the **Position** column.
