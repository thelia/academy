---
translatedFrom: 'f63db3a1bd57'
title: Set up a sales representative and give them a customer portfolio
description: Mark an administrator as a sales representative, assign them customers, a group or a company, and see what they get in the back office.
sidebar:
  order: 35
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:customers/set-up-sales-representatives
  - thelia/thelia:CHANGELOG.md:115
  - thelia/thelia:docs/sales-rep-impersonation.md
  - thelia/thelia:core/lib/Thelia/Domain/Sales/Service/PortfolioResolver.php:68
  - thelia-templates/default-twig:configuration/administrator/portfolio.html.twig:25
  - thelia-templates/default-twig:configuration/administrator/portfolio.html.twig:40
  - thelia-templates/default-twig:configuration/administrator/portfolio.html.twig:79
  - thelia-templates/default-twig:configuration/administrator/portfolio.html.twig:110
  - thelia-templates/default-twig:configuration/administrator/portfolio.html.twig:146
  - thelia-templates/default-twig:src/Controller/Configuration/AdministratorPortfolioController.php:34
  - thelia-templates/default-twig:src/Service/Sales/PortfolioWriter.php:46
  - thelia-templates/default-twig:src/Service/Sales/PortfolioWriter.php:90
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:572
  - thelia-templates/default-twig:customer/list.html.twig:385
  - thelia-templates/default-twig:customer/list.html.twig:471
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:5249
---

A sales representative is an administrator who only sees their own customers. For example, Camille follows about ten business customers and finds their orders and quotes, with no access to the other customers of the shop.

**Before you start:** you need an administrator account that can edit administrators, and an administrator account already created for the representative (see [Create an administrator](/en/settings/admin-users/)). This tutorial uses Camille Martin, login `camille`.

As long as no administrator is marked as a sales representative, nothing changes and every administrator sees every customer.

## Step 1: open the administrator's portfolio

1. In the menu on the left, click **Configuration**. In the **Team and access** group, click **Administrators**.
2. Open Camille's sheet.
3. Click the **Portfolio** tab. The number next to its name is the number of her assignments.

![The Portfolio tab of an administrator's sheet](../../../../assets/captures/en/customers/set-up-sales-representatives/portfolio-tab.png)

## Step 2: mark the administrator as a sales representative

1. In the **Sales representative** card, click **Mark as a sales representative**.
2. The marker changes from **No** to **Yes**.

![The Sales representative card, with its button](../../../../assets/captures/en/customers/set-up-sales-representatives/marker.png)

From then on, Camille only sees her portfolio, still empty. The marker decides alone: an administrator marked as a sales representative is bounded even without a profile, that is, even with all rights. To give the full view back, click **Stop being a sales representative**.

## Step 3: assign a customer group or a company

1. For a group, choose it in **Choose a customer group**, then click **Add**.
2. For a company, type its name or its SIRET in **Search a company** (3 characters at least), click **Search**, then click **Add** on the right line.

![The Add a customer group and Add a company cards](../../../../assets/captures/en/customers/set-up-sales-representatives/add-group-company.png)

The portfolio follows its members: a customer who joins the group, or a buyer attached to the company, enters the portfolio with no other step.

## Step 4: assign customers one by one

1. In **Add customers**, type a name, an e-mail address or a reference (3 characters at least), then click **Search**.
2. Tick the customers you want. The search shows 20 at most, so refine it to reach the others.
3. Click **Add the selected customers**. The message **Select 100 customers at most at once.** stops you above 100.

![The Add customers card, with a search result](../../../../assets/captures/en/customers/set-up-sales-representatives/add-customers.png)

## Step 5: review and remove assignments

The **Assignments** table lists each line with its **Type** (**Customer**, **Customer group** or **Company**).

![The assignments table](../../../../assets/captures/en/customers/set-up-sales-representatives/assignments.png)

To remove a line, click the bin icon at the end of the line, then confirm with **Remove**. The customers it covered leave the portfolio, unless another assignment still covers them.

## Step 6: check in the customer list

In the menu, click **Customers**, then **Customers**. The **Sales rep** column gives the portfolio of each customer. The **Sales rep** filter in the **Advanced filters** keeps only the customers of one representative.

![The customer list with its Sales rep column](../../../../assets/captures/en/customers/set-up-sales-representatives/customer-list.png)

A customer the representative creates themselves enters their portfolio.

## What the representative sees

A customer out of the portfolio does not exist for them: it is in no list, no search and no count, and the direct address of its sheet or its orders answers "not found". Quotes, carts, returns, subscriptions, reports, exports and the administration API follow the same rule.

Two screens are hidden from them: the conversion funnel, which counts the carts of the whole shop, and the scheduled reports. The VAT by country export is refused to them as well.

The portfolio does not bound everything. With the right on companies, a representative reads and edits every company of the shop, and the portfolio only narrows their buyers. The newsletter screen is not bounded either, but no profile holds its right until an administrator gives it. Remove these rights from the profile of a representative who should not see everything.

## The result

Camille signs in and only sees the customers, orders and quotes of her portfolio. Rights stay those of her profile, and the portfolio only bounds the customers they apply to.

For her to open the shop in place of a customer, see [Act on behalf of a customer](/en/customers/act-on-behalf-of-a-customer/).
