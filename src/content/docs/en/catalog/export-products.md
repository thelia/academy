---
translatedFrom: 'b40b977fc0e3'
title: Export your catalog
description: Download the prices, search engine information or texts of your products in a file, to open in a spreadsheet.
sidebar:
  order: 280
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:catalog/export-products
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:384
  - thelia-templates/default-twig:src/Controller/DataTransferListController.php:55
  - thelia-templates/default-twig:src/Service/Admin/DataTransferFormOptions.php:37
  - thelia-templates/default-twig:export/list.html.twig:36
  - thelia-templates/default-twig:export/edit.html.twig:73
  - thelia-templates/default-twig:export/edit.html.twig:98
  - thelia-templates/default-twig:export/edit.html.twig:121
  - thelia-templates/default-twig:export/job.html.twig:42
  - thelia-templates/default-twig:src/Service/Admin/ExportLaunchAction.php:47
  - thelia-templates/default-twig:src/Service/Admin/ExportLaunchAction.php:67
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:57
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:68
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:79
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:200
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ProductPricesExport.php:37
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ProductPricesExport.php:74
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ProductTaxedPricesExport.php:49
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ProductSEOExport.php:60
  - thelia/thelia:core/lib/Thelia/Core/Serializer/SerializerManager.php:70
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ProductI18nExport.php:23
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/CSVSerializer.php:33
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/CSVSerializer.php:146
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/AbstractExport.php:36
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/AbstractExport.php:39
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/AbstractExport.php:237
---

Exporting means saving information from the store in a file that you open on your computer, for example in a spreadsheet (Excel, LibreOffice Calc). It is useful for reading all your prices at once, sending them to your accountant or checking the texts of your product pages.

**Before you start:** you need an administrator account allowed to export. No data is changed: an export only reads the catalog.

## What you can export

Five exports concern products. Their names follow the language of your interface.

![The product exports](../../../../assets/captures/en/catalog/export-products/list.png)

- **Prices excluding taxes**: one row per product combination (a combination is a variant, for example a color). Columns: `id`, `product_id`, `product_title`, `attributes`, `ean`, `mpn`, `price`, `promo_price`, `currency`, `promo`. Prices are before tax. `ean` and `mpn` are product identification codes (barcode and manufacturer reference). `promo` tells whether the combination is on promotion. Note: in this export, each combination is repeated once for each language the product is translated into, with its title in that language. It is also repeated once per currency and once per characteristic (for example color and size) if it has several.
- **Supplier references and prices**: one row per combination and supplier, with the supplier's reference, the purchase price, the pack and the lead time. It is reserved for administrators who can see purchase prices. See [Create your suppliers](/en/purchasing/create-suppliers/).
- **Product prices including taxes**: one row per combination, with prices including all taxes. The columns are the same, except that `product_title` is called `title` here, and there are two more columns, `tax_id` and `tax_title`, which give the product's tax rule.
- **Product SEO information**: one row per product page address, all languages together, old addresses included. A product translated into French and English, whose address has never changed, therefore takes two rows, which differ only by the `url` column. Columns: `id`, `ref`, `product_title`, `visible`, `url`, `page_title`, `meta_description`, `meta_keywords`. SEO is what lets search engines find your pages: page title, description shown in the results and page address.
- **Product I18n information**: one row per product, with `ref`, `product_title`, `product_chapo`, `product_description` and `product_postscriptum`. Texts are given without formatting. The chapo is the short introduction text of the page, the postscriptum is the text placed after the description.

For customers, orders or content, open the other categories of the same list: this page covers products only.

## Step 1: open the list of exports

1. In the left menu, click **Tools**.
2. In the list that opens, click **Export**.

![The Tools menu open, Export link](../../../../assets/captures/en/catalog/export-products/menu.png)

The **Available exports** page opens. Exports are grouped by category. Products are in the **Products** category.

## Step 2: choose the export

Click **Export** at the right of the row you want, for example **Prices excluding taxes**. A click on the title opens the same page.

Under the title of the prices excluding taxes, **Import this file back:** opens the import that reads this file. This link needs the right to import. Before you send prices back, read [Update prices from a file](/en/catalog/import-prices/).

## Step 3: set up the file

![Export form](../../../../assets/captures/en/catalog/export-products/form.png)

1. In **File format**, choose the type of file. **CSV (.csv)** is the usual choice: a spreadsheet opens it directly. Columns are separated by commas and the first row holds the column names. The list also offers **JSON**, **XML** and **YAML**, formats meant for other software.
2. In **Language**, choose the language of the texts in the file (titles, descriptions). The store's default language is already chosen.
3. To receive an archive instead of the file alone, turn on **Compress the output**. The **Archive Format** field appears.

![Export form with compression turned on](../../../../assets/captures/en/catalog/export-products/compress.png)

4. In **Archive Format**, choose the format of the archive, for example **Tar (.tar)**. Only the formats available on your server are offered.

The boxes to attach images and documents to the archive appear only for exports that contain some. The product exports have none.

## Step 4: run the export

1. Click **Do this export**.
2. Get the file. There are two cases, depending on a technical setting of your store, the queue (long tasks are then done in the background, without blocking the page):
   - without a queue, the download starts right away;
   - with a queue, a tracking page opens. It shows the number of rows written, updates by itself, then displays a **Download** button followed by the file name.

To follow exports and other tasks, see [Follow background jobs](/en/settings/background-jobs/).

If the file is no longer available, the tracking page tells you: run the export again.

## The result

A file downloads to your browser's folder. Opened in a spreadsheet, it shows the rows and columns described above.

To load products from a file, see [Import your catalog from a CSV or Excel file](/en/catalog/import-catalog/).
