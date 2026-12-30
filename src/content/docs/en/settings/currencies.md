---
translatedFrom: 'd2c687efb4e0'
title: Manage currencies
description: "Understand the store's currencies, their exchange rate, the default currency and what the customer sees."
sidebar:
  order: 70
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/currencies
  - thelia-templates/default-twig:configuration/currency/list.html.twig
  - thelia-templates/default-twig:configuration/currency/_form_fields.html.twig
  - thelia-templates/default-twig:src/Controller/Configuration/CurrencyController.php:67
  - thelia-templates/default-twig:src/Controller/Configuration/CurrencyController.php:215
  - thelia-templates/default-twig:src/Form/Currency/CurrencyType.php:62
  - thelia/thelia:core/lib/Thelia/Action/Currency.php:100
  - thelia/thelia:core/lib/Thelia/Action/Currency.php:112
  - thelia/thelia:core/lib/Thelia/Action/Currency.php:125
  - thelia/thelia:core/lib/Thelia/Action/Currency.php:134
  - thelia/thelia:core/lib/Thelia/Config/Resources/parameters/messenger.php:49
  - thelia/thelia:core/lib/Thelia/Config/Resources/services/providers/currency.php:28
  - thelia/thelia:core/lib/Thelia/Core/Template/Helper/FormatService.php:70
  - thelia/thelia:core/lib/Thelia/Action/Currency.php:87
  - thelia/thelia:core/lib/Thelia/Core/Template/Loop/ProductSaleElements.php:261
  - thelia/thelia:core/lib/Thelia/Core/EventListener/RequestListener.php:232
  - thelia-templates/flexy:components/Organisms/CurrencySelect/Base.php:43
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/DefaultCurrencySwitch.php:1
---

A currency is the money your prices are shown in, for example the euro or the US dollar. To show your prices in dollars as well, make the **United States Dollar** currency **Visible**, and your customers will be able to see prices in that currency.

**Before you start:** you need an administrator account. You enter your prices in one currency only, the default currency, and the store calculates the others.

## Step 1: open the list of currencies

1. In the left menu, click **Configuration**.
2. In the **Your store** group, click **Currencies**.

![List of currencies](../../../../assets/captures/en/settings/currencies/list.png)

The **Currencies management** page lists every currency the store knows. Each row shows the **Name**, the **ISO 4217** code (three letters, for example EUR or USD), the **Symbol** and the **Exchange rate**.

## Step 2: understand the exchange rate

The exchange rate says how much one unit of the default currency is worth in this currency. With the euro as default and a rate of 1.26 for the dollar, a 10 euro product is shown at 12.60 dollars. The default currency has a rate of 1, which **Update rates** sets back to 1.

You do not need to enter your product prices again, because the store multiplies the price in the default currency by the rate. However, if you entered a price by hand for this currency on the product, the store uses it as is.

To view or correct a rate:

1. On the row of the currency, for example **United States Dollar**, click the pencil button.
2. Read the **Exchange rate** field. Its help text gives the rule: price in default currency × rate = price in this currency.

![Currency edit form](../../../../assets/captures/en/settings/currencies/edit.png)

The form also contains the **Name**, the **Locale** (language code, for example fr_FR), the **ISO 4217 code**, the **Symbol** and the **Format**. In **Format**, **%n** is the number, **%s** the symbol and **%c** the code: **%n %s** displays "12.60 $", **%s%n** displays "$12.60".

Click **Cancel** to close the form without changing anything.

## Step 3: update the rates

By default, rates do not update by themselves. The **Update rates** button at the top of the list fetches today's rates for every currency except the default one. The rates come from the European Central Bank's daily file.

1. Click **Update rates**.
2. If a message says **No exchange rate could be fetched for:** followed by a list of currencies, for example "Lei (MDL)", those currencies have no published rate. Their rate has not changed, so correct it by hand.

Warning: this update overwrites every rate it fetches, including the ones you entered by hand.

An automatic update exists, but it is turned off by default. To turn it on, ask the person who manages your server.

## Step 4: choose what customers see

In the list, two columns decide the role of each currency.

- **Visible**: the currency is offered to customers. A currency that is not visible stays in the list but is not offered.
- **Default**: the currency in which you enter your prices. Clicking the round button on another row changes the default currency and immediately starts an update of all the rates. That currency is also made visible.

When you change the default currency, the store converts at the current rate the product prices that followed the exchange rate, and the discounts of the public sales based on those prices. It therefore keeps selling at the same prices.

It does not convert the amounts entered without a currency:

- promo codes;
- shipping costs and gift wrappings;
- fixed-amount taxes;
- company limits;
- module thresholds.

Check them after the change, because they are now read in the new currency. A message reminds you to do so.

The default currency cannot be hidden or deleted. To delete another currency, use the trash button on its row.

In the store, the customer sees a currency selector in the header, for example "€ EUR". It only appears if at least two currencies are **Visible**. When the customer chooses a currency, the prices displayed are converted. A fixed amount entered in the default currency, such as that of a promo code, a gift wrapping or a tax, is converted at the rate of the cart's currency.

## The result

You know which currencies the store offers, how a converted price is calculated and how to refresh the rates. To set a product's price, see [Set the price, VAT and stock of a product](/en/catalog/set-price-stock/).
