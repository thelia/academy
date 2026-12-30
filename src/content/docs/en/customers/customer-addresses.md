---
translatedFrom: '4d75de21afd8'
title: Manage a customer's addresses
description: Add, edit, set the default address or delete an address from a customer's page.
sidebar:
  order: 14
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - thelia-templates/default-twig:src/Controller/Customer/AddressVatVerificationController.php
  - thelia-modules/SiretManagement:Service/VatNumberVerifier.php
  - capture:customers/customer-addresses
  - thelia-templates/default-twig:customer/edit.html.twig:277
  - thelia-templates/default-twig:customer/edit.html.twig:284
  - thelia-templates/default-twig:customer/edit.html.twig:289
  - thelia-templates/default-twig:customer/edit.html.twig:603
  - thelia-templates/default-twig:customer/edit.html.twig:617
  - thelia-templates/default-twig:customer/_customer_address_create_modal.html.twig:1
  - thelia-templates/default-twig:customer/address/edit.html.twig:19
  - thelia-templates/default-twig:src/Controller/Customer/AddressController.php:111
  - thelia-templates/default-twig:src/Controller/Customer/AddressController.php:137
  - thelia-templates/default-twig:src/Controller/Customer/AddressController.php:176
  - thelia-templates/default-twig:src/Controller/Customer/AddressController.php:305
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:235
  - thelia-templates/default-twig:src/Service/I18n/CountryStateProvider.php:43
  - thelia-templates/default-twig:src/Form/Customer/AddressType.php:50
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:631
  - thelia/thelia:core/lib/Thelia/Action/Address.php:97
  - thelia/thelia:core/lib/Thelia/Model/Address.php:48
  - thelia/thelia:core/lib/Thelia/Model/Address.php:60
---

A customer can have several saved addresses, for example a home address and a work address. You find them on the customer's page, where you can add one, correct one or change the main address (the default address).

**Before you start:** the customer must exist (see [Create or edit a customer by hand](/en/customers/create-customer/)). To open the customer's page, see [Find a customer](/en/customers/find-customer/).

## Step 1: find the customer's addresses

1. In the left menu, click **Customers**, then **Customers**.
2. Click the customer to open their page.
3. Scroll down to the **Addresses** section. The number next to the title is the number of addresses the customer has.

![Addresses section of a customer page](../../../../assets/captures/en/customers/customer-addresses/addresses.png)

The table has three columns: **Label** (the name you give the address, such as "Office"), **Name** (the person the address is for) and **Address**. A **Default** badge marks the default address, which is the customer's main address. There is only one per customer.

On the right of each row there are three buttons. The pencil edits the address, the star makes it the default address and the trash can deletes it. The default address only has the pencil.

## Step 2: add an address

1. Under the table, click **Add a new address**. A window opens.
2. In **Address label**, type a short name, for example `Office`.
3. In **Title**, choose the title, for example `Mister`.
4. In **First name** and **Last name**, type the name of the person who will receive parcels, for example `Camille` and `Martin`.
5. In **Street address**, type the number and street, for example `12 rue des Lilas`.
6. In **Zip code**, type `69003`. In **City**, type `Lyon`.
7. In **Country**, choose the country from the list, for example `France metropolitan`. Country names are shown in the language of your back office.
8. Click **Add address**.

![Add address window, filled in](../../../../assets/captures/en/customers/customer-addresses/create.png)

Fields followed by an asterisk (*) are required: **Address label**, **Title**, **First name**, **Last name**, **Street address**, **Zip code**, **City** and **Country**. The others are optional:

- **Company**: for a business address, with the **Company registration number** (in France, the SIRET, 14 digits) and the **VAT number** (the country code followed by the national number). Both numbers can stay empty. When you type them, the way they are written is checked.
- **Address line 2** and **Address line 3**: building, floor, door code.
- **State**, **Phone** and **Cellphone**.

If the customer had no address, the first one you add becomes their default address. Otherwise it is added to the table and the default address does not change. Either way, you return to the customer's page.

## Step 3: edit an address

1. In the **Addresses** section, click the pencil on the row to correct. The **Edit address** page opens.
2. Change the fields you want. They are the same as in the add window.
3. Click **Save**. To give up, click **Cancel**.

![Edit address page](../../../../assets/captures/en/customers/customer-addresses/edit.png)

You then return to the customer's page.

### Check the VAT number

The store only checks how the number is written. To find out whether it exists, you need a verification module, such as SiretManagement, which asks the European VIES service. When this module is enabled, the **Edit address** page of an address with a VAT number shows the **Verify the VAT number again** button.

Click it. The store answers that the number is confirmed, that it is refused, or that the service could not answer. In this last case, nothing changes.

The page shows the date of the last check, which stays valid for 90 days by default.

A successful check only removes the VAT from an order if the **Intra-community VAT exemption** setting of the [store information](/en/getting-started/store-info/) allows it, for an invoice to another European Union country. With this setting, the check also runs by itself when the address is saved or chosen as the billing address.

## Step 4: choose the default address

1. In the **Addresses** section, click the star on the address you want to make the main one.
2. The **Set as default address** window asks **Set this address as the default address for this customer?** Click **Set as default**.

![Confirmation window for changing the default address](../../../../assets/captures/en/customers/customer-addresses/set-default.png)

The **Default** badge moves to this address and disappears from the old one.

## Step 5: delete an address

1. In the **Addresses** section, click the trash can on the address to remove.
2. The **Delete address** window asks **Delete this address?** Click **Delete**.

![Confirmation window for deleting an address](../../../../assets/captures/en/customers/customer-addresses/delete.png)

The default address has no trash can. To delete it, first choose another default address (step 4).

## The result

The **Addresses** table shows the customer's up-to-date addresses.
