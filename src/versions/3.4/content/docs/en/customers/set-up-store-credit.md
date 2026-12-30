---
translatedFrom: 'bbc6b71348ab'
title: Set up customer store credit
description: Set the credit expiration, how an order earns credit (percentage or tiers), the excluded products, and schedule the expiration.
sidebar:
  order: 40
  badge:
    text: Module
    variant: note
thelia: '3.4'
verified: 2026-12-30
sources:
  - thelia-modules/CreditAccount:Config/module.xml:18
  - thelia-modules/CreditAccount:Config/module.xml:27
  - thelia-modules/CreditAccount:BackOffice/CreditConfiguration.php:46
  - thelia-modules/CreditAccount:BackOffice/CreditConfiguration.php:87
  - thelia-modules/CreditAccount:Ledger/CreditExpiry.php:27
  - thelia-modules/CreditAccount:Ledger/CreditExpiry.php:48
  - thelia-modules/CreditAccount:Loyalty/LoyaltyMode.php:22
  - thelia-modules/CreditAccount:Loyalty/EligibleAmount.php:32
  - thelia-modules/CreditAccount:EventListener/OrderStatusListener.php:92
  - thelia-modules/CreditAccount:EventListener/OrderStatusListener.php:113
  - thelia-modules/CreditAccount:Command/ExpireCreditCommand.php:27
  - thelia-modules/CreditAccount:Command/RecalculateBalancesCommand.php:26
  - thelia-modules/CreditAccount:templates/backOffice/default-twig/CreditAccount/configuration.html.twig:19
  - thelia-modules/CreditAccount:templates/backOffice/default-twig/CreditAccount/configuration.html.twig:29
  - thelia-modules/CreditAccount:templates/backOffice/default-twig/CreditAccount/configuration.html.twig:42
  - thelia-modules/CreditAccount:templates/theme_hook/checkout-credit.html.twig
  - thelia-modules/Loyalty:Readme.md:3
---

Store credit is a pot of money your shop puts on a customer's account, and that the customer spends on a later order. It fills by itself when the customer orders (loyalty), or by hand (see [Credit or debit a customer by hand](/en/customers/credit-a-customer/)). For example, 5% of every paid order comes back as credit.

**Before you start:** the **CreditAccount** module (version 4.0 or later) is installed and active, because it is not shipped with a standard installation. It needs Thelia 3.3 or later. Changing the configuration needs the update right on the module. If the old **Loyalty** module is active, deactivate it first. As long as it is active, it credits the orders itself, and the earning of CreditAccount stays paused so that an order never earns twice.

## Step 1: open the configuration

1. In the left menu, click **Modules**, then **Modules**.
2. In the list, find **CreditAccount**, then click **Configure**.

The module configuration page opens. It has four blocks: **Expiration**, **Loyalty**, **Retention** and **Exclusions**.

<!-- capture: configuration (full configuration page of the module, Expiration block at the top) -->

The labels of these blocks are shown in English in version 4.0.0 of the module whatever the language of the back office. This page keeps the words of the screen.

## Step 2: set the expiration

A credit can expire, so that the pot does not sit idle. Expiration is off at first.

1. Tick **Credits expire** so that credits have an end date.
2. In **Delay before expiration (months)**, enter the delay in months (18 at first).
3. In **Warn the customer this many days before (0: no warning)**, enter how many days ahead the warning email goes out (30 at first). Enter 0 for no warning.

The delay counts from the day the credit is written. Turning expiration off later does not change the date of the credits already written. The delay field takes a number from 1 to 120.

## Step 3: choose how an order earns credit

1. In **Earn credit from the status**, choose the order status from which the order earns (**Paid** at first).
2. In **How an order earns credit**, choose one of three modes:
   - **No credit earned**: nothing is earned (the starting setting);
   - **A percentage of the order**: enter the percentage in **Percentage of the eligible amount**, for example 5;
   - **From a grid of tiers**: the earning depends on the order amount, see the next step.

An order earns once. If it is canceled or refunded afterwards, the earning is taken back by a reverse movement in the customer's history.

<!-- capture: loyalty-percentage (Loyalty block, percentage mode chosen, percentage field filled with 5) -->

## Step 4: define the tiers

With **From a grid of tiers**, a table appears. Each line gives a minimum order amount, a maximum and the credit earned between the two.

1. In **From (included)**, enter the minimum amount, for example 50.
2. In **Up to (excluded)**, enter the maximum amount, for example 100. Leave it empty for no limit.
3. In **Credit earned**, enter the credit earned, for example 2.50.
4. Click **Add a tier** to add a line.

An order of €50.00 earns the credit of the tier that starts at 50, but an order of €100.00 moves to the next tier, because the maximum is excluded. Tiers must not overlap and only the last one may have no maximum. A single tier with no maximum is a grid of one line.

<!-- capture: loyalty-grid (Loyalty block, grid mode, two tier lines filled) -->

## Step 5: exclude products

What is excluded does not count in the amount an order earns on. The amount used is the lines including tax, less their share of discounts and of the credit already paid with the pot, without shipping. For example, with €100 of goods of which €30 are paid with credit, the earning is worked out on €70.

1. In **Excluded categories**, select the categories to exclude (Ctrl or Cmd to pick several).
2. In **Excluded products (one reference per line)**, enter one product reference per line.

A product is excluded on its own, or through its category or a parent category.

## Step 6: save, then schedule the expiration

1. Click **Save**.

The message **The configuration is saved.** appears. The **Retention** block sets after how many years the movements of an anonymized customer are deleted (10 at first, 0 to never delete them). A movement of an existing customer is never deleted.

Expiration does not run by itself. A command to run every day expires the credits that reached their date and sends the warning email. Ask your host or your developer to schedule the command `php Thelia credit-account:expire` once a day. Without it, no credit expires.

## What the customer sees

At the payment step, a signed-in customer who has credit sees the **Credit account for customers** block with the balance (**Available on your credit account**). They enter an **Amount to use** and click **Apply**. The summary shows **Paid with your credit account** and **Left to pay**. The customer pays the rest with another payment method.

<!-- capture: checkout-credit (Flexy payment step: credit block with 30 applied and the summary) -->

Their account shows **My credit account**, with the **Balance** and the **History** of their movements.

<!-- capture: account-credit (customer profile page, credit account block, balance and one history line) -->

## The result

Customers earn credit on their orders by the rule you chose and spend it at the payment step. Each customer's balance and history are read on their sheet (see [Credit or debit a customer by hand](/en/customers/credit-a-customer/)).
