---
translatedFrom: 'bda9da26b274'
title: Create a folder of contents
description: Create a folder to hold your text pages (terms of sale, about us, advice), then publish it.
sidebar:
  order: 30
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:content/create-folder
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:369
  - thelia-modules/TheliaCMS:templates/backOffice/default-twig/side-nav.html.twig:23
  - thelia-templates/default-twig:folder/list.html.twig:34
  - thelia-templates/default-twig:folder/list.html.twig:66
  - thelia-templates/default-twig:folder/list.html.twig:172
  - thelia-templates/default-twig:folder/list.html.twig:187
  - thelia-templates/default-twig:folder/list.html.twig:190
  - thelia-templates/default-twig:src/Controller/Folder/FolderController.php:105
  - thelia-templates/default-twig:src/Controller/Folder/FolderController.php:344
  - thelia-templates/default-twig:src/Controller/Folder/FolderController.php:361
  - thelia-templates/default-twig:src/Controller/Folder/FolderController.php:244
  - thelia-templates/default-twig:src/Controller/Folder/FolderController.php:345
  - thelia-templates/default-twig:src/Form/Folder/FolderType.php:38
  - thelia-templates/default-twig:folder/edit.html.twig:51
  - thelia-templates/default-twig:folder/edit.html.twig:120
  - thelia-templates/default-twig:src/Repository/FolderRepository.php:61
  - thelia-templates/default-twig:fragments/publication-panel.html.twig:73
  - thelia-templates/default-twig:fragments/publication-panel.html.twig:84
  - thelia-templates/default-twig:src/Service/Publication/PublicationPanelBuilder.php:48
  - thelia-templates/default-twig:src/Service/Publication/PublicationPanelBuilder.php:156
  - thelia-templates/default-twig:src/Service/Publication/PublicationGestureAction.php:104
  - thelia-templates/default-twig:components/DataTable/cells/toggle.html.twig:6
  - thelia/thelia:core/lib/Thelia/Action/Content.php:217
  - thelia/thelia:core/lib/Thelia/Domain/CMS/Publication/ContentFolderPublicationRule.php:21
  - thelia/thelia:core/lib/Thelia/Scheduler/TheliaSchedule.php:109
  - thelia-templates/default-twig:fragments/publication-panel.html.twig:30
  - thelia-templates/flexy:folder.html.twig:16
---

A folder holds the text pages of your store, called contents. You can have a folder **Information** for your terms and conditions and your "about us" page, or a folder **Buying guides** for your advice. You create a folder before the contents it will hold.

**Before you start:** you need an administrator account (see [Discover the back office](/en/getting-started/back-office-tour/)).

## Step 1: open the list of folders

1. In the left menu, click **CMS**.
2. Click **Folders**.

![Left menu with the Folders entry under CMS](../../../../assets/captures/en/content/create-folder/menu.png)

Without the TheliaCMS module, which is not part of a standard installation, the **Folders and contents** entry is in the **Content and SEO** section of the left menu.

The **Folders** page lists the top-level folders:

![List of folders](../../../../assets/captures/en/content/create-folder/list.png)

- **ID**: the number of the folder.
- **Title**: click it to open the folder and see what it holds.
- **Publication**: the state of the folder (see step 4).
- **Online**: a green tick when customers can see the folder.
- **Position**: the display order.

The list shows the title in the language of the back office.

## Step 2: create the folder

1. Click **Add a new folder**.
2. In **Folder title**, enter the name, for example `Buying guides`.
3. Click **Create**.

![Window for creating a folder](../../../../assets/captures/en/content/create-folder/create-modal.png)

The new folder goes where you were. From the main list, it is placed at the first level, like **Information** or **Blog**. If you opened a folder before clicking **Add a new folder**, it becomes a subfolder of that one.

The folder is created as a draft, and customers cannot see it until you publish it. After creation, you land on the folder's sheet.

The title entered here is saved in the last language you chose for editing your records, or failing that in the language of the back office. For other languages, see step 3.

## Step 3: fill in the sheet

The sheet opens on the **General** tab.

![Folder sheet: texts and Publication panel](../../../../assets/captures/en/content/create-folder/sheet.png)

1. In **Summary**, write a sentence that introduces the folder, for example `Our advice for choosing your furniture.`
2. In **Detailed description**, write the introduction text for the folder's page. This field is optional.
3. In **Conclusion**, write a closing note for the end of the page. This field is optional.

On a store using the Flexy theme, the summary appears under the title, the detailed description in the page, and the conclusion in small print at the bottom.

To write in another language, click the flag at the top right of the tabs, then choose the language.

![Tabs of a folder sheet and language choice](../../../../assets/captures/en/content/create-folder/tabs.png)

The other tabs let you manage the **Subfolders**, the **Images**, the **Documents** and the search engine optimization (**SEO**), meaning how the page appears in search engines.

To put the folder inside another one, choose that one in **Parent folder**, under the **Publication** panel. **- Root folder -** puts it back at the top level.

Click **Save** to keep your changes. **Save and close** saves and returns to the list, **Close** returns to the list without saving.

![Save, Save and close and Close buttons](../../../../assets/captures/en/content/create-folder/save.png)

## Step 4: publish the folder

The **Publication** panel, on the right of the sheet, shows the state of the folder. A new folder is a **Draft**.

1. Save your texts first, because the **Apply** button reloads the page. If some text is not saved, a window warns you, and **Discard these changes** erases it.
2. Under **Change the state**, choose **Publish now**.
3. Click **Apply**.

![Publication panel of a draft folder](../../../../assets/captures/en/content/create-folder/publication.png)

- **Schedule the publication** puts the folder online at a date you choose, entered as `2026-12-24 08:00` (year, month, day, hour, minutes).
  Going online at that date is done by an [automatic task](/en/settings/scheduled-tasks/) that the person who manages your server must have set up. If the date has passed with no effect, the panel shows a warning.
- **Withdrawal date** (optional) removes the folder from the store at a given date. It must come after the publication date.

In the list of folders, the **Online** column publishes or removes the folder immediately when you click its tick.

## The result

The folder appears in the list, with its state in the **Publication** column: **Draft** until you publish it, **Published** afterwards.

While the folder is a draft or waits for its publication date, the contents for which it is the default folder do not appear on the store. A folder removed from the store after being published does not hide its contents, which stay reachable by their address.

![The new folder in the list, as a draft](../../../../assets/captures/en/content/create-folder/result.png)

To put text pages in it, see [Write a content (terms, about us)](/en/content/create-content/).
