---
translatedFrom: '9d292aa4b88f'
title: Create a brand
description: Add a brand, give it a presentation and a logo, then attach products to it so that it has its own page in the store.
sidebar:
  order: 110
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/create-brand
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:294
  - thelia-templates/default-twig:catalog/brand/list.html.twig:23
  - thelia-templates/default-twig:catalog/brand/list.html.twig:34
  - thelia-templates/default-twig:catalog/brand/_create_modal.html.twig:13
  - thelia-templates/default-twig:catalog/brand/_create_modal.html.twig:18
  - thelia-templates/default-twig:src/Form/Brand/BrandType.php:38
  - thelia-templates/default-twig:src/Form/Brand/BrandType.php:45
  - thelia-templates/default-twig:src/Form/Brand/BrandType.php:58
  - thelia-templates/default-twig:src/Form/Brand/BrandType.php:70
  - thelia-templates/default-twig:src/Form/Brand/BrandSeoType.php:43
  - thelia-templates/default-twig:src/Controller/Catalog/BrandController.php:88
  - thelia-templates/default-twig:src/Controller/Catalog/BrandController.php:99
  - thelia-templates/default-twig:src/Controller/Catalog/BrandController.php:300
  - thelia-templates/default-twig:catalog/brand/edit.html.twig:39
  - thelia-templates/default-twig:catalog/brand/edit.html.twig:114
  - thelia-templates/default-twig:catalog/brand/edit.html.twig:139
  - thelia-templates/default-twig:catalog/brand/edit.html.twig:217
  - thelia-templates/default-twig:catalog/product/edit.html.twig:258
  - thelia-templates/flexy:brand.html.twig:26
  - thelia-templates/flexy:brand.html.twig:29
  - thelia-templates/flexy:brand.html.twig:53
  - thelia-templates/flexy:brand.html.twig:59
  - thelia-templates/flexy:brand.html.twig:65
  - thelia-templates/flexy:brand.html.twig:72
  - thelia-templates/flexy:product.html.twig:27
  - thelia-templates/flexy:components/Layouts/Subheader/Category.html.twig:26
---

A brand groups the products of one maker, for example **MILAN** or **MAGIS** in a furniture store. Its page in the store presents the brand and lists its products: your customers find everything you sell from a maker in one place.

**Before you start:** you need an administrator account (see [Discover the back office](/en/getting-started/back-office-tour/)).

## Step 1: open the brand list

1. In the left menu, click **Catalog**.
2. Click **Brands**.

The **Brands management** page lists the existing brands with their logo, their status (**Online**) and their **Position**.

## Step 2: create the brand

1. Click **Add a new brand**, at the top right.

![Brand list, Add a new brand button](../../../../assets/captures/en/catalog/create-brand/list.png)

A **Create a new brand** window opens.

![Create a new brand window](../../../../assets/captures/en/catalog/create-brand/modal.png)

1. In **Brand name**, type the name of the maker, for example `Atelier Lumière`. This field is required, as its asterisk shows.
2. Leave **This brand is online** ticked (it is by default) so that the brand is visible right away. If you untick it, the brand is created offline: the pages of its products show no link to it.
3. Click **Create**.

To close the window without creating anything, click **Cancel**.

## Step 3: complete the brand page

After the creation, the brand page opens. The screenshot shows **MILAN**, a brand of the demonstration store.

![Brand page, General tab](../../../../assets/captures/en/catalog/create-brand/edit.png)

In the **General** tab:

1. **Summary** (optional): one sentence of presentation, shown under the brand name. Example: `Bold furniture that never goes unnoticed.`
2. **Detailed description** (optional): a longer text. On the store page, it appears further down, and a **Read more** link under the summary leads to it.
3. **Conclusion** (optional): a short text shown in small print after the description.
4. **Select the brand logo**: choose the image that will serve as the logo. The list only offers images that are already uploaded. Until there is one, the page shows **Upload images in the Images tab before choosing a logo.** Click **Go to Images tab**, upload your file, then come back to the **General** tab to choose it. The round crossed-out button next to the images removes the logo.
5. Click **Save** to keep your changes and stay on the page, or **Save and close** to go back to the list.

The texts are saved for the language chosen in the selector at the top right of the page, **EN** in the screenshot. For a store in several languages, switch language and type the texts of that language. The logo is the same in all languages.

## Step 4: set the address of the page

The address of the brand page is set in the **SEO** tab. SEO groups the settings that help search engines, such as Google, present the page.

![SEO tab of a brand](../../../../assets/captures/en/catalog/create-brand/seo.png)

1. Click the **SEO** tab.
2. In **Rewritten URL**, type the end of the page address. For **MILAN**, the demonstration store uses `milan-1.html`, which gives `https://www.my-store.com/milan-1.html`.
3. Click **Save SEO**.

This field is optional.

## Step 5: attach products to the brand

A brand only shows the products attached to it.

1. Open the page of a product (see [Edit or delete a product](/en/catalog/edit-product/)).
2. In the **General** tab, open the **Brand / Supplier** list.
3. Choose the brand, for example **MILAN**.
4. Click **Save**.

![Brand / Supplier list on a product page](../../../../assets/captures/en/catalog/create-brand/product-brand.png)

To attach the brand to many products at once, see [Edit several products at once](/en/catalog/bulk-edit-products/).

## Step 6: see the page in the store

1. On the brand page, click **Preview**. The page opens in a new tab.

![Brand page in the store](../../../../assets/captures/en/catalog/create-brand/shop-page.png)

## The result

The brand page shows its name, its summary, the number of online products attached to it and their list, with filters, then its description. At the top, it shows all the online images of the brand's **Images** tab, not only the image chosen as the logo. So keep a single online image, the one of the logo.

The page of each attached product shows the brand name with a link to this page, when the brand is online. You find the brand under **Catalog**, **Brands**.
