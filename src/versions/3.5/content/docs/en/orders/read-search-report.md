---
translatedFrom: 'ab00a2dc3901'
title: Read the searches made on your shop
description: See what your visitors type into the shop search, spot the searches that find nothing, create a synonym or a redirection, export the report and adjust the log.
sidebar:
  order: 120
thelia: '3.5'
verified: 2026-12-30
sources:
  - capture:orders/read-search-report
  - thelia-templates/default-twig:configuration/index.html.twig:134
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:362
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:363
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:372
  - thelia-templates/default-twig:src/Controller/Reporting/SearchLogController.php:40
  - thelia-templates/default-twig:src/Controller/Reporting/SearchLogController.php:57
  - thelia-templates/default-twig:src/Controller/Reporting/SearchLogController.php:74
  - thelia-templates/default-twig:src/Service/SearchLog/SearchLogContext.php:24
  - thelia-templates/default-twig:src/Service/SearchLog/SearchLogScreens.php:148
  - thelia-templates/default-twig:src/Service/SearchLog/SearchLogScreens.php:176
  - thelia-templates/default-twig:src/Service/SearchLog/SearchLogScreens.php:208
  - thelia-templates/default-twig:src/Service/SearchLog/SearchLogScreens.php:296
  - thelia-templates/default-twig:src/Service/SearchLog/SearchLogScreens.php:307
  - thelia-templates/default-twig:src/Service/Dashboard/DashboardStatsProvider.php:223
  - thelia-templates/default-twig:src/DTO/Dashboard/DateRange.php:27
  - thelia-templates/default-twig:src/DTO/Dashboard/DateRange.php:79
  - thelia-templates/default-twig:src/DTO/Dashboard/DateRange.php:105
  - thelia-templates/default-twig:components/Dashboard/Dashboard.html.twig:173
  - thelia-templates/default-twig:components/Dashboard/Dashboard.html.twig:195
  - thelia-templates/default-twig:reports/search/_layout.html.twig:33
  - thelia-templates/default-twig:reports/search/_layout.html.twig:44
  - thelia-templates/default-twig:reports/search/_layout.html.twig:74
  - thelia-templates/default-twig:reports/search/_layout.html.twig:90
  - thelia-templates/default-twig:reports/search/_layout.html.twig:102
  - thelia-templates/default-twig:reports/search/terms.html.twig:9
  - thelia-templates/default-twig:reports/search/terms.html.twig:23
  - thelia-templates/default-twig:reports/search/without_results.html.twig:9
  - thelia-templates/default-twig:reports/search/without_results.html.twig:19
  - thelia-templates/default-twig:src/Controller/Configuration/SearchSynonymController.php:262
  - thelia-templates/default-twig:configuration/variable/list.html.twig:29
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:4438
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:4443
  - thelia/thelia:core/lib/Thelia/Domain/Search/Log/SearchLogListener.php:75
  - thelia/thelia:core/lib/Thelia/Domain/Search/Log/SearchLogSettings.php:21
  - thelia/thelia:core/lib/Thelia/Domain/Search/Log/SearchLogMaintenancePurgeListener.php:29
  - thelia/thelia:core/lib/Thelia/Domain/Search/Log/Statistics/SearchLogStatistics.php:75
  - thelia/thelia:core/lib/Thelia/Domain/Search/Log/Statistics/SearchLogStatistics.php:159
  - thelia/thelia:setup/update/sql/3.5.0.sql:783
  - thelia-templates/default-twig:src/Form/Configuration/SearchSynonymType.php:61
  - thelia-templates/default-twig:src/Service/SearchLog/SearchLogScreens.php:51
  - thelia/thelia:core/lib/Thelia/Domain/Search/Log/SearchLogSettings.php:26
  - thelia/thelia:core/lib/Thelia/Domain/Search/Log/PersonalDataInSearchTerm.php:19
  - thelia/thelia:core/lib/Thelia/Domain/Search/Dictionary/SearchTermNormalizer.php:28
  - thelia/thelia:core/lib/Thelia/Config/Resources/packages/framework.php:256
  - thelia/thelia:setup/update/sql/3.5.0.sql:789
  - thelia-templates/flexy:components/Layouts/Subheader/Search.php:41
  - thelia-templates/flexy:src/Service/ProductSearch.php:133
  - thelia-templates/default-twig:configuration/search_synonym/list.html.twig
  - thelia-templates/default-twig:configuration/search_redirect/list.html.twig
---

The search log keeps track of what your visitors type into the shop search. It tells you what they look for and, above all, what they look for without finding it, like a "rug" you do not sell, or a "couch" you sell under the name "sofa".

**Before you start:** you need the right to read the search log (`admin.search.log`). Without it, the menu entries and the dashboard card do not appear. The log only holds the searches made since it was put into service, nothing about earlier searches. It counts the searches a visitor submits with the search of the Flexy theme. The suggestions shown while the visitor is still typing are not counted.

## Step 1: glance at the dashboard

1. In the left menu, click **Home**. The **Dashboard** opens.
2. Find the **Searches of the last 7 days** card.

![Searches of the last 7 days card, with the link to the searches without results outlined](../../../../assets/captures/en/orders/read-search-report/dashboard.png)

The card lists the five most searched terms of the last seven days, with their number of searches. At the top right, the link tells you how many searches found nothing, for example **33 searches without results**. This card does not change when you change the period of the dashboard.

3. Click **See the searched terms** to open the report.

## Step 2: open the report

1. In the left menu, click **Statistics**.
2. Click **Customer searches**.

