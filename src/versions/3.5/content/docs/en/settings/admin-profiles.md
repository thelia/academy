---
translatedFrom: '408dc8011cec'
title: Limit access with an administrator profile
description: Create a profile that opens only some parts of the back office, then assign it to a colleague.
sidebar:
  order: 105
thelia: '3.5.0'
verified: 2026-12-30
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
  - thelia/thelia:UPGRADE-3.5.md:1
  - thelia-templates/default-twig:src/Controller/Module/ModuleController.php:208
---

An administrator profile is a set of rights that says what a person can see and change in the back office, the administration area of your shop. You create one per role, for example "Order manager" for someone who follows orders without touching the catalog.

An administrator with no profile is a super administrator, who has every right. Once you assign them a profile, they have only the rights of that profile.

**Before you start:** your account must have access to profiles. If the **Administration profiles** card does not appear in **Configuration**, your account does not have this right. This tutorial creates the profile "Order manager".

## Step 1: open the list of profiles

1. In the menu, click **Configuration**.
2. In the **Team and access** group, click **Administration profiles**.

![List of profiles](../../../../assets/captures/en/settings/admin-profiles/list.png)

The **Profiles management** table shows each profile's **ID**, its **Code**, which is its identifier, and its **Title**. The title is shown in your back office language, or in the shop's default language if it is not translated. While no profile exists, the table says **No profile defined yet.**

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

You return to the list. A new profile has no rights, so you will tick them in the next step.

## Step 3: tick the rights on resources

A resource is a part of the back office, for example orders or products.

1. On the profile's row, click the pencil **Edit this profile**.
2. Click the **Resources** tab.

![Tabs of a profile's page](../../../../assets/captures/en/settings/admin-profiles/general.png)

The **General** tab holds the profile's title and texts. The **Resources** tab is a table, with one row per part of the back office and one column for each of the four rights.

![Table of rights on resources](../../../../assets/captures/en/settings/admin-profiles/resources.png)

The full list is long, and the screenshot shows only four rows of it. The column names are:

- **View**: look. Without this right, the part does not appear in the person's menu.
- **Create**: add an item.
- **Update**: change an existing item.
- **Delete**: remove an item.

Rows have technical names. These are the ones you need for this example:

- `admin.customer`: customers (the **Customers** menu entry).
- `admin.order`: orders (the **Orders** menu entry).
- `admin.product` and `admin.category`: products and categories (the **Catalog** menu entry).

For the Order manager:

3. On the `admin.customer` row, tick **View**.
4. On the `admin.order` row, tick **View** and **Update**.
5. Click **Save resource access**.

With **Update** on `admin.order`, the person changes an order's status, references and addresses, but not its amounts. For them to also change its items, discount or shipping cost, tick **Update** on `admin.order.edit`.

The arrow button at the right of a row flips the boxes of that row (**Toggle line**). The one in the header flips the whole grid (**Toggle all rights**).

Each tab has its own save button, so clicking **Save** in **General** does not save the rights ticked in **Resources**.

## Step 4: tick the rights on modules

A module adds a feature to the shop, such as a payment or delivery method.

1. Click the **Modules** tab.
2. Tick the rights you want on the row of the module concerned.
3. Click **Save module access**.

![Table of rights on modules](../../../../assets/captures/en/settings/admin-profiles/modules.png)

The list contains every installed module, even the disabled ones. The columns are the same as in step 3.

These rights are first used to open and save a module's settings page. To display the page of the check payment module, **View** on the `Cheque` row is enough. To save its settings, the person needs **Update** on that row, and also **Update** on the `admin.module` resource in the **Resources** tab.

The same goes for the list of modules. To enable, disable or delete a module, the right on `admin.module` is not enough, because the person also needs the right on the row of that module.

## Step 5: assign the profile to a colleague

A profile has no effect until an account uses it.

1. In **Configuration**, **Team and access** group, click **Administrators**.
2. Create the account or edit it, then choose your profile in the **Profile** field.

The full procedure is in [Add an administrator](/en/settings/admin-users/).

## Check your profiles after the update to 3.5

Version 3.5 adds rights. No profile receives the following ones, so only a super administrator can use them until you tick them:

- `admin.company`: business customers;
- `admin.quote`: quotes;
- `admin.customer.credit`: trade terms and customer credit accounts;
- `admin.order.payment-refund`: refunds;
- `admin.customer.impersonation` and `admin.customer.impersonation.log`: acting on behalf of a customer, and the log of those actions;
- `admin.newsletter`: the newsletter;
- `admin.configuration.state`: states and provinces.

Three other rights copy the ones the profile already has on products:

- `admin.supplier`: suppliers;
- `admin.supplier-order`: supplier orders;
- `admin.purchase-price`: purchase prices and margins.

A profile that manages the catalog therefore sees the purchase prices after the update. Untick `admin.purchase-price` on the profiles that must not see them.

Last, `admin.search.log` opens the reports on what customers search for. The profiles that could view the products receive it, read-only.

## What the person sees

- The left menu offers only the parts where they have the **View** right. With the example, they see **Customers** and **Orders**, not **Catalog**.
- The **Configuration** page shows only the cards they have a right to.
- If they open a page or try an action without the matching right, Thelia displays **Sorry, you're not allowed to perform this action.** The attempt is recorded in the log. See [View the administration log](/en/settings/admin-logs/).

## Delete a profile

In the list, click the trash can **Delete this profile**, then confirm. Thelia does not delete a profile that is still assigned to an administrator, so change the profile of those accounts first.

## The result

The profile "Order manager" appears in the list. In its **Resources** tab, the ticked boxes are the ones you chose, and an account with this profile has only those rights.
