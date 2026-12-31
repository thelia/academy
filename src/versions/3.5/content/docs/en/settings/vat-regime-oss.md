---
translatedFrom: '906393ea3624'
title: Choose your VAT regime and follow the one-stop shop threshold
description: Tell Thelia how to tax consumers in other countries of the European Union, watch the 10,000 EUR threshold and read the VAT by country for your return.
sidebar:
  order: 11
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/vat-regime-oss
  - thelia/thelia:docs/one-stop-shop.md
  - thelia-templates/default-twig:src/Form/Configuration/ConfigStoreType.php:321
  - thelia-templates/default-twig:src/Form/Configuration/ConfigStoreType.php:333
  - thelia-templates/default-twig:src/Form/Configuration/ConfigStoreType.php:507
  - thelia-templates/default-twig:configuration/store/index.html.twig:61
  - thelia-templates/default-twig:configuration/index.html.twig:50
  - thelia-templates/default-twig:configuration/one-stop-shop/index.html.twig:47
  - thelia-templates/default-twig:configuration/one-stop-shop/index.html.twig:64
  - thelia-templates/default-twig:configuration/one-stop-shop/index.html.twig:115
  - thelia-templates/default-twig:configuration/one-stop-shop/index.html.twig:150
  - thelia-templates/default-twig:src/Controller/Configuration/OneStopShopController.php
  - thelia-templates/default-twig:src/Service/Taxation/OneStopShopScreen.php:69
  - thelia-templates/default-twig:src/Service/Taxation/OneStopShopThresholdCache.php:32
  - thelia-templates/default-twig:src/UiComponents/OneStopShopNotice/OneStopShopNotice.php:45
  - thelia/thelia:core/lib/Thelia/Domain/Taxation/OneStopShop/OneStopShopThreshold.php:31
  - thelia/thelia:docs/one-stop-shop.md:1
---

A store established in the European Union that sells to consumers in another country of the Union chooses how to tax them. This tutorial explains the three regimes, how to follow the sales threshold and how to read the VAT by country for your return.

**Before you start:** you need an administrator account with the right on taxes, and your store's country must be filled in (see [Fill in your store information](/en/getting-started/store-info/)). Tax rules are described in [Set up VAT](/en/settings/tax-rules/).

## The three regimes

A consumer is a customer who does not buy for a business activity. The threshold of 10,000 EUR a year applies to all your sales excluding VAT to consumers in the other countries of the Union together.

- **Per country tax rules**: how earlier versions worked. Each line is taxed by the tax rules of its delivery country. This is the original setting, so nothing changes until you choose another one.
- **National**: below the threshold, you charge the VAT of your own country, even to a customer in another country of the Union.
- **One-stop shop (OSS)**: above the threshold, or if you prefer, you charge the VAT of the customer's country. You declare it in one go, to your tax office, through the one-stop shop (OSS).

For a product that is not shipped, such as a file to download, the **National** and **One-stop shop (OSS)** regimes look at the invoice address instead of the delivery address.

In all three cases, a sale outside the Union keeps its destination country, and a sale in your own country keeps the VAT of your country.

## Step 1: choose the regime

1. In the left menu, click **Configuration**.
2. In the **Your store** group, click **Store info**.
3. Check that **Country**, in the address block, is your store's country.
4. In **VAT regime for consumers of other member states**, choose the regime.
5. In **Yearly threshold of the sales to consumers of other member states, excluding VAT**, check the amount. The original value is `10000`, in the store currency.
6. Click **Save**.

![The VAT regime and the threshold in the store information](../../../../assets/captures/en/settings/vat-regime-oss/store-regime.png)

Choosing a regime in Thelia declares nothing to the authorities. You register for the one-stop shop separately, with your tax office (for a French shop, in your professional account on impots.gouv.fr). The setting does change the VAT of the next orders, but orders already placed keep the rate and the country that taxed them.

If the store's country is not in the Union, **National** and **One-stop shop (OSS)** are refused and the error appears under the field.

If your store is outside the euro area, enter the equivalent of 10,000 EUR in the threshold, because Thelia reads the amount in the store currency and does not convert it.

## Step 2: give every country a tax (one-stop shop)

Under the one-stop shop, a customer in a country for which your tax rule contains no tax pays no VAT at all. Thelia warns you on the one-stop shop screen.

1. In **Configuration**, **Taxes and accounting** group, click **One-stop shop**.
2. Read the red box, which lists, rule by rule, the countries of the Union without a tax.
3. Open each rule in **Tax rules** and add to the country concerned the tax at that country's rate.

![The countries without a tax, in a rule](../../../../assets/captures/en/settings/vat-regime-oss/uncovered.png)

The box disappears when every rule covers all the other countries of the Union.

## Step 3: follow the threshold

The **Threshold** box of the **One-stop shop** screen compares your sales of the year to consumers in other member states with the threshold.

![The threshold of the year, its sales and what is left](../../../../assets/captures/en/settings/vat-regime-oss/threshold.png)

The badge tells you where you stand: **Below the threshold**, **Approaching the threshold** from 80% of the threshold, **Threshold crossed** beyond it. Thelia counts the invoices of the calendar year, less the credit notes, excluding VAT and including shipping. The invoice date is the date the order is paid. Exempt sales to businesses are not counted.

The threshold applies to the current year and the previous one. If you crossed it last year, the badge therefore stays on **Threshold crossed** until the end of this year.

Crossing the threshold changes no VAT, because the regime stays the one you chose. It is up to you to switch to the one-stop shop.

While the threshold is approached or crossed and you are not under the one-stop shop, the home page of the back office shows a warning, with a button to the screen. Only administrators with the right on taxes see it. The sales of the year are recalculated every ten minutes at most, and as soon as an order changes status.

![The warning on the home page](../../../../assets/captures/en/settings/vat-regime-oss/home-notice.png)

## Step 4: read the VAT by country

The **VAT by country of taxation** box gives the VAT of a period for each country and each rate.

1. Choose a quarter with the **2026 Q4**, **2026 Q3**… buttons. On opening, the screen shows the last finished quarter. For another period, enter **From** and **To**, then click **Apply**.
2. Read the table. The **Sale** column says what it is: **Domestic**, **Other member state** or **Exempt, reverse charge**.
3. Click **Export CSV** to get the same table in a file.

![The VAT of the quarter by country](../../../../assets/captures/en/settings/vat-regime-oss/vat-by-country.png)

The **Other member state** rows are the ones you declare through the one-stop shop. Their total is repeated in the **Other member states** line. The **All sales of the period** line matches, to the cent, the sales journal of the same period.

An order placed before 3.5.0 did not keep its country of taxation. Thelia therefore gives it its delivery country, counts it in the **Reconstituted** column and says so in a blue box.

## What is not handled

- **A credit note** is filed in one block in the country of taxation of its order, even if it refunds only part of the lines.
- **The threshold** is not converted to euros for a store outside the euro area (see step 1).

## The result

Your store taxes consumers in the other countries of the Union according to the regime you chose. The **One-stop shop** screen tells you where you stand against the threshold and gives you, for each quarter, the VAT by country to declare.
