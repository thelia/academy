---
translatedFrom: '46bc009cb1eb'
title: Create a category
description: Add a category, or a subcategory, to organize your products by department.
sidebar:
  order: 10
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/create-category
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:292
  - thelia-templates/default-twig:catalog/category/list.html.twig:37
  - thelia-templates/default-twig:catalog/category/list.html.twig:149
  - thelia-templates/default-twig:catalog/category/list.html.twig:163
  - thelia-templates/default-twig:src/Form/Catalog/CategoryType.php:35
  - thelia-templates/default-twig:src/Form/Catalog/CategoryType.php:47
  - thelia-templates/default-twig:src/Form/Catalog/CategoryType.php:43
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:93
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:109
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:441
  - thelia-templates/default-twig:catalog/category/edit.html.twig:132
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:85
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:129
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:179
  - thelia/thelia:core/lib/Thelia/Action/Category.php:180
  - thelia/thelia:core/lib/Thelia/Action/Category.php:198
---

A category groups products, for example **Living Room** or **Dining Room** in a furniture store. It organizes your catalog and lets customers browse it.

**Before you start:** you need an administrator account (see [Discover the back office](/en/getting-started/back-office-tour/)).

## Step 1: open the category list

1. In the left menu, click **Catalog**.
2. Click **Categories**.

The **Categories** page lists the top-level categories. Each line shows the number of products and subcategories.

## Step 2: open the creation form

1. Click **Add a new category**, at the top right.

![Category list, Add a new category button](../../../../assets/captures/en/catalog/create-category/list.png)

A **Create a new category** window opens.

## Step 3: fill in the window

![Create a new category window](../../../../assets/captures/en/catalog/create-category/modal.png)

1. In **Category title**, enter the name your customers will see, for example `Shoes`. This field is required, as its asterisk shows.
2. Leave **This category is online** ticked (it is ticked by default) if customers should see it right away. If left unticked, the category is created offline and customers cannot open its page.
3. Click **Create**.

To close the window without creating anything, click **Cancel**.

From the top-level list, the new category is a top-level category. The form has no field for the parent category.

## Step 4: complete the category page

After you click **Create**, the category page opens. It is shown here with the demo's **Living Room** category.

The button with a flag, to the right of the tabs, shows the language of the page, which is not always the interface language. The title you just entered is saved in that language. To enter it in another one, click this button, then choose the language under **Edit in**.

![Category page](../../../../assets/captures/en/catalog/create-category/result.png)

You can add a **Summary** and a **Detailed description** (both optional), choose the **Parent category** and look at the **Subcategories**, **Images** and **SEO** tabs. Click **Save** to keep your changes, or **Save and close** to go back to the category list.

## Create a subcategory

A subcategory is a category placed inside another one, for example **Armchairs** in **Living Room**.

1. In the category list, click the title of the parent category, for example **Living Room**.
2. Click **Add a new category**.
3. Fill in the window as in step 3. The parent category is already set, with no field to fill in: the new category is created inside **Living Room**.

![Contents of the Living Room category, with its subcategories](../../../../assets/captures/en/catalog/create-category/subcategory.png)

## The result

The new category appears under **Catalog**, **Categories**, with a green dot in the **Online** column if you ticked the box. You can now [create a product](/en/catalog/create-product/) in it.
