---
translatedFrom: 'f8f7e2245653'
title: Create a product feature (material, weight)
description: Define a piece of specification information, such as the material, and its possible values.
sidebar:
  order: 130
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:catalog/create-feature
  - thelia-templates/default-twig:configuration/index.html.twig:17
  - thelia-templates/default-twig:configuration/index.html.twig:23
  - thelia-templates/default-twig:configuration/feature/list.html.twig:21
  - thelia-templates/default-twig:configuration/feature/list.html.twig:23
  - thelia-templates/default-twig:configuration/feature/list.html.twig:65
  - thelia-templates/default-twig:configuration/feature/list.html.twig:69
  - thelia-templates/default-twig:src/Form/Feature/FeatureType.php:38
  - thelia-templates/default-twig:src/Form/Feature/FeatureType.php:53
  - thelia-templates/default-twig:src/Controller/Configuration/FeatureController.php:98
  - thelia-templates/default-twig:src/Controller/Configuration/FeatureController.php:235
  - thelia-templates/default-twig:src/Controller/Configuration/FeatureController.php:365
  - thelia-templates/default-twig:src/Controller/Configuration/FeatureController.php:421
  - thelia-templates/default-twig:src/Controller/Configuration/FeatureController.php:255
  - thelia/thelia:core/lib/Thelia/Action/Feature.php:49
  - thelia/thelia:core/lib/Thelia/Action/Feature.php:96
  - thelia/thelia:core/lib/Thelia/Core/Event/Feature/FeatureCreateEvent.php:47
  - thelia-templates/default-twig:configuration/feature/edit.html.twig:22
  - thelia-templates/default-twig:configuration/feature/edit.html.twig:24
  - thelia-templates/default-twig:configuration/feature/edit.html.twig:27
  - thelia-templates/default-twig:configuration/feature/edit.html.twig:37
  - thelia-templates/default-twig:configuration/feature/edit.html.twig:74
  - thelia-templates/default-twig:configuration/feature/edit.html.twig:101
  - thelia-templates/default-twig:configuration/feature/edit.html.twig:105
  - thelia-templates/default-twig:configuration/feature/edit.html.twig:120
  - thelia-templates/default-twig:configuration/feature/edit.html.twig:135
  - thelia-templates/default-twig:src/Controller/Configuration/FeatureAvController.php:64
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:98
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:113
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:119
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:1706
  - thelia-templates/flexy:product.html.twig:60
  - thelia-templates/flexy:product.html.twig:76
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:133
---

A feature is a piece of information about a product that the customer reads without having to choose it, such as the material, the weight or the country of manufacture. This tutorial creates a feature and its possible values, which you then use to fill in the specification sheet of your products.

**Before you start:** you need an administrator account. Do not confuse it with an [attribute](/en/catalog/create-attribute/): the customer chooses an attribute (size, color) before buying, whereas a feature only informs them.

## Step 1: open the list of features

1. In the left menu, click **Configuration**.
2. In the **Product catalog** block, click the **Product features** card.

![Configuration page, Product features card](../../../../assets/captures/en/catalog/create-feature/configuration.png)

## Step 2: create the feature

1. Click **Add a new feature**, at the top right.

![List of features, Add a new feature button](../../../../assets/captures/en/catalog/create-feature/list.png)

2. In the **Create a new feature** window, type the name of the information in **Title**, for example `Material`. This field is required.
3. The **Add to all product templates** checkbox has no effect for now: whether it is checked or not, the new feature is added to every template that already exists. To keep it in some templates only, remove it from the others afterwards (see step 6). A template is the list of attributes and features that a type of product uses, see [Create a product template](/en/catalog/product-template/).
4. Click **Create**.

![Create a new feature window, title Weight entered](../../../../assets/captures/en/catalog/create-feature/modal.png)

The feature page opens.

## Step 3: decide whether it has predefined values

A value is a possible answer. For **Material**, they are for example `Wood`, `Leather` and `Fabric`. There are two cases:

- **The answer comes back from one product to the next** (material, frame color): create the values here. On each product, you will pick them from a list.
- **The answer is specific to each product** (exact weight, manufacturer reference): do not create any value. On each product, you will type the text by hand.

A feature with no value is still valid. It appears on the product with a free text field, and that text is not listed in the table of values on this page.

## Step 4: add the values

The **Values** block is on the right. The screenshot shows the **Material** feature of the demo shop.

1. Click **Add**, in the **Values** block.

![Feature page, Values block and Add button](../../../../assets/captures/en/catalog/create-feature/edit.png)

2. In the **Add a feature value** window, type an answer in **Title**, for example `Ceramic`. This field is required.
3. Click **Add**.

![Add a feature value window](../../../../assets/captures/en/catalog/create-feature/value-modal.png)

The page reloads and the value appears in the table. Repeat for each value.

In the table:

- to correct a value, change the text in its field, then click **Save** at the bottom of the page;
- to change the order, drag the row by the handle on the left of the row (a tooltip says "Drag to reorder");
- to remove a value, click the trash can on its row, then confirm the question **Delete this value?**.

## Step 5: edit the feature

The title, the **Summary**, the **Detailed description** and the **Conclusion** are edited in the **General** block. The last three are optional.

1. Change the text you want.
2. At the bottom of the page, click **Save** to stay on the page, or **Save and close** to go back to the list. **Close** leaves the page without saving.

The language selector under the page title (for example **EN**) sets the language in which you write the title and the values.

## Step 6: attach the feature to a template

A feature appears in a product page only if the product's template contains it. To pick templates one by one, follow [Create a product template](/en/catalog/product-template/). To use all templates at once, use these buttons at the top of the feature page:

- **Add to all templates**;
- **Remove from all templates**.

These two actions are also in the three-dot menu on each row of the list.

On a product whose template contains the feature, the **Attributes & Features** tab has a **Product features** block. A feature with values is filled in there with a list. To pick several values, hold down the Ctrl key while you click. A feature without values is filled in with a text field.

On the shop with the Flexy theme, this information is shown on the product page, in a **Features** panel that the customer unfolds, as "name: value". The panel appears only if at least one feature of the product is filled in.

A **Weight** feature is a text shown to the customer. It does not replace the **Weight (kg)** field of the product page, see [Create a product](/en/catalog/create-product/).

## The result

The feature is in the **Features management** list. Its page shows its values in the **Values** block.
