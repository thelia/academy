---
translatedFrom: 'e17ef040029c'
title: Set up VAT (taxes and tax rules)
description: Understand the difference between a tax and a tax rule, and apply 20% VAT to your products.
sidebar:
  order: 10
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/tax-rules
  - thelia-templates/default-twig:configuration/tax-rule/list.html.twig:22
  - thelia-templates/default-twig:configuration/tax-rule/_tax_create_modal.html.twig:14
  - thelia-templates/default-twig:configuration/tax-rule/_matrix.html.twig:141
  - thelia-templates/default-twig:configuration/tax-rule/_matrix.html.twig:159
  - thelia-templates/default-twig:configuration/tax-rule/_matrix.html.twig:167
  - thelia-templates/default-twig:assets/controllers/bo-tax-rule-matrix_controller.js:135
  - thelia-templates/default-twig:assets/controllers/bo-tax-rule-matrix_controller.js:278
  - thelia-templates/default-twig:assets/controllers/bo-tax-rule-matrix_controller.js:420
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:877
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:203
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:38
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:332
  - thelia-templates/default-twig:catalog/product/_combinations_tab.html.twig:692
  - thelia-templates/default-twig:src/Controller/Catalog/ProductController.php:190
  - thelia-templates/default-twig:configuration/tax-rule/_matrix.html.twig:16
  - thelia/thelia:core/lib/Thelia/Action/ProductSaleElement.php:134
  - thelia/thelia:core/lib/Thelia/Domain/Taxation/TaxEngine/Calculator.php:398
  - thelia/thelia:core/lib/Thelia/Model/TaxRuleQuery.php:84
  - thelia/thelia:core/lib/Thelia/Action/TaxRule.php:89
  - thelia-templates/default-twig:configuration/tax-rule/edit.html.twig:25
  - thelia-templates/default-twig:catalog/product/_create_modal.html.twig:58
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:90
  - thelia-templates/default-twig:src/Controller/Configuration/TaxRuleController.php:306
  - thelia/thelia:core/lib/Thelia/Domain/Taxation/TaxEngine/TaxType/PricePercentTaxType.php:36
  - thelia/thelia:core/lib/Thelia/Domain/Taxation/TaxEngine/TaxType/PricePercentTaxType.php:52
---

VAT is the tax added to a product's price excluding tax to give the price including tax. This tutorial explains how Thelia calculates it and how to apply it, for example 20% on all your products.

**Before you start:** you need an administrator account (see [Discover the back office](/en/getting-started/back-office-tour/)). The demo store already contains taxes and rules, so you have nothing to create to apply 20%.

If you sell to consumers in other countries of the European Union, also read [Choose your VAT regime and follow the one-stop shop](/en/settings/vat-regime-oss/).

## Tax and tax rule

- **A tax** is a calculation. Example: **French 20% VAT** adds 20% of the product price.
- **A tax rule** is a set of taxes, country by country. Example: the rule says that, for France, the 20% tax applies.
- **A product** is attached to a tax rule, never directly to a tax.

To change the VAT on your products, you therefore switch to another rule, or change what the rule contains.

## Step 1: open the tax rules

1. In the left menu, click **Configuration**.
2. In the **Taxes and accounting** group, click **Tax rules**.

The screen shows two help sentences, then two lists.

![Taxes list](../../../../assets/captures/en/settings/tax-rules/list.png)

The **Taxes** list holds the calculations. In the demo, these are **French 20% VAT** and **French 10% VAT**.

![Tax rules list](../../../../assets/captures/en/settings/tax-rules/list-rules.png)

The **Taxes and Tax rules** list holds the rules. The **Default** badge marks the default rule, here **Default Tax Rule**. The star icon on another row sets it as the default rule.

## Step 2: see what a rule contains

1. In the **Taxes and Tax rules** list, click the pencil on the **Default Tax Rule** row.
2. Click the **Taxes** tab.
3. In **Choose a country**, choose **France metropolitan**.

Choosing the country selects the configuration that covers it, here **Configuration #1 (1 Countries)**.

![Choosing the configuration and the country](../../../../assets/captures/en/settings/tax-rules/rule-country.png)

Further down, in the **Taxes configuration** block, the left column holds the tax applied, **French 20% VAT**. **French 10% VAT** is in **Available taxes**, so it is not applied.

![Taxes applied by the rule](../../../../assets/captures/en/settings/tax-rules/rule-taxes.png)

If you opened the rule only to look at it, click **Taxes rules** in the breadcrumb at the top to leave without changing anything.

## Step 3: attach the rule to a product

Each product carries a **Tax rule**. You choose it when you create the product.

1. In the left menu, click **Catalog**.
2. Click **Products**.
3. Click **Add a new product**. The **Create a new product** window opens.
4. In **Tax rule**, choose the rule to apply, for example **Default Tax Rule**.

This list shows the rule names in the interface language.

![Tax rule field when creating a product](../../../../assets/captures/en/settings/tax-rules/product-modal.png)

The price entered in **Base price (excluding taxes)** is a price excluding tax, and the chosen rule is used to calculate the price including tax. Creating a product in full is described in [Create a product](/en/catalog/create-product/).

To change the rule of an existing product, open it, then the **Prices & stock** tab. The **Tax rule** field is above the table and is saved with **Save changes**. A product without combination (no sizes or colors) is set in the same place.

## Step 4: create a tax (if needed)

Only create a tax if no existing tax fits, for example for a 5.5% rate.

1. In the **Taxes** list, click **Create a new tax**.
2. In **Title**, enter for example `5.5% VAT`.
3. In **Type**, choose **Percentage of the product price**.
4. In **Percent**, enter the rate, for example `5.5`.
5. Click **Create this tax**.

The **Constant amount** type adds a sum instead of a percentage. You enter it in the default currency, and the store converts it for carts in another currency.

![Tax creation window](../../../../assets/captures/en/settings/tax-rules/tax-modal.png)

The tax is not applied to any product until it is placed in a rule.

## Step 5: put a tax in a rule

1. Open the rule with the pencil, then the **Taxes** tab.
2. In **Choose a country**, choose the country concerned, for example **France metropolitan**.
3. Drag the tax from **Available taxes** to **Manage the tax rules application order**. Dropped on an existing group (the **Drop tax here** area), it joins that group. Dropped on **Drop tax here to create a tax group**, it forms a new group, placed below.
4. Click **Apply**.
5. In the **Update tax rule taxes** window, click **Save tax rule taxes**.

The change applies to all the countries of the configuration. If the country you chose has no configuration in the rule yet, the configuration shown does not change. This tutorial does not cover that case.

For a country divided into states or provinces, **Choose a country** offers **all states** and each state. A state that has its own configuration uses its taxes instead of those of the country, and the others keep those of the country.

The taxes in one group each apply to the starting price. The groups apply from top to bottom, and the price obtained by one group becomes the starting price of the next.

A second VAT placed in the same rule does not replace the first, but adds to it. For a reduced rate, you therefore need a separate rule, like **French 10% VAT (France only)** in the demo.

## VAT on shipping costs

The VAT on shipping costs is set separately, below the list of rules, in **Tax rule for delivery modules**. A warning there names the delivery methods charged without VAT because they have no rule. See [Choose the VAT applied to postage](/en/payment-delivery/postage-tax/).

## The result

Your products are attached to a rule, and the rule contains the 20% tax for France. The price of a product including tax is its price excluding tax plus this VAT.
