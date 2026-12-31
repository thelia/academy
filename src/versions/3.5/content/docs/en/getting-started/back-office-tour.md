---
translatedFrom: 'a988669df063'
title: Discover the back office
description: Log in to the store administration and read the dashboard.
sidebar:
  order: 1
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:getting-started/back-office-tour
  - thelia-templates/default-twig:login.html.twig
  - thelia-templates/default-twig:_top_nav.html.twig
  - thelia-templates/default-twig:components/Dashboard/Dashboard.html.twig
  - thelia-templates/default-twig:src/Service/Dashboard/DashboardStatsProvider.php:53
  - thelia-templates/default-twig:src/Service/Dashboard/DashboardStatsProvider.php:91
  - thelia-templates/default-twig:src/Service/Dashboard/DashboardStatsProvider.php:69
  - thelia-templates/default-twig:src/Repository/ProductRepository.php:148
  - thelia-templates/default-twig:src/DTO/Dashboard/DateRange.php:64
  - thelia-templates/default-twig:src/Service/Search/SearchResultsPresenter.php:38
  - thelia-modules/HookAdminHome:Hook/AdminHook.php:48
  - thelia-templates/default-twig:src/Service/Dashboard/DashboardStatsProvider.php:148
  - thelia-templates/default-twig:src/Service/Dashboard/DashboardStatsProvider.php:176
  - thelia-templates/default-twig:src/Repository/ProductRepository.php:155
  - thelia-templates/default-twig:components/Dashboard/Dashboard.html.twig:176
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Stock/StockSettings.php:39
  - thelia-templates/default-twig:src/Service/Order/UnpaidFollowupThreshold.php:35
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php
  - thelia-templates/default-twig:_side_nav.html.twig
---

The back office is your store's administration area. This is where you manage products, orders and customers. This tutorial shows you how to get in and how to read the first page.

**Before you start:** you need your store's address and the username and password of an administrator account.

## Step 1: log in

1. In your browser, type your store's address followed by `/admin`, for example `https://www.my-store.com/admin`.
2. In **Username or e-mail address**, enter your username.
3. In **Password**, enter your password.
4. Click **Login**.

![Back office login screen](../../../../assets/captures/en/getting-started/back-office-tour/login.png)

If you have lost your password, click **Forgot your password?** under the field.

## Step 2: read the dashboard

Once logged in, you land on the dashboard. It summarizes the store's activity.

![Back office dashboard](../../../../assets/captures/en/getting-started/back-office-tour/dashboard.png)

From top to bottom:

- **The counters**: number of customers, categories, products (online and offline) and orders. They come from the HookAdminHome module, which is not shipped with a standard installation, so they may be missing on yours.
- **The period**: the **Today**, **7 days**, **30 days**, **90 days**, **This month** and **This year** buttons change the period of the figures below.
- **The alerts**: for example unpaid orders to chase, or orders awaiting shipment. An unpaid order shows up after 48 hours, or from the first step of the [follow-up](/en/orders/cancel-order/) if you have set one up. Payment methods left out of the follow-up keep the 48 hours. Click an alert to open the list of the orders concerned. An alert only shows up when there is something to handle.
- **The indicators**: revenue, orders, average order and new customers, plus the **Monthly recurring revenue** if your store offers subscriptions and your profile can see them. The percentage compares the selected period with the previous period of the same length.
- **The charts**: daily revenue trend and the split of orders by status.

Further down, scroll to see **Recent orders**, **Top selling products** and **Low stock**. This last block lists the lowest stocks among those that have reached their alert threshold, one line per product variant. The threshold is 5 units and the list has 5 lines until you change them.

Depending on your rights, two more blocks show above the low stock. **Searches of the last 7 days** shows what your customers searched for on the store. **Purchasing** appears once you have recorded a supplier.

## Step 3: find your way in the menu

The menu on the left opens each part of the store. An arrow on the right of an entry means it has a submenu. In order, you find:

- **Home**, the dashboard;
- **Orders**, **Customers** and **Catalog**;
- **Purchasing**, for your suppliers;
- **Prices and promotions**, including promo codes;
- **Content and SEO**, for the texts of the site;
- **Statistics**;
- under the **Administration** heading, **Tools** (imports and exports), **Modules** and **Configuration**.

A missing entry is a right your profile does not have. Installed modules can add entries of their own.

The top bar holds the tools available on every page:

![Back office top bar](../../../../assets/captures/en/getting-started/back-office-tour/top-bar.png)

- the **Search...** field, to find a product, a category, a brand, a content, a customer or an order (see [Search the back office](/en/getting-started/search-back-office/));
- the installed Thelia version, to give when you ask for help;
- the **interface language**: click the flag to switch the back office to another language;
- the eye **View site** opens your store in a new tab;
- the shield: **Account security**;
- your username: **Edit profile**;
- the red icon: **Logout**.

## The result

You know how to get into the back office and read the store's activity at a glance. Remember to log out on a shared computer. To prepare a new store, follow [Open your shop](/en/getting-started/open-your-shop/).
