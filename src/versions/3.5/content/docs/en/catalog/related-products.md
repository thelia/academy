---
translatedFrom: 'db5a1acdcd35'
title: Associate products with each other
description: Offer, on a product page, other products that go with it, complete it or replace it.
sidebar:
  order: 180
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/related-products
  - thelia-templates/default-twig:catalog/product/edit.html.twig:77
  - thelia-templates/default-twig:catalog/product/_related_tab.html.twig:85
  - thelia-templates/default-twig:catalog/product/_relation_block.html.twig:4
  - thelia-templates/default-twig:catalog/product/_relation_block.html.twig:29
  - thelia-templates/default-twig:catalog/product/_relation_block.html.twig:53
  - thelia-templates/default-twig:catalog/product/_relation_block.html.twig:75
  - thelia-templates/default-twig:src/Service/Catalog/ProductRelationsContext.php:179
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:221
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:231
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:244
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:271
  - thelia-templates/default-twig:src/Controller/Catalog/ProductRelationsController.php:263
  - thelia/thelia:core/lib/Thelia/Action/Product.php:750
  - thelia/thelia:core/lib/Thelia/Action/Product.php:797
  - thelia/thelia:core/lib/Thelia/Api/Bridge/Propel/Extension/ProductAssociationVisibilityExtension.php:15
  - thelia/thelia:setup/insert.sql:16870
  - thelia-templates/flexy:product.html.twig:95
  - thelia-templates/flexy:components/Layouts/CrossSelling/Base.html.twig:14
  - thelia-templates/flexy:components/Layouts/CrossSelling/Base.php:42
---

Associating products means telling Thelia which products to show under another product's page. For example, under a camera, you show a case and a memory card. Customers then see other items they can add to their cart.

**Before you start:** the products to associate already exist in the catalog (see [Create a product](/en/catalog/create-product/)).

## Understand the blocks

A product's **Related** tab contains one block per association type. Each type has a name and a short explanation, for example **Accessories**: "Products that complete this one, such as a case or a spare part".

A new installation has three types:

- **Accessories**: what is added to the product (a case for a phone);
- **Complementary products**: what goes well with it (a mug for a coffee maker);
- **Higher-end models**: products of the same kind, a range above.

You can rename these types and create your own (see [Create a product relation type](/en/catalog/relation-types/)).

## Step 1: open the Related tab

1. In the menu, click **Catalog**, then **Products**.
2. Click the product under which you want to show other products.
3. Click the **Related** tab.

![Related tab of a product](../../../../assets/captures/en/catalog/related-products/tab.png)

The screen first shows **Related content** (to link site content to this product), then one block per association type, and finally **Additional categories** (to file the product under several categories). These two blocks are not covered here.

![The product's association blocks](../../../../assets/captures/en/catalog/related-products/blocks.png)

Each block's table lists the products already associated. In the example, the product "Horatio" has two accessories: "Travis" and "Stacy". A green check next to a name means the product is online. A gray cross means it is offline. It then stays in the list, but visitors do not see it on the store.

## Step 2: search for the product to associate

1. Find the block that matches your intent, for example **Complementary products**.
2. Click in the **Product** field.
3. Type part of the reference or title of the product you want, for example `PROD00` or `Scarlett`. The reference is the code you gave the product in your catalog.

![Searching for a product in the Complementary products block](../../../../assets/captures/en/catalog/related-products/search.png)

A list of products appears under the field, with the reference in parentheses. It shows 20 products at most, so type more letters if yours is not there. The product itself is not in the list, nor are the ones already in this block. The search looks at the title in all the store's languages.

## Step 3: add the product

1. Click the product you want in the list. Its name fills the field.
2. Click the **+** button to the right of the field.

![Product chosen, + button active](../../../../assets/captures/en/catalog/related-products/picked.png)

The **+** button stays gray until you choose a product from the list. A product typed by hand without being chosen is not added.

The page reloads and the product appears in the block's table. When the type is reciprocal, like **Complementary products** in a new installation, the addition works both ways. The product you chose also gets yours in its own block. A type that is not reciprocal adds in one direction only.

## Step 4: change the order

On the store, products follow the order of the **Position** column.

1. Point at the handle (the dots to the left of the row you want to move).
2. Hold the click and drag the row to the place you want, then release.

The page reloads with the new order.

## Step 5: remove an association

1. In the block's table, click the trash can at the right of the row.
2. In the **Remove a relation** window, click **Confirm**.

![Confirmation window for removing an association](../../../../assets/captures/en/catalog/related-products/remove.png)

Only the association is deleted. The product stays in the catalog. For a reciprocal type, the removal also applies the other way.

## What your customers see

On the product page, the store shows one strip per type, titled with the type's name (for example **Accessories**), with the associated products in the order you chose, 12 at most. A type with no associated product shows nothing. A type you have hidden does not appear either.

## The result

The product's **Related** tab shows the associated products by type. Visitors see them under the product description.
