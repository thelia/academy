---
translatedFrom: 'e27bc72dcd1b'
title: Update prices from a file
description: Upload a spreadsheet file to change the prices excluding taxes, and optionally the promo prices, of several items at once.
sidebar:
  order: 270
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:catalog/import-prices
  - capture:catalog/import-stock
  - thelia/thelia:core/lib/Thelia/Config/Resources/import.xml:76
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:57
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductPricesImport.php:32
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductPricesImport.php:45
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductPricesImport.php:65
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductPricesImport.php:76
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductPricesImport.php:97
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductPricesImport.php:103
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/AbstractImport.php:29
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/AbstractImport.php:221
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ProductPricesExport.php:33
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ProductPricesExport.php:69
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Job/RunImportJobHandler.php:75
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/CSVSerializer.php:33
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/CSVSerializer.php:193
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:670
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:1080
  - thelia-templates/default-twig:import/edit.html.twig:45
  - thelia-templates/default-twig:import/list.html.twig:47
  - thelia-templates/default-twig:import/job.html.twig:44
  - thelia-templates/default-twig:src/Service/Admin/ImportLaunchAction.php:83
  - thelia-templates/default-twig:src/Controller/ImportController.php:67
---

A spreadsheet file lets you change the price of dozens of items in one go. It helps when a supplier raises its rates or for sales: instead of opening each product page, you upload a list of "item, new price".

**Before you start:** you need a spreadsheet program that can save as CSV (a table saved as plain text), an account allowed to run imports and the numbers of the combinations to change. You get these numbers through an export, described in [Update stock from a file](/en/catalog/import-stock/) (step 1). The file is uploaded the same way: the upload steps and how to read the report are detailed there, and this page covers only what changes for prices.

## What to know first

- A price belongs to a combination, that is, a sellable variant of a product (the armchair in grey or in black). Each row of the file names a combination by its number. The import's error messages call it "product sale element id".
- The price in the file is a price excluding taxes, that is, before VAT is added. To go from a price with tax to a price excluding tax, see [Set the price, VAT and stock of a product](/en/catalog/set-price-stock/).
- The price in the file replaces the current price.
- There is no simulation and no undo. Keep the export file from before the change: it holds the old prices and lets you send them back.
- This page covers the product's base price. Prices specific to a customer group are managed in price lists: see [Create price lists and assortments](/en/catalog/price-lists/).
- The file of the lines of a price list is another import, started from the list. It accepts a `product_ref` column to write a tier on all the combinations of a product: see [Create price lists and assortments](/en/catalog/price-lists/).

## Step 1: prepare the file

1. Run the **Prices excluding taxes** export described in step 1 of [Update stock from a file](/en/catalog/import-stock/). It gives one row per combination with its number (**id** column) and its current price (**price** column).
2. Create a new table with two columns. On the first row, write the column names `id` and `price`, in lowercase.
3. Copy below it the numbers of the combinations to change and their new price excluding taxes.

```csv
id,price
12,24.90
13,26.50
14,31
```

Here, combination 12 goes to 24.90 excluding tax, 13 to 26.50 and 14 to 31.

Why not send the export file back as it is after changing the prices? It contains other columns, and the export rounds prices to two decimals: every row sent back would be rewritten with that rounded value, even the ones you did not touch. A file that holds only the rows to change is better.

Rules for the file:

- Cells are separated by **commas**. If your spreadsheet program lets you choose the separator when you save, pick the comma. With semicolons, the import stops with the message **The following columns are missing: id, price**.
- Write the price with a period for the cents: `24.90`. A price with a comma (`24,90`) is refused.
- An empty cell, text (`on request`) or a number greater than or equal to 10,000,000,000 makes the row refused.
- A price of `0` is accepted and written as is: check that there is no forgotten zero.
- A row that does not have the same number of cells as the first row is ignored without any message.
- If the message says a column is missing although it is in the file, the file may start with an invisible character, the UTF-8 signature (called a BOM). Save it again as UTF-8 without signature, if your spreadsheet program offers it.

## Step 2: add a promo price (optional)

Three optional columns let you manage a promotion together with the price.

| Column | What it does | Example |
|---|---|---|
| `promo_price` | The promo price excluding taxes. | `19.90` |
| `promo` | `1` turns the promotion on for the combination, `0` turns it off. | `1` |
| `currency` | The code of the price's currency, for example `EUR` or `USD`. | `EUR` |

```csv
id,price,promo_price,promo
12,24.90,19.90,1
13,26.50,0,0
```

Precautions:

- Writing `promo_price` is not enough: as long as `promo` is not `1`, the customer pays the normal price.
- In `promo`, write only `0` or `1`. Any other text, for example `yes`, or an empty cell is read as `0` and turns the promotion off.
- `promo` applies to the combination, not to one particular currency.
- An empty `promo_price` cell makes the row refused: for a row with no promo price, remove the column from the file or always give it a value.
- Without a `currency` column, the price is written in the shop's default currency. With an unknown or misspelled currency code (`EURO`), it is also written in the default currency, with no message.

In the example, row 13 has no promotion: `promo_price` is `0` and `promo` is `0`.

## Step 3: upload the file

1. In the left menu, click **Tools**, then **Import**.
2. In the **Products** group, on the **Prices excluding taxes** row, click **Import**. The import form opens.

Under the title, **Start from the export:** takes you to the price export, to get an up-to-date file. This link needs the right to export. It is also on the import form.
3. In **File**, click **Choose File** and pick your file.
4. Click **Import this file**.

![The price import form, with the File field outlined](../../../../assets/captures/en/catalog/import-prices/form.png)

The blue text lists the expected columns. The **Language** field has no effect on this import.

## Step 4: read the report

The report reads the same way as for stock: a message on the form, or a separate page if the import goes through a queue. Here is the separate page for a file of three rows, two of them wrong.

```csv
id,price
23,638
999999,20
24,on request
```

![Result page: 1 row changed, 2 rows refused](../../../../assets/captures/en/catalog/import-prices/result.png)

- **1 row(s) changed.** counts the prices written.
- **The product sale element id 999999 doesn't exist**: the number matches no combination.
- **The value "on request" of the column price is not a number (product sale element id 24)**: the price must be a number.

A refused row does not stop the others: the correct rows are written. Fix the refused rows and upload them again on their own. If the file is unusable (a missing column, for example), the whole import fails and the prices stay as they were.

## The result

The prices in the file are the shop's prices. Open a product page, **Combinations** tab, to check the **Price excl. taxes** (see [Set the price, VAT and stock of a product](/en/catalog/set-price-stock/)).
