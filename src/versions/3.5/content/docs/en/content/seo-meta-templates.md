---
translatedFrom: '449ac362e4e1'
title: Generate meta tags from templates
description: Write a title and description model once for all products, categories, contents and folders, instead of typing them page by page.
sidebar:
  order: 25
  badge:
    text: Module
    variant: note
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:content/seo-meta-templates
  - thelia-templates/default-twig:src/Service/Module/ModuleListPresenter.php:135
  - thelia-templates/default-twig:module/list.html.twig:178
  - thelia-modules/SEOne:templates/backOffice/default-twig/SEOne/module_configuration.html.twig:2
  - thelia-modules/SEOne:templates/backOffice/default-twig/SEOne/module_configuration.html.twig:41
  - thelia-modules/SEOne:templates/backOffice/default-twig/SEOne/module_configuration.html.twig:147
  - thelia-modules/SEOne:templates/backOffice/default-twig/SEOne/module_configuration.html.twig:190
  - thelia-modules/SEOne:Form/MetaTemplateForm.php:94
  - thelia-modules/SEOne:Form/MetaTemplateForm.php:101
  - thelia-modules/SEOne:Controller/ConfigurationController.php:134
  - thelia-modules/SEOne:Controller/ConfigurationController.php:195
  - thelia-modules/SEOne:Hook/ConfigurationHook.php:30
  - thelia-modules/SEOne:Hook/SeoFormHook.php:85
  - thelia-modules/SEOne:templates/backOffice/default-twig/SEOne/seo-additional-fields.html.twig:11
  - thelia-modules/SEOne:Service/MetaTemplate/MetaTemplateField.php:22
  - thelia-modules/SEOne:Service/MetaTemplate/MetaTemplateRenderer.php:20
  - thelia-modules/SEOne:Service/MetaTemplate/MetaTemplateRenderer.php:107
  - thelia-modules/SEOne:Service/MetaTemplate/MetaTemplateRepository.php:150
  - thelia-modules/SEOne:Service/MetaTemplate/MetaTemplateService.php:106
  - thelia-modules/SEOne:Service/MetaTemplate/Resolver/ProductVariableResolver.php:34
  - thelia-modules/SEOne:Service/MetaTemplate/Resolver/ProductVariableResolver.php:57
  - thelia-modules/SEOne:Service/MetaTemplate/Resolver/CategoryVariableResolver.php:37
  - thelia-modules/SEOne:Service/MetaTemplate/Resolver/ContentVariableResolver.php:37
  - thelia-modules/SEOne:Service/MetaTemplate/Resolver/FolderVariableResolver.php:36
  - thelia-modules/SEOne:Service/SeoDefaultModels/ProductSEO.php:86
  - thelia-modules/SEOne:Service/SeoDefaultModels/ProductSEO.php:103
  - thelia-modules/SEOne:I18n/fr_FR.php:38
  - thelia-modules/SEOne:I18n/fr_FR.php:52
  - thelia-templates/default-twig:src/Form/Product/ProductType.php:132
---

Each page of the shop has a title and a description, called meta tags, that search engines such as Google read. Writing them page by page takes a long time on a large catalog. A template is a model sentence, for example "product name | category | shop name", that Thelia fills in with the data of each page.

**Before you start:** the **SEOne** module must be installed and enabled, because it is not shipped with a standard installation. See [Install, enable or disable a module](/en/settings/manage-modules/). To set a single product, see [Optimize the search ranking of a product](/en/content/product-seo/).

A template never replaces what you typed by hand. It is used only when the **Page title** or the **Meta description** of the sheet is empty.

## Step 1: open the SEOne settings

1. In the menu, click **Modules**, then **Modules**.
2. Click the name **SEOne** in the list. If the list is long, type `SEOne` in the search field at the top.

![List of modules, SEOne highlighted](../../../../assets/captures/en/content/seo-meta-templates/modules.png)

The SEOne settings page opens. It has several cards. The one to use is called **Meta tag templates**.

![Meta tag templates card](../../../../assets/captures/en/content/seo-meta-templates/card.png)

- **Maximum title length**: 60 characters by default. Thelia cuts, at the end of a word, a title produced by a template that goes over this length.
- **Maximum description length**: 160 characters by default. Same principle.
- The four sections **Categories**, **Contents**, **Folders** and **Products** each have their own templates. Click the name of a section to open it. A content is an information page, such as terms of sale or an "about us" page, and a folder groups contents. See [Write a content](/en/content/create-content/) and [Create a folder](/en/content/create-folder/).

