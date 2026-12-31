---
translatedFrom: '9f84e3b01f7a'
title: Manage states and provinces
description: Add, edit, put offline or delete the states, provinces or departments offered to customers in their address.
sidebar:
  order: 85
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/states
  - thelia-templates/default-twig:src/Controller/Configuration/StateController.php:51
  - thelia-templates/default-twig:src/Controller/Configuration/StateController.php:77
  - thelia-templates/default-twig:src/Controller/Configuration/StateController.php:120
  - thelia-templates/default-twig:src/Controller/Configuration/StateController.php:142
  - thelia-templates/default-twig:src/Controller/Configuration/StateController.php:189
  - thelia-templates/default-twig:src/Controller/Configuration/StateController.php:208
  - thelia-templates/default-twig:src/Form/Configuration/StateType.php:38
  - thelia-templates/default-twig:configuration/state/list.html.twig:23
  - thelia-templates/default-twig:configuration/state/list.html.twig:31
  - thelia-templates/default-twig:configuration/state/list.html.twig:51
  - thelia-templates/default-twig:configuration/state/edit.html.twig:38
  - thelia-templates/default-twig:configuration/index.html.twig:60
  - thelia-templates/default-twig:components/DataTable/cells/toggle.html.twig:5
  - thelia/thelia:core/lib/Thelia/Action/State.php:64
  - thelia/thelia:core/lib/Thelia/Form/AddressCreateForm.php:267
  - thelia/thelia:core/lib/Thelia/Form/AddressCreateForm.php:273
  - thelia/thelia:core/lib/Thelia/Form/AddressCountryValidationTrait.php:60
  - thelia/thelia:core/lib/Thelia/Form/AddressCountryValidationTrait.php:74
  - thelia/thelia:core/lib/Thelia/Model/Country.php:63
---

A state, province or department is a subdivision of a country, for example Ontario in Canada. When a customer types an address, they pick their state from a list, and this page shows you how to keep it up to date.

**Before you start:** you need an administrator account. An account limited by a profile needs the `admin.configuration.state` right. The list only matters for a country you deliver to and that is divided into regions, such as Canada or the United States.

## Step 1: open the list of states

1. In the left menu, click **Configuration**.
2. In the **Shipping** group, click **States / Provinces**.

![Configuration page, States / Provinces card](../../../../assets/captures/en/settings/states/menu.png)

The **States** list opens, with 20 rows per page. Each row gives the internal number (**ID**), the name (**State**), the **ISO** code, the **Country** and the **Online** column. The **ISO** code is the official abbreviation of the region, for example `AB` for Alberta.

Click **ID**, **State** or **ISO** at the top of a column to sort the list.

## Step 2: find the states of a country

The list mixes the states of all countries. To see only one country:

1. In **Filter by country**, choose the country, for example **Canada**.
2. Click **Filter**.

![List of Canadian states](../../../../assets/captures/en/settings/states/list.png)

To go back to all countries, choose **All countries** and click **Filter**.

## Step 3: add a state

1. At the top right, click **Add a new state**.
2. In **State name**, type the name, for example `Finistère`.
3. In **ISO code**, type the abbreviation, for example `29`.
4. In **Country**, choose the country of the region, for example **France metropolitan**.
5. Leave the **This state is online** switch on (orange) so customers see the state right away.
6. Click **Create this state**.

![Window for creating a state](../../../../assets/captures/en/settings/states/create.png)

The three fields **State name**, **ISO code** and **Country** are required. The name is saved in the language you use in the back office. A customer only sees the state if it has a name in the language they browse the store in, so translate it into each of your languages (step 4).

## Step 4: edit a state

1. In the list, on the state's row, click the pencil button.
2. Change the name, the ISO code, the country or the **This state is online** switch.
3. Click **Save**.

![State edit page](../../../../assets/captures/en/settings/states/edit.png)

To give the name in another language, click the language button under the title (**EN** in the screenshot), choose the language, type the name in that language and save. Click **Cancel** to leave without changing anything.

## Step 5: put a state offline or delete it

- **Put it offline:** in the **Online** column of the list, click the green check mark. The state goes offline and disappears from the list offered to customers. Click again to put it back online. Each click is saved immediately, with no confirmation button.
- **Delete it:** on the row, click the trash button, then confirm in the window **Do you really want to delete this state?**. Deletion is permanent.

If you think you will need it later, put it offline instead of deleting it.

## Step 6: know when the customer must choose a state

Only the online states of the chosen country appear in the customer's address. The choice is required when two conditions are met:

- the **Manages states** switch is on in the country's page (see [Manage the countries you deliver to](/en/settings/countries/));
- the country has at least one online state.

If the country has no online state, the customer has nothing to choose and can confirm the address. If the **Manages states** switch is off, the customer can leave the field empty, but if they choose a state, it must belong to the country they entered.

## The result

A state that you created and put online appears in the list filtered on its country, and customers from that country find it in the address form.
