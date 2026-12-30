---
translatedFrom: 'ba8fc5eeb6a6'
title: Set up your customers referral program
description: Set the sponsor and friend rewards, follow the referrals in the back office, cancel a reward, and see what customers find in their account.
sidebar:
  order: 60
  badge:
    text: Module
    variant: note
thelia: '3.4'
verified: 2026-12-30
sources:
  - thelia-modules/Referral:Config/module.xml:16
  - thelia-modules/Referral:Config/module.xml:24
  - thelia-modules/Referral:Referral.php:61
  - thelia-modules/Referral:Form/ReferralSettingsForm.php:44
  - thelia-modules/Referral:Hook/ReferralBackHook.php:55
  - thelia-modules/Referral:Hook/ReferralBackHook.php:74
  - thelia-modules/Referral:Controller/Back/ReferralBackOfficeController.php:44
  - thelia-modules/Referral:Controller/Back/ReferralBackOfficeController.php:88
  - thelia-modules/Referral:Controller/Back/ReferralBackOfficeController.php:113
  - thelia-modules/Referral:Controller/Front/ReferralLinkController.php:31
  - thelia-modules/Referral:Controller/Front/ReferralAccountController.php:38
  - thelia-modules/Referral:EventListeners/RegisterFormListener.php:65
  - thelia-modules/Referral:EventListeners/AttachReferralListener.php:110
  - thelia-modules/Referral:Service/ReferralCodeGenerator.php:22
  - thelia-modules/Referral:templates/backOffice/default-twig/Referral/referrals.html.twig:32
  - thelia-modules/Referral:templates/backOffice/default-twig/Referral/referrals.html.twig:91
  - thelia-modules/Referral:templates/frontOffice/default/referral-account.html.twig:21
  - thelia-modules/Referral:templates/theme_hook/welcome-banner.html.twig:7
  - thelia-templates/default-twig:_side_nav.html.twig:270
---

A referral program rewards a customer (the sponsor) who brings a friend (the referee). The sponsor shares a personal code, the friend signs up with it then places a first order, and you give each of them a discount coupon. For example, €10 off for each.

**Before you start:** the **Referral** module is installed and active, because it is not shipped with a standard installation. It needs Thelia 3.4 or later and the Flexy theme 1.4 or later, which provides the sign-up form, the referral link and the account tab. Changing the settings needs the update right on the module, reading the list needs the view right.

## Step 1: open the settings

1. In the left menu, click **Modules**, then **Modules**.
2. Find **Referral**, then click **Configure**.

The **Referral program settings** card opens. A **Referrals** button leads to the list of referrals.

<!-- capture: settings (referral settings card on the module page) -->

The labels of the module are shown in English in version 1.0.1 whatever the language of the back office. This page keeps the words of the screen.

## Step 2: set the rewards

The friend gets a coupon at sign-up. The sponsor gets theirs when the friend's first order reaches the chosen status.

1. Tick **Program enabled: a referral code is accepted at sign-up and rewards are issued** to open the program.
2. For the friend, choose **Referee coupon type** (**Fixed amount** or **Percentage**), enter **Referee coupon value** (10 at first) and **Referee coupon: minimum cart** (30 at first, 0 for no minimum).
3. For the sponsor, do the same with **Sponsor coupon type**, **Sponsor coupon value** (10 at first) and **Sponsor coupon: minimum cart** (0 at first).
4. In **Coupon validity (days)**, enter how long the coupons last (90 days at first, 1 day at least).
5. In **Order status that triggers the rewards**, choose **Paid (paid, processing or sent)** (the starting setting) or **Sent**.
6. In **Rewards per sponsor and per month (0 = unlimited)**, enter the monthly cap (5 at first).

A value must be above 0 and a percentage cannot exceed 100. The friend's coupon is issued at sign-up, before any order. The minimum cart protects you against accounts created for nothing, so set it above 0.

## Step 3: set the cancellations

1. Leave **Cancel the rewards when the order that triggered them is cancelled or refunded** ticked to take back the reward of a canceled or refunded order (ticked at first).
2. Tick **Refuse the reward when the referee is delivered to one of the sponsor's addresses** to refuse the reward when the friend is delivered to an address of the sponsor (unticked at first).
3. Click **Save**.

An invalid form saves nothing.

## Step 4: follow the referrals

1. In the settings card, click **Referrals**. The same screen opens from the **Referrals** entry of the **Tools** menu.

The screen counts the **Referrals**, the **Rewards issued** and the **Rewards cancelled**. Each line gives the **Sponsor** and the **Referee** (linked to their customer sheet), the sign-up date (**Signed up**), the status (**Status**), the order (**Order**) that triggered the reward and the rewards (**Rewards**) with their code, value and status.

<!-- capture: referrals (list of referrals with a rewarded friend) -->

The statuses are **Waiting for the first order**, **Rewarded**, **Capped** (the sponsor reached their monthly cap) and **Cancelled**, with the reason spelled out. A capped or cancelled referral is final. Filter by status with the **Status** list then **Filter**. The list shows 20 lines per page.

## Step 5: cancel a reward by hand

1. On the line you want, in the **Reason** field, enter the reason (255 characters at most).
2. Click **Cancel the reward**.

The reward becomes canceled and its coupon is disabled, unless it was already used. The button only appears on an issued reward, and if you have the update right.

## What customers see

A signed-in customer has a **Referral** tab in their account. They find **Your referral code** (ten characters) and **Your referral link** to share, then **Your rewards** (**Total earned** and **Your reward codes**, each **Unused**, **Used** or **Expired**) and **Your friends** (**Signed up**, **Reward on its way**, **Rewarded**, **Monthly limit reached**).

<!-- capture: account-referral (Referral tab of the customer account, code, link and friends) -->

The friend who opens the link lands on the sign-up page, with the code already filled in **Referral code** as long as it can be used. Once signed up, they read a banner **Welcome! Your referral discount** with their coupon code. When their first order reaches the chosen status, the sponsor receives their coupon by email.

<!-- capture: signup-referral (sign-up form opened from the link, Referral code field prefilled) -->

## The result

Referrals appear on the **Referrals** screen with their status, and each reward issued is a personal discount coupon the customer finds in their account.
