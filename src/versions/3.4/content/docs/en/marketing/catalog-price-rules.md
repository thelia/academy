---
translatedFrom: '800ebfc3b4c3'
title: Apply a price rule to part of the catalog
description: Lower or fix the price of all the chairs, of a brand or of a material for a period, check the new prices before putting them online and set the order of the rules.
sidebar:
  order: 60
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:marketing/catalog-price-rules
  - thelia-templates/default-twig:_side_nav.html.twig:276
  - thelia-templates/default-twig:catalog-price-rule/list.html.twig:22
  - thelia-templates/default-twig:catalog-price-rule/list.html.twig:26
  - thelia-templates/default-twig:catalog-price-rule/list.html.twig:32
  - thelia-templates/default-twig:catalog-price-rule/list.html.twig:51
  - thelia-templates/default-twig:catalog-price-rule/list.html.twig:61
  - thelia-templates/default-twig:catalog-price-rule/list.html.twig:109
  - thelia-templates/default-twig:catalog-price-rule/list.html.twig:126
  - thelia-templates/default-twig:catalog-price-rule/edit.html.twig:70
  - thelia-templates/default-twig:catalog-price-rule/edit.html.twig:95
  - thelia-templates/default-twig:catalog-price-rule/edit.html.twig:142
  - thelia-templates/default-twig:catalog-price-rule/edit.html.twig:178
  - thelia-templates/default-twig:catalog-price-rule/edit.html.twig:243
  - thelia-templates/default-twig:catalog-price-rule/edit.html.twig:259
  - thelia-templates/default-twig:catalog-price-rule/edit.html.twig:299
  - thelia-templates/default-twig:catalog-price-rule/_preview.html.twig:13
  - thelia-templates/default-twig:src/Form/CatalogPriceRule/CatalogPriceRuleType.php:73
  - thelia-templates/default-twig:src/Form/CatalogPriceRule/CatalogPriceRuleType.php:91
  - thelia-templates/default-twig:src/Form/CatalogPriceRule/CatalogPriceRuleType.php:153
  - thelia-templates/default-twig:src/Form/CatalogPriceRule/CatalogPriceRuleType.php:170
  - thelia-templates/default-twig:src/Form/CatalogPriceRule/CatalogPriceRuleType.php:176
  - thelia-templates/default-twig:src/Service/CatalogPriceRule/CatalogPriceRuleEventFactory.php:38
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2409
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/Engine/PriceChainEvaluator.php:22
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/Engine/PriceEffectApplier.php:24
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/Engine/PriceEffectApplier.php:46
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/Engine/RuleEffect.php:44
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/Engine/PriceSegmentBuilder.php:19
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/Scope/ScopeMaterializer.php:156
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/Scope/CategoryCriterionResolver.php:41
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/RuleRepricer.php:40
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/RuleRepricer.php:42
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/CatalogPriceRuleDefinitionValidator.php:84
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/Conversion/SaleToPriceRuleConverter.php:28
  - thelia/thelia:core/lib/Thelia/Action/CatalogPriceRule.php:117
  - thelia/thelia:docs/catalog-price-rules.md:170
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/Scope/ScopeMaterializer.php:157
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/Scope/ProductCriterionResolver.php:28
  - thelia/thelia:core/lib/Thelia/Model/CatalogPriceRule.php:115
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/EffectivePriceResolver.php:107
  - thelia-templates/default-twig:src/Service/CatalogPriceRule/CatalogPriceRuleListPresenter.php:102
  - thelia-templates/default-twig:catalog-price-rule/list.html.twig:78
---

A price rule changes the price of a group of products that you describe, for example all the chairs, or all the wooden items of one brand. It follows your catalog: a product added later to the category benefits from the rule without you touching anything. For a list of products chosen one by one, a [promotion](/en/marketing/create-sale/) is more direct.

**Before you start:** you need an administrator account. The categories, brands or features you want to act on must already exist in the catalog.

## Step 1: create the rule

