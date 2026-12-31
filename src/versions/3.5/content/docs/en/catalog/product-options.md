---
translatedFrom: 'b6ff4d6493bb'
title: Sell paid options with a product
description: Sell an engraving, a message, a date or a file to print with a product, and choose the surcharge the customer pays.
sidebar:
  order: 225
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/product-options
  - thelia-modules/Option:Readme.md
  - thelia-modules/Option:CHANGELOG.md
  - thelia-modules/Option:composer.json
  - thelia-modules/Option:I18n/fr_FR.php
  - thelia-modules/Option:Enum/OptionInputType.php:41
  - thelia-modules/Option:templates/backOffice/default-twig/Option/option-configuration.html.twig
  - thelia-modules/Option:templates/backOffice/default-twig/edit/option-update.html.twig
  - thelia-modules/Option:templates/backOffice/default-twig/product/product-option-tab.html.twig
  - thelia-modules/Option:Service/OptionPricer.php
  - thelia-modules/Option:Service/File/OptionFilePolicy.php:28
  - thelia-modules/Option:Service/File/OptionFileStorage.php
  - thelia-modules/Option:Service/File/OptionFileAccess.php
  - thelia-modules/Option:Service/File/OptionFilePurger.php:30
  - thelia-modules/Option:Service/File/OptionUploadLimiter.php:26
  - thelia-modules/Option:Controller/Back/OptionFileController.php
  - thelia-modules/Option:Service/Front/CartItemOptionsEditor.php
  - thelia-modules/Option:Service/Front/ProductOptionsService.php
  - thelia-modules/Option:EventListeners/CartFindItemListener.php
  - thelia-modules/Option:EventListeners/OrderOptionGuardListener.php
  - thelia-modules/Option:Hook/DocumentOptionValueHook.php
  - thelia-templates/flexy:components/Organisms/PseSelector/Base.html.twig
  - thelia/thelia:core/lib/Thelia/Domain/Cart/Service/CartPriceGuard.php
  - thelia/thelia:core/lib/Thelia/Domain/Cart/Service/CartLineSupplementProviderInterface.php
---

An option is a paid service or extra sold with a product: gift wrapping, an engraving, a warranty. The customer picks it on the product page. It can also ask them for a text, a date or a file.

**Before you start:** you need Thelia 3.1 or later, the Option module version 3.1.0 or later, activated (see [Install, enable or disable a module](/en/settings/manage-modules/)), and an existing product (see [Create a product](/en/catalog/create-product/)).

## Step 1: create the option

1. In the left menu, click **Options**.
2. In the **Paid options** block, click **Add a new option**.

![Paid options block with the Add a new option button highlighted](../../../../assets/captures/en/catalog/product-options/list.png)

3. Enter the **Option reference**, for example `ENGRAVING`.
4. Enter the **Option title**, for example `Name engraving`.
5. Choose the **Tax rule for this option**, which is the VAT applied to it.
6. Enter the **Price**, excluding tax.
7. In **Customer input**, choose what the customer must give.
8. Tick **Mandatory option** if the product cannot be bought without it.
9. Click **Create**.

![Add a new option window filled in for a card with a message](../../../../assets/captures/en/catalog/product-options/create.png)

| Customer input | What the customer does | Example |
|---|---|---|
| **Checkbox** | Ticks the option | Gift wrapping |
| **Short text** | Writes 50 characters at most | Name to engrave |
| **Long text** | Writes 2,000 characters at most | Message on a card |
| **List of choices** | Picks one line in a list | Ribbon color |
| **Date** | Picks a date | Date to embroider |
| **File** | Sends a file | Photo to print |

For a **Date**, the store accepts any date, even a past one.

## Step 2: set the surcharge and the choices

1. In the list of options, click the option title.
2. Open the **Customer input** tab.
3. In **Surcharge**, choose how the amount is worked out.
4. For a list, click **Add a choice**, then enter its title and its surcharge.
5. Click **Save**.

There are two kinds of surcharge:

- **Fixed: the price of the option**. The customer pays the price entered for the option, for example €8 excluding tax.
- **Proportional: a percentage of the product price**. Then enter the **Percentage of the product price, excluding tax**, for example `10` for a warranty.

![Proportional surcharge with a percentage of 10](../../../../assets/captures/en/catalog/product-options/percentage.png)

