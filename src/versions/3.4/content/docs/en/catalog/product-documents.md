---
translatedFrom: '795018e5ea1c'
title: Attach a document to a product
description: Upload a file (PDF manual, technical sheet) to a product page, give it a title and choose whether it is online.
sidebar:
  order: 200
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:catalog/product-documents
  - thelia-templates/default-twig:catalog/product/edit.html.twig:83
  - thelia-templates/default-twig:catalog/product/edit.html.twig:455
  - thelia-templates/default-twig:catalog/product/edit.html.twig:163
  - thelia-templates/default-twig:catalog/product/edit.html.twig:267
  - thelia-templates/default-twig:catalog/product/edit.html.twig:283
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:68
  - thelia-templates/default-twig:assets/controllers/bo-virtual-toggle_controller.js:28
  - thelia-templates/default-twig:file/_form.html.twig:47
  - thelia-templates/default-twig:file/_form.html.twig:51
  - thelia-templates/default-twig:file/_form.html.twig:52
  - thelia-templates/default-twig:file/_form.html.twig:58
  - thelia-templates/default-twig:file/_list.html.twig:6
  - thelia-templates/default-twig:file/_list.html.twig:22
  - thelia-templates/default-twig:file/_list.html.twig:73
  - thelia-templates/default-twig:file/_card_actions.html.twig:4
  - thelia-templates/default-twig:file/_card_actions.html.twig:15
  - thelia-templates/default-twig:file/document-edit.html.twig:33
  - thelia-templates/default-twig:file/document-edit.html.twig:62
  - thelia-templates/default-twig:file/document-edit.html.twig:69
  - thelia-templates/default-twig:file/document-edit.html.twig:81
  - thelia-templates/default-twig:file/document-edit.html.twig:86
  - thelia-templates/default-twig:file/document-edit.html.twig:91
  - thelia-templates/default-twig:file/document-edit.html.twig:96
  - thelia-templates/default-twig:file/document-edit.html.twig:109
  - thelia-templates/default-twig:src/Form/File/DocumentMetadataType.php:66
  - thelia-templates/default-twig:src/Controller/File/FileController.php:708
  - thelia-templates/default-twig:src/Controller/File/FileController.php:742
  - thelia-templates/default-twig:assets/controllers/bo-file-upload_controller.js:23
  - thelia-templates/default-twig:assets/controllers/bo-file-upload_controller.js:38
  - thelia-templates/default-twig:assets/controllers/bo-file-upload_controller.js:66
  - thelia-templates/default-twig:assets/controllers/bo-file-upload_controller.js:72
  - thelia-templates/default-twig:assets/controllers/bo-file-list_controller.js:216
  - thelia-templates/default-twig:assets/controllers/bo-file-list_controller.js:19
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1530
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1622
  - thelia-templates/default-twig:assets/controllers/bo-file-upload_controller.js:33
  - thelia-templates/default-twig:assets/controllers/bo-file-upload_controller.js:74
  - thelia-templates/default-twig:src/Controller/File/FileController.php:618
  - thelia-templates/default-twig:src/Controller/File/FileController.php:786
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:276
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:902
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:958
  - thelia/thelia:core/lib/Thelia/Model/ProductDocument.php:46
  - thelia/thelia:core/lib/Thelia/Core/File/FileConfiguration.php:72
  - thelia/thelia:core/lib/Thelia/Core/File/FileConfiguration.php:94
  - thelia/thelia:core/lib/Thelia/Core/File/Service/FileProcessorService.php:229
  - thelia/thelia:core/lib/Thelia/Core/Template/Loop/Document.php:79
  - thelia/thelia:core/lib/Thelia/Api/Resource/ProductDocument.php:85
  - thelia-templates/flexy:components/Layouts/ProductDetails/Base.php:975
---

A document is a file you keep with a product, such as a PDF user manual, a technical sheet or a care guide. It stays attached to the product in the back office, the administration area of your store, and you find it again in the **Documents** tab of the product page.

