---
translatedFrom: 'b0421e61244c'
title: Manage several sale units
description: Declare a sale unit (a site on its own domain, a shop) and give it its own prices and stock.
sidebar:
  order: 250
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:catalog/sale-units
  - thelia-templates/default-twig:configuration/index.html.twig:73
  - thelia-templates/default-twig:configuration/sale-unit/list.html.twig:28
  - thelia-templates/default-twig:configuration/sale-unit/list.html.twig:45
  - thelia-templates/default-twig:configuration/sale-unit/list.html.twig:86
  - thelia-templates/default-twig:configuration/sale-unit/edit.html.twig:20
  - thelia-templates/default-twig:configuration/sale-unit/edit.html.twig:55
  - thelia-templates/default-twig:src/Controller/Configuration/SaleUnitController.php:297
  - thelia-templates/default-twig:src/Service/SaleUnit/SaleUnitWriter.php:30
  - thelia-templates/default-twig:src/Service/SaleUnit/SaleUnitWriter.php:72
  - thelia-templates/default-twig:src/Service/SaleUnit/SaleUnitWriter.php:116
  - thelia-templates/default-twig:src/Service/SaleUnit/SaleUnitWriter.php:142
  - thelia-templates/default-twig:src/Service/SaleUnit/SaleUnitWriter.php:147
  - thelia-templates/default-twig:catalog/product/_sale_unit_values.html.twig:8
  - thelia-templates/default-twig:src/Service/Product/SaleUnitValuesContextBuilder.php:27
  - thelia-templates/default-twig:src/Form/Administrator/AdministratorType.php:77
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:95
  - thelia/thelia:core/lib/Thelia/Domain/SaleUnit/Resolver/DomainSaleUnitResolver.php:43
  - thelia/thelia:core/lib/Thelia/Domain/SaleUnit/Stock/SaleUnitStockResolver.php:50
  - thelia/thelia:core/lib/Thelia/Domain/SaleUnit/Pricing/SaleUnitPriceResolver.php:23
  - thelia/thelia:core/lib/Thelia/Domain/SaleUnit/Resolver/ApiHeaderSaleUnitResolver.php:33
  - thelia/thelia:core/lib/Thelia/Domain/SaleUnit/Service/SaleUnitService.php:49
  - thelia/thelia:core/lib/Thelia/Domain/SaleUnit/SaleUnitActivityChecker.php:78
  - thelia/thelia:core/lib/Thelia/Domain/SaleUnit/Access/AdminSaleUnitScope.php:74
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Stock/LowStockCrossingListener.php:76
  - thelia-templates/default-twig:src/Service/Order/OrderAccess.php:36
  - thelia-templates/default-twig:assets/styles/main.scss:3432
  - thelia/thelia:CHANGELOG.md:76
  - thelia/thelia:CHANGELOG.md:557
  - thelia/thelia:CHANGELOG.md:560
---

A sale unit is an online store or a physical shop that sells the same product catalog with its own prices, its own stock and its own orders. For example, your website `www.my-store.com` and your shop in Lyon, which sells the same products at slightly higher prices, with its own stock.

**Before you start:** your products already exist (see [Create a product](/en/catalog/create-product/)). If you sell on a single site, you have nothing to set up here, because with no sale unit your store works as a single store.

## Step 1: open the list of sale units

1. In the left menu, click **Configuration**.
2. In the **System** section, click **Sale units**.

![Configuration page, System section](../../../../assets/captures/en/catalog/sale-units/menu.png)

The list is empty until you create a sale unit. The screen reminds you: "While no sale unit is active, the shop works as a single shop."

## Step 2: create a sale unit

