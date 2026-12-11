---
translatedFrom: '005687e70aaa'
title: Set up the checkout steps
description: Choose whether the order is placed on one screen or step by step, and see which steps the store asks for.
sidebar:
  order: 114
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:settings/checkout-steps
  - thelia-templates/default-twig:configuration/index.html.twig:49
  - thelia-templates/default-twig:configuration/checkout-step/list.html.twig:23
  - thelia-templates/default-twig:configuration/checkout-step/list.html.twig:49
  - thelia-templates/default-twig:configuration/checkout-step/list.html.twig:59
  - thelia-templates/default-twig:src/Controller/Configuration/CheckoutStepController.php:56
  - thelia-templates/default-twig:src/Controller/Configuration/CheckoutStepController.php:120
  - thelia-templates/default-twig:src/Controller/Configuration/CheckoutStepController.php:134
  - thelia-templates/default-twig:src/Controller/Configuration/CheckoutStepController.php:150
  - thelia-templates/default-twig:src/Controller/Configuration/CheckoutStepController.php:278
  - thelia-templates/default-twig:src/Form/Configuration/CheckoutDisplayModeType.php:44
  - thelia-templates/default-twig:components/DataTable/cells/toggle.html.twig:10
  - thelia-templates/default-twig:assets/controllers/bo-sortable_controller.js:192
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:204
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Enum/CheckoutDisplayMode.php:25
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Enum/CheckoutDisplayMode.php:28
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/CheckoutStepConfigurationService.php:39
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/CheckoutStepConfigurationService.php:63
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/CheckoutStepConfigurationService.php:263
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/CheckoutTunnelShape.php:60
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/CheckoutProgressionService.php:173
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/CheckoutValidationService.php:31
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/Step/DeliveryStepProvider.php:44
  - thelia/thelia:core/lib/Thelia/Domain/Checkout/Service/Step/DeliveryStepProvider.php:49
  - thelia/thelia:core/lib/Thelia/Domain/Company/Checkout/CompanySpendingStepProvider.php:65
  - thelia/thelia:core/lib/Thelia/Domain/Credit/Checkout/OnAccountCreditStepProvider.php:69
  - thelia/thelia:core/lib/Thelia/Model/Cart.php:452
  - thelia-templates/flexy:src/Service/CheckoutStepRouteResolver.php:72
  - thelia-templates/flexy:checkout-onepage.html.twig:9
---

The checkout is the series of screens your customers go through to buy, from the cart to the confirmation. This tutorial shows how to choose how it is displayed and how to read the list of its steps.

**Before you start:** you need an administrator account. You test the settings by placing an order from the store, with a test cart.

## Step 1: open the page

1. In the left menu, click **Configuration**.
2. In the **Order path** group, click **Checkout steps**.

![Checkout steps card in the configuration](../../../../assets/captures/en/settings/checkout-steps/menu.png)

The **Checkout steps management** page opens.

![Checkout steps management page](../../../../assets/captures/en/settings/checkout-steps/page.png)

## Step 2: choose the layout

The **Checkout layout** block sets how the steps are presented. It does not change the steps asked of the customer.

1. In the **Checkout layout** list, choose one of the two options:
   - the one that starts with **In steps** ("one screen per step"): the customer moves from one screen to the next, from the cart to the confirmation. This is the default setting.
   - the one that starts with **One page** ("all steps one under the other"): the customer sees all the steps on the same screen, one under the other. Only the confirmation, which appears once the order is placed, keeps its own screen.
2. Click **Save**.

![Checkout layout list and Save button](../../../../assets/captures/en/settings/checkout-steps/layout.png)

This setting applies to the whole store. The Flexy theme can display both layouts. If your store uses another theme, place a test order after the change.

## Step 3: read the list of steps

The table lists the steps in the order the customer goes through them. Its columns:

- **Position**: the rank of the step.
- **Checkout step**: its name, for example **Your cart** or **Delivery**.
- **Code**: its technical name, which you do not need to change.
- **Mandatory**: a tick means the store cannot sell without this step. You cannot turn it off.
- **Active**: a tick means the step is shown to the customer.

Three steps are always present: **Your cart** first, **Payment** second to last, **Confirmation** last. They cannot be moved out of that place or turned off.

Two lines show a technical name instead of a readable one: `company.spending_limit` and `credit.on_account`. They are checks. The first verifies that a customer attached to a company is allowed to order for it. The second verifies that a customer who pays on account stays within the limit granted to them. They apply only to the customers concerned and have no effect for the others: leave them as they are.

## Step 4: change the order of a step

1. Hover over the handle at the left of the line.
2. Drag the line to its new place, then release.

The page reloads and the new position is saved without another click. A move that would take **Your cart**, **Payment** or **Confirmation** out of place is refused, and an error message appears.

## Step 5: turn off a step

1. In the **Active** column of the line, click the tick.

The change is saved at once, without confirmation. To turn the step back on, click the icon in the **Active** column again.

On a basic store, only the **Delivery** line can be turned off: all the others are mandatory. Turning off a step removes its screen, not its check. When the order is validated, the store still checks what the step used to check, for example that a valid delivery is chosen. Place a full test order before letting a customer buy with a step turned off.

A step can also be skipped without you doing anything. **Delivery** does not appear for a cart that contains only virtual products, meaning downloadable products with no weight.

## The result

Your customers go through the steps in the order of the list, on one screen per step or on a single page depending on your choice. A test order from the store lets you check it.