Each choice of a list has its own surcharge, added to the one of the option. It is an amount excluding tax with a fixed surcharge, and a percentage with a proportional one. A list without any choice does not show on the store.

The surcharge counts for every unit. Two engraved products cost two surcharges.

![List of choices Matte and Glossy with their surcharge](../../../../assets/captures/en/catalog/product-options/choices.png)

## Step 3: attach the option to a product

1. Open the product page in the back office, then the **Options** tab. If it is not in the tab bar, open the **More** menu at the end of the bar.
2. In **Paid options management**, choose the option.
3. Click **Apply**.

![Options tab of a product with three options attached](../../../../assets/captures/en/catalog/product-options/attach.png)

To offer the option on several products at once, attach it to a category or to a template (the model shared by products of the same type).

An option that is not **Online** (**General** tab of the option) is not offered.

## What the customer sees

The options show on the product page, with their surcharge. A mandatory option has a star when the customer must enter something. Without an answer, the product does not go into the cart.

With an up-to-date version of the Flexy theme, the price on the page follows the customer's answers. They see the amount before adding the product to the cart.

![Product page with the options filled in and the updated price](../../../../assets/captures/en/catalog/product-options/shop-product.png)

Adding the same product twice with different answers makes two cart lines.

In the cart, **Change the options** lets the customer change an answer, then **Save the options**. This link does not exist for a free gift, a quote or a cart waiting for approval.

![Cart line with the Change the options form open](../../../../assets/captures/en/catalog/product-options/shop-cart.png)

## When the customer must check their options again

The store refuses the order until the cart is up to date. The customer opens **Change the options**, answers, then saves. This happens if, after the product went into the cart:

- you make an option mandatory;
- you change what the option asks, for example a text that becomes a date;
- you remove the option from the product, or you delete it. Saving the options of the line then takes its amount off.

## Files sent by customers

By default, the store accepts PDF, JPG, JPEG and PNG files, 5 MB at most. To change these limits:

1. On the module configuration page, find the **Attached files** block.
2. Change **Accepted extensions, separated by commas** or **Largest file, in MB** (100 at most).
3. If needed, change **Files without an order, in MB together** (500 by default) or **Files of one address in a day, in MB** (50 by default). Neither limit can be lower than the largest file size.
4. Click **Save**.

![Attached files block with the extensions, the largest size and the two totals](../../../../assets/captures/en/catalog/product-options/files.png)

The files are private. You download them from the order, if your account has the right to view orders. A customer can only download the files of their own cart or orders.

The limits to know:

- The content of the file must match its extension.
- The store does not scan for viruses. Open the files you receive with an up-to-date antivirus.
- Your hosting may set a lower maximum size.
- One internet address can send 20 files in 10 minutes, and 50 MB a day with the default setting.

The store does not keep abandoned files:

- a file never put in a cart is removed after 2 hours;
- a file that left every cart and order is removed after 48 hours;
- when the files without an order go over the total you set, the oldest ones that are in no cart are removed at once. If that is not enough, the new file is refused.

The first two removals happen when the automatic clean-up runs. Ask the person who manages your site whether it is scheduled.

The files of a cart are kept as long as the cart, and count in this total. If your customers send many files, raise it.

## The answers on documents

In the order, each option has its own line, with its price. The customer's answer is written below it:

- on the invoice;
- on the delivery note;
- in the confirmation e-mail sent to the customer;
- in the e-mail that tells you about the order.

For a file, these documents give its name.

In the back office, the answer is also below the product line. The file name is a link to download it.

![Customer answers below the product of an order, with the file link](../../../../assets/captures/en/catalog/product-options/order.png)

## Good to know

- The weight of an option does not count in the shipping cost.
- If your store has prices per customer group, you need Thelia 3.5 with Option 3.1.0. On version 3.4 or older, the order loses the amount of the options.
- With Thelia 3.5, a cart that holds options cannot be sent as a quote request. The customer must first remove them from the cart.
- For a subscription, the options are counted on the first order only. The following installments do not include them.
- When you edit an order, the line of an option does not follow the product. Change its quantity or remove it yourself.
- An application or a separate site can also add a product with its options through the API, from Thelia 3.3.

## The result

The option is offered on the product page. After a purchase, you find the option, its price and the customer's answer in the order.
