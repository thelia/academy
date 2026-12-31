---
translatedFrom: 'c19f2f7fe9f7'
title: Create a product template
description: Group the attributes and features of a type of product, then apply the template to a product.
sidebar:
  order: 140
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/product-template
  - thelia-templates/default-twig:configuration/index.html.twig:35
  - thelia-templates/default-twig:configuration/index.html.twig:39
  - thelia-templates/default-twig:configuration/template/list.html.twig:21
  - thelia-templates/default-twig:configuration/template/list.html.twig:25
  - thelia-templates/default-twig:configuration/template/list.html.twig:46
  - thelia-templates/default-twig:configuration/template/list.html.twig:58
  - thelia-templates/default-twig:configuration/template/list.html.twig:67
  - thelia-templates/default-twig:configuration/template/list.html.twig:79
  - thelia-templates/default-twig:configuration/template/list.html.twig:88
  - thelia-templates/default-twig:src/Form/Template/TemplateType.php:37
  - thelia-templates/default-twig:src/Form/Template/TemplateType.php:55
  - thelia-templates/default-twig:src/Controller/Configuration/TemplateController.php:106
  - thelia-templates/default-twig:src/Controller/Configuration/TemplateController.php:123
  - thelia-templates/default-twig:src/Controller/Configuration/TemplateController.php:353
  - thelia-templates/default-twig:src/Controller/Configuration/TemplateController.php:437
  - thelia-templates/default-twig:configuration/template/edit.html.twig:22
  - thelia-templates/default-twig:configuration/template/edit.html.twig:35
  - thelia-templates/default-twig:configuration/template/edit.html.twig:60
  - thelia-templates/default-twig:configuration/template/edit.html.twig:61
  - thelia-templates/default-twig:configuration/template/edit.html.twig:81
  - thelia-templates/default-twig:catalog/_choice_filter_section.html.twig:7
  - thelia/thelia:core/lib/Thelia/Api/Bridge/Propel/Filter/CustomFilters/FilterService.php:573
  - thelia-templates/default-twig:configuration/template/edit.html.twig:82
  - thelia-templates/default-twig:configuration/template/edit.html.twig:111
  - thelia-templates/default-twig:configuration/template/_features_table.html.twig:6
  - thelia-templates/default-twig:configuration/template/_attributes_table.html.twig:9
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:11
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:14
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:17
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:22
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:35
  - thelia-templates/default-twig:catalog/product/_attributes_tab.html.twig:66
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:514
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:1697
  - thelia-templates/default-twig:src/Service/Product/CombinationsTabContextBuilder.php:351
  - thelia/thelia:core/lib/Thelia/Action/Template.php:65
  - thelia/thelia:core/lib/Thelia/Action/Template.php:126
  - thelia/thelia:core/lib/Thelia/Action/Template.php:130
  - thelia/thelia:core/lib/Thelia/Action/Template.php:162
  - thelia/thelia:core/lib/Thelia/Action/Product.php:926
  - thelia/thelia:core/lib/Thelia/Action/Product.php:930
  - thelia/thelia:core/lib/Thelia/Action/ProductSaleElement.php:375
  - thelia/thelia:core/lib/Thelia/Action/Product.php:966
  - thelia/thelia:core/lib/Thelia/Action/Product.php:992
  - thelia-templates/default-twig:src/Controller/Configuration/TemplateController.php:187
---

A product template groups the attributes and the features that apply to a type of product. Size and color are attributes, while material and weight are features. For example, the **Clothing** template contains the **Size** attribute and the **Material** feature. A product can use these settings only if you give it a template.

**Before you start:** first create the attributes (see [Create an attribute](/en/catalog/create-attribute/)) and the features (see [Create a product feature](/en/catalog/create-feature/)) that the template will group.

## Step 1: open the list of templates

1. In the left menu, click **Configuration**.
2. In the **Catalog** group, click the **Product templates** card.

![Configuration page, Product templates card](../../../../assets/captures/en/catalog/product-template/configuration.png)

## Step 2: create the template

1. Click **Add a new template**, at the top right.

![List of templates, Add a new template button](../../../../assets/captures/en/catalog/product-template/list.png)

2. In the **Create a new template** window, type the name of the type of product in **Template name**, for example `Clothing`. This field is required.
3. Click **Create**.

![Create a new template window, name Clothing entered](../../../../assets/captures/en/catalog/product-template/modal.png)

The template page opens.

## Step 3: choose its features and attributes

The template page shows the **General** block on the left and two blocks on the right. The screenshot shows the template of the demo shop.

![Template page, Features and Attributes blocks](../../../../assets/captures/en/catalog/product-template/edit.png)

- The **Features** block lists the features of the template.
- The **Attributes** block lists its attributes.

To add one:

1. In the block header, open the drop-down list and choose the item, for example `Size`.
2. Click **Add**.

The drop-down list and its **Add** button appear only if at least one item is left to add. On the screenshot, everything is already added.

To remove an item from the template, click the trash can on its row. The item is not deleted from the shop, it only leaves this template.

Below the blocks, the **Filter positions for this template** table sets the filters offered on the pages of the categories that have this template by default, unless a category has its own setting. For each filter, you choose **Visible**, **Position** and **Display type**, then click **Save** under the table.

Further down the page, the **Products using this template** table lists the products that use it. The **Default template for categories** table lists the categories whose **Default product template** field (in the category page) points to this template.

To rename the template, change **Template name** and click **Save** or **Save and close**.

## Step 4: apply the template to a product

A product created with the **Create a new product** window has no template until you give it one.

1. In the left menu, click **Catalog**, then **Products**.
2. Click the title of the product.
3. Click the **Attributes & Features** tab.
4. In **Current product template**, choose the template, for example `Clothing`.
5. Click **Apply**.

![Attributes & Features tab of a product, template choice](../../../../assets/captures/en/catalog/product-template/product-tab.png)

Under the template choice, the **Product attributes** and **Product features** blocks list what the template provides. This tab shows names in the interface language.

Changing the template of a product has effects, applied as soon as you click **Apply**:

- the feature values that the new template does not contain are erased from the product;
- the combinations that use an attribute missing from the new template are deleted;
- **Do not use a product template** therefore erases the values of all the features of the current template and deletes the combinations that use one of its attributes. The last combination is never deleted. It loses its attributes and keeps its price and stock, which become those of the product.

After changing a template, check the prices and stocks in the **Prices & stock** tab.

On a product with a template, the attributes of the template are offered in the **Prices & stock** tab by **Add a combination**, see [Set the price, VAT and stock of a product](/en/catalog/set-price-stock/). Without a template, or with a template that has no attribute, this button is not offered.

## Step 5: duplicate or delete a template

In the list of templates, each row has three icons: edit, duplicate (in the middle) and delete.

1. To start from an existing template, click the duplicate icon in the middle.
2. In the **Duplicate template** window, type a **New template name** if you want (the field shows **Optional**). Without a name, the copy is called "Copy of" followed by the original name.
3. Click **Duplicate**.

The copy keeps the attributes and the features of the original template.

To delete a template, click the trash can on its row and confirm. A template used by at least one product is not deleted. The page shows **The template was not deleted: 2 product(s) still use it. Give them another template first.**, with the number of products concerned. First change the template of those products (their list is in **Products using this template**).

## The result

The template is in the **Product templates** list. The products you applied it to show it in the **Attributes & Features** tab, with its attributes and its features.
