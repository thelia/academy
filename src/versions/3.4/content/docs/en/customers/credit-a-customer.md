---
translatedFrom: '9ad1218ae3ec'
title: Credit or debit a customer by hand
description: Add or take back credit on a customer account with a reason, read their balance and journal, and see what the customer reads in their account.
sidebar:
  order: 50
  badge:
    text: Module
    variant: note
thelia: '3.4'
verified: 2026-12-02
sources:
  - thelia-modules/CreditAccount:templates/backOffice/default-twig/CreditAccount/customer-credit.html.twig:5
  - thelia-modules/CreditAccount:templates/backOffice/default-twig/CreditAccount/customer-credit.html.twig:13
  - thelia-modules/CreditAccount:templates/backOffice/default-twig/CreditAccount/customer-credit.html.twig:31
  - thelia-modules/CreditAccount:templates/backOffice/default-twig/CreditAccount/customer-credit.html.twig:34
  - thelia-modules/CreditAccount:Controller/Admin/CustomerCreditController.php:52
  - thelia-modules/CreditAccount:Controller/Admin/CustomerCreditController.php:81
  - thelia-modules/CreditAccount:Controller/Admin/CustomerCreditController.php:84
  - thelia-modules/CreditAccount:BackOffice/AdminGate.php:43
  - thelia-modules/CreditAccount:CreditAccount.php:60
  - thelia-modules/CreditAccount:Front/CreditHistory.php:61
  - thelia-modules/CreditAccount:EventListener/OrderStatusListener.php:113
---

A goodwill gesture takes the form of credit. You add an amount to the customer's account, for example €50 after a late delivery, and they spend it on their next order. Conversely, you can take back credit added by mistake.

**Before you start:** the **CreditAccount** module must be installed and active, because it is not shipped with a standard installation. Reading a customer's balance and history needs the customers right. Writing a movement needs a separate right, `module.creditaccount.manual-credit`, which your administrator profile must have. Without it, the form does not appear and you can only read the account.

## Step 1: open the customer sheet

1. In the left menu, open **Customers**, then click **Customers**.
2. Click the customer you want, for example Yasmine Benali.
3. Scroll down below the **Save** button of the sheet.

The **Store credit** block appears, with the balance at the top right, for example **Balance : 0.00 €**. The badge is green when the balance is positive, grey at zero and red below it.

<!-- capture: customer-credit-card (customer sheet, Store credit block with the form and an empty journal) -->

The labels of this block are shown in English in version 4.0.0 of the module whatever the language of the back office. This page keeps the words of the screen.

## Step 2: write a movement

1. Under **Write a movement**, choose **Credit the account** to add credit, or **Debit the account** to take some back.
2. In **Amount**, enter the sum, for example 50.
3. In **Reason (required)**, enter the reason, for example "Goodwill after a late delivery". It is required, 255 characters at most.
4. Click **Write the movement**.

The message **The movement is written.** appears. A debit larger than the balance is refused, with the balance spelled out, because the balance never goes below zero.

<!-- capture: customer-credit-form (filled form: a credit of 50 with its reason, before sending) -->

## Step 3: read the journal

The balance is the sum of the movements of the **Journal**, where each credit and each debit has its line. A line gives:

- the **Date** and the kind of movement, in **Movement**;
- the **Amount**, green for a credit and red for a debit;
- the reason (**Reason**) and the author (**By**), that is the account that wrote the movement;
- the linked order (**Order**), clickable, when the movement comes from an order;
- the end date (**Expires**) of the credit, if expiration is on.

The journal also shows the earnings on orders, the earnings taken back when an order is canceled or refunded, the credit used at the payment step and the credit given back. Past the first page, page numbers appear under the table.

<!-- capture: customer-credit-journal (journal with the goodwill gesture, an earning on an order and a credit used) -->

## Step 4: find the movement on the customer's side

The customer sees their credit in their account, at the bottom of the **My profile** page, under **My credit account**: their **Balance**, then their **History** with the date, the kind, the reason and the amount. A movement you wrote is called **Adjustment by the shop**, with your reason. Customers read the reasons, so write them for the customer.

## The result

The customer's balance changes at once, and the line stays in the journal with its reason and your account. The customer can spend their credit at the payment step (see [Set up customer store credit](/en/customers/set-up-store-credit/)).