1. In the left menu, click **Tools**.
2. Click **Catalog price rules**.

The list shows the existing rules: their **Priority**, their **Effect** (for example 15% off), their dates, the number of **Products covered** and their state.

![List of catalog price rules, New rule button highlighted](../../../../assets/captures/en/marketing/catalog-price-rules/list.png)

3. Click **New rule**.
4. In **Rule name**, enter a name that lets you recognize it, for example `Chairs: 15% off this winter`. This field is required.
5. Click **Create and configure**.

![New rule window](../../../../assets/captures/en/marketing/catalog-price-rules/create-modal.png)

The rule is created switched off and no price changes in the store until you activate it. The settings screen opens. The **Description** field of the **General information** block is optional and is only for you. You can write in it, for example, `All the chairs, 15% off during the sales.`

## Step 2: choose the products concerned

The **Scope** block describes the products affected. You choose criteria, and a product is concerned if it meets all of them.

![Scope block, Chairs category selected](../../../../assets/captures/en/marketing/catalog-price-rules/scope.png)

1. In **Categories**, click **Chairs**. The **Filter...** field helps you find a category in a long list.
2. To also target a brand, a material or a color, click in the same way in **Brands**, **Feature values** or **Attribute values**. Hold Ctrl (Cmd on Mac) to choose several in the same list.

How the criteria combine:

- Between two lists, it is an "and". With the category **Chairs** and the brand **MAGIS**, only the chairs of this brand are concerned.
- Within one list, it is an "or". With **Chairs** and **Armchairs**, the rule takes the products of either.
- A list where nothing is selected limits nothing. If all the lists are empty, the rule covers the whole catalog.

A few details about the lists:

- **A category criterion also covers the categories below it** is ticked by default: a rule on a category also affects its subcategories. Untick it to target the category alone.
- **Feature values** gathers information about the product, for example the **Material** (**Wood**, **Leather**...).
- **Attribute values** limits the rule to the combinations carrying one of these values. A combination is a version of the same product, for example a chair in **Red**. Select **Red**: only the red versions change price.
- **Product templates** is used to target the products that use the same product page model.

### Name products one by one

The **Named products** section is used to choose products one by one. It combines with the other lists by an "and", so the rule covers only the ticked products that also meet the other criteria. For a rule on a list of products chosen one by one, leave the other lists empty.

The help text on the screen says that a named product is covered "whatever the other criteria say about it": in version 3.4, this is wrong.

1. In the category list of the section, click a category, for example **Armchairs**.
2. Click **Load products**.
3. Tick the products to include. Enter a reference or a title in **Reference or title** to find a product in the list.

The counter shows **0 product(s) named** as long as you have ticked nothing.

## Step 3: set the effect

The **Effect** block says what the rule does to the price.

![Effect block: percentage off, 15](../../../../assets/captures/en/marketing/catalog-price-rules/effect.png)

1. In **Effect**, choose one of the three possibilities:
   - **Percentage off**: takes a percentage off the price, for example 15%.
   - **Amount off, per currency**: takes a fixed sum off, for example 10 euros.
   - **Fixed price, per currency**: replaces the product price with the price you enter, for example 49 euros.
2. For a percentage, enter it in **Percentage taken off**: more than 0 and at most 100, for example `15`. The label says "optional" but it is required for this type of effect: saving is refused if it is empty, at 0 or above 100.
3. For an amount or a fixed price, enter one value per currency in **Value per currency, tax included** (one line per currency of the store, for example **EUR**). A currency left empty is not touched by the rule. A negative value is refused.

Amounts and fixed prices include tax, which is the price the customer pays. A price never goes below zero.

A new rule first offers 10%, so remember to change the figure.

## Step 4: set the period and the order

The **Parameters** block, on the right, sets the life of the rule.

![Parameters block: priority 10, start and end dates](../../../../assets/captures/en/marketing/catalog-price-rules/settings.png)