![Statistics menu open, Customer searches entry outlined](../../../../assets/captures/en/orders/read-search-report/menu.png)

The **Search report** screen opens with two tabs: **Searched terms** and **Searches without results**. The **Searches without results** entry of the menu opens the second one directly.

## Step 3: choose the period and filter

1. Click **Today**, **7 days**, **30 days**, **90 days**, **This month** or **This year**. With no choice, the screen shows the last 30 days.
2. For exact dates, enter them in **From** and **to**, then click **Apply**. Dates go up to today, over three years at most. Rejected dates bring you back to 30 days.
3. For a single language of the shop, choose it in **Language**.
4. For a given word, enter it in **Term**, then click **Apply**. The filter keeps the terms that contain this word, whatever the capital letters or accents.

![Period buttons outlined](../../../../assets/captures/en/orders/read-search-report/period.png)

The language filter and the term filter apply to both tabs. When they leave no term, the screen shows **No search of the period matches this language or this term.**

## Step 4: read the searched terms

The **Searched terms** tab gives one row per term, from the most searched to the least searched. Click a column title to sort.

![Table of the searched terms](../../../../assets/captures/en/orders/read-search-report/terms.png)

| Column | What it says |
|--------|--------------|
| **Term** | what the visitor typed, in lower case and without accents: "canapé" becomes "canape" |
| **Language** | the language of the search |
| **Searches** | how many times this term was searched over the period |
| **Average results** | the average number of products found. 0 means the shop has no answer to this term |
| **Added to cart** | the share of the searches followed by an addition to the cart during the same visit |
| **Trend** | the searches of the period minus those of the previous period of the same length: +4 means four more searches |

Two reading precautions, also given under the table:

- **Added to cart** is a minimum. A search made before the visit had a session, the first one of a new visitor for instance, is never linked to an addition to the cart.
- A term that was not searched over the period is not listed.

If the previous period goes back further than the time the log keeps its searches, the **Trend** column has no figure. The screen writes **No trend: the previous period goes back further than the search log keeps its searches.**

## Step 5: find what your visitors look for without finding it

1. Click the **Searches without results** tab.
2. Read the list, which starts with the terms most often without results.

![Table of the searches without results, with the action buttons](../../../../assets/captures/en/orders/read-search-report/without-results.png)

Each row gives the **Term**, its **Language**, the number of **Searches without results** and the **Last searched** date. A term leaves the list as soon as its last search of the period finds results, for example after a synonym or a redirection is created.

A search without results is not always a gap in your catalog. It often shows a word your customers use and you do not.

## Step 6: answer a search without results

There are two buttons at the end of the row, in the **Actions** column. Hold the mouse over them to read their name.

- **Create a synonym**: tell the search that this word means the same as another. For "canape", for example, the equivalent terms "canapé" or "sofa".
- **Create a redirection**: send those who type this word to a page of the shop. For "rug", for example, the closest category.

These buttons need the right to create in the configuration.

1. Click the button you want.
2. In the **New synonyms** window (or **New redirection**), the **Term** is already filled in, with its **Language**. Complete the form. For a synonym, enter one equivalent term per line in **Equivalent terms**.
3. Click **Create**.

![New synonyms window, term already filled in, Create button outlined](../../../../assets/captures/en/orders/read-search-report/synonym.png)

With the **Both directions** box ticked, searching for one of the equivalent terms also finds the term. The **Active** box puts the synonym into service. When a visitor repeats the search and finds products, the term leaves the list of the tab.

## Step 7: export the report

1. Set the period, the language and the term as you want to keep them.
2. Click **Export**.

You receive a CSV file of the tab displayed, with the same filters, on all the rows and not only on the page displayed. It opens in a spreadsheet. The language is written there as a code, for example `en_US`.

## Manage the list of synonyms and redirections

The synonyms and redirections already created are in **Configuration**, **Search** group, under **Search synonyms** and **Search redirections**. Each screen has one list per language.

- Edit or delete a row with the buttons at the end of the row.
- Create an entry without going through the report with **Add a synonym** or **Add a redirection**.
- Add many at once with **Import**, from a CSV file of 1 MB at most, separated by semicolons.

## Adjust the log

Three settings are in **Configuration**, **Technical** group, on the **Configuration parameters** screen. Look for the names in the **Name** column.

| Name | What it sets | Default value |
|------|--------------|---------------|
| `search_log_enabled` | keep the log or not (1 = yes, 0 = no) | 1 |
| `search_log_retention_days` | how many days a search is kept | 90 |
| `search_log_sample_rate` | the share of the searches written, in percent (100 = all) | 100 |

- With the log at 0, no search is written any more. The reports keep the searches already written, and the screen says so.
- With a percentage below 100, the screens count the searches kept, not all the searches of the shop.
- Past the retention time, a search is deleted by the maintenance task of the shop, not by the back office.

## What the log does not keep

The log notes neither the visitor, nor their address, nor their account. It only notes the term, the language, the number of products found and the date. A visitor can still type personal data by mistake. A search that contains an e-mail address, a phone number, a bank card number or an IBAN is not written.

The filter has two limits. It recognizes neither a foreign phone number written without its country code nor a card number stuck to its security code. Remember to note the retention time in your register of personal data processing.

The log keeps no more than 30 searches per minute for the same visitor address, so a person or a robot that runs hundreds of searches does not fill the report.

## The result

The dashboard card and the two tabs of **Statistics** show the terms your visitors search for, those that find nothing, and how they change. Each term without results can get a synonym or a redirection from its row, and the report can be exported as CSV.
