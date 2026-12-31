---
translatedFrom: '8cd54fefffaa'
title: Create your suppliers and link them to your products
description: Note who you buy from, with contact details, lead time and closures, then record for each combination of a product its reference and purchase price at that supplier.
sidebar:
  order: 100
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:purchasing/create-suppliers
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:312
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:320
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:324
  - thelia-templates/default-twig:purchasing/supplier/list.html.twig:21
  - thelia-templates/default-twig:purchasing/supplier/list.html.twig:100
  - thelia-templates/default-twig:purchasing/supplier/view.html.twig:40
  - thelia-templates/default-twig:purchasing/supplier/view.html.twig:47
  - thelia-templates/default-twig:purchasing/supplier/view.html.twig:52
  - thelia-templates/default-twig:purchasing/supplier/view.html.twig:57
  - thelia-templates/default-twig:purchasing/supplier/view.html.twig:72
  - thelia-templates/default-twig:purchasing/supplier/view.html.twig:115
  - thelia-templates/default-twig:purchasing/supplier/view.html.twig:137
  - thelia-templates/default-twig:purchasing/supplier/view.html.twig:171
  - thelia-templates/default-twig:purchasing/supplier/view.html.twig:208
  - thelia-templates/default-twig:catalog/product/_suppliers_tab.html.twig:10
  - thelia-templates/default-twig:catalog/product/_suppliers_tab.html.twig:16
  - thelia-templates/default-twig:catalog/product/_suppliers_tab.html.twig:31
  - thelia-templates/default-twig:catalog/product/_suppliers_tab.html.twig:82
  - thelia-templates/default-twig:catalog/product/_suppliers_tab.html.twig:88
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Supplier/LeadTime.php:29
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Supplier/SupplierCalendar.php:20
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Supplier/SupplierService.php:105
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Supplier/OrderingSupplierResolver.php:23
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Supplier/SupplierLinkService.php:35
  - thelia/thelia:core/lib/Thelia/Core/Security/Resource/AdminResources.php:132
  - thelia/thelia:core/lib/Thelia/Api/Resource/Supplier.php:46
---

A supplier is the company you buy your products from. You enter it once. Then, for each combination of a product, you say who it is bought from, at what price and in how many days.

A combination is a variant of the product, for example a color. On this page, you create Maison Dupont, the workshop that makes the Nigel sofa, and you link the six colors of the sofa to it.

**Before you start:** the products exist (see [Create a product](/en/catalog/create-product/)). If the **Purchasing** menu is missing, your profile does not have permission to manage suppliers. See [Create an administrator profile](/en/settings/admin-profiles/).

## Step 1: open the list of suppliers

1. In the left menu, click **Purchasing**.
2. Click **Suppliers**.

![Purchasing menu with Suppliers, Supplier orders and To order](../../../../assets/captures/en/purchasing/create-suppliers/menu.png)

As long as you have no supplier, the **Purchasing** menu only offers **Suppliers**. **Supplier orders** and **To order** appear as soon as you create one.

## Step 2: create the supplier

1. Click **Add a supplier**.
2. In **Name**, type the name, for example Maison Dupont. It is the only required field.
3. In **Currency of its prices**, keep the currency of the shop, or choose the one this supplier invoices you in.
4. Click **Create**.

![Create a new supplier window, with the name filled in](../../../../assets/captures/en/purchasing/create-suppliers/create.png)

The supplier sheet opens. You can stop there, because a name is enough.

## Step 3: fill in its sheet

The **Contact details** and **Purchasing terms** blocks are folded while they are empty. Click their title to open them.

1. In **Contact details**, type the **Order e-mail**, the address purchase orders are sent to. Add the phone and the address if you wish.
2. In **Purchasing terms**, type the **Lead time (days)**, for example 10. These are the days between sending an order and its delivery.
3. Fill in, if needed, the **Minimum order excl. tax**, the **Free shipping from excl. tax** and the **Payment terms**, for example 30 days end of month. The free shipping amount is the order total from which the supplier no longer charges shipping.
4. In **Note**, write whatever you want to keep in mind. This note is never sent to the supplier.
5. Click **Save**.

![Supplier sheet: contact details, purchasing terms and note](../../../../assets/captures/en/purchasing/create-suppliers/details.png)

If you change **Currency of its prices** after typing prices, the amounts are not converted. A price of 100 stays 100, but in the other currency.

The **Orders created at a sale** field is used by the "Sell and order from the supplier" option, explained in [Know what to order](/en/purchasing/know-what-to-order/).

On the right of the sheet, the **Contacts** block keeps the people you write to. Type the name, role, e-mail and phone, then click **Add**.

## Step 4: note its closures

A supplier closes for holidays or inventory. During a closure, its lead time does not run. With a lead time of 10 days and a closure from 1 to 21 August, an order sent on 31 July is expected on 31 August.

1. In the **Closures** block, choose the **First day** and the **Last day**.
2. Add a **Label** if you wish, for example Summer holidays.
3. Click **Add the closure**.

![Closures block of the supplier sheet](../../../../assets/captures/en/purchasing/create-suppliers/closures.png)

The next closure is shown at the top of the sheet and on the screens where you order. Two overlapping closures do not count the same days twice, and a past closure carries the **Over** tag.

## Step 5: link the supplier to the combinations

1. Open the product, for example Nigel, then click the **Suppliers** tab.
2. Under the first color, in the **Link a supplier** list, choose Maison Dupont.
3. Type the **Reference at the supplier** (its code for the product), for example DUP-NIG-01.
4. Type the **Purchase price excl. tax**, for example 380.
5. If the supplier sells by lots, type the **Pack** (by 2, by 6) and the **Minimum** number of pieces per order.
6. Click the **Link** button of the row.
7. On the new row, click the **Copy this line onto every combination of the product** button.

![Suppliers tab of a product, with the Maison Dupont line copied onto each color](../../../../assets/captures/en/purchasing/create-suppliers/product-tab.png)

The six colors now carry the same line. Correct the ones that differ, then click the save button of the row.

The **Own lead time (days)** of a row overrides the supplier's lead time. With neither, the tab shows **Unknown lead time**. The **To order** screen then counts the default lead time of the shop, 7 days at the start, and marks it **(estimated)**.

Tick **Do not reorder** to stop ordering this combination from this supplier. The shop then offers the next supplier, or none.

To create a supplier without leaving the product, click **New supplier** at the top of the tab.

## Several suppliers for a combination

A combination can have several suppliers. The first one linked is the **Main** one, and it is the one the shop offers to order from. To change it, click **Make main** on the row of another supplier. If you remove the main supplier, the next one becomes main.

## Update a price list by file

When a supplier changes their prices, you can correct them in one go.

1. In **Tools**, **Export**, on the **Supplier references and prices** row, click **Export**, then run the export.
2. Change the prices in the file.
3. Under the title of the export, click **Import this file back:** and send the file.

You need the right to see purchase prices to export this file. The link only appears if you also have the right to import.

## Deactivate a supplier

A supplier that already has orders cannot be deleted, because its orders keep their supplier.

1. Open its sheet.
2. Click **Deactivate**.

A deactivated supplier keeps its links, but is offered nowhere. Its combinations are ordered from the next linked supplier. **Activate** puts it back in service.

## The result

Your suppliers are in **Purchasing**, **Suppliers**, and each combination knows who it is bought from, under which reference, at what price and in how many days. This information stays in the administration and your customers do not see it.
