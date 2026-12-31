---
translatedFrom: 'e4c395c950b8'
title: Create a product
description: Add a product to the catalog with its reference, title, category and base price.
sidebar:
  order: 20
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/create-product
  - thelia-templates/default-twig:catalog/product/list.html.twig:22
  - thelia-templates/default-twig:catalog/product/_create_modal.html.twig:18
  - thelia-templates/default-twig:catalog/product/_create_modal.html.twig:61
  - thelia-templates/default-twig:catalog/product/edit.html.twig:59
  - thelia-templates/default-twig:form/bo_form_theme.html.twig:38
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:46
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:50
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:54
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:72
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:77
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:81
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:86
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:91
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:154
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:433
  - thelia-templates/default-twig:catalog/category/list.html.twig:134
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:913
  - thelia/thelia:setup/insert.sql:2181
  - thelia-templates/default-twig:catalog/product/edit.html.twig:235
  - thelia-templates/default-twig:catalog/product/edit.html.twig:389
  - thelia-templates/default-twig:catalog/product/_related_tab.html.twig
  - thelia-templates/default-twig:catalog/product/_create_modal.html.twig:32
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:196
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:1017
  - thelia-templates/default-twig:catalog/product/edit.html.twig:142
---

A product is an item you sell, with its reference, title, price and category. This tutorial creates a product page with a first price. Photos, and the details of price and stock, are set later on their own pages.

**Before you start:** you need at least one [category](/en/catalog/create-category/) and a tax rule. The store comes with a default tax rule, see [Set up VAT](/en/settings/tax-rules/).

## Step 1: open the form

1. In the left menu, click **Catalog**, then **Products**.
2. Click **Add a new product**, at the top right.

![Product list, Add a new product button](../../../../assets/captures/en/catalog/create-product/list.png)

You can also click the title of a category under **Catalog**, **Categories**, then **Add a new product**. The category is then already chosen.

## Step 2: fill in the window

The **Create a new product** window opens. A label followed by an asterisk is required. A label followed by **(optional)** can stay empty.

![Create a new product window](../../../../assets/captures/en/catalog/create-product/modal.png)

Required fields:

1. In **Product reference**, enter a code of your choice to find the product again, for example `ORGANIC-TSHIRT-01`.
2. In **Product title**, enter the name shown to customers, for example `Organic cotton T-shirt`.
3. In **Default product category**, choose the department of the product, for example `Clothing`. The list preselects the category you opened the window from or, from the product list, the first category created. Change it if it is not the right one.
4. In **Base price (excluding taxes)**, enter the price before taxes, for example `25`. This is the price before VAT.
5. In **Price currency**, keep the proposed currency.
6. In **Tax rule**, choose the product's VAT. The rules are listed in the order they were created: the first one is the rule created at installation, which stays the default rule until you change it.

Optional fields:

- **This product is online**: ticked at the start. The product is visible to customers as soon as it is created. Untick the box if the page is not ready (see [Put a product online or offline](/en/catalog/publish-product/)).
- **Virtual product (no physical shipping)**: tick it for an item that is not delivered, for example a file to download.
- **Weight (kg)**: for example `0.2`.
- **Stock**: the number of units available, for example `50`.

If a required field stays empty, the product is not created. If another product already uses the reference, it is not created either, and the window opens again with what you typed. The price including tax, the VAT and the stock are set in more detail in [Set the price, VAT and stock](/en/catalog/set-price-stock/).

## Step 3: create the product

1. Click **Create**.

To close the window without creating anything, click **Cancel**.

## Step 4: complete the product page

The new product's page opens on the **General** tab. It is shown here with the demo product **Horatio**.

The button with a flag, to the right of the tabs, shows the language in which you edit the page, which is not always the interface language. To write the title and texts in another language, click this button, then choose the language under **Edit in**.

![Product page, General tab](../../../../assets/captures/en/catalog/create-product/result.png)

In this tab, you fill in the **Summary**, in one or two sentences, and the **Detailed description**, which is the full text. Click **Save**, at the top or the bottom of the page, to keep your changes.

The other tabs complete the page:

![Product page tabs](../../../../assets/captures/en/catalog/create-product/tabs.png)

- **Attributes & Features**: the product's attributes (color, size) and features (material). The tab first asks you to choose a product template, the list of attributes and features it offers.
- **Prices & stock**: the variants sold, or combinations, each with its own reference, price and stock, for example a T-shirt in size M and blue.
- **Suppliers**: the product's suppliers and their purchase prices. This tab appears only if your account can see suppliers.
- **Related**: site contents and products to offer with this one (accessories, complementary products).
- **Images**: see [Add images to a product](/en/catalog/add-product-images/).
- **Documents**: a manual or a data sheet to attach.
- **SEO**: the text and address of the page for search engines.

## The result

The product appears under **Catalog**, **Products**, with its reference, title and price. A green dot in the **Online** column shows that customers can see it.
