---
translatedFrom: 'd86efd8cb152'
title: Find a product in the list
description: Search for a product by its title or reference, filter the list and sort it.
sidebar:
  order: 60
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/find-products
  - thelia-templates/default-twig:catalog/product/list.html.twig:28
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:11
  - thelia-templates/default-twig:catalog/product/list.html.twig:50
  - thelia-templates/default-twig:catalog/product/list.html.twig:54
  - thelia-templates/default-twig:catalog/product/list.html.twig:127
  - thelia-templates/default-twig:catalog/product/list.html.twig:200
  - thelia-templates/default-twig:catalog/product/list.html.twig:277
  - thelia-templates/default-twig:catalog/product/list.html.twig:302
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:93
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:710
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:816
  - thelia-templates/default-twig:src/Service/Catalog/ProductFilters.php:149
  - thelia-templates/default-twig:src/Service/Catalog/ProductFilters.php:227
  - thelia-templates/default-twig:src/Service/Catalog/ProductFilters.php:263
  - thelia-templates/default-twig:src/Service/Catalog/ProductFilters.php:326
  - thelia-templates/default-twig:src/Service/Catalog/ProductFilters.php:340
  - thelia-templates/default-twig:src/Service/Catalog/ProductFilters.php:357
  - thelia-templates/default-twig:src/Service/Catalog/ProductFilters.php:379
  - thelia-templates/default-twig:src/Service/Catalog/ProductFilters.php:391
  - thelia-templates/default-twig:src/Service/Catalog/ProductFilterPresenter.php:94
  - thelia-templates/default-twig:src/Service/Catalog/ProductPricingPresenter.php:67
  - thelia-templates/default-twig:components/DataTable/DataTable.html.twig:85
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1591
---

The product list can hold hundreds of rows. This tutorial shows how to find one product, or a group of products, without scrolling through all of them. For example, you can list every product of a brand that is offline.

**Before you start:** you need at least one product (see [Create a product](/en/catalog/create-product/)). To search the whole store, not only the products, use the field at the top of the page described in [Search the back office](/en/getting-started/search-back-office/).

## Step 1: search for a word

1. In the menu, click **Catalog**, then **Products**.
2. In **Search**, type a word or part of a word.
3. Click **Apply**.

![Search area of the product list](../../../../assets/captures/en/catalog/find-products/search.png)

The list keeps the products whose title or reference contains what you typed. The reference is the internal code of the product, for example `PROD010`. Examples on the demo: `sig` finds "Sigmund", and `PROD01` finds the products whose reference contains `PROD01`.

The title is searched in the language of the back-office interface. If the interface is in English, a title that exists only in French is not found.

The field also searches the product's combinations, the variants you sell such as a size or a color:

- by barcode, called GTIN (the number printed under the barcode). The number must be complete. Spaces and dashes are ignored;
- by manufacturer part number (the reference the manufacturer gives to its product), from its beginning.

## Step 2: choose a category

1. In **Category**, open the list.
2. Choose a category, for example **Chairs**.
3. Click **Apply**.

Only the products filed in this category stay on screen. Products of a subcategory are not added. To see all products again, choose **- All categories -**.

## Step 3: use the advanced filters

1. Click **Advanced filters** under the search. The filters appear.
2. Set one or more filters.
3. Click **Apply**.

![Advanced filters of the product list](../../../../assets/captures/en/catalog/find-products/advanced.png)

Filters add up, so a product must match all the ones you set.

- **Supplier**: the product's supplier. This filter appears only if the store has suppliers and your account can see them.
- **Brand / Supplier**: the product's brand, for example **OFFUS** on the demo.
- **Product template**: the template applied to the product. A template is a model that tells which attributes and features can be used on the product sheet.
- **Online**: **Yes** for products visible to customers, **No** for hidden products. **All** does not filter.
- **On sale**: **Yes** keeps the products with at least one combination on sale.
- **New**: **Yes** keeps the products with at least one combination marked as new.
- **Bundle**: **Yes** keeps the bundles (see [Create a product bundle](/en/catalog/create-bundle/)), **No** keeps the other products. If this filter does not appear, your version of Thelia does not handle bundles.
- **Price (excl. tax)**: a minimum and a maximum price, before tax. Fill in only one of the two to set a single limit. The price compared is the one of the product's default combination.
- **Stock**: a minimum and a maximum stock. The stock compared is the total of all the product's combinations.
- **Features**: a feature is a fixed piece of information on the product sheet, such as the material. Select one or more, holding Ctrl (Cmd on a Mac), to keep the products that have at least one of them.
- **Attributes**: an attribute is what changes from one variant to another, such as the color. It works the same way as features.

The number next to **Advanced filters** shows how many advanced filters are active.

## Step 4: read and remove the active filters

Under the filters, the **Active filters:** line lists everything that limits the list.

![Filtered list and active filters](../../../../assets/captures/en/catalog/find-products/filtered.png)

1. To remove a single filter, click it in the **Active filters:** line (the cross on the right of its name).
2. To remove all of them, click **Clear all**, or **Reset** next to **Apply**.

When no product matches, the list shows **No product matches the current filters.** Remove a filter to widen the search.

## Step 5: sort the list

1. Click the title of one of these columns, marked by a small arrows icon: **ID**, **Reference**, **Title**, **Price** or **Stock**.
2. Click a second time to reverse the order.

![List sorted by descending price](../../../../assets/captures/en/catalog/find-products/sort.png)

Sorting by price uses the price of the default combination, before tax. Sorting by stock uses the total of the combinations. A stock of zero or less is shown on a red background.

As long as you have not clicked any column, the list follows the order set by hand, which you change by drag and drop when a category is chosen.

## Step 6: browse the pages

The list shows 25 products per page. Use the page numbers under the table to see the next ones. Filters and sorting are kept from one page to the next.

To put products online or offline from the list, see [Put a product online or offline](/en/catalog/publish-product/).

## The result

The list shows only the products you looked for, with their image, reference, price and stock. Click a title to open the product sheet.
