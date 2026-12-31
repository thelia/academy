---
translatedFrom: 'ec02c40074c8'
title: Notify another tool with a webhook
description: Have another piece of software (management, accounting, logistics) notified automatically when an order is paid or a customer signs up.
sidebar:
  order: 180
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/webhooks
  - thelia-templates/default-twig:configuration/index.html.twig:124
  - thelia-templates/default-twig:configuration/webhook/list.html.twig:20
  - thelia-templates/default-twig:configuration/webhook/list.html.twig:28
  - thelia-templates/default-twig:configuration/webhook/_fields.html.twig:1
  - thelia-templates/default-twig:configuration/webhook/edit.html.twig:16
  - thelia-templates/default-twig:configuration/webhook/edit.html.twig:25
  - thelia-templates/default-twig:configuration/webhook/edit.html.twig:57
  - thelia-templates/default-twig:configuration/webhook/edit.html.twig:70
  - thelia-templates/default-twig:configuration/webhook/edit.html.twig:104
  - thelia-templates/default-twig:configuration/webhook/deliveries.html.twig:22
  - thelia-templates/default-twig:configuration/webhook/delivery.html.twig:35
  - thelia-templates/default-twig:configuration/webhook/delivery.html.twig:52
  - thelia-templates/default-twig:configuration/webhook/_delete_modal.html.twig:4
  - thelia-templates/default-twig:src/Form/Configuration/WebhookSubscriptionType.php:52
  - thelia-templates/default-twig:src/Form/Configuration/WebhookSubscriptionType.php:61
  - thelia-templates/default-twig:src/Form/Configuration/WebhookSubscriptionType.php:68
  - thelia-templates/default-twig:src/Form/Configuration/WebhookSubscriptionType.php:76
  - thelia-templates/default-twig:src/Controller/Configuration/WebhookSubscriptionController.php:61
  - thelia-templates/default-twig:src/Controller/Configuration/WebhookSubscriptionController.php:229
  - thelia-templates/default-twig:src/Controller/Configuration/WebhookSubscriptionController.php:254
  - thelia-templates/default-twig:src/Controller/Configuration/WebhookSubscriptionController.php:273
  - thelia-templates/default-twig:src/Controller/Configuration/WebhookSubscriptionController.php:276
  - thelia-templates/default-twig:src/Controller/Configuration/WebhookDeliveryController.php:136
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2881
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookEventCatalog.php:23
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/EventListener/PublishWebhookEventsListener.php:45
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/EventListener/PublishWebhookEventsListener.php:65
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/EventListener/PublishWebhookEventsListener.php:86
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/EventListener/PublishWebhookEventsListener.php:146
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookUrlValidator.php:61
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookUrlValidator.php:88
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookSigner.php:19
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookSigner.php:25
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookRetryPolicy.php:19
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookDeliverer.php:60
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookPayloadBuilder.php:36
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookPayloadBuilder.php:63
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/Message/DeliverWebhookHandler.php:59
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/Message/DeliverWebhookHandler.php:74
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/Message/DeliverWebhookHandler.php:82
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/EventListener/WebhookSubscriptionListener.php:80
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/EventListener/WebhookSubscriptionListener.php:101
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/EventListener/WebhookSubscriptionListener.php:116
  - thelia-modules/TheliaCMS:Webhook/WebhookEvents.php:24
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookPublisher.php:65
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookHttpClientFactory.php:27
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookPayloadBuilder.php:62
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookPublisher.php:95
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/Message/DeliverWebhookHandler.php:53
  - thelia-templates/default-twig:src/Controller/Configuration/WebhookSubscriptionController.php:367
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:286
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookTransportFailure.php:1
---

A webhook is a message your store sends on its own to another tool when something happens. For example, as soon as an order is paid, your management software is told and prepares the shipment, with no export on your side.

**Before you start:** you need the web address where the other tool receives these messages. Ask its publisher or its developer for it. It must start with `https://` and be public. You also need an administrator account allowed to manage webhooks.

## Step 1: open the page

1. In the left menu, click **Configuration**.
2. In the **Connected services** group, click **Webhooks**.

![The Configuration page, with the Webhooks card outlined](../../../../assets/captures/en/settings/webhooks/menu.png)

Each row of the list is a subscription, which links one or several events to watch to the address of the tool to notify.

![The list of subscriptions, with the Add a subscription button outlined](../../../../assets/captures/en/settings/webhooks/list.png)

If a yellow banner shows **No message queue is configured.**, your store sends each message at the very moment the action is saved. A slow tool can then slow the store down by up to 10 seconds, and a message that failed is not sent again. For sends that are retried automatically, ask the person who manages your server to add a job queue (see [Follow background jobs](/en/settings/background-jobs/)).

## Step 2: add a subscription

1. Click **Add a subscription**.
2. In **Title**, enter a name that means something to you, for example `Notify the management software`.
3. In **Address that receives the requests**, paste the address given by the other tool, for example `https://gestion.ma-boutique.fr/webhooks/thelia`.
4. In **Events**, tick what should trigger a send (see the list below). At least one is required.
5. In **Content of the request**, choose what the message contains.
6. Leave **Status** on **Active**.
7. Click **Create**.

