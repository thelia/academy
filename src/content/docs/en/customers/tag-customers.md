---
translatedFrom: 'a63a6dd4ad57'
title: Sort customers with tags
description: Create tags such as VIP or Reseller, put them on customer pages and find the customers who carry one.
sidebar:
  order: 80
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:customers/tag-customers
  - thelia-templates/default-twig:configuration/index.html.twig:89
  - thelia-templates/default-twig:configuration/tag/list.html.twig:27
  - thelia-templates/default-twig:configuration/tag/list.html.twig:31
  - thelia-templates/default-twig:configuration/tag/edit.html.twig:19
  - thelia-templates/default-twig:configuration/tag/edit.html.twig:58
  - thelia-templates/default-twig:configuration/tag/merge.html.twig:23
  - thelia-templates/default-twig:configuration/tag/_delete_modal.html.twig:5
  - thelia-templates/default-twig:customer/edit.html.twig:186
  - thelia-templates/default-twig:customer/edit.html.twig:234
  - thelia-templates/default-twig:src/Controller/Configuration/TagController.php:344
  - thelia-templates/default-twig:src/Controller/Configuration/TagController.php:395
  - thelia-templates/default-twig:src/Controller/Configuration/TagController.php:410
  - thelia-templates/default-twig:src/Controller/Configuration/TagController.php:449
  - thelia-templates/default-twig:src/Form/Configuration/TagType.php:50
  - thelia-templates/default-twig:src/Form/Configuration/TagType.php:55
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:100
  - thelia/thelia:core/lib/Thelia/Model/Tag.php:41
  - thelia/thelia:core/lib/Thelia/Domain/Tagging/Service/TagService.php:94
---

A tag is a marker you stick on a customer's page, for example **VIP** for your best buyers or **Reseller** for those who buy to resell. It helps you find them later in the customer list.

Tags are internal markers. They never appear on the store, in an e-mail, on an invoice, or in the data export handed to a customer.

**Before you start:** your administrator account must have the right to manage tags (**Configuration** menu) and the right to edit customers.

## Step 1: open the list of tags

1. In the left menu, click **Configuration**.
2. Click the **Customer tags** card.

![Customer tags card on the Configuration page](../../../../assets/captures/en/customers/tag-customers/configuration.png)

The **Customer tags** page lists your tags with their number (**ID**), their **Colour**, their **Label** and the number of customers who carry them. The **View customers** button on each row opens the list of customers carrying that tag.

![List of customer tags](../../../../assets/captures/en/customers/tag-customers/list.png)

## Step 2: create a tag

1. Click **Add a tag**. A window opens.
2. In **Label**, type the tag's name, for example `Press`. It can be 100 characters long at most.
3. To give the tag a colour, untick **No colour**, then click the square under **Colour** and pick a shade.
4. Click **Create**.

![New customer tag window, filled in](../../../../assets/captures/en/customers/tag-customers/create.png)

The **No colour** box is ticked at first. Leave it ticked if you do not need a colour.

Two tags cannot have the same label, and capital letters and accents do not count as a difference. So `vip` is refused if `VIP` exists. The store shows an error message. Extra spaces before, after or inside the label are removed.

## Step 3: put a tag on a customer

1. In the left menu, click **Customers**, then **Customers**.
2. Click the customer to open their page (see [Find a customer](/en/customers/find-customer/)).
3. In the **Tags** card, click in the **Search or create a tag...** field.
4. Click the tag you want in the list that appears, for example **VIP**. You can pick several.
5. Below the cards on the page, click **Save**.

![Tags card on a customer page, with the VIP tag on](../../../../assets/captures/en/customers/tag-customers/customer-sheet.png)

![List of tags offered in the Tags card](../../../../assets/captures/en/customers/tag-customers/customer-picker.png)

To remove a tag from a customer, click the cross to the right of its name in the field, then click **Save**. To create a tag without going through the configuration page, type its name in the field, click the **Create "name"** entry that appears, then click **Save**, and the tag is created when the customer is saved.

## Step 4: find the customers of a tag

1. In the left menu, click **Configuration**.
2. Click the **Customer tags** card.
3. Click **View customers** on the tag's row.

The customer list opens already filtered. The active filter is shown under the search box, for example **Tags: VIP**. For other filters, see [Find a customer](/en/customers/find-customer/).

![Customer list filtered on the VIP tag](../../../../assets/captures/en/customers/tag-customers/filter.png)

## Step 5: rename, merge or delete a tag

1. In the list of tags, click the pencil on the row.
2. To rename the tag or change its colour, edit **Label** or **Colour**, then click **Save**. The new name applies to every customer who carries the tag.

![Edit tag page](../../../../assets/captures/en/customers/tag-customers/edit.png)

To combine two tags into one, for example because you created `VIP` and `Very good customer` for the same idea, use the **Merge into another tag** block:

1. In **Absorb into**, choose the tag to keep.
2. Click **Continue**.
3. Read the confirmation page, which shows how many customers will carry the tag you kept.
4. Click **Merge**. The original tag disappears and its customers carry the other one.

To delete a tag, click the trash can on its row in the list, then confirm with **Delete**. The tag is removed from every customer who carries it, and this cannot be undone.

![Confirmation window for deleting a tag](../../../../assets/captures/en/customers/tag-customers/delete.png)

## The result

The tags you created appear in the **Customer tags** list, with the number of customers who carry them. On a customer's page, the **Tags** card shows the tags they carry, and **View customers** shows all the customers of a tag.
