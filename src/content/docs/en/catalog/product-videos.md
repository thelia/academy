---
translatedFrom: '7c20ff2fa0f1'
title: Add a video to a product
description: Add a YouTube, Vimeo or Dailymotion video, or a video file, to a product page, order it with the photos and choose the accepted platforms.
sidebar:
  order: 210
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:catalog/product-videos
  - thelia-templates/default-twig:catalog/product/edit.html.twig:451
  - thelia-templates/default-twig:file/_form.html.twig:29
  - thelia-templates/default-twig:file/_form.html.twig:68
  - thelia-templates/default-twig:file/_form.html.twig:84
  - thelia-templates/default-twig:file/_form.html.twig:88
  - thelia-templates/default-twig:file/_video_add_fields.html.twig:31
  - thelia-templates/default-twig:file/_video_add_fields.html.twig:38
  - thelia-templates/default-twig:file/_video_add_fields.html.twig:40
  - thelia-templates/default-twig:file/_video_add_fields.html.twig:59
  - thelia-templates/default-twig:file/_video_add_fields.html.twig:64
  - thelia-templates/default-twig:file/_video_card.html.twig:20
  - thelia-templates/default-twig:file/_video_card.html.twig:23
  - thelia-templates/default-twig:file/_video_card.html.twig:46
  - thelia-templates/default-twig:file/_video_card.html.twig:51
  - thelia-templates/default-twig:file/_card_actions.html.twig:4
  - thelia-templates/default-twig:file/_card_actions.html.twig:15
  - thelia-templates/default-twig:file/video-edit.html.twig:51
  - thelia-templates/default-twig:file/video-edit.html.twig:62
  - thelia-templates/default-twig:file/video-edit.html.twig:91
  - thelia-templates/default-twig:file/video-edit.html.twig:95
  - thelia-templates/default-twig:file/video-edit.html.twig:111
  - thelia-templates/default-twig:src/Form/File/VideoMetadataType.php:38
  - thelia-templates/default-twig:src/Form/File/VideoType.php:51
  - thelia-templates/default-twig:src/Form/File/VideoType.php:74
  - thelia-templates/default-twig:src/Form/File/VideoType.php:97
  - thelia-templates/default-twig:src/Form/File/VideoType.php:106
  - thelia-templates/default-twig:src/Form/File/VideoType.php:122
  - thelia-templates/default-twig:src/Controller/File/FileController.php:138
  - thelia-templates/default-twig:src/Controller/File/FileController.php:594
  - thelia-templates/default-twig:src/Controller/File/FileController.php:602
  - thelia-templates/default-twig:assets/controllers/bo-file-list_controller.js:102
  - thelia-templates/default-twig:assets/controllers/bo-video-form_controller.js:52
  - thelia-templates/default-twig:src/Form/Configuration/ConfigStoreType.php:278
  - thelia-templates/default-twig:src/Form/Configuration/ConfigStoreType.php:284
  - thelia-templates/default-twig:configuration/store/index.html.twig:205
  - thelia-templates/default-twig:configuration/index.html.twig:26
  - thelia-templates/default-twig:assets/controllers/bo-file-list_controller.js:216
  - thelia-templates/default-twig:file/_video_card.html.twig:7
  - thelia-templates/default-twig:form/bo_form_theme.html.twig:58
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:295
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:296
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:563
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:588
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2268
  - thelia/thelia:core/lib/Thelia/Core/File/FileConfiguration.php:60
  - thelia/thelia:core/lib/Thelia/Core/File/FileConfiguration.php:63
  - thelia/thelia:core/lib/Thelia/Domain/Media/Video/VideoProviderResolver.php:37
  - thelia/thelia:core/lib/Thelia/Domain/Media/Video/VideoProviderResolver.php:102
  - thelia-templates/flexy:components/Layouts/ProductDetails/Base.php:978
  - thelia-templates/flexy:components/Layouts/ProductDetails/Base.php:998
  - thelia-templates/flexy:components/Layouts/ProductDetails/Base.php:1081
  - thelia-templates/flexy:components/Layouts/ProductDetails/Base.php:1092
  - thelia-templates/flexy:components/Organisms/VideoPlayer/Base.html.twig:29
  - thelia-templates/flexy:components/Organisms/VideoPlayer/Base.html.twig:39
---

A video shows your product in use: a folding bike folded in two minutes, for example. It is added to the product page, next to the photos.

**Before you start:** you need an existing product (see [Create a product](/en/catalog/create-product/)) and either the address of a video already published on YouTube, Vimeo or Dailymotion, or a video file on your computer. For photos, see [Add images to a product](/en/catalog/add-product-images/).

