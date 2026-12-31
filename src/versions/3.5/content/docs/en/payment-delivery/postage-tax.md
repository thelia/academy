---
translatedFrom: '339dbcd7053b'
title: Choose the VAT applied to postage
description: Tell the store which tax rule applies to the delivery price, for the whole store or module by module.
sidebar:
  order: 80
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/postage-tax
  - thelia-templates/default-twig:configuration/index.html.twig:47
  - thelia-templates/default-twig:configuration/index.html.twig:49
  - thelia-templates/default-twig:configuration/tax-rule/list.html.twig:89
  - thelia-templates/default-twig:configuration/tax-rule/list.html.twig:94
  - thelia-templates/default-twig:configuration/tax-rule/list.html.twig:113
  - thelia-templates/default-twig:configuration/tax-rule/list.html.twig:136
  - thelia-templates/default-twig:configuration/tax-rule/list.html.twig:137
  - thelia-templates/default-twig:configuration/tax-rule/list.html.twig:139
  - thelia-templates/default-twig:configuration/tax-rule/list.html.twig:146
  - thelia-templates/default-twig:configuration/tax-rule/list.html.twig:167
  - thelia-templates/default-twig:src/Controller/Configuration/TaxRuleController.php:116
  - thelia-templates/default-twig:src/Controller/Configuration/TaxRuleController.php:332
  - thelia-templates/default-twig:src/Controller/Configuration/TaxRuleController.php:372
  - thelia-templates/default-twig:src/Service/Configuration/DeliveryModulePostageTaxRules.php:39
  - thelia-templates/default-twig:src/Service/Configuration/DeliveryModulePostageTaxRules.php:51
  - thelia-templates/default-twig:src/Service/Configuration/DeliveryModulePostageTaxRules.php:74
  - thelia-templates/default-twig:src/Service/Configuration/DeliveryModulePostageTaxRules.php:76
  - thelia-templates/default-twig:src/Service/Configuration/DeliveryModulePostageTaxRules.php:117
  - thelia/thelia:core/lib/Thelia/Module/OrderPostageBuilderTrait.php:28
  - thelia/thelia:core/lib/Thelia/Module/OrderPostageBuilderTrait.php:52
  - thelia/thelia:core/lib/Thelia/Module/OrderPostageBuilderTrait.php:80
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Enum/PostageTaxStrategy.php:46
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Service/PostageTaxBreakdownCalculator.php:202
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Service/PostageTaxBreakdownCalculator.php:218
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Service/PostageTaxBreakdownCalculator.php:73
  - thelia/thelia:core/lib/Thelia/Model/OrderPostage.php:88
  - thelia-modules/CustomDelivery:CustomDelivery.php:236
  - thelia-modules/CustomDelivery:Form/ConfigurationForm.php:126
---

Postage is the price of delivery. Like products, it can carry VAT. This tutorial shows how to tell the store which tax rule applies to it.

**Before you start:** you need back-office access with the right to edit taxes, and you need to know what a tax rule is (see [Set up VAT](/en/settings/tax-rules/)). At least one delivery method must be enabled (see [Enable a delivery method](/en/payment-delivery/enable-delivery/)).

## What happens with no setting

As long as no rule is chosen, and with the default choice in step 3, postage is charged without VAT, so the delivery price is the displayed price. This is the case on the demo store, where no rule is chosen.

As long as the store charges VAT, a message on the tax rules page names the modules concerned: **The postage of these modules is charged without VAT, for want of a tax rule**. Ignore it if your shipping is not taxed.

Each delivery method comes from a delivery module, for example **Custom Delivery**. For a delivery method, the rule used is the first one found in this order:

1. the rule chosen in the configuration of the delivery module itself, when it offers one;
2. the rule chosen for that module in step 2;
3. the rule chosen for the whole store in step 1.

## Step 1: choose a rule for the whole store

1. In the left menu, click **Configuration**.
2. In the **Taxes and accounting** group, click **Taxes and Tax rules**.
3. Scroll down to the heading **Tax rule for delivery modules**.
4. In the **Select a tax rule** list, choose a rule, for example **Default Tax Rule**.
5. Click **Save**.

![Choosing the tax rule for all delivery modules](../../../../assets/captures/en/payment-delivery/postage-tax/shop-default.png)

Under the list, the help text says: **Applied to the postage of every delivery module that has no rule of its own.**

To remove this rule, choose **Select a tax rule** again, then click **Save**.

## Step 2: choose a rule for a single delivery module

Do this step only if one delivery method needs different VAT from the others. For example, store pickup with no VAT on postage, while home delivery has it.

1. Further down, in the **Postage tax rule per delivery module** block, find the module's row.
2. In the **Tax rule** column, choose the rule you want.
3. Click **Save**.

![Postage tax rule, module by module](../../../../assets/captures/en/payment-delivery/postage-tax/per-module.png)

The table lists the enabled delivery modules. If there are none, it shows **No delivery module is activated.**

**Shop default** means the module follows the rule from step 1. This is the choice for both modules in the demo.

If a row shows the message **This module carries its own postage tax rule, which takes precedence.**, your choice in this table is ignored for that module. If the **Configure** link appears at the end of the message, click it to open the module's settings.

The **Custom Delivery** module also has its own list of tax rules, on its configuration page. If a rule is chosen there, it comes before this table and before step 1, and the module's row shows the message above. With **No taxes**, its postage stays without VAT whatever you choose here, and the table does not say so.

## Step 3: choose how tax is split on a mixed cart

A cart is mixed when it contains products with different VAT rates, for example one at 20% and another at 5.5%. The **Postage tax breakdown** block says which rate applies to postage in that case.

1. Scroll down to the heading **Postage tax breakdown**.
2. Select one of the three options.
3. Click **Save**.

![The three ways to split postage tax](../../../../assets/captures/en/payment-delivery/postage-tax/breakdown.png)

- **One rule for the whole postage**: the rule chosen in steps 1 and 2 applies to all the postage. This option is selected by default.
- **Split over the goods**: the postage is shared between the tax rules of the products in the cart, in proportion to their amount before tax.
- **Highest rate of the cart**: all the postage follows the highest rate in the cart.

With the last two options, postage is taxed according to the products in the cart, even if no rule is chosen in steps 1 and 2.

Example: a cart contains 80 € of products at 20% before tax and 20 € of products at 5.5% before tax, and postage is 10 € before tax.

- With **Split over the goods**, 8 € of postage is taxed at 20% and 2 € at 5.5%.
- With **Highest rate of the cart**, the whole 10 € is taxed at 20%.

The last two options change the VAT the store declares on mixed carts. A yellow message reminds you that they apply to orders placed from now on, and nothing is recalculated on existing orders. Ask your accountant before turning them on.

## The result

After each **Save**, the page reloads with your choice selected. It applies to the postage of orders placed afterwards.
