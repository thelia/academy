---
translatedFrom: 'd14af4ece429'
title: Edit several products at once
description: Tick several products in the list to change their category, brand or online status in one go.
sidebar:
  order: 90
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/bulk-edit-products
  - thelia-templates/default-twig:catalog/product/list.html.twig:222
  - thelia-templates/default-twig:catalog/product/list.html.twig:231
  - thelia-templates/default-twig:catalog/product/list.html.twig:320
  - thelia-templates/default-twig:catalog/product/list.html.twig:338
  - thelia-templates/default-twig:catalog/product/list.html.twig:346
  - thelia-templates/default-twig:catalog/product/list.html.twig:355
  - thelia-templates/default-twig:catalog/product/list.html.twig:365
  - thelia-templates/default-twig:catalog/product/list.html.twig:380
  - thelia-templates/default-twig:catalog/product/list.html.twig:396
  - thelia-templates/default-twig:catalog/product/list.html.twig:412
  - thelia-templates/default-twig:catalog/product/list.html.twig:421
  - thelia-templates/default-twig:assets/controllers/bo-bulk-select_controller.js:38
  - thelia-templates/default-twig:assets/controllers/bo-bulk-action-picker_controller.js:34
  - thelia-templates/default-twig:assets/controllers/bo-bulk-action-picker_controller.js:41
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:93
  - thelia-templates/default-twig:src/Controller/Catalog/ProductBulkController.php:66
  - thelia-templates/default-twig:src/Controller/Catalog/ProductBulkController.php:80
  - thelia-templates/default-twig:src/Controller/Catalog/ProductBulkController.php:107
  - thelia-templates/default-twig:src/Controller/Catalog/ProductBulkController.php:112
  - thelia-templates/default-twig:src/Service/Catalog/ProductBulkAction.php:51
  - thelia-templates/default-twig:src/Service/Catalog/ProductBulkAction.php:81
  - thelia-templates/default-twig:src/Service/Catalog/ProductBulkAction.php:164
  - thelia/thelia:core/lib/Thelia/Model/Product.php:132
  - thelia/thelia:core/lib/Thelia/Action/Product.php:938
  - thelia/thelia:core/lib/Thelia/Action/Product.php:962
  - thelia/thelia:core/lib/Thelia/Action/Product.php:973
  - thelia-templates/default-twig:catalog/product/price_from_cost_preview.html.twig:19
---

In the product list, you tick several products and apply the same change to all of them. For example, take 10 products offline at the end of the season, or move 20 products to another category, without reopening each product page.

**Before you start:** you need an administrator account allowed to edit products (see [Discover the back office](/en/getting-started/back-office-tour/)). To find the products to edit, you can filter the list first (see [Find a product in the list](/en/catalog/find-products/)).

## Step 1: open the product list

1. In the left menu, click **Catalog**.
2. Click **Products**.

## Step 2: tick the products

1. Tick the box at the start of each row you want to edit.
2. To tick every product on the page at once, tick the box in the header row.

A bar appears above the table. It shows how many products are ticked, for example **2 selected**.

![Bulk actions bar after ticking two products](../../../../assets/captures/en/catalog/bulk-edit-products/select.png)

The page shows 25 products at most, and the header box only ticks the products on the page you see. To act on more than 25 products, repeat the steps page by page. To untick everything, click **Clear selection**.

## Step 3: choose the action

1. In the bar, open the **Bulk actions** list.
2. Choose one of the actions:
   - **Put online** and **Take offline** apply immediately, without asking for confirmation;
   - **Set the price from the cost** computes sale prices from purchase prices (see below);
   - **Delete** asks you to confirm, and a deletion cannot be undone;
   - **Edit** opens a window to change several things at once (see step 4).

## Step 4: fill in the window

The **Edit the selected products** window lists the products concerned (their references). A field left on **Unchanged** keeps the current value of each product, so fill in only what you want to change.

![Edit the selected products window](../../../../assets/captures/en/catalog/bulk-edit-products/modal.png)

1. **Online**: **Put online** or **Take offline**. A product that is offline is no longer visible to your customers.
2. **Default category**: the main category of the product, for example **Armchairs**. A product can also appear in other categories, called additional categories. The products leave their previous default category.
3. **Product template**: the model that decides which combinations and features apply to the product (see [Create a product template](/en/catalog/product-template/)). **No template** removes the template.
4. **Brand / Supplier**: the maker of the product, for example **MILAN** (see [Create a brand](/en/catalog/create-brand/)). **No brand** removes the brand.

Be careful with the template. If you change the template of products that already have features or combinations, the ones the new template does not contain are erased. Combinations are the variants of a product, such as a size or a color (see [Create the combinations of a product](/en/catalog/product-combinations/)). Check the template on a single product before you apply it to many.

Further down in the window, other lists add items to all the ticked products, or remove them. To pick several lines in a list, hold the Ctrl key (Cmd on a Mac) while you click.

![Bottom of the window: related products](../../../../assets/captures/en/catalog/bulk-edit-products/modal-relations.png)

1. **Add additional categories** and **Remove additional categories**: put the products in other categories, or take them out. A product always keeps its default category: to take it out, first choose another default category for it.
2. **Add associated contents** and **Remove associated contents**: attach information pages of the store to the products, for example **Maintenance of leather** or **Delivery**.
3. **Relation type**: first choose the type of link between products, for example **Accessories**. This list changes nothing on its own. It sets which block of the product page receives the next two lists.
4. **Add related products** and **Remove related products**: add or remove products offered together with the ticked products (see [Link products together](/en/catalog/related-products/)). A product is never linked to itself.

## Step 5: apply

1. Click **Apply to the selection**.

To close the window without changing anything, click **Cancel**.

If you click without choosing any change, the page shows **Nothing to apply: pick at least one change.**

## Set prices from the cost

This action needs the right to edit products and the right to see purchase prices.

1. Tick the products, then choose **Set the price from the cost** in **Bulk actions**.
2. In **Target**, choose **Coefficient** or **Markup rate (%)**. The coefficient multiplies the cost. The markup rate is the share of the price excluding taxes that you keep as margin.
3. Enter the **Value**. For a cost of €10, a coefficient of `2` gives a price of €20 excluding taxes, and a markup rate of `50` also gives €20 excluding taxes.
4. Click **Preview the prices**.
5. Check the prices shown, then confirm with the **Apply … prices** button.

Nothing is saved before this confirmation. Only the regular price in the default currency changes. Sale prices stay as they are. A combination without a cost keeps its price.

## The result

The list reloads with a message that sums up what changed, for example **2 brands changed**. If you filled in several fields, the message lists them all. Open one of the products (see [Edit or delete a product](/en/catalog/edit-product/)) to check the change.
