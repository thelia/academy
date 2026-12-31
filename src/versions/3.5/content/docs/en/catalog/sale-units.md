---
translatedFrom: '44094b80400e'
title: Manage several sale units
description: Declare a sale unit (a site on its own domain, a shop) and give it its own prices and stock.
sidebar:
  order: 250
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/sale-units
  - thelia-templates/default-twig:configuration/index.html.twig:27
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
  - thelia-templates/default-twig:catalog/product/_other_prices.html.twig:4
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
  - thelia/thelia:CHANGELOG.md:174
  - thelia/thelia:docs/sale-unit.md:146
  - thelia/thelia:core/lib/Thelia/Domain/Promotion/Coupon/Service/CouponSaleUnitScope.php:33
  - thelia-templates/flexy:components/Organisms/SaleUnitSwitchNotice/Base.html.twig
---

A sale unit is an online store or a physical shop that sells the same product catalog with its own prices, its own stock and its own orders. For example, your website `www.my-store.com` and your shop in Lyon, which sells the same products at slightly higher prices, with its own stock.

**Before you start:** your products already exist (see [Create a product](/en/catalog/create-product/)). If you sell on a single site, you have nothing to set up here, because with no sale unit your store works as a single store.

## Step 1: open the list of sale units

1. In the left menu, click **Configuration**.
2. In the **Your store** group, click **Sale units**.

![Configuration page, Your store section](../../../../assets/captures/en/catalog/sale-units/menu.png)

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
3. Click the **Prices & stock** tab. A combination is a variant of the product, for example a color (see [Create the combinations of a product (sizes, colors)](/en/catalog/product-combinations/)).
4. Below the list, in the **Other prices** block, click the **Sale units** tab.
5. In **Sale unit**, choose the sale unit to set. An inactive sale unit is followed by "(inactive)".

![Prices and stock of a product by sale unit](../../../../assets/captures/en/catalog/sale-units/product-values.png)

For each combination, the **Catalog** row shows the catalog values. The row below carries the name of the sale unit, and this is where you enter its values.

- **Price excl. taxes**: its price before tax, for example `239`.
- **Sale price excl. taxes**: its promotional price before tax. It is used only if the combination is on promotion in the catalog (the **On promotion in the catalog** note).
- **Stock**: its own stock, for example `12`.
- **Low stock threshold**: when the stock of this sale unit falls to this number or below, the low stock alert is triggered, for example `3`.

A field left empty keeps the catalog value, shown in gray in the field. Prices are before tax.

6. Click **Save the values of this sale unit**. The **Cancel the changes** button appears as soon as you change a field. It puts the fields back as they were when you opened the page.

The **Sale units** tab of the **Other prices** block appears only if you have created at least one sale unit.

## Step 5: limit an administrator to certain sale units

When sale units exist, an administrator's page shows a **Sale units** list. Check the ones this person works on. With no box checked, the administrator has access to all of them.

A limited administrator no longer sees the orders placed outside any sale unit. They also cannot manage administrator accounts, run an import, or change what applies to every sale unit, such as the prices and stock of the catalog.

A **Superadministrator** is never limited, and the limit applies only if at least one sale unit is active. Creating and editing an account is described in [Add an administrator](/en/settings/admin-users/).

## Delete a sale unit

In the list, click the trash can in the **Actions** column. Its own prices and stock are deleted with it. Three cases prevent the deletion:

- orders were placed on this sale unit: turn it off instead;
- administrators are limited to this sale unit: remove it from their pages first, or turn it off;
- promotions are reserved for it: delete them or move them elsewhere first.

## Coupons and automatic promotions per sale unit

A promotion (a promo code or an automatic promotion) is either national or reserved for one sale unit. The ones you already created are national.

- **A national code** is valid on every sale unit.
- **A code reserved for a sale unit** is valid on that sale unit only. On another one, the shop refuses it like a code that does not exist.
- **The same code can exist for several sale units**, each with its own dates, conditions, discount and usage count. A sale unit with no promotion for that code keeps the national code, if there is one.
- **An automatic promotion** reserved for a sale unit applies on it only, whereas a national automatic promotion applies everywhere.

A visitor who changes sale unit keeps their cart, and the shop reads the codes they typed again on the new sale unit. A code that names no promotion there leaves the cart, and the discount is recalculated.

With the Flexy theme, a message then tells the visitor what changed in their cart.

The back office cannot yet set the sale unit of a promotion. The promo code form creates national promotions, and attaching one to a sale unit currently takes custom development.

## The result

The **Sale units** list shows your sale unit with its code, its address and its state. On a product's page, the **Sale units** tab shows its prices and stock. The visitor is served by the sale unit whose domain is the one of the page they visit, as long as that sale unit is active.
