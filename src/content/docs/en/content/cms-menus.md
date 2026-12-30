---
translatedFrom: '42559973e947'
title: Edit the site menus
description: Add, order and nest the links of your store's header and footer menus.
thelia: '3.5.0'
verified: 2026-12-30
sidebar:
  order: 70
  badge:
    text: Module
    variant: note
sources:
  - capture:content/cms-menus
  - thelia-modules/TheliaCMS:Menu/Admin/CmsMenuAdminController.php:52
  - thelia-modules/TheliaCMS:Menu/Admin/CmsMenuType.php:56
  - thelia-modules/TheliaCMS:Menu/Admin/CmsMenuItemType.php:58
  - thelia-modules/TheliaCMS:Menu/MenuTree.php:30
  - thelia-modules/TheliaCMS:Menu/CmsContentSlotResolver.php:41
  - thelia-modules/TheliaCMS:Menu/CmsMenuProvider.php:143
  - thelia-modules/TheliaCMS:Menu/Admin/CmsMenuWriter.php:281
  - thelia-modules/TheliaCMS:templates/backOffice/default-twig/assets/menu-editor.js:86
  - thelia/thelia:core/lib/Thelia/Core/Content/Slot/NativeContentSlotResolver.php:29
  - thelia-modules/TheliaCMS:Install/MenuSeeder.php
  - thelia-modules/TheliaCMS:templates/backOffice/default-twig/menus/edit.html.twig
  - thelia-templates/flexy:components/Layouts/Header/Base.php:43
  - thelia-templates/flexy:components/Layouts/Footer/Base.html.twig:58
---

A menu is the list of links your visitors see at the top and bottom of your store, for example "Living room", "Contact" or "Delivery". You add them, order them and nest them under one another from the **CMS** menu of the back office.

**Before you start:** the TheliaCMS module must be installed and activated, because it is not shipped with a standard installation. The left menu then shows **CMS**. If you want an entry to lead to a page you created, the page must already exist: see [Build pages with the mouse](/en/content/cms-pages/).

## The two menus provided

In the left menu, click **CMS**, then **Menus**. Two menus already exist.

![The list of menus](../../../../assets/captures/en/content/cms-menus/list.png)

Each menu has a **Code**. The code is the name the store theme uses to call the menu. The theme is your store's look, meaning its layout, its colors, its header and its footer.

- The menu with the code `main` feeds the store header. Its entries come after the main categories of the catalog.
- The menu with the code `footer` feeds the footer links.
- While a menu has no entries (**Entries** column), the store shows in its place the folders and contents it showed before. As soon as the first entry is saved, the menu takes their place.

You can create other menus. The store as supplied shows only two, `main` and `footer`. A menu with a different code appears only if your theme calls it by its code.

## Step 1: create a menu

Skip this step to edit `main` or `footer`.

1. In the list of menus, click **New menu**.
2. In **Name**, enter a name that helps you find it again. Example: `Tips menu`. This name is shown only in the back office.
3. In **Code**, enter the name the theme will use. Example: `tips`. Use lowercase letters, digits and hyphens, with no spaces or accents.
4. Leave **Visible on the site** ticked. When it is unticked, nothing of the menu is shown, but its entries are kept.
5. Click **Create this menu**.

![The form to create a menu](../../../../assets/captures/en/content/cms-menus/new.png)

Once the menu is in use, do not change its code, because the theme would no longer find it. You can change its name safely.

## Step 2: add an entry

An entry is a link of the menu. The screen of a menu lists the entries on the left and the **Add an entry** form on the right.

![The screen of a menu with three entries](../../../../assets/captures/en/content/cms-menus/edit.png)

1. In the list of menus, click the name of the menu to edit.
2. In **This entry points at**, choose what the link opens:
   - **CMS page**: a page created in CMS > Pages;
   - **Content** or **Folder**: a content or a folder of the store;
   - **Category** or **Product**: a category or a product of the catalog;
   - **Web address**: an address you enter;
   - **Label only**: a title without a link, used as a heading for entries nested under it.
3. For a page, a content, a folder, a category or a product, click the search field and type a few letters of the title. Example: `Living room`. Click the result.
4. For a web address, enter a full address (`https://example.org`), the path of a page of your store (`/contact`) or an anchor (`#prices`), which is a precise spot on the page being displayed.
5. In **Label**, enter the text of the link. Leave it empty to show the title of the page, category or product. For a label-only entry, the text is required, since there is nothing else to show.
6. Tick **Open in a new tab** if the link should open next to your store.
7. Click **Add to the menu**.

![The form to add an entry, for a web address](../../../../assets/captures/en/content/cms-menus/entry.png)

The list on the left shows the link text, its type and the address it opens.

## Step 3: nest and order the entries

1. On the row of an entry, click the up or down arrow to move it up or down.
2. Or drag the handle on the left of the row to move it. Drop it on the right third of another row to nest it under that row, anywhere else to place it beside.
3. To nest an entry under another with the form, click **Edit** on its row and choose the entry in **Nested under**. Example: the entry "Write to us" nested under the label-only entry "Practical information".
4. Click **Save the entry**.

A menu goes down three levels at most. An entry nested under another shows an arrow `↳` in front of its text.

The footer of the store as supplied shows only the first-level entries of `footer`, so do not nest entries under another there.

## Step 4: hide or remove an entry

1. To keep an entry without showing it, click **Edit** on its row, untick **Visible on the site** and click **Save the entry**. The entries nested under it are hidden with it. Tick the box again to show it.
2. To delete it, click the trash icon on its row and confirm. The entries nested under it are deleted with it.

A yellow banner **Some entries are hidden from your site.** appears when an entry leads to something visitors cannot reach, for example a page that is offline or not published in that language. The entry is then left out and marked on its row.

## Step 5: give each language its own menu

By default, all languages follow the same menu, so a change applies to all of them. If your store has several languages and each one needs its own links:

1. Open the menu and choose the language in the selector of the **Entries** box.
2. Click **Give this language a menu of its own**.

The language's own menu starts as a copy of the shared menu. The badge changes from **Shared menu** to **Own menu**, and what you change afterwards applies to that language only. The **Go back to the shared menu** button undoes this choice. After you confirm, the menu of that language is deleted.

## The result

In the list of menus, the **Entries** column counts the entries of the menu. On the store, the entries of `main` appear in the header, after the categories, and those of `footer` in the footer.
