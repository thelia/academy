---
translatedFrom: '42ef173cd980'
title: Read a customer page
description: Open a customer page to see what they bought, their addresses and their current cart.
sidebar:
  order: 10
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:customers/read-customer
  - thelia-templates/default-twig:customer/edit.html.twig:34
  - thelia-templates/default-twig:customer/edit.html.twig:43
  - thelia-templates/default-twig:customer/edit.html.twig:49
  - thelia-templates/default-twig:customer/edit.html.twig:59
  - thelia-templates/default-twig:customer/edit.html.twig:70
  - thelia-templates/default-twig:customer/edit.html.twig:82
  - thelia-templates/default-twig:customer/edit.html.twig:304
  - thelia-templates/default-twig:customer/edit.html.twig:332
  - thelia-templates/default-twig:customer/edit.html.twig:366
  - thelia-templates/default-twig:customer/edit.html.twig:413
  - thelia-templates/default-twig:customer/edit.html.twig:462
  - thelia-templates/default-twig:customer/edit.html.twig:517
  - thelia-templates/default-twig:customer/edit.html.twig:570
  - thelia-templates/default-twig:customer/_kpi_band.html.twig:29
  - thelia-templates/default-twig:customer/_carts_section.html.twig:66
  - thelia-templates/default-twig:customer/_carts_section.html.twig:74
  - thelia-templates/default-twig:src/Service/Customer/CustomerCartsProvider.php:30
  - thelia-templates/default-twig:src/Service/Customer/CustomerCartsProvider.php:42
  - thelia-templates/default-twig:src/Service/Customer/CustomerCartsProvider.php:55
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:248
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:586
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:820
  - thelia-templates/default-twig:src/Repository/CustomerRepository.php:582
  - thelia-templates/default-twig:src/Repository/OrderRepository.php:62
  - thelia-templates/default-twig:src/Service/Customer/CustomerOverviewProvider.php:47
  - thelia-templates/default-twig:src/Service/Customer/CustomerOverviewProvider.php:98
  - thelia-templates/default-twig:src/Service/Customer/CustomerListRowPresenter.php:96
  - thelia-templates/default-twig:src/Service/Customer/CustomerListRowPresenter.php:106
  - thelia-templates/default-twig:src/Service/Customer/CustomerPaymentMethodsProvider.php:36
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2493
---

A customer page gathers on one screen what the store knows about the customer: contact details, orders, addresses and cart. It helps, for example, when a customer phones about an order: you see right away what they bought and at which address.

**Before you start:** you need an administrator account that is allowed to view customers. Without the right to view orders, the page shows neither the purchase figures nor the list of orders.

## Step 1: open the page

1. In the left menu, click **Customers**, then **Customers**.
2. Click the customer's **Reference** (for example `CUS000000000003`) or their name.

![The customer list, with a customer reference highlighted](../../../../assets/captures/en/customers/read-customer/open.png)

To find a customer in a long list, see [Find a customer](/en/customers/find-customer/).

## Step 2: read the header

The page opens with the title **Edit customer**, followed by the customer's name and reference. A customer who ordered without creating an account also carries the mark **Ordered without creating an account**.

To the right of the title, there are three buttons and two arrows:

- **Send a password reset link**: see [Send a password reset link](/en/customers/send-password-link/). The button is not offered for a customer without an account.
- **Account**: the customer's credit balance, see [Credit or debit a customer by hand](/en/customers/credit-a-customer/). It only appears if your account has this right.
- **Create a quote**: creates a quote for this customer. It is not offered for a customer without an account.
- The **<** and **>** arrows open the previous or the next customer, in reference order. They ignore the search and filters of the list.

![The page header](../../../../assets/captures/en/customers/read-customer/sheet.png)

## Step 3: read the overview

Six tiles sum up the customer. Hover over the small **i** of a tile to read its definition.

![The overview tiles](../../../../assets/captures/en/customers/read-customer/overview.png)

