---
translatedFrom: '671874b6d5f8'
title: Export your orders
description: Download your orders, their order lines or your returns for a period, in a file you can open in a spreadsheet.
sidebar:
  order: 75
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/export-orders
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:384
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:389
  - thelia-templates/default-twig:export/list.html.twig:19
  - thelia-templates/default-twig:export/list.html.twig:36
  - thelia-templates/default-twig:export/list.html.twig:45
  - thelia-templates/default-twig:export/edit.html.twig:43
  - thelia-templates/default-twig:export/edit.html.twig:50
  - thelia-templates/default-twig:export/edit.html.twig:72
  - thelia-templates/default-twig:export/edit.html.twig:81
  - thelia-templates/default-twig:export/edit.html.twig:93
  - thelia-templates/default-twig:export/edit.html.twig:136
  - thelia-templates/default-twig:export/job.html.twig:30
  - thelia-templates/default-twig:export/job.html.twig:38
  - thelia-templates/default-twig:export/job.html.twig:45
  - thelia-templates/default-twig:src/Controller/DataTransferListController.php:47
  - thelia-templates/default-twig:src/Controller/DataTransferListController.php:55
  - thelia-templates/default-twig:src/Controller/ExportController.php:67
  - thelia-templates/default-twig:src/Controller/ExportController.php:82
  - thelia-templates/default-twig:src/Service/Admin/DataTransferLaunchInputReader.php:64
  - thelia-templates/default-twig:src/Service/Admin/ExportLaunchAction.php:70
  - thelia-templates/default-twig:src/Service/Admin/ExportLaunchAction.php:77
  - thelia-templates/default-twig:src/Service/Admin/ExportLaunchAction.php:80
  - thelia-templates/default-twig:src/Service/Admin/ExportAccess.php:57
  - thelia-templates/default-twig:src/Repository/DataTransferRepository.php:62
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/DuePaymentsExport.php:64
  - thelia-templates/default-twig:order/detail.html.twig:381
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:734
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1057
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1221
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1238
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1373
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1810
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:20
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:110
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:125
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:140
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:155
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:185
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OrderExport.php:36
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OrderExport.php:39
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OrderExport.php:209
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OrderExport.php:289
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OrderLineExport.php:34
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OrderLineExport.php:41
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OrderReturnExport.php:38
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OrderReturnExport.php:41
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OrderReturnExport.php:68
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/OrderReturnExport.php:128
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/ExportPeriod.php:56
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/ExportPeriod.php:87
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/JsonFileAbstractExport.php:122
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/AbstractExport.php:243
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Job/RunExportJobHandler.php:164
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/CSVSerializer.php:33
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/CSVSerializer.php:47
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/JSONSerializer.php:28
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/XMLSerializer.php:46
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/YAMLSerializer.php:29
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/FECSerializer.php:45
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:192
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:535
---

An export puts your orders into a file. You open it in a spreadsheet, such as Excel or LibreOffice Calc, to add up totals, check a month, or send it to your accountant.

**Before you start:** your profile must have the export permission, otherwise the **Export** entry does not appear in the menu. It also needs the right to view orders, and the right to view returns for the **Returns** export. For accounting entries, such as the sales journal or VAT, see [Export your sales for accounting](/en/orders/export-accounting/).

## Step 1: open the list of exports

1. In the left menu, click **Tools**.
2. Click **Export**.

![Tools menu, Export entry highlighted](../../../../assets/captures/en/orders/export-orders/menu.png)

The **Available exports** page opens. It groups the exports in the cards for customers, products, content, orders, modules and reports.

## Step 2: choose the export

The order exports are in the **Orders** card. Three of them help you follow your sales:

- **Full orders**: one row per order, with the customer, the amounts, the delivery, the payment and the addresses.
- **Order lines**: one row per ordered item, with its reference, its quantity and its price.
- **Returns**: one row per product the customer sent back.

![Orders card, three exports highlighted](../../../../assets/captures/en/orders/export-orders/list.png)

1. Find the row of the export you want.
2. Click **Export** on the right of the row.

The names of the cards and of the exports, and their descriptions, appear in the language of your interface.

The other rows of the card:

- **Sales journal**, **Tax summary** and **VAT by country** are for accounting, see [Export your sales for accounting](/en/orders/export-accounting/).
- **Due payments** lists the orders still to be paid. Only administrators who can view customer accounts see this row.

## Step 3: choose the period, the format and the language

![Export form, dates, format and language](../../../../assets/captures/en/orders/export-orders/form.png)

