---
translatedFrom: '9b28423e0498'
title: Optimize the search ranking of a product
description: Choose the address, title and description that search engines read on a product page.
sidebar:
  order: 10
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:content/product-seo
  - thelia-templates/default-twig:catalog/product/edit.html.twig:92
  - thelia-templates/default-twig:catalog/product/edit.html.twig:471
  - thelia-templates/default-twig:src/Form/Product/ProductSeoType.php:45
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:337
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:357
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:504
  - thelia/thelia:core/lib/Thelia/Action/BaseAction.php:84
  - thelia/thelia:core/lib/Thelia/Model/Tools/UrlRewritingTrait.php:175
  - thelia/thelia:core/lib/Thelia/Model/Tools/UrlRewritingTrait.php:196
  - thelia/thelia:core/lib/Thelia/Model/Tools/UrlRewritingTrait.php:237
  - thelia-modules/SEOne:Service/SeoDefaultModels/ProductSEO.php:86
  - thelia-modules/SEOne:Service/SeoDefaultModels/ProductSEO.php:103
  - thelia-modules/SEOne:templates/theme-hook/head-top.html.twig:10
  - thelia-modules/SEOne:templates/backOffice/default-twig/SEOne/seo-additional-fields.html.twig:11
  - thelia-modules/SEOne:templates/backOffice/default-twig/SEOne/seo-additional-fields.html.twig:22
  - thelia-templates/flexy:base.html.twig:37
  - thelia-modules/SEOne:Service/MetaTemplate/MetaTemplateService.php:106
---

Each product has a web address, a title and a description that search engines such as Google read to understand the page. You set them in the **SEO** tab of the product sheet. SEO stands for search engine optimization, meaning the settings that help your products show up in search results.

**Before you start:** you need an existing product. To create one, see [Create a product](/en/catalog/create-product/).

## Step 1: open the SEO tab

1. In the menu, click **Catalog**, then **Products**.
2. Open the product to edit, for example **Solid pine bench**.
3. Above the sheet, click the **SEO** tab.

![SEO tab of the product sheet](../../../../assets/captures/en/content/product-seo/tab.png)

The language selector **EN**, to the right of the tabs, shows the language of the fields. What you type applies to that language only: switch language to fill in the French version, for example.

## Step 2: fill in the fields

1. In **Rewritten URL**, the end of the page address is already filled in. Change it if needed, for example `solid-pine-bench.html`.
2. In **Page title**, type the title, for example `Solid pine bench for hallway and terrace | My shop`.
3. In **Meta description**, type a two-sentence summary, for example `Solid pine bench for the hallway, the terrace or the kitchen. See the dimensions and delivery options.`

![SEO fields filled in for the solid pine bench](../../../../assets/captures/en/content/product-seo/fields.png)

What each field does:

- **Rewritten URL**: the readable address of the page, without the domain name `www.my-store.com` that comes before it. For the bench, the page opens at `…/solid-pine-bench.html`. If you change this address, the old one redirects to the new one, so links already published keep working. To see them or add some, see [Redirect an old address](/en/content/url-redirects/).
- **Page title**: the title written in the page for search engines. The browser also shows it in the tab. If left empty, Thelia uses the template title if there is one, otherwise the product name.
- **Meta description**: the page summary read by search engines. If left empty, Thelia uses the template description if there is one, otherwise the general description of the shop, which is the same for all products.
- **Meta keywords**: this field is saved, but the shop does not write it into the page. You can leave it empty.

An address already used by another page of the shop is refused. Choose another one.

## Step 3: save

1. Click **Save SEO**, below the **Meta keywords** field.

Thelia takes you back to the **SEO** tab. This button saves the four fields above for the language shown.

## The SEOne block under the form

Under the button, the **SEOne** block appears if the SEOne module is installed and active. This module is not shipped with a standard installation. It is a second form with its own **Save** button, so saving one does not save the other.

![SEOne block of the SEO tab](../../../../assets/captures/en/content/product-seo/seone.png)

- **No index**: asks search engines not to show the page in their results.
- **No follow**: asks search engines not to follow the links from the page to other pages.
- The help text under these boxes warns you: before checking them, make sure the page does not bring in visitors, otherwise you risk losing search ranking. Leave the boxes unchecked unless you have a specific reason.
- If templates are defined, a box at the top of the block shows the title and description the template would produce if the field were empty. To define them once for all products, see [Generate meta tags from templates](/en/content/seo-meta-templates/).

The other fields of the block, such as canonical URL, H1 tag, structured data or mesh links, are for advanced settings that this tutorial does not cover.

## The result

Open the product page in your shop: the title you typed appears in the browser tab, and the page address is the one from **Rewritten URL**.

The store also publishes a sitemap at `/sitemap.xml`, where search engines find the addresses of your products and your main categories. You have nothing to do to keep it up to date.

To do the same for a category, see [Optimize the search ranking of a category](/en/content/category-seo/).
