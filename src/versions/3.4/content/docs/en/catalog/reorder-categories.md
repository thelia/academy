---
translatedFrom: '4f51386f8937'
title: Reorder your categories
description: Change the order in which your categories are shown and move them under another category.
sidebar:
  order: 100
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:catalog/reorder-categories
  - thelia-templates/default-twig:catalog/category/list.html.twig:28
  - thelia-templates/default-twig:catalog/category/list.html.twig:64
  - thelia-templates/default-twig:components/DataTable/cells/position.html.twig:5
  - thelia-templates/default-twig:components/DataTable/DataTable.html.twig:112
  - thelia-templates/default-twig:assets/controllers/bo-position_controller.js:62
  - thelia-templates/default-twig:assets/controllers/bo-position_controller.js:172
  - thelia-templates/default-twig:assets/controllers/bo-sortable_controller.js:121
  - thelia-templates/default-twig:src/Service/Catalog/CategoryListPresenter.php:188
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:234
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:254
  - thelia-templates/default-twig:catalog/category/list.html.twig:73
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:279
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:302
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:313
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:319
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:537
  - thelia-templates/default-twig:catalog/category/tree.html.twig:27
  - thelia-templates/default-twig:catalog/category/tree.html.twig:33
  - thelia-templates/default-twig:catalog/category/_tree_nodes.html.twig:2
  - thelia-templates/default-twig:assets/controllers/bo-category-tree_controller.js:76
  - thelia-templates/default-twig:assets/controllers/bo-category-tree_controller.js:101
  - thelia-templates/default-twig:assets/controllers/bo-category-tree_controller.js:110
  - thelia-templates/default-twig:catalog/category/edit.html.twig:147
  - thelia-templates/default-twig:src/Controller/Catalog/CategoryController.php:377
  - thelia-templates/flexy:src/Service/NavigationTree.php:37
  - thelia-templates/flexy:category.html.twig:27
---

The categories of your store follow an order, and a category can sit under another one. For example, put **Dining Room** before **Living Room** in the menu, or place **Armchairs** under **Living Room**. This tutorial shows how to change the order, then how to change the parent category.

**Before you start:** you need an administrator account allowed to edit categories, and at least two categories (see [Create a category](/en/catalog/create-category/)).

## Step 1: open the category list

1. In the left menu, click **Catalog**.
2. Click **Categories**.

The list shows one level at a time. When it opens, you see the top-level categories. To see the sub-categories of a category, click the folder button on its row (**Browse this category**).

## Step 2: change the order

The order is set in the **Position** column, among the categories of the same level. Three gestures give the same result:

![Category list with the Position column](../../../../assets/captures/en/catalog/reorder-categories/list.png)

1. Click the up arrow (**Move up**) to move the category up one place, or the down arrow (**Move down**) to move it down one place.
2. Or click the number (**Change the position**), type the place you want, for example `1` to put it first, then click the tick button (**Save**).
3. Or hold the click on the handle at the left of the row (**Drag to reorder**) and drop the row at its new place.

The page reloads with the new order. With Flexy, the store theme supplied by default, the menu at the top and the list of sub-categories on a category page follow this order.

## Step 3: open the tree view

The tree view shows all the categories at once, with their sub-categories indented. You use it to move a category under another one.

1. On the **Categories** page, click **Tree view**, at the top right.

![Category tree](../../../../assets/captures/en/catalog/reorder-categories/tree.png)

Each row shows the name, the status (**Online** or **Offline**) and the position. The arrow at the left of a row folds or unfolds its sub-categories. The names appear in the default language of the store, whatever the language of the back office. The demonstration store in the screenshot is set to English, while in your store you will see your usual names.

## Step 4: move a category under another one

1. Hold the click on the category to move, for example **Armchairs**.
2. Drop it on the category that must contain it, for example **Dining Room**.

The page reloads: the category is now a sub-category of the one where you dropped it.

To move a category that is already a sub-category, use the category page: in the tree, its parent category would be moved instead. To bring a sub-category back to the top level, use the category page instead (next section). The text on the screen mentions a root drop zone, but there is no visible place to drop the category.

If the category does not move, the move was refused: a category cannot become its own sub-category, nor go into one of its own sub-categories. The screen then shows no message.

The tree changes the parent category, not the order. After a move, open the list of the parent category (step 1) to check the order of its sub-categories and correct it with step 2.

## Other method: choose the parent category on the category page

If drag and drop does not suit you, the category page offers the same setting in a list.

1. In the category list, click the edit button (the pencil) of the category.
2. In the **General** tab, open the **Parent category** list.
3. Choose the new parent category, or **- Root category -** to put it back at the top level.
4. Click **Save**.

![Parent category list on a category page](../../../../assets/captures/en/catalog/reorder-categories/parent.png)

## The result

In the category list, the rows follow the order you chose. In the tree, the moved category appears indented under its new parent category.
