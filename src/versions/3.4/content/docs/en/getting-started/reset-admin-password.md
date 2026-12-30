---
translatedFrom: 'd4a16ab45f43'
title: Regain access after forgetting your password
description: Receive an email with a link to choose a new back-office password.
sidebar:
  order: 74
thelia: '3.4'
verified: 2026-12-22
sources:
  - capture:getting-started/reset-admin-password
  - thelia-templates/default-twig:login.html.twig:70
  - thelia-templates/default-twig:src/Controller/PasswordResetController.php:63
  - thelia-templates/default-twig:src/Controller/PasswordResetController.php:103
  - thelia-templates/default-twig:src/Controller/PasswordResetController.php:161
  - thelia-templates/default-twig:src/Controller/PasswordResetController.php:176
  - thelia-templates/default-twig:src/Controller/PasswordResetController.php:200
  - thelia-templates/default-twig:src/Controller/PasswordResetController.php:242
  - thelia-templates/default-twig:auth/lost-password.html.twig
  - thelia-templates/default-twig:auth/create-password.html.twig
  - thelia-templates/default-twig:auth/create-password-success.html.twig
  - thelia-templates/default-twig:src/Form/Auth/CreatePasswordType.php:57
  - thelia-templates/default-twig:src/Security/AuthThrottle.php:19
  - thelia/thelia:setup/insert.sql:63
  - thelia/thelia:setup/insert.sql:65
  - thelia-templates/default-twig:src/Form/Administrator/AdministratorType.php:63
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php
  - thelia/thelia:core/lib/Thelia/Action/Administrator.php:75
  - thelia-templates/default-twig:src/Controller/Configuration/AdministratorController.php:169
  - thelia-templates/default-twig:src/Controller/Configuration/AdministratorController.php:552
  - thelia/thelia:core/lib/Thelia/Action/Administrator.php:148
  - thelia/thelia:core/lib/Thelia/Action/Administrator.php:157
  - thelia/thelia:core/lib/Thelia/Model/ConfigQuery.php:575
  - thelia/thelia:core/lib/Thelia/Config/Resources/packages/framework.php:301
  - thelia/thelia:setup/insert.sql:74
  - thelia/thelia:setup/insert.sql:75
  - thelia-templates/default-twig:configuration/index.html.twig:74
  - thelia-templates/email:admin_password.html.twig:24
  - thelia-templates/email:admin_password.html.twig:23
---

Do you no longer remember the password that opens the back office? Thelia sends a link to the email address of your account, and that link lets you choose a new password.

**Before you start:** you need the username or email address of your administrator account, and access to the inbox of that address.

## Step 1: request the link

1. Open the back office login page: your store address followed by `/admin`, for example `https://www.my-store.com/admin`.
2. Under the **Password** field, click **Forgot your password?**.

![Forgot your password? link on the login page](../../../../assets/captures/en/getting-started/reset-admin-password/login.png)

If the **Forgot your password?** link is not there, recovery is turned off on your store. See "If the link is missing or the email does not arrive" below.

3. In **Username or e-mail address**, enter your username or the email address of your account, for example `marie.durand@my-store.com`.
4. Click **Send recovery email**.

![Lost password form](../../../../assets/captures/en/getting-started/reset-admin-password/request.png)

The message **If an administrator matches this username or e-mail address, a link to reset the password has been sent to their e-mail address.** appears.

![Confirmation that the link was sent](../../../../assets/captures/en/getting-started/reset-admin-password/sent.png)

This message always appears, whether the account exists or not, because Thelia does not tell a stranger which accounts exist. The link goes to the email address saved in your account, even if you entered your username.

So you receive nothing, with no error message, in three cases:

- the username or address you entered matches no account: check the spelling;
- the account has no email address, or the wrong one: ask another administrator (see below);
- the same account has already had 5 requests within the hour: wait before trying again.

If **Too many attempts, please try again later.** appears, too many attempts come from the same internet connection. The limit is 10 attempts in 10 minutes by default. Wait before trying again.

## Step 2: open the email

1. Open the inbox of your account's email address. The email is sent in the name of your store, from the store's email address.
2. If you do not see it, check your spam folder.
3. In the message, click the link to create a new password. The message also repeats the address in full, so you can copy it into the browser's address bar if the click does not work.

If you did not make the request, ignore the message. Your current password stays in place until the link is used.

## Step 3: choose the new password

The **Create password** page opens.

1. In **New password**, enter the password you want.
2. In **Confirm new password**, enter it again, exactly the same.
3. Click **Save new password**.

Two rules apply. If one is broken, an error message appears and nothing is saved:

- the two entries must be identical;
- the password must have a minimum length. It is 4 characters by default, so choose a much longer one.

## The link no longer works

If you see **The provided token is invalid or has expired.**, the link can no longer be used. The token is the unique code at the end of the link.

![Invalid link message](../../../../assets/captures/en/getting-started/reset-admin-password/expired.png)

A link works only once, and only the most recently requested link works. If you asked for a second email, use that one. Click **Request a new link** to receive another.

## If the link is missing or the email does not arrive

- **No "Forgot your password?" link**: the feature is turned off by the setting `enable_lost_admin_password_recovery`, listed in **Configuration**, **Configuration parameters**. Thelia turns it on at installation (value 1). If it was set to 0, the recovery pages show **The lost admin password recovery feature is disabled.** Ask another administrator or the person who manages your store to set it back to 1.
- **No email received**: first check that the store's emails are being sent, with [Check that the store's emails are sent](/en/settings/mailing-test/).
- **Another administrator has back-office access**: if they have the right to manage administrators, they can edit your account and enter a new password in the **New password (leave empty to keep current)** field (see [Add an administrator](/en/settings/admin-users/)). If your account is a superadministrator, only another superadministrator can do this. A superadministrator has no profile, like the account created at installation.

## The result

The **Password updated** page appears, with the message **Your password has been successfully updated.** Click **Login** and enter your username with the new password. The old password no longer works.