Both lengths accept a number from 10 to 500.

## Step 2: choose the variables

A variable is a word between percent signs, like `%title%`. Thelia replaces it with the value of the page. Open the **Products** section. A table gives, for a sample sheet, the value of each variable.

![Products section: variables, filled-in templates and counters](../../../../assets/captures/en/content/seo-meta-templates/product.png)

For products:

- `%title%`: the product name.
- `%description%`: the **Detailed description**, without formatting.
- `%chapo%`: the product **Summary**, without formatting.
- `%ref%`: the product reference.
- `%brand%`: the brand.
- `%category_title%`: the default category of the product.
- `%taxed_price%` and `%untaxed_price%`: the price with tax and the price without tax of the default combination, in the visitor's currency. They stay empty if the price is not shown to the visitor. See [Create the combinations of a product](/en/catalog/product-combinations/).
- `%store_name%`: the name of your shop.

The other sections have their own variables:

- **Categories**: `%title%`, `%description%`, `%chapo%`, `%number_products%` (number of online products in the category) and `%category_parent_title%` (name of the parent category, empty for a top-level category).
- **Contents**: `%title%`, `%description%`, `%chapo%` and `%folder_parent_title%` (name of the content's folder).
- **Folders**: `%title%`, `%description%`, `%chapo%` and `%folder_parent_title%` (name of the parent folder, empty for a top-level folder).

`%store_name%` is available in all four sections.

## Step 3: write the templates

1. In the **Products** section, click in the **Title** field.
2. Type the template, for example `%title% | %category_title% | %store_name%`. To insert a variable without typing it, click its button under the field, and it is added there.
3. Click in the **Description** field.
4. Type the template, for example `%title% (ref. %ref%) at %taxed_price%. %chapo%`.

Under each field, a counter shows the length of the template itself, for example `41 / 60`. The final text depends on the data of each page.

Three rules apply:

- An unknown variable is refused when you save, with the list of allowed variables.
- An empty variable disappears, along with the separator (`|`, `-`, comma) that followed or preceded it. So a product with no category does not give "Bench | | Thelia".
- A text longer than the maximum length is cut at the end of a word.

## Step 4: check with the preview

The preview applies your templates to the sheet of your choice, without saving anything. It uses what is typed in the fields, even if you have not saved yet.

1. Under the fields, in **Record (pick one or type its identifier)**, type the number of a product, for example `31`, or pick it from the list offered (the first 50 products).
2. Click **Preview**.

![Preview of the title and description of the solid pine bench](../../../../assets/captures/en/content/seo-meta-templates/preview.png)

The result shows the title and description obtained, with their length. Here the **Summary** of the bench is empty, so the description ends after the price, with no extra space or punctuation. An unknown variable is flagged under the result and removed from the text.

## Step 5: save

1. At the bottom of the **Meta tag templates** card, click **Save**.

The templates are saved for the language shown, indicated by the **EN** selector at the top right of the card. For the French shop, switch language in this selector, then write the French templates and save again. The two maximum lengths apply to all languages.

## Step 6: set the shop name and description (optional)

The **Configure Store** card, higher up on the same page, is the last resort. It has its own **Save** button, so saving one of the cards does not save the other.

![Configure Store card](../../../../assets/captures/en/content/seo-meta-templates/store.png)

- **Store name**: the value of `%store_name%` in the templates. If empty, Thelia uses the name entered on the **Store info** page of **Configuration**.
- **Store description**: the description used by a page that has neither a typed description nor a template.

## What a page shows

For both the title and the description, Thelia chooses in this order:

1. What you typed in the sheet (**Page title**, **Meta description**).
2. The template of the section, if it exists and gives a non-empty result.
3. For the title, the name of the sheet, then the name of the shop. For the description, the **Store description** or, failing that, the general description of the shop.

In the **SEO** tab of a sheet, a box at the top of the SEOne block shows what the template would produce if the field were empty.

## The result

Once the templates are saved, a product whose **Page title** and **Meta description** fields are empty takes the title and description of the template. The preview of the solid pine bench gives "Solid pine bench | Dining Room | Thelia" and "Solid pine bench (ref. BANC-PIN-01) at 178.80 €."