1. Click **Add a sale unit**.
2. In **Code**, enter a short name with no spaces or accents, for example `boutique-lyon`. Only letters, digits, dots, dashes and underscores are accepted, up to 64 characters. Each sale unit has its own code.
3. In **Title**, enter the name you give it, for example `Lyon shop`.
4. In **Site address**, enter the domain of its online store, that is, the name of the site address without `https://`, for example `lyon.my-store.com`. Leave the field empty only if an application connected to your store picks the sale unit itself, because the online store does not let the visitor choose a sale unit.
5. In **Description**, enter free text, for example `Shop on République street`.
6. Check or uncheck **This sale unit sells**.
7. Click **Create**.

![Form to create a sale unit](../../../../assets/captures/en/catalog/sale-units/create.png)

Three things to know before you click **Create**:

- The **This sale unit sells** box is checked by default. An active sale unit is served right after you save it to visitors who arrive through its address. Uncheck the box until you have set its prices and stock.
- If you paste a full address (`https://lyon.my-store.com/home`), only the domain is kept. A domain already used by another sale unit is refused, and so is a code already used.
- The domain must already lead to your store. This setting is made with your hosting provider, not in the back office.

The **Code** is used by tools that need to name the sale unit, for example an application connected to your store. Choose it once and change it only in agreement with them.

## Step 3: adjust or edit a sale unit

After you create it, the sale unit's page opens. To come back to it later, click the edit button (the pencil) in the **Actions** column of the list.

![Page of a sale unit](../../../../assets/captures/en/catalog/sale-units/edit.png)

1. Edit the fields you want: **Code**, **Site address**, **Title**, **Description**.
2. To turn the sale unit on or off, use the **This sale unit sells** switch.
3. Click **Save**.

Under the title, the screen shows how many orders were placed on this sale unit. An inactive sale unit is never served to visitors.

To turn a sale unit on or off without opening its page, click the circle in the **Active** column of the list.

![List of sale units](../../../../assets/captures/en/catalog/sale-units/list.png)

## Step 4: give a sale unit its prices and stock

By default, a sale unit sells at the catalog prices and with the catalog stock. You set its own values product by product.

1. In the left menu, click **Catalog**, then **Products**.
2. Open the product.
3. Click the **Combinations** tab. A combination is a variant of the product, for example a color (see [Create the combinations of a product (sizes, colors)](/en/catalog/product-combinations/)).
4. Below the list of combinations, find the **Prices and stock per sale unit** block.
5. In **Sale unit**, choose the sale unit to set. An inactive sale unit is followed by "(inactive)".

![Prices and stock of a product by sale unit](../../../../assets/captures/en/catalog/sale-units/product-values.png)

The table has one row per combination, with its reference: this is where you enter the values of the sale unit.

- **Price**: its price before tax, for example `239`.
- **Sale price**: its promotional price before tax. It is used only if the combination is on promotion in the catalog.
- **Stock**: its own stock, for example `12`.

A field left empty keeps the catalog value, recalled in grey under the field. Prices are before tax.

6. Click **Save the values of this sale unit**.

The **Prices and stock per sale unit** block appears only if you have created at least one sale unit.

## Step 5: limit an administrator to certain sale units

When sale units exist, an administrator's page shows a **Sale units** list. Check the ones this person works on. With no box checked, the administrator has access to all of them.

A limited administrator no longer sees the orders placed outside any sale unit.

They also cannot manage administrator accounts, run an import, or change what applies to every sale unit, such as the prices and stock of the catalog. A **Superadministrator** is never limited, and the limit applies only if at least one sale unit is active. Creating and editing an account is described in [Add an administrator](/en/settings/admin-users/).

## Delete a sale unit

In the list, click the trash can in the **Actions** column. Its own prices and stock are deleted with it. Two cases refuse the deletion:

- orders were placed on this sale unit: turn it off instead;
- administrators are limited to this sale unit: remove it from their pages first, or turn it off.

## The result

The **Sale units** list shows your sale unit with its code, its address and its state. On a product's page, the **Sale units** tab shows its prices and stock. The visitor is served by the sale unit whose domain is the one of the page they visit, as long as that sale unit is active.