1. In **Start date**, enter the first moment, in the form `2027-01-06 00:00:00` (year, month, day, then time).
2. In **End date**, enter the end, for example `2027-02-02 23:59:59`. Without an end date, the rule runs until you deactivate it. An end before the start is refused.
3. Leave **Show the catalog price struck through next to the rule price** ticked to show the old price next to the new one, or untick it.

The dates apply by themselves, with no periodic check. On the end date, the original price comes back on its own.

### Several rules on the same product

A product can be covered by several rules. The **Priority** decides the order. The smallest is applied first, then the next, each starting from the price the previous one left. A new rule has priority 100.

Take a rule A (priority 10) that takes 15% off and a rule B (priority 20) that takes 5% off. A product at 100 euros goes to 85 euros with A, then to 80.75 euros with B. At equal priority, the rule created first goes first.

With **Stop examining the other rules once this one has applied**, the rule is the last one and the rules that follow are ignored for this product. This is useful for a fixed price that must not add up with another discount.

This priority concerns price rules only. The priority of coupons is set separately (see [Choose the order and stacking of promotions](/en/marketing/promotion-priority/)).

## Step 5: choose the customers concerned

The **Audience** block says who the price is for.

![Audience block: Everyone, Named customers only, Customer groups only](../../../../assets/captures/en/marketing/catalog-price-rules/audience.png)

- **Everyone**: the price applies to all visitors. This is the default choice.
- **Named customers only**: a list appears. Select at least one customer.
- **Customer groups only**: a list appears. Select at least one group (see [Create customer groups](/en/customers/customer-groups/)).

A reserved price is not recorded in advance. It is calculated for each customer at the moment they browse the store. Without the right to view customers, an administrator account cannot change this audience. A warning is shown instead and the current audience is kept when you save.

## Step 6: preview the prices

Before activating, check what the rule would give.

1. In the **Preview** block, click **Preview prices**.

![Preview: prices before and after the rule](../../../../assets/captures/en/marketing/catalog-price-rules/preview.png)

The sentence above the table says how many products and combinations the rule covers, here **14 product(s), 39 sale element(s)**. The table shows, for a sample, the **Reference**, the **Before (tax incl.)** price and the **After (tax incl.)** price. A greyed price is a price this rule does not change.

The preview starts from the form as it is on screen, so it works before saving and changes nothing.

## Step 7: activate the rule

1. In the **Parameters** block, tick **Turn this rule on**.
2. Click **Save** at the top right.

In the list, the **State** column gives the state of each rule: **Inactive**, **Scheduled** (activated, but its start date has not arrived), **Running** or **Expired** (its end date has passed). A **Scheduled** rule has no effect yet: prices change on the planned date.

To switch a rule off later, untick the box and save, or click its state in the **State** column of the list. A click on **Inactive** activates it.

Prices are recalculated when you save. If the rule affects more than 5,000 combinations (a store setting), the calculation is postponed and the list then shows **Prices pending** next to the rule.

The **Recompute pending prices** button, above the list, finishes this work right away. It is also used after a change of tax rate or currency, which puts the active rules back on hold.

## Delete a rule

In the **Actions** column of the list, the red button deletes the rule after confirmation. The products it covered go back immediately to the price they have without it, which is their catalog price if no other rule or promotion applies to them.

From the list of promotions, the **Convert to a catalog price rule** action (three-dot menu) creates deactivated rules equivalent to a promotion and leaves the promotion intact. You switch off one and activate the other yourself.

## The result

The rule appears in the list with its priority, its effect, its dates, the number of products covered and its state.

![The Chairs: 15% off this winter rule in the list](../../../../assets/captures/en/marketing/catalog-price-rules/result.png)

Once the rule is active and its period is open, the covered products show the new price in the store. The rule also replaces the promotional price of a [promotion](/en/marketing/create-sale/) wherever the store shows one.

Exceptions: a promotion reserved for a customer, or for their group, wins for them if it gives a lower price. For a customer whose group has its own prices or a group discount, the lowest price applies.
