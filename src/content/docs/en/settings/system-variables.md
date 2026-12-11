---
translatedFrom: 'c8b7e9483106'
title: Edit a configuration parameter
description: Change the value of a technical setting of the store, understand locked rows and know when to leave it alone.
sidebar:
  order: 140
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:settings/system-variables
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:76
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:97
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:132
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:174
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:230
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:233
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:275
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:281
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:291
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:420
  - thelia-templates/default-twig:src/Form/Config/ConfigType.php:36
  - thelia-templates/default-twig:configuration/variable/list.html.twig:43
  - thelia-templates/default-twig:configuration/variable/list.html.twig:57
  - thelia-templates/default-twig:configuration/index.html.twig:134
  - thelia/thelia:core/lib/Thelia/Model/Config.php:22
  - thelia/thelia:core/lib/Thelia/Model/ConfigQuery.php:174
  - thelia/thelia:core/lib/Thelia/Action/Config.php:84
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Stock/StockSettings.php:39
  - thelia-templates/default-twig:src/Form/Configuration/ConfigStoreType.php:272
  - thelia-templates/default-twig:src/Service/Product/CombinationsTabContextBuilder.php:128
  - thelia-templates/default-twig:src/Repository/ProductRepository.php:155
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Stock/LowStockCrossingListener.php:78
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Stock/LowStockThreshold.php:20
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Stock/LowStockThreshold.php:61
---

A configuration parameter is a technical setting of the store, saved as a name and a value. For example, `low_stock_threshold` is `5`: a combination (a variant of a product, for example a size) is flagged as low on stock when its stock falls to 5 or less, unless you gave it its own threshold on the product page.

This page shows where to read these settings and how to change one.

**Before you start:** you need an administrator account. Many settings have a dedicated screen that is clearer, such as **Store info** (see [Fill in your store information](/en/getting-started/store-info/)). Use this page only if the setting does not exist elsewhere. The stock threshold used as an example here can also be set in **Store info**, in the **Low stock threshold** field.

## Step 1: open the list of parameters

1. In the left menu, click **Configuration**.
2. In the **Technical** group, click **System variables**.

![List of configuration parameters](../../../../assets/captures/en/settings/system-variables/list.png)

The table has three columns:

- **Purpose**: what the parameter is for, in one sentence.
- **Name**: the technical name of the parameter, for example `low_stock_threshold`.
- **Value**: the current setting.

Click **Name** or **Value** at the top of the column to sort the list. Some parameters do not appear: the **Hidden from the list** box is ticked on their page (see step 4).

## Step 2: change a value in the list

1. Find the parameter's row using its **Purpose** column.
2. Click in the box of the **Value** column and type the new value, for example `10` instead of `5` for `low_stock_threshold`.
3. If you change your mind before saving, click the circular arrow to the right of the box: it restores the original value.
4. At the bottom of the page, click **Save values**.

![Parameter value edited in the list](../../../../assets/captures/en/settings/system-variables/inline.png)

The **Save values** button saves every row of the page at once, so check the ones you touched before you click.

Values are plain text. Many parameters expect `1` for yes and `0` for no, or a number. The **Purpose** column often gives the expected form and what happens if the value is invalid, for example "5 when invalid" for the stock threshold.

## Step 3: understand the rows without an input box

Some rows have no box in the **Value** column:

- An **.env** badge in front of the value means the value is set by an `.env` file, a settings file of the server (the tooltip says: "This variable is overridden in an .env file."). The back office cannot change it: the row has no edit button and no delete button. Ask the person who manages the server.
- A value shown alone, without a box, belongs to a protected parameter. It cannot be deleted (no trash button). Its value cannot be changed in the list, but with the pencil button (step 4).

![Row whose value comes from an .env file](../../../../assets/captures/en/settings/system-variables/env.png)

The name to look for in the `.env` file is derived from the parameter name: `active-front-template` is set by `ACTIVE_FRONT_TEMPLATE`, that is the name in capitals, with `_` in place of dots and dashes.

## Step 4: open the full page of a parameter

1. On the parameter's row, click the pencil button.
2. Change the fields, then click **Save changes**.

![Window for editing a parameter](../../../../assets/captures/en/settings/system-variables/edit.png)

- **Name**: the technical name. Do not change it: a different name is no longer recognized by the store.
- **Purpose**: the sentence that describes the parameter. In this window it appears in the store's default language, whereas the list shows it in the language of your back office.
- **Value**: the setting, optional.
- **Hidden from the list**: if the box is ticked, the parameter disappears from the list.
- **Prevent modification or deletion (super-admin only)**: if the box is ticked, the parameter can no longer be deleted and its value can no longer be changed in the list.
- **Summary**, **Description**, **Conclusion**: free texts, optional.

Click **Cancel** to close the window without changing anything.

## Step 5: add or delete a parameter

- **Add:** click **Add a new variable**, fill in **Name**, **Purpose** and **Value**, then click **Create this variable**. A parameter you create has an effect only if a module or the store theme reads it by its name, so create one only when its developer asks you to.
- **Delete:** click the trash button on the row and confirm. Delete only the parameters you created yourself.

## The result

The new value appears in the **Value** column of the list. For `low_stock_threshold`, the **Low stock** block of the dashboard then uses this threshold (see [Read the dashboard statistics](/en/getting-started/dashboard-stats/)).