| Tile | What it shows |
|---|---|
| **Total spent** | The customer's revenue: the sum of their orders. |
| **Orders** | The number of counted orders. A note such as **1 more left out** tells how many orders are not counted. |
| **Average basket** | The total spent divided by the number of counted orders. The average basket is the average spend per order. |
| **First order** | The date of the first counted order. **Never** if the customer has none. |
| **Last order** | The date of the last counted order. |
| **Customer since** | The age of the account (days, months or years), with its creation date below. **Less than a day** for an account created today. |

Only paid orders, orders being processed and sent orders are counted. Cancelled, refunded and unpaid orders are left out: this is the same rule as on the dashboard.

## Step 4: read the contact details

Under the overview, the form shows what the store has recorded about the customer. It is the same form that is used to edit them, see [Create or edit a customer by hand](/en/customers/create-customer/).

![The page form](../../../../assets/captures/en/customers/read-customer/form.png)

It is split into cards:

- **Personal information**: title (**Title**), first name, last name and email address.
- **Reset password**: two fields to fill in only if you want to give the customer a new password yourself.
- **Default address**: the customer's main address, the one the store offers first for their orders.
- **Contact**: landline and mobile number.
- **Business**: the company name, its registration number (in France, the SIRET) and its VAT number, for a business customer.
- **Tags**: the keywords you put on the customer, see [Sort customers with tags](/en/customers/tag-customers/).
- **Preferences**: language, discount, reseller box and customer group (see [Create customer groups](/en/customers/customer-groups/)).

The bottom of the right column shows the registration date: **Registered on**. The country and customer group choice lists in this form appear in the store's default language, English here (**France metropolitan**, **Default customer group**), whatever the language of the back office.

## Step 5: read the addresses

Under the form, the **Addresses** section lists all the customer's addresses. The number next to the title is their total. The address marked **Default** is their default address.

![A customer's addresses](../../../../assets/captures/en/customers/read-customer/addresses.png)

A customer can have several addresses, for example one for delivery and one for billing. To add or edit them, or to change the default address, see [Manage a customer's addresses](/en/customers/customer-addresses/).

## Step 6: read the orders

The **Orders** section lists the customer's orders, from the most recent to the oldest: **Reference**, **Date**, **Status** and **Total**. It shows all orders, including unpaid ones, whereas the overview tiles do not count them. A page holds 20 orders, with pagination below.

1. Click an order reference, or the eye in the **Actions** column, to open the order.

![A customer's orders](../../../../assets/captures/en/customers/read-customer/orders.png)

The order statuses in this list (**Not paid**, **Paid**, **Sent**) appear in the store's default language, whatever the language of the back office.

## Step 7: read the carts

A cart is the selection of products a customer has set aside before ordering. The **Carts** section is collapsed: click its title to open it.

![A customer's carts](../../../../assets/captures/en/customers/read-customer/carts.png)

- **Cart in progress**: the cart the customer used in the last 24 hours, with the date of its last activity and the total excluding tax (**excl. tax**, that is without VAT). Click a product name to open its page. A free or discounted product carries the mark **Offered** or **Promo**.
- **Abandoned carts**: the carts the customer did not turn into an order and has not touched for more than 24 hours.

The store deletes carts without an order after a number of days (60 by default, the duration shown at the bottom of the section): an older cart can no longer be displayed.

## Step 8: spot the other sections

Other sections complete the page, depending on your account's rights. **Company**, **Payment methods** and **Subscriptions** sit between the addresses and the orders; **Personal data** is the last section of the page.

- **Company**: the company the customer is attached to (business account) or **This customer belongs to no company.**
- **Payment methods**: the payment methods the customer saved in your store, for example a card. On the demo, the section shows **This customer has no saved payment method.**
- **Subscriptions**: the customer's subscriptions.
- **Personal data**: downloading the customer's data and anonymizing it, see [Export or anonymize a customer's data (GDPR)](/en/customers/personal-data/).

![The saved payment methods](../../../../assets/captures/en/customers/read-customer/payment-methods.png)

![The personal data section](../../../../assets/captures/en/customers/read-customer/personal-data.png)

A module can add its own sections to the page.

## The result

You now have the customer's full profile in front of you: what they spent, their contact details, addresses and carts. To change a piece of information, edit it in the form, then click **Save** at the bottom of the form.