1. In **Range date Start**, choose the year, then the month of the first month to export. Example: 2026 and 01.
2. In **Range date End**, choose the year, then the month of the last month. This month is included in full. Example: 2026 and 12.
3. In **File format**, choose **CSV (.csv)**. A spreadsheet can open it.
4. In **Language**, keep the proposed language, or choose the language of the texts you want to read in the file, such as the status, the delivery method or the country.
5. Leave **Compress the output** off to receive the file as it is. When it is on, the form offers an **Archive Format** and the file arrives in an archive.
6. Click **Do this export**.

Both dates are filled in with the current month, so if you change nothing you only export this month. The years offered go from the current year back five years.

The period applies to the order date. For **Returns**, it applies to the date of the return request.

The other formats, JSON, XML and YAML, are for exchanging data with other software. A spreadsheet does not read them well.

## Step 4: get the file

On a store set up as at installation, the file downloads as soon as you click **Do this export**. It is named `order.csv` for full orders, `order_line.csv` for order lines and `order_return.csv` for returns.

If your store processes exports in the background, an **Export :** page followed by the name of the export opens instead. It reloads by itself. When the export is finished, a **Download** button followed by the file name appears. This page is described in step 7 of [Export your sales for accounting](/en/orders/export-accounting/).

If no order matches the period, no file is created. The form reopens with the message **No data found for your export.** Widen the dates and try again.

## Step 5: read the file

The first row of the file gives the name of each column. These names are in English, even if you chose French, except for **Returns**.

In a CSV file, columns are separated by commas. If your spreadsheet shows everything in a single column, use its text import function and choose the comma as the separator.

The file contains your customers' names, addresses and phone numbers, so keep it in a private place.

### Full orders

One row per order, most recent first. All the orders of the period are in it, paid or not, cancelled ones included. Filter the `status` column in the spreadsheet to keep only the ones you want.

- `ref`, `date`, `customer_ref`, `status`, `currency`: the order reference (for example `ORD000000000009`), its date and time, the customer reference, its status (**Paid**, **Not paid**...) and the currency.
- `total_excluding_taxes`: the total of the items excluding tax.
- `total_taxes`: the tax amount (VAT) on the items, shipping not included.
- `total_taxed_price`: the total of the items including tax, shipping and discount not included.
- `discount`: the discount granted on the order. `coupons` gives the promo codes used.
- `shipping_cost`: the shipping costs. `shipping_tax` and `shipping_tax_rule_title`: the tax on shipping.
- `total_including_taxes`: what the customer has to pay, that is the items including tax plus shipping, minus the discount.
- `delivery_module`, `payment_module`: the delivery method and the payment method chosen. `delivery_ref`: the delivery reference, which is the tracking number if you entered it on the order.
- `invoice_ref`: the invoice number, empty as long as the order has none.
- `tax`: the label of the taxes applied.
- The columns that start with `delivery_` and `invoice_` give the delivery address and the billing address: title, company, first name, last name, address, postal code, city, country, phone.

Each order is written in its own currency, given in `currency`. Do not add up orders in different currencies.

### Order lines

One row per ordered item. The item's codes are those of the day of the order, so a code corrected since then in the catalog does not change this file.

- `order_ref`, `date`, `invoice_ref`: the order, its date and its invoice number.
- `line_type`: the type of line. `product` means a product.
- `product_ref`, `combination_ref`, `title`: the product reference, the reference of the combination bought (the variant, for example the T-shirt in size M) and the name of the item.
- `gtin`: the item's barcode. `mpn`: the reference given by the manufacturer.
- `quantity`, `unit`: the quantity, and its unit for a product sold by measure (kg, for example).
- `unit_price_excluding_taxes`, `currency`: the price of one unit excluding tax and the currency.

### Returns

One row per returned product, most recent requests first. The column names follow the chosen language. In English they are **Date**, **Order**, **Product**, **Combination values**, **Ref**, **Reason**, **Type**, **Expected exchange**, **Settled** and **Comment**.

- **Reason**: the reason chosen by the customer, or their own words if they chose none.
- **Type**: the solution requested, `refund`, `credit` (credit note) or `exchange`. **Expected exchange** is only filled in for an exchange.
- **Settled**: `1` when the return is settled, `0` otherwise.

## The result

You have a file of your orders, their items or your returns for the chosen period, ready to open in a spreadsheet. To receive it by e-mail on a set date, see [Schedule reports by e-mail](/en/orders/schedule-email-reports/).
