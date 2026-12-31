---
translatedFrom: '83990ecc9f61'
title: Manage the countries you deliver to
description: Understand the list of countries, what putting a country online changes, the default country and the link with shipping zones.
sidebar:
  order: 80
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - thelia/thelia:core/lib/Thelia/Domain/Shipping/Service/DeliveryModuleEligibilityChecker.php:89
  - thelia-modules/VirtualProductDelivery:VirtualProductDelivery.php:43
  - capture:settings/countries
  - thelia-templates/default-twig:configuration/index.html.twig:59
  - thelia-templates/default-twig:configuration/country/list.html.twig
  - thelia-templates/default-twig:configuration/country/edit.html.twig
  - thelia-templates/default-twig:src/Controller/Configuration/CountryController.php:70
  - thelia-templates/default-twig:src/Controller/Configuration/CountryController.php:96
  - thelia-templates/default-twig:src/Controller/Configuration/CountryController.php:136
  - thelia-templates/default-twig:src/Form/Configuration/CountryType.php:61
  - thelia/thelia:core/lib/Thelia/Action/Country.php:97
  - thelia/thelia:core/lib/Thelia/Model/Country.php:105
  - thelia/thelia:core/lib/Thelia/Domain/Localization/Service/CountryService.php:32
  - thelia/thelia:core/lib/Thelia/Domain/Taxation/TaxEngine/TaxEngine.php:71
  - thelia/thelia:core/lib/Thelia/Form/AddressCreateForm.php:196
  - thelia/thelia:core/lib/Thelia/Form/AddressCountryValidationTrait.php:33
  - thelia-templates/flexy:src/Form/GuestCheckoutForm.php:273
  - thelia-templates/default-twig:src/Controller/Configuration/CountryController.php:200
---

This page lists the countries the store knows. You decide here which ones are offered to customers, for example for a delivery address, and which country is the default.

**Before you start:** you need an administrator account. You can follow the whole tutorial without saving anything.

## Step 1: open the list of countries

1. In the left menu, click **Configuration**.
2. In the **Shipping** group, click **Countries**.

![List of countries](../../../../assets/captures/en/settings/countries/list.png)

The list shows the **Country**, its **ISO-2**, **ISO-3** and **Numeric** codes (the country's official codes), its **Shipping zone** and two settings, **Online** and **Default**. If the table is wider than your screen, scroll it to the right to see these two columns, for example with the mouse wheel while holding the Shift key.

A yellow banner appears if some online countries have no shipping zone: "visible countries are not attached to any shipping zone and cannot be delivered to".

## Step 2: understand what "Online" means

**Online** matches the **This country is online** box on the country's form. An online country appears in the list of countries the customer picks from when entering an address, in their account or during an order without an account. An offline country does not appear there, so the customer cannot choose it.

Putting a country online is not enough to deliver to it. As the yellow banner says, you must also attach it to a shipping zone (see [Create a shipping zone](/en/payment-delivery/create-shipping-zone/)). Only an order made up entirely of virtual products, such as a file to download, needs no zone.

## Step 3: open a country's form

1. On the row of the country, for example **France metropolitan**, click the pencil button.
2. Read the settings in the **Options** section.

![Country form](../../../../assets/captures/en/settings/countries/edit.png)

- **This country is online**: see step 2.
- **Manages states**: the country has states or provinces to pick in the address.
- **This country uses a ZIP code**: the ZIP code entered in the address is checked against the **ZIP code format** (N for a digit, L for a letter, for example NNNNN for five digits).

Click **Cancel** to leave without changing anything.

## Step 4: understand the default country

The **Default** column marks the default country, and only one country is the default at a time. It is the reference when the store does not yet know where the customer is, for example to calculate the taxes of a visitor without an account (see [Set up VAT](/en/settings/tax-rules/)).

Clicking the round button of another country makes it the new default country.

## The result

You can read the list of countries, and you know what **Online** means and where the default country is set. If an online country is flagged without a zone, attach it to a shipping zone.
