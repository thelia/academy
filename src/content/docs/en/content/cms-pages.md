---
translatedFrom: 'd883b56797a5'
title: Build pages with the mouse
description: Create a page on your site, add text and image sections, then publish it.
thelia: '3.5.0'
verified: 2026-12-30
sidebar:
  order: 60
  badge:
    text: Module
    variant: note
sources:
  - capture:content/cms-pages
  - thelia-modules/TheliaCMS:Page/Admin/CmsPageAdminController.php:108
  - thelia-modules/TheliaCMS:Page/Admin/CmsPageType.php:54
  - thelia-modules/TheliaCMS:Page/Admin/PageStatus.php:24
  - thelia-modules/TheliaCMS:Page/Admin/PageOnlineMessage.php
  - thelia-modules/TheliaCMS:Generation/Admin/SectionChoices.php:58
  - thelia-modules/TheliaCMS:Content/Theme/ThemeComponentSection.php:95
  - capture:content/cms-forms
  - thelia-modules/TheliaCMS:Generation/Admin/PageScreenTarget.php:151
  - thelia-modules/TheliaCMS:templates/backOffice/default-twig/content/edit.html.twig:119
  - thelia-modules/TheliaCMS:templates/backOffice/default-twig/pages/edit.html.twig:253
  - thelia-modules/TheliaCMS:README.md:324
  - thelia-modules/TheliaCMS:Preview/PreviewLink.php:32
  - thelia-modules/TheliaCMS:templates/backOffice/default-twig/assets/page-address.js:12
---

A page is a piece of your site with its own address, for example "Our story" or "Delivery". You build it without writing any code, by stacking sections such as a text, an image or columns, then you publish it.

**Before you start:** the TheliaCMS module must be installed and activated, because it is not shipped with a standard installation. The left menu then shows **CMS**, the part of the back office that manages the site's pages.

## How draft and publishing work

A page has two working states. What you write stays a **draft** that your visitors cannot see. The **Publish** button puts the draft online. So you can edit a page that is already online without visitors seeing your work in progress.

Publishing is done language by language, so a page can be **Published** in French and **Draft** in English.

## Step 1: create the page

1. In the left menu, click **CMS**, then **Pages**.
2. Click **New page**.

![The list of pages](../../../../assets/captures/en/content/cms-pages/list.png)

3. In **Title**, enter the page title. Example: `Our story`.
4. In **URL slug**, enter the end of the page's address on your site. Example: `our-story`, for the address `/our-story`. If you leave this field empty, the address is built from the title when you save. The **Regenerate from the title** button fills the field from the title.
5. Leave the other settings as they are for a first page: **Online** on **Yes**, **Title band** on **Show the title band** and **Page template** on `default`.
6. Click **Save**.

![The form to create a page](../../../../assets/captures/en/content/cms-pages/new.png)

You can change these settings later:

- **Parent page**: to place the page under another one. The parent page's address then goes in front of its own;
- **Title band**: the band shows the title in large letters at the top of the page. With **Open on the sections**, the page starts directly with its sections, like a home page;
- **Online**: on **No**, the page is hidden even when published;
- **Page template**: the page layout and the extra fields the page carries.

Saving puts only these settings online. The content is visible only once published (step 5). The page appears in the list with the **Draft** label until it is published.

## Step 2: open the content screen

1. After saving, the **Edit page** screen opens. Click **Edit content**.

![The Edit page screen, with the Edit content button](../../../../assets/captures/en/content/cms-pages/edit.png)

To come back later, open the page from **CMS** > **Pages** by clicking its title, then **Edit content**.

## Step 3: add a section

A section is a block of the page. On a new page, the content screen is empty.

![The content screen of a page that is still empty](../../../../assets/captures/en/content/cms-pages/empty.png)

1. Click **Or add a section by hand**. On a page that already has sections, click **Add a section**, under the last section of the preview.
2. In the **Add a section** window, click the type of section you want. Example: **Free text**, for paragraphs, headings and lists.

![The "Add a section" window](../../../../assets/captures/en/content/cms-pages/add.png)

Sections are arranged in groups:

- **Text and media**: free text, heading, image, columns, highlights, video, heading band;
- **Shop**: row of products, main categories, category card, product card;
- **Reviews and reassurance**: customer reviews, and reassurance, which means short lines that reassure the buyer about delivery, returns or payment;
- **Content of the site**: for example a form, see [Create a contact form](/en/content/cms-forms/);
- **Blocks of the site**: the components made for your site, when there are some;
- **Other components**: other elements of your theme, when there are some.

The section is added at the end of the page with a sample text, which you replace with your own.

## Step 4: write the content of the section

1. In the left column, click the **Sections** tab. The **The sections of the draft** list appears.
2. Click **Edit by hand** under the section.
3. Replace the sample text with your own. In the editor, the buttons at the top set bold or italic, and create a list or a link.
4. Click **Save this section**.

![The list of sections of the draft](../../../../assets/captures/en/content/cms-pages/sections.png)

![The editing window of a free text section](../../../../assets/captures/en/content/cms-pages/edit-section.png)

On the right of each section, two icons duplicate or remove it. With several sections, arrows or the drag handle change their order on the page. The **Preview the draft** button opens the draft in a new tab without putting it online. The link works for 72 hours and can be shared.

## Step 5: publish the page

1. At the top of the screen, click **Publish**.

The label next to the title changes from **Draft** to **Published**.

![The top bar of the content screen, with the Published badge](../../../../assets/captures/en/content/cms-pages/published.png)

After you change the draft, click **Publish** again so that visitors see the new version. On the settings screen, the **Save and publish** button saves the settings, then puts the saved content online.

To take a page off the site, open its settings (**Back to settings**) and click **Unpublish**.

## The result

In **CMS** > **Pages**, the page shows **Published** in the **Publication** column, and its address becomes a link to the live page.

![The page "Notre histoire" published in the list](../../../../assets/captures/en/content/cms-pages/list-published.png)
