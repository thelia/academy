---
translatedFrom: 'bda271080a97'
title: Write a content (terms, about us)
description: Write a text page for the store (terms of sale, about us, returns), place it in a folder and publish it.
sidebar:
  order: 40
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:content/create-content
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:369
  - thelia-templates/default-twig:folder/list.html.twig:106
  - thelia-templates/default-twig:folder/list.html.twig:110
  - thelia-templates/default-twig:folder/list.html.twig:221
  - thelia-templates/default-twig:folder/list.html.twig:236
  - thelia-templates/default-twig:folder/list.html.twig:239
  - thelia-templates/default-twig:src/Controller/Folder/FolderController.php:344
  - thelia-templates/default-twig:src/Controller/Folder/FolderController.php:366
  - thelia-templates/default-twig:src/Form/Content/ContentType.php:38
  - thelia-templates/default-twig:src/Form/Content/ContentType.php:67
  - thelia-templates/default-twig:content/edit.html.twig:96
  - thelia-templates/default-twig:content/edit.html.twig:111
  - thelia-templates/default-twig:content/edit.html.twig:144
  - thelia-templates/default-twig:content/edit.html.twig:218
  - thelia-templates/default-twig:fragments/publication-panel.html.twig:41
  - thelia-templates/default-twig:fragments/publication-panel.html.twig:47
  - thelia-templates/default-twig:src/Service/Publication/PublicationPanelBuilder.php:156
  - thelia-templates/default-twig:src/Service/Publication/PublicationPanelBuilder.php:184
  - thelia-templates/default-twig:src/Service/Publication/PublicationGestureAction.php:104
  - thelia/thelia:core/lib/Thelia/Action/Content.php:217
  - thelia/thelia:core/lib/Thelia/Domain/CMS/Publication/ContentFolderPublicationRule.php:60
  - thelia/thelia:core/lib/Thelia/Scheduler/TheliaSchedule.php:109
  - thelia-templates/default-twig:fragments/publication-panel.html.twig:30
  - thelia-templates/default-twig:src/Service/Publication/PublicationPanelBuilder.php:119
  - thelia/thelia:core/lib/Thelia/Model/Tools/UrlRewritingTrait.php:71
  - thelia-templates/flexy:content.html.twig:16
---

A content is a text page of your store: your terms and conditions, your "about us" page, your return policy. Each content has its own address and sits in a folder, like a product in a category.

**Before you start:** you need an administrator account and at least one folder. If not, see [Create a folder of contents](/en/content/create-folder/).

## Step 1: open the folder

1. In the left menu, click **CMS**, then **Folders**.
2. Click the title of the folder that will hold the content, for example **Information**.

Without the TheliaCMS module, which is not part of a standard installation, click **Content and SEO**, then **Folders and contents**.

Under the list of subfolders, the folder page shows the **Contents in this folder** block, with the number of contents already in it.

![List of a folder's contents and the add button](../../../../assets/captures/en/content/create-content/folder.png)

## Step 2: create the content

1. Click **Add a new content**.
2. In **Content title**, enter the name of the page, for example `Returns and refunds`.
3. Click **Create**.

![Window for creating a content](../../../../assets/captures/en/content/create-content/create-modal.png)

The content goes into the folder you opened.

The content is created as a draft, and customers cannot see it until you publish it. After creation, you land on the content's sheet.

The title entered here is saved in the last language you chose for editing your records, or failing that in the language of the back office. For other languages, see step 3.

## Step 3: write the text

The sheet opens on the **General** tab.

![The three text areas of a content](../../../../assets/captures/en/content/create-content/text.png)

1. In **Summary**, write one or two sentences that introduce the page, for example `How to send an item back and get a refund.`
2. In **Detailed description**, write the text of the page, for example `An item can be returned within 14 days of delivery. The refund goes to the payment method used for the order.`
3. In **Conclusion**, write a closing note for the end of the page. This field is optional.

The toolbar above each area lets you make text bold or italic, create lists, and add a link or an image.

On a store using the Flexy theme, the summary appears under the title, the detailed description in the page, and the conclusion in small print at the bottom.

To write in another language, click the flag at the top right of the tabs, choose the language, then fill in the title and the three areas.

Click **Save** to keep the text. **Save and close** saves and returns to the list, **Close** returns to the list without saving.

![Save, Save and close and Close buttons](../../../../assets/captures/en/content/create-content/save.png)

The **Default folder** field, on the right of the sheet, shows the main folder of the content. The **Associations** tab lets you also place it in other folders.

## Step 4: publish the content

The **Publication** panel, on the right of the sheet, shows the state of the content. A new content is a **Draft**.

1. Save your texts first, because the **Apply** button reloads the page. If some text is not saved, a window warns you, and **Discard these changes** erases it.
2. Under **Change the state**, choose **Publish now**.
3. Click **Apply**.

![Publication panel of a draft content](../../../../assets/captures/en/content/create-content/publication.png)

- **Schedule the publication** puts the content online at a date you choose, entered as `2026-12-24 08:00` (year, month, day, hour, minutes).
  Going online at that date is done by an [automatic task](/en/settings/scheduled-tasks/) that the person who manages your server must have set up. If the date has passed with no effect, the panel shows a warning.
- **Withdrawal date** (optional) removes the content from the store at a given date. It must come after the publication date.

Two rules block going online or make it ineffective:

- The **Detailed description** must be filled in the store's default language. Otherwise the panel shows "The detailed description is empty in the default language: the content cannot be published."
- The content's **Default folder** must be neither a draft nor waiting for its publication date. Otherwise the page is not served. Once the content is published, the panel says so with the sentence "The default folder is not published: the page is not served until it is."

A line such as **Empty detailed description in: Castellano, Italiano** lists the other active languages that have no text. It does not block publication, and in those languages the page shows without text.

## The result

Once the content is published, its page is online. Its address is built from the title, for example `/returns-and-refunds.html`.

![The content's page on the store](../../../../assets/captures/en/content/create-content/result.png)

To find the content again, open its folder: the **Contents in this folder** block lists it with its state. To link it to a product category, see [Link a content to a category](/en/content/link-content-to-category/).