![The add form, with the events outlined](../../../../assets/captures/en/settings/webhooks/create-form.png)

The store's events:

- **order.created**: an order is placed (by a customer, or created by hand in the back office).
- **order.status_changed**: the status of an order changes.
- **order.paid**: an order moves to a "paid" status.
- **customer.created**: a customer account is created, by the customer or in the back office.
- **product.updated**: a product page is edited and something has really changed.

Events starting with `cms_` (page published or unpublished, form submitted) come from the CMS module.

**Content of the request** has two choices:

- **Full object, as the admin API shows it**: the message contains the record of the object concerned (order, customer, product…), with the information the admin API gives about it. The API is the entry point through which other software reads the store's data.
- **Identifiers only**: besides the event name and its date, the message only contains the internal number of the object concerned.

An address starting with `http://` is refused. So is an internal address (`localhost`, a name ending in `.local`, `.lan` or `.internal`, a private network address), because the store only sends to public addresses.

## Step 3: copy the secret

After **Create**, the subscription page opens with a yellow banner that says **Copy this secret now: it is shown only once.**

1. Click in the banner's field to select the text.
2. Copy it and pass it to the person who sets up the other tool.

The secret is a shared key, with which your store signs each message. The other tool redoes the calculation and so checks that the message really comes from your store.

The banner is shown once and disappears as soon as you reload or leave the page. If you lose the secret, click **Generate a new secret** on the subscription page, then confirm. The old one stops working at once, so pass the new one right away to the person who manages the other tool.

For the developer of the other tool: each request is a `POST` in JSON format. It carries three headers, `X-Thelia-Webhook-Id`, `X-Thelia-Webhook-Timestamp` and `X-Thelia-Webhook-Signature`. The signature is `v1=` followed by the HMAC SHA-256 of `<timestamp>.<request body>` computed with the secret.

## Step 4: test the subscription

1. In the list, click the pencil icon on the row (**Edit**).
2. In the **Test the configuration** card, click **Send a test request**.

![The page of a subscription, with the Generate a new secret, Send a test request and See the deliveries buttons outlined](../../../../assets/captures/en/settings/webhooks/edit.png)

A green message **The receiver answered 200: the configuration works.** confirms that the other tool received the request. The number is the tool's answer, and any number from 200 to 299 counts as a success.

Otherwise the page shows in red the number received, for example **The receiver answered 404. The test request is in the delivery log.**, or **The receiver did not answer. The test request is in the delivery log.**

After several tests in a row, the page answers **Too many test requests in a row. Try again in a few minutes.**

## Step 5: read the delivery log

In the **Delivery log** card, click **See the deliveries**. The **Delivery log** button of the list opens the same log for all subscriptions.

![The delivery log of a subscription](../../../../assets/captures/en/settings/webhooks/deliveries.png)

Each row is a message, and the **Date**, **Subscription** and **Event** columns tell you when, to whom and why it is sent. **HTTP code** is the number the other tool answered with, or a dash if it did not answer. **Attempts** gives the number of tries and **Duration** the time taken. The **Status** takes one of these values:

- **Pending**: the message has not gone out yet.
- **Succeeded**: the other tool answered with a code from 200 to 299.
- **Failed**: the message did not get through.
- **Not sent**: the subscription was no longer **Active** at the time of sending.

To find a message, choose a **Subscription**, an **Event** or a **Status**, then click **Filter**. The eye on the right of a row opens the detail.

![The detail of a failed delivery](../../../../assets/captures/en/settings/webhooks/delivery.png)

The detail shows the **Answer of the receiver** and the **Request body**, that is, the message sent. When the send fails, the answer says what went wrong.

On the screenshot, the subscription's address does not exist, so the answer is **The host name of the address could not be found.** You will see the same thing if the address is misspelled. If the other tool is switched off, the answer is rather **The address refused the connection.** or **The address did not answer in time.**

To send a failed message again, click **Replay this delivery**. The same message, with the same identifier, goes out again. The button only exists if the subscription is **Active**.

## Step 6: reactivate a subscription in error

When the store has a job queue, a failed message is retried four times, after 1 minute, 5 minutes, 30 minutes, then 2 hours. If the fifth try fails, the subscription moves to **In error** and receives nothing any more.

The **Failure** column of the list gives the reason, for example **The last delivery failed after 5 attempts.**, followed by the cause.

To reactivate it:

1. Fix the cause, for example the other tool's address, or have the tool switched back on.
2. Open the subscription with **Edit**. The red banner **This subscription is in error and receives nothing.** reminds you of the situation.
3. In **Status**, choose **Active**.
4. Click **Save**.

The message that caused the error is **Failed**, and you can now replay it from the log. Messages whose turn came during the error moved to **Not sent** and cannot be replayed, but those whose turn comes after reactivation go out normally. What happened in the store during the error created no message for this subscription.

To pause a subscription without deleting it, choose **Inactive** in **Status**. To delete it, click the trash can on its row in the list and confirm. Its delivery log is deleted with it.

## The result

Your subscription is **Active**, its test got an answer from the other tool and each chosen event sends a message to it. The **Last successful delivery** column of the list shows the date of the last message the tool received, or **Never**.
