---
translatedFrom: '2b19ed82ec6d'
title: Create an attribute (size, color)
description: Define a choice offered to the customer, such as size or color, and the list of its values.
sidebar:
  order: 120
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/create-attribute
  - thelia-templates/default-twig:configuration/index.html.twig:35
  - thelia-templates/default-twig:configuration/index.html.twig:40
  - thelia-templates/default-twig:configuration/attribute/list.html.twig:21
  - thelia-templates/default-twig:configuration/attribute/list.html.twig:23
  - thelia-templates/default-twig:configuration/attribute/list.html.twig:65
  - thelia-templates/default-twig:configuration/attribute/list.html.twig:69
  - thelia-templates/default-twig:src/Form/Attribute/AttributeType.php:38
  - thelia-templates/default-twig:src/Form/Attribute/AttributeType.php:53
  - thelia-templates/default-twig:src/Controller/Configuration/AttributeController.php:98
  - thelia-templates/default-twig:src/Controller/Configuration/AttributeController.php:235
  - thelia-templates/default-twig:src/Controller/Configuration/AttributeController.php:371
  - thelia-templates/default-twig:configuration/attribute/edit.html.twig:22
  - thelia-templates/default-twig:configuration/attribute/edit.html.twig:24
  - thelia-templates/default-twig:configuration/attribute/edit.html.twig:27
  - thelia-templates/default-twig:configuration/attribute/edit.html.twig:37
  - thelia-templates/default-twig:configuration/attribute/edit.html.twig:81
  - thelia-templates/default-twig:configuration/attribute/edit.html.twig:103
  - thelia-templates/default-twig:configuration/attribute/edit.html.twig:107
  - thelia-templates/default-twig:configuration/attribute/edit.html.twig:114
  - thelia-templates/default-twig:configuration/attribute/edit.html.twig:120
  - thelia-templates/default-twig:configuration/attribute/edit.html.twig:145
  - thelia-templates/default-twig:src/Controller/Configuration/AttributeAvController.php:75
  - thelia-templates/default-twig:src/Controller/Configuration/AttributeAvController.php:143
  - thelia-templates/default-twig:assets/controllers/bo-inline-edit_controller.js:4
  - thelia-templates/default-twig:components/SaveModeToolbar/SaveModeToolbar.html.twig:35
  - thelia-templates/default-twig:src/Service/Product/CombinationsTabContextBuilder.php:351
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:711
  - thelia/thelia:core/lib/Thelia/Action/Attribute.php:36
  - thelia/thelia:core/lib/Thelia/Action/Attribute.php:48
  - thelia/thelia:core/lib/Thelia/Action/Attribute.php:95
  - thelia/thelia:core/lib/Thelia/Core/Event/Attribute/AttributeCreateEvent.php:47
  - thelia/thelia:core/lib/Thelia/Action/Attribute.php:116
---

An attribute is a choice the customer makes before buying a product, for example the **Size** or the **Color**. This tutorial creates an attribute and its values (S, M, L), which you can then reuse on every product that needs them.

**Before you start:** you need an administrator account. Values are the possible choices of an attribute. For **Size**, they are for example `S`, `M` and `L`.

## Step 1: open the list of attributes

1. In the left menu, click **Configuration**.
2. In the **Catalog** group, click the **Product attributes** card.

![Configuration page, Product attributes card](../../../../assets/captures/en/catalog/create-attribute/configuration.png)

The page is titled **Attributes management**. Its breadcrumb, the line of links at the top of the page, calls it **Attributes**: it is the same screen.

## Step 2: create the attribute

1. Click **Add a new attribute**, at the top right.

![List of attributes, Add a new attribute button](../../../../assets/captures/en/catalog/create-attribute/list.png)

2. In the **Create a new attribute** window, type the name of the choice in **Title**, for example `Size`. This field is required.
3. The **Add to all product templates** checkbox has no effect for now: whether it is checked or not, the new attribute is added to every template that already exists. To keep it in some templates only, remove it from the others afterwards (see step 5). A template is the list of attributes and features that a type of product uses, see [Create a product template](/en/catalog/product-template/).
4. Click **Create**.

![Create a new attribute window, title Size entered](../../../../assets/captures/en/catalog/create-attribute/modal.png)

The attribute page opens. Its **Values** block is empty: you still have to add its values.

## Step 3: add the values

The attribute page is split in two. The **General** block on the left holds its title. The **Values** block on the right lists its choices. The screenshot shows the **Colors** attribute of the demo shop.

1. In the **Values** block, click **Add**.

![Attribute page, Values block and Add button](../../../../assets/captures/en/catalog/create-attribute/edit.png)

2. In the **Add an attribute value** window, type a choice in **Title**, for example `S`. This field is required.
3. Click **Add**.

![Add an attribute value window](../../../../assets/captures/en/catalog/create-attribute/value-modal.png)

The page reloads and the value appears in the table. Repeat for `M`, `L` and the others.

In the table of values:

- to correct a value, click in its field, change the text, then press Enter or click elsewhere. The change is saved right away. A value cannot be left empty;
- to change the order, drag the row by the handle on the left of the row (a tooltip says "Drag to reorder");
- to remove a value, click the trash can on its row, then confirm the question **Delete this value?**.

## Step 4: rename the attribute

The title, the **Summary**, the **Detailed description** and the **Conclusion** are edited in the **General** block. The last three are optional.

1. Change the text you want.
2. Click **Save** to stay on the page, or **Save and close** to go back to the list. **Close** leaves the page without saving.

The language selector under the page title (for example **EN**) sets the language in which you write the title and the values.

## Step 5: attach the attribute to a template

An attribute appears in a product page only if the product's template contains it. To pick templates one by one, follow [Create a product template](/en/catalog/product-template/). To use all templates at once, use these buttons at the top of the attribute page:

- **Add to all templates**;
- **Remove from all templates**.

These two actions are also in the three-dot menu on each row of the list.

On a product whose template contains the attribute, the **Prices & stock** tab offers **Add a combination**, with one drop-down list per attribute and a **- Not used -** entry to skip it. The price and stock of each combination are set in [Set the price, VAT and stock of a product](/en/catalog/set-price-stock/).

## The result

The attribute is in the **Attributes management** list. Its page shows its values in the **Values** block.
