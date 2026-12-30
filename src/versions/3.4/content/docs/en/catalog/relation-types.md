---
translatedFrom: '8904f9cac073'
title: Create a product relation type
description: Add an association block to product sheets (for example "Spare parts"), rename it, hide it or delete it.
sidebar:
  order: 190
thelia: '3.4'
verified: 2026-12-11
sources:
  - capture:catalog/relation-types
  - thelia-templates/default-twig:configuration/index.html.twig:24
  - thelia-templates/default-twig:configuration/product-association-type/list.html.twig:21
  - thelia-templates/default-twig:configuration/product-association-type/list.html.twig:29
  - thelia-templates/default-twig:configuration/product-association-type/list.html.twig:31
  - thelia-templates/default-twig:configuration/product-association-type/list.html.twig:70
  - thelia-templates/default-twig:configuration/product-association-type/edit.html.twig:26
  - thelia-templates/default-twig:configuration/product-association-type/edit.html.twig:36
  - thelia-templates/default-twig:configuration/product-association-type/edit.html.twig:55
  - thelia-templates/default-twig:src/Form/Configuration/ProductAssociationTypeType.php:41
  - thelia-templates/default-twig:src/Controller/Configuration/ProductAssociationTypeController.php:121
  - thelia-templates/default-twig:src/Controller/Configuration/ProductAssociationTypeController.php:155
  - thelia-templates/default-twig:src/Controller/Configuration/ProductAssociationTypeController.php:169
  - thelia-templates/default-twig:src/Controller/Configuration/ProductAssociationTypeController.php:312
  - thelia-templates/default-twig:src/Service/Catalog/ProductRelationsContext.php:179
  - thelia/thelia:core/lib/Thelia/Action/ProductAssociationType.php:57
  - thelia/thelia:core/lib/Thelia/Action/ProductAssociationType.php:61
  - thelia/thelia:core/lib/Thelia/Action/ProductAssociationType.php:98
  - thelia/thelia:core/lib/Thelia/Action/ProductAssociationType.php:138
  - thelia/thelia:core/lib/Thelia/Action/ProductAssociationType.php:146
  - thelia/thelia:core/lib/Thelia/Action/ProductAssociationType.php:159
  - thelia/thelia:core/lib/Thelia/Model/ProductAssociationType.php:31
  - thelia/thelia:core/lib/Thelia/Api/Bridge/Propel/Extension/ProductAssociationVisibilityExtension.php:15
  - thelia/thelia:setup/insert.sql:16870
  - thelia-templates/flexy:product.html.twig:95
---

A relation type is a category of association between two products, for example "Accessories" or "Spare parts". Each type forms a block on the product sheet and a strip on the product's page in the store. Create a type when the three provided types are not enough to sort your associations.

**Before you start:** read [Associate products with each other](/en/catalog/related-products/), which shows how to fill a block.

## Step 1: open the list of types

1. In the menu, click **Configuration**.
2. In the **Product catalog** section, click **Product relation types**.

![List of relation types](../../../../assets/captures/en/catalog/relation-types/list.png)

The **Product relation types management** page lists the types. A new installation has three: **Accessories**, **Complementary products** and **Higher-end models**. The columns:

- **Code**: the type's internal name, which never changes;
- **Reciprocal**: when checked, linking a product to another also links it back;
- **Relations**: the number of associations saved with this type;
- **Offered**: when checked, the block is offered on product sheets and on the store;
- **Position**: the order of the blocks.

## Step 2: create a type

1. Click **Add a new relation type**.
2. In **Code**, type a short identifier with no space or accent, for example `spare_parts`. It only accepts lowercase letters, digits and underscores (`_`). It cannot be changed later.
3. In **Title**, type the block's name as your customers will read it, for example `Spare parts`.
4. In **Description**, type a help sentence, for example `Parts to replace over time`. This field is optional.
5. Leave **Offer this block on the product sheet** checked so the block appears right away.
6. Check **Relating a product also relates it back** if the association should work both ways.
7. Click **Create**.

![Window for creating a relation type](../../../../assets/captures/en/catalog/relation-types/create.png)

Check **Relating a product also relates it back** for products that go together. That way, linking a coffee maker to a mug also links the mug to the coffee maker. Leave it unchecked for an accessory or a higher-end model, because a case is the accessory of a phone, not the other way round.

The code must differ from the other types' codes, and the title is required.

## Step 3: edit a type

1. In the list, click the pencil on the type's row.
2. Change the **Title**, the **Description**, or both switches, **Offer this block on the product sheet** and **Relating a product also relates it back**.
3. Click **Save**.

![Editing the Complementary products type](../../../../assets/captures/en/catalog/relation-types/edit.png)

The **Code** is grayed out, because it stays what it was at creation. The title and description are entered language by language. The language selector under the page title chooses the one you are editing. The title in the store's language cannot be emptied.

## Step 4: see the block on a product sheet

1. In the menu, click **Catalog**, then **Products**, and open a product.
2. Click the **Related** tab.

![A type's block on the product sheet](../../../../assets/captures/en/catalog/relation-types/product-block.png)

The block's title is the type's **Title**, and the sentence below it is its **Description**. Blocks follow the order of the **Position** column in the list of types.

## Step 5: change the order, hide or delete

- **Change the order**: in the list, point at the handle (the dots to the left of the row), hold the click, drag the row to its new place, then release.
- **Hide**: click the check in the **Offered** column to uncheck it. The block disappears from product sheets and from the store, but the associations already entered are kept. Check it again to bring it back.
- **Delete**: click the trash can on the row, then confirm in the **Delete relation type** window.

The trash can does not appear for a type that still contains associations. In the list above, **Accessories** has only the pencil for two reasons. It contains associations, and it is a type the store always keeps. To delete another type, first remove its associations on each product, or hide it. The **Accessories** type can only be hidden.

## The result

The new type appears in the list, and its block appears in the **Related** tab of all products. It appears on the store as soon as a product is associated with it.
