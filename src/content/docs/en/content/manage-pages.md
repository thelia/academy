---
translatedFrom: '8dcf50b87e38'
title: Create a free page
description: Create a page that is not part of the catalog (delivery and returns, about us), fill it with blocks, choose its address, then publish or hide it.
sidebar:
  order: 90
  badge:
    text: Module
    variant: note
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:content/manage-pages
  - thelia-modules/Page:Controller/Admin/PageController.php:34
  - thelia-modules/Page:Controller/Admin/PageController.php:130
  - thelia-modules/Page:Controller/Admin/PageController.php:276
  - thelia-modules/Page:Controller/Admin/PageController.php:444
  - thelia-modules/Page:Controller/Admin/PageController.php:495
  - thelia-modules/Page:Service/PageProvider.php:38
  - thelia-modules/Page:Service/PageProvider.php:72
  - thelia-modules/Page:Service/PageProvider.php:156
  - thelia-modules/Page:Service/PageProvider.php:161
  - thelia-modules/Page:Twig/PageTwigExtension.php:66
  - thelia-modules/Page:Service/PageService.php:32
  - thelia-modules/Page:Form/PageForm.php:100
  - thelia-modules/Page:EventListener/KernelViewListener.php:131
  - thelia-modules/Page:EventListener/KernelViewListener.php:142
  - thelia-modules/Page:templates/backOffice/default-twig/new-page.html.twig
  - thelia-modules/Page:templates/backOffice/default-twig/edit-page.html.twig
  - thelia-modules/Page:templates/backOffice/default-twig/Page/include/pages-table.html.twig
  - thelia-modules/Page:I18n/backOffice/default-twig/fr_FR.php
  - thelia-templates/flexy:page.html.twig
  - thelia-templates/flexy:page.html.twig:18
  - thelia-templates/flexy:page.html.twig:33
---

A free page is a page of your site that shows no product and no category, for example **Delivery and returns** or **About us**. You write it once, it has its own address, and you find it in the **Pages** menu of the back office.

For a text page filed in a folder, such as terms of sale or legal notices, see [Write a content](/en/content/create-content/).

**Before you start:** the **Page** module must be installed and enabled, because it is not shipped with a standard installation. See [Install, enable or disable a module](/en/settings/manage-modules/). Your account must be allowed to edit pages. The screenshots on this page show the creation of the page "Delivery and returns".

## Step 1: open the list of pages

1. In the left menu, click **Pages**.

![Pages entry in the left menu](../../../../assets/captures/en/content/manage-pages/menu.png)

The list shows one row per page: its number, its **Title**, its **Code**, its **Thelia block**, which is the group of blocks displayed on the page, its address, its **Tag**, and two switches, **Visible** and **Homepage**.

![List of pages](../../../../assets/captures/en/content/manage-pages/list.png)

## Step 2: create the page

1. Click **Add a new page**.
2. In **Page title**, enter the name shown at the top of the page, for example `Delivery and returns`. This field is required.
3. In **Page code**, enter a short identifier without spaces, for example `delivery-returns`. It helps you find the page in the list. A developer can also use it to give this page a particular layout. You can leave it empty.
4. Leave **Page type** on **Choose a page type**, unless your developer gave you one.
5. Leave **Thelia block** on **-- Create a TheliaBlock --**. Thelia then creates an empty group of blocks, with the same name as the page, which will hold its content.
6. In **Description**, enter the main text of the page if you wish. You can edit it later.
7. Click **Save**.

![Page creation form](../../../../assets/captures/en/content/manage-pages/new-form.png)

The page is visible on the site as soon as you save it. If you want to prepare it before showing it, switch its **Visible** switch off right away (step 6).

The page is created in the language currently being edited in the back office. To describe it in another language, open it afterwards and change the language with the **EN** menu at the top right of the page.

## Step 3: build the content with blocks

1. In the list, click the title of the page.
2. Open the **Block** tab.
3. Add your blocks (titles, texts, buttons) in the editor, then click **Enregistrer** (save).

![Block tab of a page](../../../../assets/captures/en/content/manage-pages/tab-block.png)

The editor is described in [Build the content of a record with blocks](/en/content/content-blocks/).

## Step 4: complete the texts of the page

1. Open the **Configuration** tab.
2. In **Summary**, enter one or two sentences. The store theme shows them under the page title.
3. In **Description**, enter the main text. It is shown before your blocks.
4. In **Conclusion**, enter a note for the end of the page, in small print, for example `Last updated: December 2026`.
5. Click **Save** at the bottom of the form.

![Configuration tab of a page](../../../../assets/captures/en/content/manage-pages/tab-general.png)

The **Page title**, **Page code** and **Page type** fields are the ones from step 2. Leave **Page tag** empty: this field is meant for developers, to find pages in the theme.

## Step 5: choose the address and the search listing

1. Open the **SEO** tab. SEO stands for search engine optimization, meaning the way search engines find and display your page.
2. In **Rewriting URL**, enter the end of the page address, for example `delivery-and-returns.html`. It will be available at `https://www.my-store.com/delivery-and-returns.html`. This field is required.
3. In **Page title**, check the title. It replaces the one from the **Configuration** tab when you save.
4. In **Meta title**, enter the title offered to search engines, for example `Delivery and returns | My store`.
5. In **Meta description**, enter a sentence that sums up the page, for example `Delivery times, shipping costs and return conditions`.
6. Click **Save**.

![SEO tab of a page](../../../../assets/captures/en/content/manage-pages/tab-seo.png)

The address and the title depend on the language: change the language of the page before entering them for another language. **Meta keywords** is optional.

## Step 6: publish, hide or set as homepage

The switches are in the list of pages. They apply immediately, without a **Save** button.

![Visible and Homepage switches in the list](../../../../assets/captures/en/content/manage-pages/list-right.png)

- **Visible**: click the circle to show or hide the page. A hidden page displays a "page not found" error to anyone who types its address.
- **Homepage**: click the star to make this page replace the home page of your site. Only one page can be the homepage, so choosing one removes the star from the previous one. If the homepage is hidden, the site shows its usual home page.
- The pencil icon opens the page, the trash icon deletes it. A window asks you to confirm, because the sub-pages of the page are deleted with it.

On small windows the table is wider than the screen: scroll it to the right to see **Homepage** and the actions.

## The result

The page appears in the list with its address. Open this address in your browser: the title, the summary, the description and then your blocks are displayed, with a table of contents on the right that lists the titles of your blocks.

![Delivery and returns page on the site](../../../../assets/captures/en/content/manage-pages/front.png)