**Before you start:** you need an existing product (see [Create a product](/en/catalog/create-product/)) and the file on your computer, for example `aroma-kettle-manual.pdf`.

## Step 1: open the Documents tab

1. In the left menu, click **Catalog**, then **Products**.
2. Click the product name, for example **Aroma kettle**.
3. Click the **Documents** tab.

![Documents tab of a product page](../../../../assets/captures/en/catalog/product-documents/documents-tab.png)

The tab has two blocks: **Add documents** at the top, and the **Documents** list below it. As long as nothing is uploaded, the list shows **No documents yet. Upload some with the form above.**

## Step 2: upload the file

Sending a file from your computer to your store is called uploading.

1. In **Document file**, click **Choose File**.
2. Choose the file on your computer, for example `aroma-kettle-manual.pdf`.
3. Click **Upload documents**.

![Document upload form](../../../../assets/captures/en/catalog/product-documents/upload-form.png)

The field takes one file at a time. To attach three, repeat the three actions.

A check mark **✓** appears for two seconds, and the document card appears at the end of the list. If the upload fails, a red frame replaces the check mark for two seconds. It shows the raw reply of the server, for example `{"error":"…"}`: the reason for the refusal is the text between the quotation marks.

By default, every file type is accepted, a PDF for example, except those that a server or a browser could run: `.php`, `.exe`, `.html`, `.js` or `.xml`, among others.

The name shown under the icon can differ from yours, because Thelia adds a number before the extension, for example `aroma-kettle-manual-1.pdf`.

![List of a product's documents](../../../../assets/captures/en/catalog/product-documents/document-list.png)

## Step 3: give the document a title

The title is the name you read in the back office. Choose one that says what the file contains, for example `Aroma kettle user manual`.

1. In the document card, click the icon or the file name. The document edit page opens.
2. In **Title**, enter the title.
3. Click **Save and close**.

![Document edit page](../../../../assets/captures/en/catalog/product-documents/document-edit.png)

This page also offers:

- **Replace current document by this file**: choose a new file here to replace the old one.
- **This document is online**: see the next step.
- **Summary**, **Conclusion** and **Detailed description**: three optional texts. Fill them in if your theme displays them next to the document.
- The file link, on the left: it opens the file in a new tab, so you can check it is the right one.

If the store has several languages, click the flag at the top of the page, choose the language, then enter the title in that language. Repeat for each language.

The **Title** field of the card, in the list, is for correcting a title quickly. It saves it in the store's default language, whichever language is displayed: for another language, use the document page.

## Step 4: put online, hide or delete

At the bottom of each card, there are two icon buttons:

![Buttons of a document card](../../../../assets/captures/en/catalog/product-documents/document-card.png)

- the eye hides the document without deleting it (hover over it to read **Hide**, or **Show** if it is already hidden). Once the page is reloaded, a hidden document carries the **Hidden** badge;
- the trash can deletes the document after a confirmation request from the browser: **Are you sure?**

The **This document is online** box on the document page does the same as the eye.

Document cards cannot be moved with the mouse, despite the text **Added at the end of the list; drag it where it belongs.** under the upload field. The order is the order of the uploads.

## Where the customer finds the document

The theme is the look of your store, what your customers see. The theme supplied with Thelia, Flexy, does not display documents on the product page. A document uploaded here therefore does not appear on your store by itself.

Thelia makes the list of a product's documents available to themes, but only a theme that uses it shows them.

With the list Thelia gives them, these themes only receive the online documents by default. Ask the person who built your theme whether it displays them.

An offline document has a second use: it can serve as the file to download for a product sold without physical delivery. In the **General** tab, tick **Virtual product (no physical shipping)**. The **Virtual document** field appears and only offers offline documents.

If the product has several combinations (for example several sizes), this field does not offer a list: choose the document of each combination in the **Combinations** tab.

## The result

The document card is in the list of the **Documents** tab, with its title. It stays there until you delete it, and you can hide it or put it back online at any time.
