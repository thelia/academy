---
translatedFrom: 'dd8aa63b7759'
title: View the administration log
description: Find out who created or changed what in the back office, and when.
sidebar:
  order: 160
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:settings/admin-logs
  - thelia-templates/default-twig:configuration/index.html.twig:116
  - thelia-templates/default-twig:configuration/admin-logs/list.html.twig:22
  - thelia-templates/default-twig:configuration/admin-logs/list.html.twig:38
  - thelia-templates/default-twig:configuration/admin-logs/list.html.twig:55
  - thelia-templates/default-twig:configuration/admin-logs/list.html.twig:72
  - thelia-templates/default-twig:configuration/admin-logs/list.html.twig:97
  - thelia-templates/default-twig:configuration/admin-logs/_entries.html.twig:6
  - thelia-templates/default-twig:configuration/admin-logs/_entries.html.twig:21
  - thelia-templates/default-twig:configuration/admin-logs/_entries.html.twig:29
  - thelia-templates/default-twig:src/Controller/Configuration/AdminLogsController.php:60
  - thelia-templates/default-twig:src/Controller/Configuration/AdminLogsController.php:137
  - thelia-templates/default-twig:src/Service/Admin/AdminAccessChecker.php:73
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:764
  - thelia/thelia:core/lib/Thelia/Controller/Admin/SessionController.php:471
  - thelia-templates/default-twig:src/Service/Admin/AdminFormAction.php:221
  - thelia/thelia:core/lib/Thelia/Model/AdminLogQuery.php:33
  - thelia/thelia:core/lib/Thelia/Model/AdminLogQuery.php:37
---

The administration log keeps a record of the actions taken in the back office, the administration area of your shop: who, when, on what. Use it to find who made a change, for example a product page edited by mistake.

**Before you start:** your account must have access to the log. If the **Administration logs** card does not appear in **Configuration**, it does not have this right: see [Limit access with an administrator profile](/en/settings/admin-profiles/).

## Step 1: open the log

1. In the menu, click **Configuration**.
2. In the **Team and access** group, click **Administration logs**. A log is one line of the journal.

The page opens on a filter form. No line is shown until you click **Show logs**.

## Step 2: choose what you are looking for

![Log filters](../../../../assets/captures/en/settings/admin-logs/filters.png)

1. In **From** and **To**, choose the first and last date. When the page opens, **From** is set to 7 days ago and **To** to today. The day of the **To** date is included.
2. Under **Administrators**, leave ticked the people whose actions you want to see. Untick the others.
3. Under **Resources**, choose the parts of the back office concerned. A name like `admin.product` stands for products, `admin.order` for orders, `admin.configuration.tag` for tags.
4. Under **Modules**, choose the modules concerned.

Everything is ticked at the start: the screen has no button to untick all. For a precise search, shorten the date range or untick administrators, then read the **Resource** column of the result.

## Step 3: show the entries

Click **Show logs**.

![Log entries](../../../../assets/captures/en/settings/admin-logs/results.png)

The **Log entries** block shows the number of lines found at the top right, then a table:

- **Date**: the day and time of the action.
- **Admin**: the identifier of the person who did it.
- **Resource**: the part of the back office, the action, then the item number when there is one, separated by `:`. Example: `admin.product:UPDATE:32` means "product number 32 changed". `CREATE` means created, `UPDATE` means changed.
- **Message**: a sentence describing the action, for example `Product BANC-PIN-01 (ID 31) created`. Messages are in English, even if the back office is in French.

If nothing matches, the table says **No log entries match the current filter.** Widen the dates.

## What the log contains

- Creations and changes made from the back office, for example on products, profiles or settings. Not every action leaves a line: a price changed in a product's **Combinations** tab does not appear.
- Refused access: when a person tries an action their profile does not allow, the message starts with `User is not granted for resources`.
- Logins are recorded too, but the table does not show them with the default filters.

## The result

The table lists the actions of the chosen period, from oldest to newest. You can read the author, the time and the item affected.
