---
translatedFrom: '8dc5c706f54e'
title: Optimize the search ranking of a category
description: Choose the address, title and description that search engines read on the page of a shop section.
sidebar:
  order: 20
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:content/category-seo
  - thelia-templates/default-twig:catalog/category/edit.html.twig:76
  - thelia-templates/default-twig:catalog/category/edit.html.twig:308
  - thelia-templates/default-twig:src/Form/Catalog/CategorySeoType.php:45
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:187
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:464
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1886
  - thelia/thelia:core/lib/Thelia/Model/Tools/UrlRewritingTrait.php:174
  - thelia/thelia:core/lib/Thelia/Model/Tools/UrlRewritingTrait.php:236
  - thelia-modules/SEOne:Service/SeoDefaultModels/CategorySEO.php:129
  - thelia-modules/SEOne:Service/SeoDefaultModels/CategorySEO.php:147
  - thelia-modules/SEOne:Hook/SeoFormHook.php:41
  - thelia-modules/SEOne:templates/theme-hook/head-top.html.twig:10
  - thelia-templates/flexy:base.html.twig:37
  - thelia-modules/SEOne:Service/MetaTemplate/MetaTemplateService.php:106
---

A category is a section of the shop that groups products, for example **Chairs** or **Stools**. Like a product, it has a web address, a title and a description that search engines such as Google read to understand the page. You set them in the **SEO** tab of the category.

**Before you start:** you need an existing category. The settings of a product are described in [Optimize the search ranking of a product](/en/content/product-seo/): the fields are the same.

## Step 1: open the category

1. In the menu, click **Catalog**, then **Categories**.
2. If the category is inside another category, click the name of the latter to show its content. Here, **Chairs** is inside **Dining Room**.
3. On the category row, in the **Actions** column, click the pencil button.

![List of the Dining Room categories, edit button of Chairs highlighted](../../../../assets/captures/en/content/category-seo/list.png)

## Step 2: open the SEO tab

1. Above the sheet, click the **SEO** tab.

![SEO tab of the Chairs category](../../../../assets/captures/en/content/category-seo/tab.png)

The language selector **EN**, to the right of the tabs, shows the language of the fields. What you type applies to that language only.

## Step 3: fill in the fields

1. In **Rewritten URL**, the end of the page address is already filled in (`chairs.html`). Change it if needed, for example `dining-room-chairs.html`.
2. In **Page title**, type the title, for example `Dining chairs | My shop`.
3. In **Meta description**, type a summary of one or two sentences, for example `Browse all our chairs and pick the one that goes with your table.`

![SEO fields filled in for the Chairs category](../../../../assets/captures/en/content/category-seo/fields.png)

What each field does:

- **Rewritten URL**: the readable address of the page, without the domain name (the first part of the address, for example `www.my-store.com`). If you change it, the old address redirects to the new one: links already published keep working. An address already taken by another page of the shop is refused.
- **Page title**: the title read by search engines, also shown in the browser tab. If left empty, Thelia uses the template title if there is one, otherwise the category name.
- **Meta description**: the page summary read by search engines. If left empty, Thelia uses the template description if there is one, otherwise the general description of the shop, which is the same for all pages without a summary.
- **Meta keywords**: this field is saved, but the shop does not write it into the page. You can leave it empty.

## Step 4: save

1. Click **Save SEO**, below the **Meta keywords** field.

Thelia returns to the **SEO** tab. This button saves the four fields for the language shown.

Under this button, the **SEOne** block (provided by the SEOne module, which is not part of a standard installation) offers the same advanced settings as on a product (the **No index** and **No follow** boxes, **H1**, **Canonical URL override**…). It has its own **Save** button. The **No index** and **No follow** boxes are explained in [Optimize the search ranking of a product](/en/content/product-seo/).

## The result

Open the category in your shop: the title you typed appears in the browser tab, and the page address is the one from **Rewritten URL**.

To fill in these fields automatically on all categories, see [Generate meta tags from templates](/en/content/seo-meta-templates/).
