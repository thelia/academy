---
translatedFrom: '5e2f7bd7027a'
title: Update stock from a file
description: Upload a spreadsheet file to change the stock quantity of several items at once, after a stocktake or a delivery.
sidebar:
  order: 260
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:catalog/import-stock
  - thelia/thelia:core/lib/Thelia/Config/Resources/import.xml:18
  - thelia/thelia:core/lib/Thelia/Config/Resources/import.xml:28
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:57
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductStockImport.php:35
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductStockImport.php:72
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductStockImport.php:83
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductStockImport.php:93
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductStockImport.php:104
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/AbstractImport.php:29
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/AbstractImport.php:221
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Quantity/QuantityPolicy.php:93
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/ImportHandler.php:184
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/ImportHandler.php:309
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/CSVSerializer.php:33
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/CSVSerializer.php:181
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/CSVSerializer.php:193
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Job/RunImportJobHandler.php:75
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ProductPricesExport.php:33
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ProductPricesExport.php:74
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:650
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:670
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:1080
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:1262
  - thelia-templates/default-twig:import/list.html.twig:47
  - thelia-templates/default-twig:import/edit.html.twig:45
  - thelia-templates/default-twig:import/edit.html.twig:59
  - thelia-templates/default-twig:import/job.html.twig:44
  - thelia-templates/default-twig:import/job.html.twig:34
  - thelia-templates/default-twig:import/job.html.twig:52
  - thelia-templates/default-twig:import/job.html.twig:62
  - thelia-templates/default-twig:import/job.html.twig:68
  - thelia-templates/default-twig:export/edit.html.twig:136
  - thelia-templates/default-twig:export/job.html.twig:45
  - thelia-templates/default-twig:src/Controller/ImportController.php:67
  - thelia-templates/default-twig:src/Service/Admin/ImportLaunchAction.php:83
  - thelia-templates/default-twig:src/Service/Admin/ImportLaunchAction.php:99
  - thelia-templates/default-twig:src/Repository/DataTransferRepository.php:210
  - thelia-templates/default-twig:export/list.html.twig:45
  - thelia-templates/default-twig:src/Service/Admin/ExportLaunchAction.php:79
  - thelia-templates/default-twig:src/Service/Admin/ImportTemplateBuilder.php:51
  - thelia-templates/default-twig:tools/index.html.twig:33
---

A spreadsheet file lets you change the stock of dozens of items in one go. It helps after a stocktake or when a delivery arrives. Instead of opening each product page, you upload a list of "item, quantity".

**Before you start:** you need a spreadsheet program that can save a CSV file (a table saved as plain text) and an account allowed to run imports. Without that permission, the import page shows **You may see this import, not run it.** An administrator limited to some sale units cannot run an import.

## What to know first

Stock is counted per combination. A combination is a sellable variant of a product, for example the armchair in gray or in black. A product with no variants has a single combination. For details, see [Set the price, VAT and stock of a product](/en/catalog/set-price-stock/).

In the file, each row names a combination by its identifier, a number unique to each combination. The import's error messages call it "product sale element id". It is the same number. The value in the file replaces the current stock. It is not added to it.

## Step 1: get the identifiers

The numbers do not appear on product pages. The easiest way is to take them from an export of your prices, which lists every combination with its number.

1. In the left menu, click **Tools**, then **Export**.
2. In the **Products** group, on the **Product prices excluding taxes** row, click the arrow button in the **Actions** column.

![The exports in the Products group](../../../../assets/captures/en/catalog/import-stock/export-list.png)

3. Leave **File format** on **CSV (.csv)**.
4. Click **Do this export**.

![The price export form](../../../../assets/captures/en/catalog/import-stock/export-form.png)

The file downloads. If your shop runs exports in the background, a page opens with a **Download** button followed by the file name. Open the file in your spreadsheet program.

Export and import titles appear in the shop's default language, not in the language of the interface. A shop whose default language is English shows them in English.

The **id** column holds the number you are looking for. The other columns help you recognize the item: **product_title** (the product name) and **attributes** (the variant, for example its color).

