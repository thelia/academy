---
translatedFrom: '589fa0a9c6d1'
title: Add an administrator
description: Give a colleague their own access to the back office, with an account in their name.
sidebar:
  order: 100
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/admin-users
  - thelia-templates/default-twig:configuration/index.html.twig:114
  - thelia-templates/default-twig:configuration/administrator/list.html.twig:32
  - thelia-templates/default-twig:configuration/administrator/list.html.twig:34
  - thelia-templates/default-twig:configuration/administrator/list.html.twig:47
  - thelia-templates/default-twig:src/Form/Administrator/AdministratorType.php:43
  - thelia-templates/default-twig:src/Form/Administrator/AdministratorType.php:61
  - thelia-templates/default-twig:src/Form/Administrator/AdministratorType.php:68
  - thelia-templates/default-twig:src/Controller/Configuration/AdministratorController.php:75
  - thelia-templates/default-twig:src/Controller/Configuration/AdministratorController.php:99
  - thelia-templates/default-twig:src/Controller/Configuration/AdministratorController.php:117
  - thelia-templates/default-twig:src/Controller/Configuration/AdministratorController.php:411
  - thelia-templates/default-twig:src/Controller/Configuration/AdministratorController.php:545
  - thelia-templates/default-twig:src/Service/Admin/AdminFormAction.php:103
  - thelia/thelia:core/lib/Thelia/Core/Security/User/UserPermissionsTrait.php:31
  - thelia/thelia:core/lib/Thelia/Core/Security/UserProvider/AdminUserProvider.php:38
  - thelia/thelia:local/config/schema.xml:1393
  - thelia/thelia:local/config/schema.xml:1396
  - thelia/thelia:core/lib/Thelia/Domain/Admin/TwoFactor/AdminTwoFactorManager.php:54
  - thelia/thelia:core/lib/Thelia/Domain/Admin/TwoFactor/AdminTwoFactorManager.php:64
  - thelia/thelia:core/lib/Thelia/Core/Security/EventListener/AdminTwoFactorEnrolmentListener.php:83
---

Give everyone who works in the store their own administrator account. You will know who did what, and you will be able to remove one person's access without changing everyone else's password. This tutorial creates the account of Camille Martin, a colleague.

**Before you start:** you have an administrator account allowed to manage administrators. Have the person's e-mail address at hand.

## Step 1: open the list of administrators

1. In the menu, click **Configuration**.
2. In the **Team and access** group, click **Administrators**.

![List of administrators](../../../../assets/captures/en/settings/admin-users/list.png)

For each account, the table shows the username in the **Login** column, then **Name**, **Email**, **Profile** and **Two-step verification**. This last column says whether the person has turned on two-factor authentication.

## Step 2: fill in the form

1. Click **Add a new administrator**.
2. Fill in the **Create a new administrator** form.

![Administrator creation form](../../../../assets/captures/en/settings/admin-users/create-form.png)

Example:

- **Login**: `camille`. This is the username she will enter to log in (her e-mail works too).
- **Email**: `camille@ma-boutique.fr`.
- **First name**: `Camille`.
- **Last name**: `Martin`.
- **Password**: a starting password. Thelia only requires 4 characters at first, but choose more. The `minimum_admin_password_length` setting raises this minimum (see [Edit a configuration parameter](/en/settings/system-variables/)).
- **Profile**: see step 3.

The fields marked with a star are required, and **Profile** is optional. The **Login** and the **Email** must not already belong to another administrator. Otherwise, Thelia refuses the creation.

## Step 3: choose the profile

The **Profile** decides which parts of the back office the person can access.

- Left on **Superadministrator**, the account has all rights.
- Another profile from the list limits the account to that profile's rights.

Only a superadministrator can give the **Superadministrator** profile.

In the demo, no profile exists yet, so the list only offers **Superadministrator**. In your store, do not leave this choice to someone who does not need every right. First create a suitable profile, for example one limited to orders (see [Limit access with an administrator profile](/en/settings/admin-profiles/)).

## Step 4: save and tell the person

1. Click **Create this administrator**.
2. Give Camille her username and starting password through a safe channel, not in a message open to everyone.

She logs in as described in [Discover the back office](/en/getting-started/back-office-tour/).

If your store requires two-step verification, Camille lands on the setup screen from her first visit to the back office, and comes back to it until she has turned it on. Guide her with [Turn on two-step verification for your account](/en/getting-started/two-factor/).

## The result

Camille appears in the table, with her profile. The **Two-step verification** column shows **Turned off**, then **Turned on** once she has set up two-factor authentication. To delete or edit an account later, use the buttons on its row in the **Actions** column.

The **More actions** menu of the row (the three dots) also offers **Portfolio**. It makes a person a sales representative, who only sees their own customers, with the orders and quotes of these customers. Leave it alone for an ordinary account.
