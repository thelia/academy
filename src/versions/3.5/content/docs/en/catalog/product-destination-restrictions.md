---
translatedFrom: '45b52530b15e'
title: Limit a product to certain countries
description: Create a group of countries, choose whether it forbids those countries or is the only one served, then attach products to it.
sidebar:
  order: 230
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/product-destination-restrictions
  - thelia-templates/default-twig:configuration/index.html.twig:64
  - thelia-templates/default-twig:configuration/destination-restriction/list.html.twig:28
  - thelia-templates/default-twig:configuration/destination-restriction/list.html.twig:73
  - thelia-templates/default-twig:configuration/destination-restriction/edit.html.twig:45
  - thelia-templates/default-twig:configuration/destination-restriction/edit.html.twig:122
  - thelia-templates/default-twig:configuration/destination-restriction/edit.html.twig:147
  - thelia-templates/default-twig:src/Controller/Configuration/DestinationRestrictionController.php:80
  - thelia-templates/default-twig:src/Controller/Configuration/DestinationRestrictionController.php:117
  - thelia-templates/default-twig:src/Controller/Configuration/DestinationRestrictionController.php:138
  - thelia-templates/default-twig:src/Controller/Configuration/DestinationRestrictionController.php:438
  - thelia-templates/default-twig:catalog/product/edit.html.twig:369
  - thelia-templates/default-twig:catalog/product/edit.html.twig:376
  - thelia-templates/default-twig:catalog/product/edit.html.twig:407
  - thelia-templates/default-twig:src/Controller/Catalog/ProductDestinationRestrictionController.php:55
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DestinationRestriction/DestinationRestrictionFacade.php:45
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DestinationRestriction/DestinationRestrictionFacade.php:57
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DestinationRestriction/DestinationRestrictionChecker.php:52
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DestinationRestriction/DestinationRestrictionChecker.php:156
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DestinationRestriction/DestinationRestrictionChecker.php:207
  - thelia-templates/flexy:components/Layouts/ProductDetails/Base.html.twig:100
  - thelia-templates/flexy:components/Layouts/ProductDetails/Base.html.twig:112
---

A destination restriction refuses a product based on the customer's address. For example, a piece of furniture you only deliver in France, or a product the law forbids sending to certain countries. You create a group of countries, then attach the products concerned.

**Before you start:** you need an existing product (see [Create a product](/en/catalog/create-product/)). One group can serve several products.

## Step 1: open the list of restrictions

1. In the left menu, click **Configuration**.
2. In the **Shipping** section, click **Destination restrictions**.

![Configuration page, Destination restrictions card](../../../../assets/captures/en/catalog/product-destination-restrictions/configuration-menu.png)

The list shows one group per row: its **Title**, its **Code**, its **Mode**, whether it is **Active**, the number of **Products** attached to it and its **Position**.

![List of destination restrictions](../../../../assets/captures/en/catalog/product-destination-restrictions/list.png)

## Step 2: create a group

1. Click **Add a destination restriction**.
2. In **Code**, enter a short name to find it again, for example `france-only`. Each code is unique.
3. In **Title**, enter the name of the group, for example `Delivery in France only`.
4. In **Reason shown to the buyer**, enter the sentence the customer will read, for example `Sold in mainland France only.`
5. In **Mode**, choose what the list of countries does (see below).
6. Leave **This restriction is applied** ticked.
7. Click **Create**.

![Form to create a destination restriction](../../../../assets/captures/en/catalog/product-destination-restrictions/create-form.png)

The two modes:

- **Listed destinations are refused**: the countries in the list are forbidden. All others are served. Example: a list with Germany for a product you do not deliver to Germany.
- **Only listed destinations are served**: only the countries in the list are served. All others are refused. Example: a list with mainland France for a product delivered only in France.

Once the group is created, its edit page opens.

![Edit page of a restriction, with the Mode field highlighted](../../../../assets/captures/en/catalog/product-destination-restrictions/group-edit.png)

The **Title** and the **Reason shown to the buyer** are entered one language at a time. The language selector at the top of the page lets you write them in each language of the shop.

## Step 3: list the countries

On the group page, the **Destinations** block lists the countries already added.

1. In **Add a whole country**, open **Select a country...** and choose a country, for example **France metropolitan**.
2. Click **Add**.

![Destinations block with France metropolitan added](../../../../assets/captures/en/catalog/product-destination-restrictions/group-destinations.png)

To target a region rather than a whole country:

1. In **Add a region**, choose a country.
2. Click **Choose the region**.
3. In the list that appears, choose the region, then click **Add**. **Whole country** adds the entire country.

A region is a subdivision of a country. On the demo shop, mainland France offers its departments, such as **Ain** or **Aisne**. Only countries that have regions in the shop are offered in this list.

To remove a row, click **Remove**.

## Step 4: attach the group to a product

1. In the left menu, click **Catalog**, then **Products**, and open the product page.
2. On the **General** tab, scroll below the form to the **Destination restrictions** block.
3. In **Destination restriction**, open **Select a destination restriction...** and choose the group.
4. Click **Attach**.

![Destination restrictions block of a product page, with the Destination restriction list and the Attach button](../../../../assets/captures/en/catalog/product-destination-restrictions/product-card.png)

The attachment saves by itself, so there is no **Save** button. The group then appears in the block, with its mode.

![Group attached to a product page, with the Detach button](../../../../assets/captures/en/catalog/product-destination-restrictions/product-attached.png)

To remove the product from the group, click **Detach** on the group's row. A product can belong to several groups.

## What the customer sees

On the product page, the shop lists the countries served or refused, followed by your reason:

![Shop product page with the note Can only be delivered to France metropolitan](../../../../assets/captures/en/catalog/product-destination-restrictions/shop-product.png)

With the **Listed destinations are refused** mode, the note reads "Cannot be delivered to:" followed by the countries.

When the customer's address is refused, the page also shows "This product cannot be delivered to your address." The product is refused at three moments: when it is added to the cart, at the address step and at checkout. The shop checks the delivery address, except for a virtual product, that is, a file to download, for which it checks the billing address.

## Pause or delete a group

- To pause a group without losing it, untick **This restriction is applied** on its page and click **Save**, or click the badge in the **Active** column of the list. An inactive group forbids nothing and the product page flags it with **Inactive**.
- To delete it, click the bin icon on its row, then **Delete**. Its products are no longer limited by this group, but they stay limited by the other groups they are attached to.

## The result

The product is refused for the addresses the group does not allow, and the customer reads your reason on the product page. The group is found under **Configuration**, **Destination restrictions**.
