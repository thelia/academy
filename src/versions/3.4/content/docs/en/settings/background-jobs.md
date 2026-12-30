---
translatedFrom: 'e4882e43eec9'
title: Follow background jobs
description: Read the Background jobs page to know whether an email, an export or an import went out, and retry what failed.
sidebar:
  order: 170
thelia: '3.4'
verified: 2026-12-11
sources:
  - capture:settings/background-jobs
  - thelia-templates/default-twig:configuration/index.html.twig:89
  - thelia-templates/default-twig:configuration/background-jobs/index.html.twig:26
  - thelia-templates/default-twig:configuration/background-jobs/index.html.twig:51
  - thelia-templates/default-twig:configuration/background-jobs/index.html.twig:57
  - thelia-templates/default-twig:configuration/background-jobs/index.html.twig:76
  - thelia-templates/default-twig:configuration/background-jobs/index.html.twig:114
  - thelia-templates/default-twig:configuration/background-jobs/index.html.twig:143
  - thelia-templates/default-twig:configuration/background-jobs/index.html.twig:181
  - thelia-templates/default-twig:fragments/_job_status.html.twig:3
  - thelia-templates/default-twig:src/Controller/Configuration/BackgroundJobsController.php:73
  - thelia-templates/default-twig:src/Controller/Configuration/BackgroundJobsController.php:94
  - thelia-templates/default-twig:src/Controller/Configuration/BackgroundJobsController.php:100
  - thelia-templates/default-twig:src/Controller/Configuration/BackgroundJobsController.php:107
  - thelia-templates/default-twig:src/Service/Admin/BackgroundJobsScreen.php:28
  - thelia-templates/default-twig:src/Service/Admin/BackgroundJobsScreen.php:53
  - thelia-templates/default-twig:src/Repository/DataTransferRepository.php:165
  - thelia-templates/default-twig:src/Repository/DataTransferRepository.php:208
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2788
  - thelia/thelia:core/lib/Thelia/Messenger/Monitoring/BackgroundJobsMonitor.php:72
  - thelia/thelia:core/lib/Thelia/Messenger/Monitoring/BackgroundJobsMonitor.php:80
  - thelia/thelia:core/lib/Thelia/Messenger/Monitoring/BackgroundJobsMonitor.php:109
  - thelia/thelia:core/lib/Thelia/Messenger/Monitoring/BackgroundJobsMonitor.php:145
  - thelia/thelia:core/lib/Thelia/Messenger/Monitoring/BackgroundJobsMonitor.php:251
  - thelia/thelia:core/lib/Thelia/Config/Resources/packages/framework.php:355
  - thelia/thelia:core/lib/Thelia/Config/Resources/packages/framework.php:375
  - thelia/thelia:core/lib/Thelia/Config/Resources/packages/framework.php:383
  - thelia/thelia:.env:44
  - thelia/thelia:.env:55
  - thelia/thelia:core/lib/Thelia/Config/Resources/parameters/messenger.php:23
  - thelia/thelia:core/lib/Thelia/Scheduler/EventListener/RecurringTaskFailureListener.php:59
  - thelia-templates/default-twig:src/Service/Admin/BackgroundJobsScreen.php:58
  - thelia/thelia:core/lib/Thelia/Scheduler/TheliaSchedule.php:30
  - thelia/thelia:core/lib/Thelia/Scheduler/EventListener/RecurringTaskFailureListener.php:33
---

A background job is an operation the store hands to a program on the server, which carries it out a little later so that you do not have to wait on screen. Sending an email to a customer, preparing an export file, importing products or updating the site search can go this way.

This only happens if your server has a queue. Without a queue, these operations run at once, in the page that asks for them. This page shows where they stand and lets you retry the ones that failed.

**Before you start:** you need an administrator account allowed to see this page.

## Step 1: open the page

1. In the left menu, click **Configuration**.
2. In the **System** section, click **Background jobs**.

![The System section of the Configuration page, with the Background jobs card outlined](../../../../assets/captures/en/settings/background-jobs/menu.png)

## Step 2: read the three boxes at the top

![The three boxes Queue, Waiting and Failed](../../../../assets/captures/en/settings/background-jobs/summary.png)

- **Queue**: tells you whether the store puts jobs in a queue, like customers waiting at a counter.
  - **None**: there is no queue. Each job runs at once, in the page that asked for it. This is the case on the screenshot.
  - **Configured**: jobs wait until a program on the server runs them. The box calls it the worker.
- **Waiting**: the number of jobs waiting for their turn. Without a queue, the box shows a dash.
- **Failed**: the number of jobs that did not succeed. The number turns red as soon as it is above zero.

The queue depends on a server setting, the `MESSENGER_TRANSPORT_DSN` variable, which the box names when there is no queue. You cannot change it from this page, so ask your host or the person who looks after your server.

## Step 3: deal with a failed job

The **Failed jobs** list only applies to a store whose queue is **Configured**. Without a queue, the failure happens in the page that asked for the job, so the job is neither retried nor added to this list.

The **Failed jobs** box shows **No job has failed.** when all is well. Otherwise it lists the last 100, most recent first. For an email, the store first retries three times, after 30 seconds, 2 minutes and 8 minutes, and only then marks the job as failed. An export or an import that fails is marked as failed immediately.

Each row has five columns:

- **Job**: what the store was supposed to do. For an email, the subject and the recipient.
- **Reason**: why it failed. For an email, this is the answer of the sending server, without the credentials. For an internal error, the row only says **The job failed because of a server error. The details are in the server log.** Pass this sentence on to the person who manages your server.
- **Failed on**: the date and time.
- **Attempts**: the number of retries already made.
- **Actions**: the **Replay** and **Delete** buttons. Each one appears only if your account has the matching right (edit, delete) on this page.

To try again, click **Replay** on the row. The job starts again with its attempt counter reset. The message **The job is back in the queue.** confirms it.

If there is no longer a queue, the job runs at once and the page shows **The job ran again.** or, if it fails again, **The job failed again. The details are in the server log.**

To give up on a job, click **Delete** and confirm. It disappears and can no longer be replayed.

A job the store can no longer read has no **Replay** button and can only be deleted.

A recurring task is a job that starts at a fixed time. If one of them has failed, a **Recurring tasks that failed** box appears below, whether the store has a queue or not. You do not have to replay it, because it starts again at its next time. Its row disappears as soon as a run succeeds.

An email that does not go out can also come from the sending setting. See [Check that the store sends emails](/en/settings/mailing-test/).

## Step 4: follow an export or an import

The **Recent exports** and **Recent imports** boxes each show your last 20 requests. You only see your own, unless you are a super-administrator, in which case you see those of every administrator.

![The Recent imports box, with the Details button outlined](../../../../assets/captures/en/settings/background-jobs/imports.png)

Each row shows the name of the export or import, the date of the request, the number of rows processed and a status:

- **Waiting**: the job has not started yet.
- **Running**: it is in progress.
- **Done**: it succeeded.
- **Failed**: it stopped on an error.

Click **Details** to open the job page. It gives the report and, for an export, the link to download the file. This button only appears if your account has access to exports or imports.

The name of an export or import is shown in the store's default language, not in the language of your interface. It can therefore be in English while the menu is in French.

## The result

You know whether the store's jobs are waiting or have failed, and you have retried or deleted the ones that failed. If the **Failed** number stays at zero, nothing is blocked.
