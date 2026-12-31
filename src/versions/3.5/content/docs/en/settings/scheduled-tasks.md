---
translatedFrom: '0f0b64ddde62'
title: Set up the automatic tasks
description: Know what only happens when the store's automatic tasks run, what to ask your host and how to check it.
sidebar:
  order: 168
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/scheduled-tasks
  - thelia/thelia:core/lib/Thelia/Scheduler/TheliaSchedule.php:25
  - thelia/thelia:core/lib/Thelia/Scheduler/TheliaSchedule.php:96
  - thelia/thelia:core/lib/Thelia/Config/Resources/parameters/messenger.php:64
  - thelia/thelia:UPDATE.md:160
  - thelia/thelia:UPGRADE-3.5.md:89
  - thelia-modules/StockAlert:README.md:57
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:31
  - thelia-templates/default-twig:fragments/publication-panel.html.twig:36
  - thelia-templates/default-twig:src/Service/Publication/PublicationStatePresenter.php:77
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:369
  - thelia-modules/TheliaCMS:templates/backOffice/default-twig/side-nav.html.twig:23
  - thelia/thelia:setup/insert.sql:166
  - thelia/thelia:core/lib/Thelia/Command/MaintenancePurgeCommand.php:153
  - thelia-templates/default-twig:src/Service/Reporting/ReportSchedulingPanel.php:56
---

An automatic task is work the store does on its own, at a fixed time, for example reminding a customer who has not paid. Nothing starts it unless the server is set up for it, and no screen tells you so up front.

**Before you start:** the address of the person who runs your hosting, and the folder where the store is installed.

## What depends on these tasks

- [Sales](/en/marketing/create-sale/) start and stop on their dates.
- Scheduled contents and folders go online, or offline.
- Customers of an unpaid order are reminded, then the order is canceled, according to your settings.
- [Return requests](/en/orders/handle-return/) left unanswered expire.
- Company approval requests are reminded and then expire.
- Outdated [quotes](/en/orders/negotiate-quotes/) become **Expired**.
- [Scheduled reports](/en/orders/schedule-email-reports/) are sent by e-mail.
- [Subscription](/en/orders/follow-subscriptions/) installments are billed.
- [Price drop](/en/catalog/stock-alerts/) alerts are sent.
- The store cleans up: old carts, logs, expired stock reservations. It also anonymizes unused customer accounts, if you have set a period.

## Step 1: send the lines to your host

There are two ways. Choose only one, otherwise each task runs twice.

The first is a program that runs permanently on the server. Ask your host to keep this command running:

```
php /path/to/shop/Thelia messenger:consume scheduler_thelia
```

The second is the crontab, the server's list of timed tasks. Send them these lines, with the right path:

```
* * * * * php /path/to/shop/Thelia sale:check-activation
* * * * * php /path/to/shop/Thelia content:publish-scheduled
*/10 * * * * php /path/to/shop/Thelia stock:reservation:purge
*/15 * * * * php /path/to/shop/Thelia report:send-due
*/15 * * * * php /path/to/shop/Thelia subscription:bill-due
10 * * * * php /path/to/shop/Thelia order-approval:process
20 * * * * php /path/to/shop/Thelia order:unpaid-followup
30 3 * * * php /path/to/shop/Thelia maintenance:purge
45 3 * * * php /path/to/shop/Thelia order-return:expire-unanswered
50 3 * * * php /path/to/shop/Thelia quote:expire
0 4 * * * php /path/to/shop/Thelia thelia:messenger:purge-failed
```

If you turn on price drop alerts, add these two lines to the crontab, even when the permanent program runs:

```
*/15 * * * * php /path/to/shop/Thelia stockalert:price-drop:process
0 3 * * * php /path/to/shop/Thelia stockalert:price-drop:process --sweep
```

The follow-up of unpaid orders does nothing until you enter [its schedule](/en/orders/cancel-order/). Return requests expire after 30 days without an answer in a new store. In a store updated from an older version, they do not expire until you [set a delay](/en/orders/enable-returns/).

The links in the e-mails sent by these tasks use the `url_site` parameter. Check that it holds the address of the shop with [Edit a configuration parameter](/en/settings/system-variables/).

## Step 2: check they run

Scheduled publishing is a good test, because it runs every minute.

1. In the menu, click **Content and SEO**, then **Folders and contents**. With the TheliaCMS module, the path is **CMS**, then **Folders**.
2. Open a folder, then a draft content whose **Detailed description** is filled in.
3. In the **Publication** panel, choose **Schedule the publication**.
4. Enter a **Publication date** a few minutes from now, then click **Apply**.
5. Wait for the time, then reload the page.

![Scheduling the publication of a content](../../../../assets/captures/en/settings/scheduled-tasks/publication.png)

If the content is **Published**, this task runs. If it stays **Scheduled**, with the words **date passed**, the panel warns: **The date has passed and nothing applied it yet**. A content with no detailed description in the default language of the store is never published, even when the task runs. The dashboard also flags contents whose date passed more than a day ago.

With the crontab, this test only proves one line, so ask your host to confirm all of them are there.

## The case of reports

On the [scheduled reports](/en/orders/schedule-email-reports/) page, the **How the reports get sent** card repeats the permanent program command and the crontab line.

![How the reports get sent card](../../../../assets/captures/en/settings/scheduled-tasks/reports-card.png)

## The result

The tasks are in place when the test content became **Published** on its own and your host confirmed the rest.
