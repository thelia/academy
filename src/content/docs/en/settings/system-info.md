---
translatedFrom: '9c970168d482'
title: View the system information
description: Read the version of Thelia, PHP and the database, spot a server problem and copy the summary to give to support.
sidebar:
  order: 150
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:settings/system-info
  - thelia-templates/default-twig:src/Controller/Configuration/SystemInformationController.php:20
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:46
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:79
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:94
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:106
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:118
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:126
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:140
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:149
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:167
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:176
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:244
  - thelia-templates/default-twig:src/DTO/Configuration/SystemInformation.php:27
  - thelia-templates/default-twig:configuration/system-information/index.html.twig:27
  - thelia-templates/default-twig:configuration/system-information/index.html.twig:45
  - thelia-templates/default-twig:configuration/system-information/index.html.twig:73
  - thelia-templates/default-twig:configuration/index.html.twig:139
  - thelia-templates/default-twig:assets/controllers/bo-copy-to-clipboard_controller.js
---

The **System information** page summarizes the environment your store runs in: Thelia version, PHP version, database version and server folders. When you ask your host or a developer for help, a button copies this information so you can send it to them.

**Before you start:** you need an administrator account. The page is read-only: it changes nothing.

## Step 1: open the page

1. In the left menu, click **Configuration**.
2. In the **Technical** group, click **System information**.

![Configuration page, System information card](../../../../assets/captures/en/settings/system-info/menu.png)

## Step 2: read the information

The page is made of cards. Each line has a name on the left and its value on the right.

![System information page](../../../../assets/captures/en/settings/system-info/page.png)

- **Thelia**: the **Version** of Thelia, the **Environment** and the **Debug mode**, two settings meant for developers (in the screenshot, a test installation: `dev`, debug **Yes**), the active templates of the back office and of the store (the display theme, for example `flexy`), and the **Project root**, the server folder where the store is installed.
- **PHP**: PHP is the language Thelia is written in. The card gives its **Version** and some limits: **memory_limit** (memory granted to one task), **post_max_size** (maximum size of everything a form sends at once), **upload_max_filesize** (maximum size of an uploaded file, for example an image), **max_execution_time** (maximum duration of one task, in seconds) and **date.timezone** (the time zone). The last line, **OPcache**, is a PHP accelerator: the badge is green with **Yes** if it is active, yellow if it is not.
- **PHP extensions**: the list of PHP modules that Thelia needs. A green badge means the extension is present, a red badge means it is missing: in that case, send its name to your host.
- **Symfony**: Symfony is the technical base Thelia is built on. The card gives its **Version**, the **End of maintenance** date (end of fixes) and the **End of life** date (end of support), in month/year format.

## Step 3: read the database and the cache

![Database card](../../../../assets/captures/en/settings/system-info/database.png)

The **Database** card describes the place where products, customers and orders are saved: **Server version**, **Database name**, **Driver**, **Character set** and **Collation** (how texts are saved and sorted, accents included), and **sql_mode** (strictness rules of the database). If the database does not answer, every line shows **Unavailable** in red.

![Cache and logs card](../../../../assets/captures/en/settings/system-info/cache.png)

The **Cache and logs** card covers two folders of the server:

- the **Cache directory** keeps copies of calculations already done, to go faster. The **Cache size** gives its weight. If the folder holds too many files to be counted, the value is **Not computed**;
- the **Log directory** contains the store's logs. The **Thelia log level** tells how much detail is recorded.

Each folder has a badge: **Writable** (green) or **Not writable** (red). If a folder is red, report it to your host.

The **Advanced configuration** button opens the page where you can clear the cache (see [Clear the store cache](/en/settings/clear-cache/)).

## Step 4: copy the summary

1. At the top right of the page, click **Copy the summary**.
2. The button shows **Copied** for 2 seconds: the text is in the clipboard.
3. Paste it into your message to support, with the Ctrl+V shortcut (Cmd+V on a Mac).

The copied text repeats all the cards, with the date and time. It is written in English, whatever the language of the back office.

## The result

You can see the version of Thelia, PHP and the database, and you know whether a folder or an extension is a problem. The version of Thelia is also in the top bar (see [Discover the back office](/en/getting-started/back-office-tour/)).
