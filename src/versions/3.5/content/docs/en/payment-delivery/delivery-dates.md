---
translatedFrom: 'f0e14fa671e7'
title: Offer a delivery day and time slot
description: Let the customer choose the day, or a time range within a day, when they want to be delivered.
sidebar:
  order: 100
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/delivery-dates
  - thelia-templates/default-twig:configuration/index.html.twig:63
  - thelia-templates/default-twig:configuration/delivery-date/list.html.twig
  - thelia-templates/default-twig:configuration/delivery-date/carrier.html.twig:82
  - thelia-templates/default-twig:configuration/delivery-date/carrier.html.twig:114
  - thelia-templates/default-twig:configuration/delivery-date/_closures.html.twig
  - thelia-templates/default-twig:src/Controller/Configuration/DeliveryDateController.php:75
  - thelia-templates/default-twig:src/Controller/Configuration/DeliveryDateController.php:115
  - thelia-templates/default-twig:src/Controller/Configuration/DeliveryDateController.php:293
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2143
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateSettings.php:80
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateSettings.php:84
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateSettings.php:88
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateSettings.php:92
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateSettings.php:148
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateSettings.php:184
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateSettings.php:220
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateSettings.php:223
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateSettings.php:227
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateCalendar.php:34
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateCalendar.php:95
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateCalendar.php:110
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateCalendar.php:131
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateCalendar.php:138
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/ClosedWeekdays.php:57
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryClosedDays.php:73
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryClosedDays.php:85
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/DeliveryDate/Service/DeliveryDateGuard.php:48
  - thelia/thelia:core/lib/Thelia/Module/DeliveryDateAwareInterface.php
  - thelia-modules/CustomDelivery:CustomDelivery.php:91
  - thelia-templates/flexy:components/Organisms/DeliveryDatePicker/Base.html.twig
  - thelia-templates/flexy:components/Organisms/Delivery/Base.html.twig:139
  - thelia-templates/flexy:components/Organisms/NextButton/Base.html.twig:38
  - thelia-templates/default-twig:order/detail.html.twig:726
---

You let your customer choose the day they want to receive their order, for example a Saturday, or a Saturday between 8 am and 12 pm. The customer picks a moment when they will be home to receive the parcel.

**Before you start:** you need an active carrier that accepts dates (see [Enable a delivery method and attach zones to it](/en/payment-delivery/enable-delivery/)). A carrier is the service that delivers the parcel. Among the carriers installed with Thelia, only **Custom Delivery** accepts dates. With the others, the customer does not choose a date.

A slot is a time range within a day, for example "Morning, 8 am to 12 pm".

## Step 1: open the delivery dates

1. In the left menu, click **Configuration**.
2. In the **Shipping** group, click **Delivery dates**.

![The Delivery dates card, in the Shipping group](../../../../assets/captures/en/payment-delivery/delivery-dates/menu.png)

The page lists the carriers. The **Customers pick** column shows what each one offers: **Nothing**, **A day** or **A slot of a day**. A carrier that does not accept dates shows **This carrier does not accept delivery dates** and has no button.

![List of carriers and shop closures](../../../../assets/captures/en/payment-delivery/delivery-dates/list.png)

3. On the carrier's row, click **Configure**.

## Step 2: choose what the customer picks

The **What customers pick** block sets the calendar offered to the customer.

![What customers pick block](../../../../assets/captures/en/payment-delivery/delivery-dates/rule.png)

1. In **Choice offered at checkout**, choose an option. The checkout is the customer's buying path, from the cart to payment.
   - **No date: the delivery step is unchanged**: the customer picks nothing.
   - **A day**: the customer picks a date only.
   - **A slot of a day**: the customer picks a date, then a slot.
2. In **First day offered**, enter how many days from now the calendar starts. Example: `1` to offer dates from tomorrow, `0` to offer today.
3. In **Last day offered**, enter how far the calendar goes, in days from today. Example: `21` for three weeks. The maximum is 366.
4. To keep the shop's non-delivery days, leave **Same closed days as the shop** checked. To give this carrier its own days, uncheck it, then check the days it does not deliver, for example **Sunday**.
5. Click **Save**.

The last day cannot come before the first day. Otherwise, the page shows a refusal message and nothing is saved. If you uncheck **Same closed days as the shop** without checking any day, the carrier delivers every day of the week.

If the carrier no longer handles this type of date, the page says so and no date is offered to the customer.

## Step 3: add slots

This step only applies to **A slot of a day**. Slots are offered on every open day.

![Slots block](../../../../assets/captures/en/payment-delivery/delivery-dates/slots.png)

1. In the last row of the table, fill in **Name (en_US)**. Example: `Morning`. `en_US` stands for English. The name is optional.
2. In **From**, enter the start time. Example: `08:00`.
3. In **To**, enter the end time. Example: `12:00`. It must be after the start time.
4. In **Capacity (orders)**, enter the maximum number of orders for this slot on a single day. Example: `10`. Leave it empty for no limit.
5. Click **Add**, at the right end of the row. If the button is cut off, scroll the table to the right.

A capacity must be at least 1. Once a slot has received as many orders as its capacity, it is no longer offered that day. A slot for today whose end time has passed is no longer offered either.

To change a slot, edit its row and click the check mark. The trash can deletes it. Orders already placed keep the day and hours chosen. A cart that held the deleted slot asks the customer to pick another one.

A slot name is written one language at a time. To translate it, switch language with the language button (**EN**) at the top of the page, next to the **Close** button. With no name in the customer's language, the slot is shown with its hours only.

## Step 4: close specific days

For holidays or a stocktake, add a closure. No delivery is offered from the first day to the last day, both included.

![Exceptional closures of the carrier](../../../../assets/captures/en/payment-delivery/delivery-dates/closures.png)

1. In **First day**, choose the start date. Example: 08/01/2027.
2. In **Last day**, choose the end date. Example: 08/15/2027.
3. In **Note (not shown to customers)**, write a reminder for yourself. Example: `Summer holidays`.
4. Click **Add**.

To remove a closure, click the trash can on its row. A past closure is shown in grey.

The **Delivery dates** page also has an **Exceptional closures of the shop** block, built the same way. These closures apply to all carriers, while a carrier's own closures apply only to it.

## Step 5: set the shop's non-delivery days

On the **Delivery dates** page, the **Days the shop does not deliver** block applies to all carriers that follow the shop's days.

![Days the shop does not deliver block](../../../../assets/captures/en/payment-delivery/delivery-dates/shop-days.png)

1. Under **Closed every week**, check the days you do not deliver. Example: **Sunday**.
2. Click **Save**.

## The result

The message **Delivery dates saved.** is displayed. In the list, the **Customers pick** column reflects your choice.

In the shop, at the delivery step, the customer sees a calendar under the carrier: **Choose a delivery day**, or **Choose a delivery day, then a slot**. Closed days cannot be selected, and the customer must pick a date to continue. On an order page in the back office, the date appears under **Requested delivery**, with the slot's hours when there is one.