One combination can appear on several rows: one per product language, and also one per currency or per element of the variant (for example its color and its size). Keep a single row per number.

## Step 2: prepare the file

Create a table with two columns. On the first row, write the column names `id` and `stock`, in lowercase. Below, one row per combination: the number, then the real quantity in stock.

```csv
id,stock
12,30
13,0
14,8
```

Here, combination 12 goes to 30 units and 14 to 8. Combination 13 goes to 0, so it has no stock left.

Rules for the file:

- Cells are separated by **commas**, not semicolons. If your spreadsheet program lets you choose the separator when you save, pick the comma. With semicolons, the import stops with the message **The following columns are missing: id, stock**.
- Write the quantity with digits or a period: `8` or `12.5`. A decimal comma (`12,5`) is refused.
- A decimal quantity is accepted only if the combination is sold with decimals. For an item sold by the unit, `12.5` is refused.
- A quantity of zero or a negative quantity is accepted.
- An empty cell, or text in place of the quantity, makes the row refused.
- A row that does not have the same number of cells as the first row is ignored without any message. Check that no cell is missing.
- If the message says a column is missing although it is in the file, the file may start with an invisible character, the UTF-8 signature (called a BOM). Save it again as UTF-8 without signature, if your spreadsheet program offers it.
- The form accepts other formats (see **Accepted formats** in step 3). This tutorial covers CSV only.

Two optional columns exist: `ean` (the combination's barcode) and `mpn` (the reference given by the manufacturer). They are not needed to update stock. Add them only to correct them at the same time. An invalid barcode gets the row refused.

The **Download a CSV template** button in the next step gives a file that contains only the row of column names: `id`, `stock`, `ean`, `mpn`.

## Step 3: upload the file

1. In the left menu, click **Tools**, then the **Import** card.

![The Tools page with the Import card outlined](../../../../assets/captures/en/catalog/import-stock/tools.png)

2. In the **Products** group, on the **Import your stock** row, click the **...** button. It opens the import form.

![The list of available imports](../../../../assets/captures/en/catalog/import-stock/list.png)

3. In **File**, click **Choose File** and pick your file.
4. Click **Import this file**.

![The stock import form, with the File field outlined](../../../../assets/captures/en/catalog/import-stock/form.png)

The **Language** field has no effect on this import. Leave it as it is. The blue text lists the expected columns. The **Accepted formats** are written under the **File** field.

The import starts right away. There is no simulation, so whatever is valid is written to the stock as soon as you click.

## Step 4: read the report

Depending on how your shop is set up, the result appears in one of two ways:

- on the form page, in a success message, **Import successfully done, N row(s) have been changed**, with an error message **Error(s) in import** if some rows were refused;
- on a separate **Import** page, when the import goes through a queue and takes time. It refreshes by itself for a while. If it shows **This page no longer refreshes on its own.**, click **Refresh**.

Beyond ten refused rows, the separate page opens in every case to list them all.

Here is the separate page for a file of three rows: one correct row and two errors.

```csv
id,stock
24,47
999999,10
25,plein
```

![Result page: 1 row changed, 2 rows refused](../../../../assets/captures/en/catalog/import-stock/result.png)

- The **Done** badge means the import ran to the end.
- **1 row(s) changed.** counts the rows written to the stock.
- **Rows refused** lists each rejected row with its reason: **The product sale element id 999999 doesn't exist**, when the number matches no combination, and **The value "plein" of the column stock is not a number (product sale element id 25)**.

A refused row does not stop the correct rows from being written. Fix the refused rows in the file and upload them again on their own.

If the file itself is unusable, for example when a column is missing, the whole import fails and the stock stays as it was. The reason appears in an error message on the form or, on the separate page, in red under the **Failed** badge. The **Back to the import** button on that page returns to the form.

## The result

The stock of the listed combinations is the one in the file. Open a product page, **Combinations** tab, to check it (see [Set the price, VAT and stock of a product](/en/catalog/set-price-stock/)).
