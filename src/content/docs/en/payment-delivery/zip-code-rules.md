---
translatedFrom: '6f82178d387a'
title: Limit a shipping zone by postal code
description: Refuse or allow only certain postal codes in a shipping zone, for example to avoid delivering to Corsica.
sidebar:
  order: 90
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:payment-delivery/zip-code-rules
  - capture:payment-delivery/create-shipping-zone
  - thelia-templates/default-twig:configuration/index.html.twig:61
  - thelia-templates/default-twig:configuration/area/list.html.twig:19
  - thelia-templates/default-twig:configuration/area/edit.html.twig:110
  - thelia-templates/default-twig:configuration/area/edit.html.twig:117
  - thelia-templates/default-twig:configuration/area/edit.html.twig:119
  - thelia-templates/default-twig:configuration/area/edit.html.twig:150
  - thelia-templates/default-twig:configuration/area/edit.html.twig:162
  - thelia-templates/default-twig:src/Controller/Configuration/AreaController.php:160
  - thelia-templates/default-twig:src/Controller/Configuration/AreaController.php:621
  - thelia-templates/default-twig:src/Controller/Configuration/AreaZipCodeRuleController.php:47
  - thelia-templates/default-twig:src/Controller/Configuration/AreaZipCodeRuleController.php:57
  - thelia-templates/default-twig:src/Controller/Configuration/AreaZipCodeRuleController.php:92
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2735
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2741
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ZipCode/ZipCodeRuleSet.php:20
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ZipCode/ZipCodeRuleSet.php:43
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ZipCode/ZipCodePattern.php:21
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ZipCode/ZipCodePattern.php:79
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ZipCode/AreaZipCodeRuleWriter.php:40
  - thelia/thelia:core/lib/Thelia/Model/AreaDeliveryModuleQuery.php:30
  - thelia/thelia:core/lib/Thelia/Model/AreaDeliveryModuleQuery.php:46
  - thelia/thelia:core/lib/Thelia/Model/AreaDeliveryModuleQuery.php:60
  - thelia/thelia:core/lib/Thelia/Core/Template/Loop/Delivery.php:105
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Service/DeliveryModuleEligibilityChecker.php:96
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Service/DeliveryModuleEligibilityChecker.php:98
  - thelia/thelia:core/lib/Thelia/Model/AreaZipCodeRuleQuery.php:82
  - thelia/thelia:core/lib/Thelia/Action/Area.php:119
  - thelia-templates/default-twig:configuration/area/edit.html.twig:118
  - thelia-templates/default-twig:src/Controller/Configuration/AreaController.php:530
  - thelia-templates/default-twig:src/Service/Shipping/ZipCodeFormat.php:33
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/ShippingFacade.php:285
  - thelia-templates/flexy:components/Organisms/Delivery/Base.html.twig:158
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:349
---

A shipping zone is a group of countries. With postal code rules, you keep the zone but remove some codes, or keep only a few. For example: deliver to mainland France except Corsica, or deliver only to Paris.

**Before you start:** you need a shipping zone and a delivery method attached to it (see [Create a shipping zone](/en/payment-delivery/create-shipping-zone/) and [Enable a delivery method](/en/payment-delivery/enable-delivery/)). A postal code is the number that identifies a town in an address, for example 75001.

## How the rules work

- With no rule, the zone accepts every postal code of its countries.
- An **Included** rule limits the zone to the codes it names. If you create several, a code must match one of them.
- An **Excluded** rule removes the codes it names. It always wins over an **Included** rule.
- A rule set for one country only counts for addresses in that country. The other countries of the zone are not affected.

Rules apply to the zone, so to every delivery method attached to it. The code tested is the one in the customer's delivery address. As long as the customer has no address, no rule is applied.

There is no rule by distance around an address, because only postal codes are compared.

## Step 1: open the zone

1. In the left menu, click **Configuration**.
2. In the **Shipping** group, click the **Shipping zones** card.
3. On the zone's row, for example **France**, click the edit button on the right, in the **Actions** column.

The zone page opens. Scroll down to the **Postal codes** block, under the list of countries.

![The Postal codes block of a zone, with an exclusion rule](../../../../assets/captures/en/payment-delivery/zip-code-rules/card.png)

The screenshot shows the demo **France** zone with one rule: the code `20*` is **Excluded**, for **France metropolitan**.

## Step 2: write the rule

Under the list of rules there are three fields and a button.

1. In **Postal codes**, enter the code or pattern. You can write it in three ways:
   - an exact code: `75001`
   - a pattern where `*` stands for any characters: `20*` means all codes that start with 20
   - a range of numeric codes, both ends included: `75001...75020`
2. In **Rule**, choose **Excluded** to remove these codes, or **Included** to keep only them.
3. In **Country**, leave **Every country of the zone**, or choose one country of the zone. In the **France** zone, you can for example target only **France metropolitan** and not Andorra or Monaco.

![Filled-in form: range 75001...75020, rule Included](../../../../assets/captures/en/payment-delivery/zip-code-rules/form-filled.png)

Spaces, hyphens and upper or lower case do not count: `sw1a 1aa` and `SW1A1AA` are the same code.

A range goes from one number to a greater or equal number of the same length: `01000...01999` works, `1000...01999` is refused.

A pattern is at most 50 characters long and must contain something other than `*`.

A country can only be chosen if it belongs to the zone. If the rule is refused, an error message appears and the form keeps what you entered.

## Step 3: save the rule

1. Click **Add the rule**.

The page reloads on the **Postal codes** block with the message **The postal code rule was added.** The rule appears in the list, with its **Included** or **Excluded** badge.

To remove it, click the trash button at the end of the row, then confirm in the window that opens. With no rule, the zone goes back to accepting every postal code of its countries.

If you remove a country from the zone, the rules written for that country are deleted with it. They do not come back if you add the country again.

## Two examples

- **Do not deliver to Corsica**: one rule `20*`, **Excluded**, country **France metropolitan**. Codes that start with 20 are refused, the others go through.
- **Deliver only to Paris**: one rule `75001...75020`, **Included**, **Every country of the zone**. Only these twenty codes are accepted.

You can combine both kinds: an **Included** rule `75*` and an **Excluded** rule `75020` accept every Paris code except 75020.

## What the customer sees

When choosing delivery, the customer is offered a delivery method only if one of the method's zones that cover their country accepts the postal code of their address.

This does not apply to a cart that contains only virtual products, for example files to download. Postal codes are then not checked.

A delivery method attached to two zones that cover the same country is offered as soon as one of the two accepts the code.

When no delivery method is possible because of the postal code, the store shows: **No carrier delivers to the postal code** followed by the code, then **Check it, or choose another delivery address.**

## A possible warning

A yellow box may appear in the **Postal codes** block, under the help text. It names the countries targeted by your rules whose postal codes are not fully checked: countries with no postal code format, countries where the postal code is not required, or a format that lets free text through (the letter `C` in the format means "any characters").

In that case, a postal code mistyped by the customer can slip past an **Excluded** rule. The postal code format is set in each country's record (see [Manage the countries you deliver to](/en/settings/countries/)).

## The result

The **Postal codes** block of the zone lists your rules. At checkout, only customers whose postal code meets these rules see the zone's delivery method.
