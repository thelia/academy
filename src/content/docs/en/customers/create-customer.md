---
translatedFrom: 'db960d331209'
title: Create or edit a customer by hand
description: Add a customer account from the back office, for example for a phone or in-store sale, then correct their information later.
sidebar:
  order: 12
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:customers/create-customer
  - thelia-templates/default-twig:customer/list.html.twig
  - thelia-templates/default-twig:customer/_customer_create_modal.html.twig:11
  - thelia-templates/default-twig:customer/_customer_form_fields.html.twig
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:274
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:448
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:515
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:477
  - thelia-templates/default-twig:src/Form/Customer/CustomerType.php:64
  - thelia-templates/default-twig:src/Form/Customer/CustomerType.php:148
  - thelia-templates/default-twig:src/Form/Customer/CustomerType.php:159
  - thelia-templates/default-twig:src/Form/Customer/CustomerType.php:227
  - thelia-templates/default-twig:src/Form/LegalIdentifierFieldsTrait.php:40
  - thelia/thelia:core/lib/Thelia/Domain/Legal/CompanyIdentifierRules.php:60
  - thelia/thelia:core/lib/Thelia/Domain/Legal/CompanyIdentifierRules.php:94
  - thelia-templates/default-twig:customer/edit.html.twig:107
  - thelia-templates/default-twig:customer/edit.html.twig:138
  - thelia-templates/default-twig:customer/edit.html.twig:269
  - thelia-templates/email:account_created_by_admin.txt.twig
  - thelia/thelia:core/lib/Thelia/Action/Customer.php:99
  - thelia/thelia:core/lib/Thelia/Action/Customer.php:290
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/CustomerPrice/CustomerDiscountRate.php:40
---

A customer usually creates their own account on the store. You can also do it for them, for example for a customer who orders by phone, a sale in a shop or a business you already know. This tutorial shows how to add a customer, then how to correct their information.

**Before you start:** you need back-office access with the right to create customers, and the customer's name, email address and postal address. You do not need a password, because the store picks a random one.

## Step 1: open the add window

1. In the left menu, click **Customers**, then **Customers**.
2. At the top right of the list, click **Add a new customer**.

![The Add a new customer button, at the top right of the list](../../../../assets/captures/en/customers/create-customer/button.png)

A **Create a new customer** window opens over the list. Nothing is saved until you click **Create this customer** at the bottom.

## Step 2: fill in the identity

![The top of the window: title, first name, last name, email address](../../../../assets/captures/en/customers/create-customer/window-top.png)

Fields marked with an asterisk (\*) are required.

1. In **Title**, choose the form of address, for example **Misses**. The list comes from the page [Manage customer titles](/en/customers/customer-titles/).
2. In **First name**, type for example `Camille`.
3. In **Last name**, type for example `Fontaine`.
4. In **Email address**, type the address the customer will log in with, for example `camille.fontaine@example.com`. The customer also receives their messages at this address.
5. In **Confirm email address**, type the same address a second time. This field prevents a typing mistake in the address. It only appears if the store's `customer_confirm_email` setting is enabled, see [Edit a configuration parameter](/en/settings/system-variables/).

## Step 3: fill in the company, if the customer is a business

These three fields are optional. Leave them empty for an individual.

1. In **Company**, type the company name, for example `Atelier Fontaine`.
2. In **Company registration number**, type the company's official number. In France, this is the SIRET, 14 digits, for example `12345678200010`.
3. In **VAT number**, type the country code followed by the national number, for example `FR11123456782`.

When the **Company** field is filled in and the address is in France, the store checks the numbers you type. The SIRET must have 14 digits with no detectable typing mistake, and the VAT number must contain the first 9 digits of the SIRET. A badly typed number is refused when you save. Both fields can stay empty.

## Step 4: fill in the address and phone

This is the customer's default address. The store offers it first when they order.

![The window filled in with Camille's address, the submit button circled](../../../../assets/captures/en/customers/create-customer/window.png)

1. In **Street address**, type the number and street, for example `12 rue de la République`.
2. The two **Address line** fields (2 and 3) are optional: building, floor, PO box.
3. In **Zip code**, type `69002`.
4. In **City**, type `Lyon`.
5. In **Country**, choose the country, here **France metropolitan**. The field first offers the first country of the list (Afghanistan here), so remember to change it.
6. **State** is optional, useful for countries that have them (the United States, for example).
7. In **Phone**, type a landline number, for example `0478112299`. In **Cellphone**, type a mobile number, for example `0612345678`. Both are optional.

## Step 5: set the preferences

![The bottom of the window: language, discount, reseller and customer group](../../../../assets/captures/en/customers/create-customer/window-bottom.png)

These settings are optional. If you leave them alone, the customer is created with the default values.

- **Preferred language**: the language the store and its emails use with the customer. **Use default** takes the store's main language.
- **Discount (%)**: a percentage from 0 to 100 taken off the prices this customer sees, for example `5`. It applies after the discount of their group, on the price that is already reduced, see [Create customer groups](/en/customers/customer-groups/).
- **Is a reseller**: tick the box to note that the customer buys to resell. It only records the information. To give them other prices, use the discount or a customer group.
- **Customer group**: the group the customer belongs to. **Default group** suits an individual.

## Step 6: save

1. Click **Create this customer**.

The store creates the account with a random password that nobody knows, then opens the new customer's page. It also sends the customer an email telling them that your team created their account and reminding them which address to use to log in. This email does not contain the password.

For the customer to be able to log in, send them a link to choose their password, see [Send a password reset link](/en/customers/send-password-link/). As the window for adding a customer says, they can also choose it themselves with the “forgot password” link of the store.

## The result

![The page of the new customer Camille Fontaine, its title circled](../../../../assets/captures/en/customers/create-customer/created.png)

The page opens on **Edit customer: Camille Fontaine**, followed by the reference (here `CUS000000000013`, which the store assigns by itself). The overview shows revenue of €0.00 and no orders, since the customer is brand new. They are also in the customer list, see [Find a customer](/en/customers/find-customer/). To read the rest of the page, see [Read a customer page](/en/customers/read-customer/).

## Edit a customer

A customer's page is also their edit form.

1. In the customer list, click their reference, or the pencil in the **Actions** column.
2. Correct the fields you want.
3. At the very bottom of the page, click **Save**. **Cancel** goes back to the list without changing anything.

![The edit form, the Save button circled](../../../../assets/captures/en/customers/create-customer/edit.png)

Compared with the add window, the page adds:

- **Reset password**: two fields to fill in only if you want to give the customer a new password yourself. Left empty, the password does not change. The new password must be at least 12 characters long (default value), with a lowercase letter, an uppercase letter, a digit and a special character, and both fields must match.
- **Tags**: the keywords put on the customer, see [Sort customers with tags](/en/customers/tag-customers/).
- **Registered on**: the date the account was created, which cannot be edited.

If you change the email address or the password, the store sends the customer an email telling them that your team modified their account.

A customer who signed up on their own without giving an address does not have the address fields on their page. A message says so, and the address is created in the **Addresses** section, see [Manage a customer's addresses](/en/customers/customer-addresses/).

The customer group can be greyed out, because an administrator limited to certain sale units is not allowed to change it.
