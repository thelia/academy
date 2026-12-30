---
translatedFrom: '5fef99951b75'
title: Redirect an old address
description: What happens to the address of a renamed page, pages that cannot be found and redirects to add.
sidebar:
  order: 95
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:content/url-redirects
  - thelia/thelia:core/lib/Thelia/Model/Tools/UrlRewritingTrait.php:237
  - thelia/thelia:core/lib/Thelia/Core/Routing/RewritingRouter.php:181
  - thelia-modules/RewriteUrl:Hook/ConfigurationHook.php
  - thelia-modules/RewriteUrl:templates/backOffice/default-twig/RewriteUrl/tab-module.html.twig
  - thelia-modules/RewriteUrl:templates/backOffice/default-twig/manage-errors-url.html.twig
  - thelia-modules/RewriteUrl:EventListeners/KernelExceptionListener.php
  - thelia-modules/RewriteUrl:Controller/Admin/ManageErrorUrlController.php:78
---

An address already published, in a search engine or an e-mail, should still lead somewhere. Thelia often redirects on its own, and you handle the rest by hand.

**Before you start:** you need the **RewriteUrl** module, which is part of a standard installation, and an account with the right to view it, create in it and change it.

## What happens on its own

A page has its own address, separate from its name. Renaming a product therefore does not change its address.

If you change the address itself, in the **Rewritten URL** field of the **SEO** tab, the old one redirects to the new one. The browser and search engines are sent to the right page with the 301 code, which means "moved permanently". See [Optimize the search ranking of a product](/en/content/product-seo/).

A deleted page answers "not found".

## Step 1: see the addresses of a page

1. Open the product, for example from **Catalog**, then **Products**.
2. Click the **SEO** tab and scroll below the form.

The block lists the **Current URLs** and the **Redirected URLs**. It also appears on category, brand, folder and content pages.

![Addresses of a product under the SEO tab](../../../../assets/captures/en/content/url-redirects/product-tab.png)

In the lower list, the **Redirected to** column shows a number rather than an address. It is the number of the line in the upper list that the old address sends to.

Below the lists, **New URL** adds an address to the page:

1. Choose the **Language**, then enter the address in **URL**, without the leading `/`, which is already shown before the field.
2. Under **Behaviour**, keep **Redirect to default** so that the new address sends to the current one.
3. Under **Type**, keep **301**, unless the redirect is temporary, in which case use 302.
4. Click **Add**.

Before you delete a product, send its addresses to another page. This action cannot be undone.

1. Click **Redirect all URLs**.
2. In the window, type at least four characters of the title or reference of the destination page.
3. Choose the page in the list, then click **Validate**.

## Step 2: handle pages that cannot be found

The shop records the requested addresses that lead nowhere, with the number of visits, but not missing files, such as images.

1. In the menu, click **Content and SEO**, then **404 errors**.
2. On the line of an address visited often, scroll the list to the right and click **Redirection**.
3. Enter the destination address, starting with `/`, for example `/nibbler-tabouret.html`.
4. Click **Save**.

![List of pages that cannot be found](../../../../assets/captures/en/content/url-redirects/errors.png)

The **Sources** button shows the pages visitors came from. **Delete All Errors Urls** empties the whole list, so use it only once you have handled everything.

## The result

When you open the old address, the shop sends you to the new page.
