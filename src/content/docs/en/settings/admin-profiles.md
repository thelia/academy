---
translatedFrom: '743cc5eab372'
title: Limit access with an administrator profile
description: Create a profile that opens only some parts of the back office, then assign it to a colleague.
sidebar:
  order: 105
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:settings/admin-profiles
  - thelia-templates/default-twig:configuration/index.html.twig:115
  - thelia-templates/default-twig:configuration/index.html.twig:165
  - thelia-templates/default-twig:configuration/profile/list.html.twig:21
  - thelia-templates/default-twig:configuration/profile/list.html.twig:33
  - thelia-templates/default-twig:configuration/profile/list.html.twig:39
  - thelia-templates/default-twig:configuration/profile/edit.html.twig:25
  - thelia-templates/default-twig:configuration/profile/edit.html.twig:65
  - thelia-templates/default-twig:configuration/profile/edit.html.twig:132
  - thelia-templates/default-twig:configuration/profile/edit.html.twig:93
  - thelia-templates/default-twig:src/Controller/Configuration/ProfileController.php:69
  - thelia-templates/default-twig:src/Controller/Configuration/ProfileController.php:79
  - thelia-templates/default-twig:src/Controller/Configuration/ProfileController.php:99
  - thelia-templates/default-twig:src/Controller/Configuration/ProfileController.php:207
  - thelia-templates/default-twig:src/Controller/Configuration/ProfileController.php:271
  - thelia-templates/default-twig:src/Controller/Configuration/ProfileController.php:316
  - thelia-templates/default-twig:src/Form/Profile/ProfileType.php:37
  - thelia-templates/default-twig:src/Form/Profile/ProfileType.php:40
  - thelia-templates/default-twig:src/Form/Profile/ProfileType.php:42
  - thelia-templates/default-twig:src/Service/Admin/AdminAccessChecker.php:62
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:256
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:184
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:281
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1978
  - thelia/thelia:core/lib/Thelia/Core/Security/User/UserPermissionsTrait.php:31
  - thelia/thelia:core/lib/Thelia/Core/Security/AccessManager.php:23
  - thelia/thelia:local/config/schema.xml:2250
  - thelia/thelia:core/lib/Thelia/Core/Security/SecurityContext.php:216
  - thelia-modules/Cheque:Controller/ConfigureController.php:35
  - thelia-templates/default-twig:src/Controller/Module/ModuleConfigureController.php:44
---

An administrator profile is a set of rights. It says what a person can see and change in the back office, the administration area of your shop. You create one per role, for example "Order manager" for someone who follows orders without touching the catalog.

An administrator with no profile has every right (a super administrator). Once a profile is assigned, the person has only the rights of that profile.

**Before you start:** your account must have access to profiles. If the **Administration profiles** card does not appear in **Configuration**, your account does not have this right. This tutorial creates the profile "Order manager".

## Step 1: open the list of profiles

1. In the menu, click **Configuration**.
2. In the **Team and access** group, click **Administration profiles**.

![List of profiles](../../../../assets/captures/en/settings/admin-profiles/list.png)

The **Profiles management** table shows each profile's **ID**, its **Code** (its identifier) and its **Title**. The title is shown in the shop's default language. While no profile exists, the table says **No profile defined yet.**

## Step 2: create the profile

1. Click **Add a new profile**.
2. Fill in the **Create a new profile** window.

![Window to create a profile](../../../../assets/captures/en/settings/admin-profiles/create-form.png)

Example:

- **Profile code**: `order-manager`. This is the profile's identifier. It cannot be changed after creation.
- **Title**: `Order manager`. This is the name you will see in lists.
- **Summary**, **Description** and **Conclusion**: optional. You can note what the profile is for, for example `Follows orders and ships them.`

The **Profile code** and the **Title** are required.

3. Click **Create this profile**.

You return to the list. A new profile has no rights: you tick them in the next step.

## Step 3: tick the rights on resources

A resource is a part of the back office, for example orders or products.

1. On the profile's row, click the pencil **Edit this profile**.
2. Click the **Resources** tab.

![Tabs of a profile's page](../../../../assets/captures/en/settings/admin-profiles/general.png)

The **General** tab holds the profile's title and texts. The **Resources** tab is a table: one row per part of the back office, four columns of rights.

![Table of rights on resources](../../../../assets/captures/en/settings/admin-profiles/resources.png)

This screenshot shows only four rows of the full list, which is long. The column names are:

- **VIEW**: see. Without this right, the part does not appear in the person's menu.
- **CREATE**: add an item.
- **UPDATE**: change an existing item.
- **DELETE**: remove an item.

Rows have technical names. These are the ones you need for this example:

- `admin.customer`: customers (the **Customers** menu entry).
- `admin.order`: orders (the **Orders** menu entry).
- `admin.product` and `admin.category`: products and categories (the **Catalog** menu entry).

For the Order manager:

3. On the `admin.customer` row, tick **VIEW**.
4. On the `admin.order` row, tick **VIEW** and **UPDATE**.
5. Click **Save resource access**.

The arrow button at the right of a row flips the boxes of that row (**Toggle line**). The one in the header flips the whole grid (**Toggle all rights**).

Each tab has its own save button. Clicking **Save** in **General** does not save the rights ticked in **Resources**.

## Step 4: tick the rights on modules

A module adds a feature to the shop, such as a payment or delivery method.

1. Click the **Modules** tab.
2. Tick the rights you want on the row of the module concerned.
3. Click **Save module access**.

![Table of rights on modules](../../../../assets/captures/en/settings/admin-profiles/modules.png)

The list contains only enabled modules. The columns are the same as in step 3.

These rights serve to open and to save a module's settings page. To display the settings page of the `Cheque` module (payment by check), **VIEW** on its row is enough. To save its settings, you need **UPDATE** on its row here, and also **UPDATE** on the `admin.module` resource in the **Resources** tab.

## Step 5: assign the profile to a colleague

A profile has no effect until an account uses it.

1. In **Configuration**, **Team and access** group, click **Administrators**.
2. Create the account or edit it, then choose your profile in the **Profile** field.

The full procedure is in [Add an administrator](/en/settings/admin-users/).

## What the person sees

- The left menu offers only the parts where they have the **VIEW** right. With the example, they see **Customers** and **Orders**, not **Catalog**.
- The **Configuration** page shows only the cards they have a right to.
- If they open a page or try an action without the matching right, Thelia displays **Sorry, you're not allowed to perform this action.** The attempt is recorded in the log: see [View the administration log](/en/settings/admin-logs/).

## Delete a profile

In the list, click the trash can **Delete this profile**, then confirm. Thelia does not delete a profile that is still assigned to an administrator: change the profile of those accounts first.

## The result

The profile "Order manager" appears in the list. In its **Resources** tab, the ticked boxes are the ones you chose, and an account with this profile has only those rights.
