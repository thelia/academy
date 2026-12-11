---
translatedFrom: 'e4c4077c8669'
title: Follow background jobs
description: Read the Background jobs page to know whether an email, an export or an import went out, and retry what failed.
sidebar:
  order: 170
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:settings/background-jobs
  - thelia-templates/default-twig:configuration/index.html.twig:136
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

Some operations (an email, an export, an import…) can be handed to a program on the server that carries them out a little later, so you do not have to wait on screen. These are called background jobs.

This only happens if your server has a queue. Without a queue, they run at once, in the page that asks for them. This page shows where they stand and lets you retry the ones that failed.

Examples of jobs: sending an email to a customer, preparing an export file, importing products, updating the site search.

**Before you start:** you need an administrator account allowed to see this page.

## Step 1: open the page

1. In the left menu, click **Configuration**.
2. In the **Technical** group, click **Background jobs**.

![The Technical section of the Configuration page, with the Background jobs card outlined](../../../../assets/captures/en/settings/background-jobs/menu.png)

## Step 2: read the three boxes at the top

![The three boxes Queue, Waiting and Failed](../../../../assets/captures/en/settings/background-jobs/summary.png)

- **Queue**: tells you whether the store puts jobs in a queue, like customers waiting at a counter.
  - **None**: there is no queue. Each job runs at once, in the page that asked for it. This is the case on the screenshot.
  - **Configured**: jobs wait until a program on the server runs them (called the worker, a word the box shows in this case).
- **Waiting**: the number of jobs waiting for their turn. Without a queue, the box shows a dash.
- **Failed**: the number of jobs that did not succeed. The number turns red as soon as it is above zero.

Whether you have a queue is a server setting (the `MESSENGER_TRANSPORT_DSN` variable, written in the box). You cannot change it from this page: ask your host or the person who looks after your server.

## Step 3: deal with a failed job

The **Failed jobs** list only applies to a store with a queue (the **Configured** box). Without a queue, a job that fails does so directly in the page that asked for it: it is neither retried nor added to this list. The box for recurring jobs, further down, can appear in both cases.

The **Failed jobs** box shows **No job has failed.** when all is well. Otherwise it lists the last 100, most recent first. For an email, the store first retries three times, after 30 seconds, 2 minutes and 8 minutes. Only then does it mark the job as failed. An export or an import that fails is marked as failed immediately.

Each row has five columns:

- **Job**: what the store was supposed to do. For an email, the subject and the recipient.
- **Reason**: why it failed. For an email, this is the answer of the sending server, without the credentials. For an internal error, the row only says **The job failed because of a server error. The details are in the server log.** Pass this sentence on to the person who manages your server.
- **Failed on**: the date and time.
- **Attempts**: the number of retries already made.
- **Actions**: the **Replay** and **Delete** buttons. Each one appears only if your account has the matching right (edit, delete) on this page.

To try again, click **Replay** on the row. The job starts again with its attempt counter reset. The message **The job is back in the queue.** (or **The job ran again.** if there is no queue) confirms it. If it fails again, the page shows **The job failed again. The details are in the server log.**

To give up on a job, click **Delete** and confirm. It disappears and can no longer be replayed.

A job the store can no longer read has no **Replay** button: it can only be deleted.

If a recurring job (one that starts at a fixed time) has failed, a **Recurring tasks that failed** box appears below. These jobs are not replayed by hand: they start again at their next time, and a job's row disappears as soon as one of its runs succeeds.

An email that does not go out can also come from the sending setting: see [Check that the store sends emails](/en/settings/mailing-test/).

## Step 4: follow an export or an import

The **Recent exports** and **Recent imports** boxes show your last 20 requests. An administrator only sees their own, unless they are a super-administrator: then they see everyone's.

![The Recent imports box, with the Details button outlined](../../../../assets/captures/en/settings/background-jobs/imports.png)

Each row shows the name of the export or import, the date of the request, the number of rows processed and a status:

- **Waiting**: the job has not started yet.
- **Running**: it is in progress.
- **Done**: it succeeded.
- **Failed**: it stopped on an error.

Click **Details** to open the job page: the report and, for an export, the link to download the file. This button only appears if your account has access to exports (or imports).

The name of an export or import is shown in the store's default language, not in the language of your interface. It can therefore be in English while the menu is in French.

## The result

You know whether the store's jobs are waiting or have failed, and you have retried or deleted the ones that failed. If the **Failed** number stays at zero, nothing is blocked.