## Step 1: open the video block

The videos of a product are managed in the **Images** tab, together with the photos.

1. In the left menu, click **Catalog**, then **Products**.
2. Click the product name, for example **Urbain folding bike**.
3. Click the **Images** tab.

The **Add a medium** block is split in two: **An image** on the left, **A video** on the right. The framed form below is the video one.

![Add a medium block, A video part](../../../../assets/captures/en/catalog/product-videos/media-form.png)

## Step 2: give the video

A video comes from one of two sources. Fill in one or the other, never both.

**Case 1: the video is already on a platform.** A platform is a site that hosts videos: YouTube, Vimeo or Dailymotion.

1. Open the video on the platform and copy the address from your browser's address bar.
2. In **Video address**, paste it, for example `https://www.youtube.com/watch?v=Xk3pQ8mWz1A`.

Thelia only keeps the identifier of the video, the part that tells it apart from the others (here `Xk3pQ8mWz1A`). The video is played from the platform.

**Case 2: you have the file.** In **Or a video file**, click **Choose File** and choose an MP4, WebM or Ogg file (three video file formats that browsers can play). The store hosts it itself. It serves the file as it is, without changing its format: prepare it before uploading.

Both fields are marked **(optional)**, but one of them is required. Otherwise the form answers:

- neither: **Give the address of a video, or upload a video file.**
- both at once: **Give an address or a file, not both.**
- an address from another site, or badly copied: **This address is not recognised. Accepted platforms: …**, followed by the list of platforms your store accepts (see step 5).

## Step 3: title, alternative text and going online

1. In **Title**, enter the name of the video, for example `Folding the Urbain bike in 2 minutes`.
2. In **Alternative text**, describe what the video shows, for example `Step-by-step demonstration of folding the Urbain bike`. This text is read aloud by the software of a visually impaired person (a screen reader). If left empty, the title is used.
3. Leave **This video is online** ticked so that customers see it. Untick it to add the video without showing it for now.
4. Click **Add a video**.

![Filled video form](../../../../assets/captures/en/catalog/product-videos/filled-form.png)

The message **The video was added.** appears and the fields are cleared. If the video could not be saved, you read **This video could not be added.**

## Step 4: place the video among the photos

The **Images and videos of the product** list shows one card per photo and per video. The badge at the top left gives the rank (**#1**, **#2**…). On a video, the badge at the top right gives the platform, here **YouTube**.

![Images and videos of the product list](../../../../assets/captures/en/catalog/product-videos/video-list.png)

1. Drag a card with the mouse to its new place.
2. Release it: the new order is saved right away, without a button.

Photos and videos share the same order: a video dragged between two photos stays between them.

A video card looks like a photo card:

![Video card](../../../../assets/captures/en/catalog/product-videos/video-card.png)

- **Title** and **Alternative text** are corrected in the card, then **Save**;
- the eye hides the video without deleting it (hover over it to read **Hide**, or **Show**). Once the page is reloaded, a hidden video carries the **Hidden** badge;
- the trash can deletes it after the request **Are you sure?**

To change more than the title, click the image or the icon at the top of the card. The video page lets you:

- **Replace with another address** or **Replace with a file** (the place in the list and the texts are kept);
- choose the **Thumbnail**, the image displayed before the customer starts the video; by default, **First product image**;
- fill in **Summary**, **Conclusion** and **Detailed description**, which are optional.

![Video edit page](../../../../assets/captures/en/catalog/product-videos/video-edit.png)

## Step 5: choose the accepted platforms

By default, your store accepts YouTube, Vimeo and Dailymotion. To remove one:

1. In the left menu, click **Configuration**.
2. In the **Your store** group, click **Store info** (see [Fill in your store information](/en/getting-started/store-info/)).
3. In the **Product videos** block, untick the platform you no longer want.
4. Click **Save**.

![Product videos block](../../../../assets/captures/en/catalog/product-videos/video-platforms.png)

The three boxes are in the order YouTube, Vimeo, Dailymotion, but their name is not displayed next to them in this version. An address from an unticked platform is refused. A video already added from that platform no longer appears on the store.

## What the customer sees

On the product page, the gallery shows the photos and the videos side by side, in the order chosen in step 4. Only online photos and videos are shown.

A video first appears as an image with a play button: nothing is loaded from the platform until the customer clicks. If you have not chosen a thumbnail, the store uses the first image of the product.

## The result

The video is in the **Images and videos of the product** list of the **Images** tab, with the badge of its platform. To see it as a customer does, click **Preview** at the top of the product page.
