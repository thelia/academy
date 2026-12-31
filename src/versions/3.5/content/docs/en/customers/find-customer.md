---
translatedFrom: 'cea7f3c600ad'
title: Find a customer
description: Search for a customer by name, email or phone, or filter the customer list by purchases, registration date or country.
sidebar:
  order: 5
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:customers/find-customer
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:256
  - thelia-templates/default-twig:customer/list.html.twig
  - thelia-templates/default-twig:components/DataTable/DataTable.html.twig:59
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:83
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:118
  - thelia-templates/default-twig:src/Service/Customer/CustomerFilters.php:63
  - thelia-templates/default-twig:src/Service/Customer/CustomerFilters.php:128
  - thelia-templates/default-twig:src/Service/Customer/CustomerFilters.php:278
  - thelia-templates/default-twig:src/Service/Customer/CustomerFilters.php:350
  - thelia-templates/default-twig:src/Service/Customer/CustomerFilters.php:396
  - thelia-templates/default-twig:src/Service/Customer/CustomerFilters.php:409
  - thelia-templates/default-twig:src/Service/Customer/CustomerFilters.php:420
  - thelia-templates/default-twig:src/Service/Customer/CustomerPhoneSearch.php:31
  - thelia-templates/default-twig:src/Service/Customer/CustomerPhoneSearch.php:49
  - thelia-templates/default-twig:src/Service/Company/CompanyLinks.php:41
  - thelia-templates/default-twig:src/Service/Customer/CustomerListRowPresenter.php:143
  - thelia-templates/default-twig:src/Service/Customer/CustomerListRowPresenter.php:273
  - thelia-templates/default-twig:src/Repository/OrderRepository.php:62
  - thelia-templates/default-twig:src/Repository/CustomerRepository.php:494
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2493
---

The customer list gathers every account in your store. A search box and filters help you find one customer, or a group of customers, for example those who have already bought a lot.

**Before you start:** you need an administrator account that is allowed to view customers.

## Step 1: open the customer list

1. In the left menu, click **Customers**. A submenu opens.
2. In this submenu, click **Customers**.

![The Customers submenu](../../../../assets/captures/en/customers/find-customer/menu.png)

The list shows 25 customers per page, the most recently registered first. The number next to the **Customers** title is the total of customers that match the current search.

![The customer list and its search field](../../../../assets/captures/en/customers/find-customer/list.png)

## Step 2: search by word

1. In the **Search** field, type a word, for example `garcia`.
2. Click **Apply**.

![Searching for the word garcia](../../../../assets/captures/en/customers/find-customer/search.png)

The search looks at the customer's **Reference** (their number, such as `CUS000000000010`), last name, first name, email address and phone. Part of a word is enough: `gar` finds Garcia. Use one word at a time. The full `Carla García` finds nothing, so type `Carla` or `García`.

To search by phone, type at least 4 digits (the leading 0 does not count), with or without spaces: `0491 55` and `04 91 55 66 77` both find the same demo customer.

The search appears under the field in **Active filters**. Click the cross to remove it, or **Reset** to clear everything.

## Step 3: use the shortcuts

Three buttons at the top right of the list set up a ready-made view:

- **All customers**: every customer, with no filter. It is also the way back to the full list.
- **New this month**: customers who registered since the first day of the current month.
- **Top spenders**: customers with at least one counted order (see below), ranked from the highest to the lowest **Total spent**.

![The Top spenders shortcut](../../../../assets/captures/en/customers/find-customer/quick-filters.png)

**Total spent** is the customer's revenue, that is the sum of their orders. Only paid orders, orders being processed and sent orders count. Cancelled, refunded and unpaid orders are left out. The number in the **Orders** column follows the same rule, so it can be lower than the total number of orders the customer placed.

## Step 4: narrow down with advanced filters

1. Under the search field, click **Advanced filters**. The panel opens.
2. Set one or more filters.
3. Click **Apply**.

![The advanced filters panel](../../../../assets/captures/en/customers/find-customer/advanced.png)

Filters combine, and a customer must match every one you set.

| Filter | What it does | Example |
|---|---|---|
| **Newsletter** | **Subscribed**: customers signed up to your newsletter. **Unsubscribed**: all the others, including those who never signed up. | **Subscribed** to prepare a mailing |
| **Guest checkout** | **Guest**: customers who ordered without creating an account, or whose account is not yet activated. **Registered customer**: all the others. | **Guest** to spot customers without an account |
| **VAT verification** | **Verified address**: the customer has an address whose VAT number was recently verified. **No verified address**: the opposite. | **Verified address** for business customers in the European Union |
| **Phone** | Part of the number, in the **Partial number** field. | `0612` |
| **Registered between** | A start date and an end date. | from 11/01 to 11/30 |
| **Total spent** | A minimum and a maximum, in the store currency. | **Min**: `500` |
| **Number of orders** | A minimum and a maximum. | **Min**: `3` for loyal customers |
| **Country** | The country of one of the customer's addresses. | **France metropolitan** |
| **Language** | The customer's language. Click one or more languages. | **English** |
| **Customer title** | **Mr.**, **Mrs**, and so on. | **Mrs** |
| **Customer group** | The group the customer belongs to (see [Create customer groups](/en/customers/customer-groups/)). | **Default customer group** |
| **Sales rep** | The sales rep who looks after the customer. This filter only appears if your store has sales reps (see [Set up sales representatives](/en/customers/set-up-sales-representatives/)). | The name of a sales rep |

**Phone**, dates and amounts work like the others. Enter the value, then click **Apply**. For a field with two limits (**Total spent**, **Number of orders**), you can fill in only one of them: the empty limit is not applied.

The **Tags** filter offers the tags you have created. It shows **No tag available** until you create one. The **Company** filter only appears if your account is allowed to view companies.

## Step 5: read and remove active filters

Each filter you set appears in the **Active filters** line, above the table. The number in the **Advanced filters** button shows how many are set in the panel.

![Two active filters: a minimum total spent and a minimum number of orders](../../../../assets/captures/en/customers/find-customer/active-filters.png)

1. Click a filter in this line to remove it alone.
2. Click **Clear all** to remove every filter.

To sort the table, click the title of a column that has arrows: **Reference**, **Customer**, **Group**, **Total spent** or **Registered on**. A second click reverses the order.

On a laptop screen, the table is often wider than the screen. Scroll it to the right to see the last columns, such as the registration date. On a narrow screen, some columns (phone, company, last order, tags, sales rep) are not shown.

## The result

The table now shows only the customers you searched for. Click the **Reference** or the name of a customer to open their page, see [Read a customer page](/en/customers/read-customer/).
