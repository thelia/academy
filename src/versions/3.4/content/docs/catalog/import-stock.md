---
title: Mettre à jour le stock par fichier
description: Envoyer un fichier de tableur pour changer en une fois la quantité en stock de plusieurs articles, après un inventaire ou une livraison.
sidebar:
  order: 260
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:catalog/import-stock
  - thelia/thelia:core/lib/Thelia/Config/Resources/import.xml:18
  - thelia/thelia:core/lib/Thelia/Config/Resources/import.xml:28
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:57
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductStockImport.php:35
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductStockImport.php:72
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductStockImport.php:83
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductStockImport.php:93
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductStockImport.php:104
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/AbstractImport.php:29
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/AbstractImport.php:221
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Quantity/QuantityPolicy.php:93
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/ImportHandler.php:184
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/ImportHandler.php:309
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/CSVSerializer.php:33
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/CSVSerializer.php:181
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/CSVSerializer.php:193
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Job/RunImportJobHandler.php:75
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ProductPricesExport.php:33
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ProductPricesExport.php:74
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:650
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:670
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:1080
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:1262
  - thelia-templates/default-twig:import/list.html.twig:47
  - thelia-templates/default-twig:import/edit.html.twig:45
  - thelia-templates/default-twig:import/edit.html.twig:59
  - thelia-templates/default-twig:import/job.html.twig:44
  - thelia-templates/default-twig:import/job.html.twig:34
  - thelia-templates/default-twig:import/job.html.twig:52
  - thelia-templates/default-twig:import/job.html.twig:62
  - thelia-templates/default-twig:import/job.html.twig:68
  - thelia-templates/default-twig:export/edit.html.twig:136
  - thelia-templates/default-twig:export/job.html.twig:45
  - thelia-templates/default-twig:src/Controller/ImportController.php:67
  - thelia-templates/default-twig:src/Service/Admin/ImportLaunchAction.php:83
  - thelia-templates/default-twig:src/Service/Admin/ImportLaunchAction.php:99
  - thelia-templates/default-twig:src/Repository/DataTransferRepository.php:210
  - thelia-templates/default-twig:export/list.html.twig:45
  - thelia-templates/default-twig:src/Service/Admin/ExportLaunchAction.php:79
  - thelia-templates/default-twig:src/Service/Admin/ImportTemplateBuilder.php:51
  - thelia-templates/default-twig:tools/index.html.twig:33
---

Un fichier de tableur permet de changer le stock de dizaines d'articles en une seule opération. C'est utile après un inventaire ou à la réception d'une livraison. Au lieu d'ouvrir chaque fiche produit, vous envoyez une liste « article, quantité ».

**Avant de commencer :** il vous faut un tableur capable d'enregistrer un fichier au format CSV (un tableau enregistré en texte simple) et un compte autorisé à lancer des imports. Sans cette autorisation, la page de l'import affiche **Vous pouvez consulter cet import, pas le lancer.** Un administrateur limité à certains points de vente ne peut pas lancer d'import.

## Ce qu'il faut savoir avant

Le stock se compte par combinaison. Une combinaison est une variante vendable d'un produit, par exemple le fauteuil en gris ou en noir. Un produit sans variante a une seule combinaison. Pour le détail, voir [Fixer le prix, la TVA et le stock d'un produit](/catalog/set-price-stock/).

Dans le fichier, chaque ligne désigne une combinaison par son identifiant, un numéro propre à chaque combinaison. Les messages d'erreur de l'import l'appellent « id de déclinaison de produit » ou « déclinaison n° ». C'est ce même numéro. La valeur du fichier remplace le stock actuel, elle ne s'y ajoute pas.

## Étape 1 : récupérer les identifiants

Les numéros ne s'affichent pas dans les fiches produit. Le plus simple est de les prendre dans un export de vos prix, qui liste toutes les combinaisons avec leur numéro.

1. Dans le menu à gauche, cliquez sur **Outils**, puis sur **Exporter**.
2. Dans le groupe **Produits** (**Products** sur la capture), sur la ligne **Prix des produits Hors-Taxes** (**Product prices excluding taxes** sur la capture, voir plus bas), cliquez sur le bouton à flèche de la colonne **Actions**.

![Les exports du groupe Produits](../../../assets/captures/fr/catalog/import-stock/export-list.png)

3. Laissez **Format de fichier** sur **CSV (.csv)**.
4. Cliquez sur **Exporter**.

![Le formulaire de l'export des prix](../../../assets/captures/fr/catalog/import-stock/export-form.png)

Le fichier se télécharge. Si votre boutique traite les exports en tâche de fond, une page s'ouvre avec le bouton **Télécharger** suivi du nom du fichier. Ouvrez le fichier dans votre tableur.

Les titres des exports et des imports s'affichent dans la langue par défaut de la boutique, pas dans la langue de l'interface. C'est pourquoi la capture est en anglais alors que les menus sont en français. Sur une boutique dont la langue par défaut est le français, les titres sont en français.

La colonne **id** contient le numéro cherché. Les autres colonnes aident à reconnaître l'article : **product_title** (le nom du produit) et **attributes** (la variante, par exemple sa couleur).

Une même combinaison peut apparaître sur plusieurs lignes : une par langue du produit, et aussi une par devise ou par élément de la variante (par exemple sa couleur et sa taille). Gardez une seule ligne par numéro.

## Étape 2 : préparer le fichier

Créez un tableau de deux colonnes. Sur la première ligne, écrivez les noms de colonnes `id` et `stock`, en minuscules. Dessous, une ligne par combinaison : le numéro, puis la quantité réelle en stock.

```csv
id,stock
12,30
13,0
14,8
```

Ici, la combinaison 12 passe à 30 unités et la 14 à 8. La 13 passe à 0, donc elle n'a plus de stock.

Les règles du fichier :

- Les cellules sont séparées par des **virgules**, pas par des points-virgules. Si votre tableur propose de choisir le séparateur à l'enregistrement, prenez la virgule. Avec des points-virgules, l'import s'arrête avec le message **Il manque les colonnes suivantes: id, stock**.
- La quantité s'écrit avec un chiffre ou un point : `8` ou `12.5`. Une virgule décimale (`12,5`) est refusée.
- Une quantité décimale n'est acceptée que si la combinaison se vend avec des décimales. Pour une vente à l'unité, `12.5` est refusé.
- Une quantité de zéro ou négative est acceptée.
- Une cellule vide ou un texte à la place de la quantité fait refuser la ligne.
- Une ligne qui n'a pas le même nombre de cellules que la première ligne est ignorée sans message. Vérifiez qu'aucune cellule ne manque.
- Si le message annonce qu'il manque une colonne alors qu'elle est bien dans le fichier, le fichier commence peut-être par un caractère invisible, la signature UTF-8 (appelée BOM). Réenregistrez-le en UTF-8 sans signature, si votre tableur le propose.
- Le formulaire accepte d'autres formats (voir **Formats acceptés** à l'étape 3). Ce tutoriel ne traite que le CSV.

Deux colonnes facultatives existent : `ean` (le code-barres de la combinaison) et `mpn` (la référence donnée par le fabricant). Elles ne servent pas à mettre à jour le stock. Ajoutez-les seulement pour les corriger en même temps. Un code-barres invalide fait refuser la ligne.

Le bouton **Télécharger un gabarit CSV** de l'étape suivante donne un fichier qui ne contient que la ligne des noms de colonnes : `id`, `stock`, `ean`, `mpn`.

## Étape 3 : envoyer le fichier

1. Dans le menu à gauche, cliquez sur **Outils**, puis sur la carte **Importer**.

![La page Outils avec la carte Importer encadrée](../../../assets/captures/fr/catalog/import-stock/tools.png)

2. Dans le groupe **Produits** (**Products** sur la capture), sur la ligne **Importer votre stock** (**Import your stock** sur la capture), cliquez sur le bouton **...**. Il ouvre le formulaire de l'import.

![La liste des imports disponibles](../../../assets/captures/fr/catalog/import-stock/list.png)

3. Dans **Fichier**, cliquez sur **Choisir un fichier** et choisissez votre fichier.
4. Cliquez sur **Importer ce fichier**.

![Le formulaire d'import du stock, avec le champ Fichier encadré](../../../assets/captures/fr/catalog/import-stock/form.png)

Le champ **Langue** n'a pas d'effet sur cet import, laissez-le tel quel. Le texte bleu rappelle les colonnes attendues. Les **Formats acceptés** sont écrits sous le champ **Fichier**.

L'import commence tout de suite. Il n'y a pas de simulation, donc ce qui est valable s'écrit dans le stock dès le clic.

## Étape 4 : lire le compte rendu

Selon la configuration de votre boutique, le résultat s'affiche de deux façons :

- sur la page du formulaire, dans un message de succès, **Import effectué avec succès, N ligne(s) ont été modifiée(s)**, accompagné d'un message d'erreur **Erreur(s) lors de l'import** s'il y a des lignes refusées ;
- sur une page **Importer** dédiée, quand l'import passe par une file d'attente et prend du temps. Elle s'actualise toute seule pendant un moment. Si elle affiche **Cette page ne se rafraîchit plus d'elle-même.**, cliquez sur **Rafraîchir**.

Au-delà de dix lignes refusées, la page dédiée s'ouvre dans tous les cas pour les lister toutes.

Voici la page dédiée obtenue avec un fichier de trois lignes : une ligne correcte et deux erreurs.

```csv
id,stock
24,47
999999,10
25,plein
```

![Page de résultat : 1 ligne modifiée, 2 lignes refusées](../../../assets/captures/fr/catalog/import-stock/result.png)

- Le badge **Terminé** indique que l'import est allé au bout.
- **1 ligne(s) modifiée(s).** compte les lignes écrites dans le stock.
- **Lignes refusées** liste chaque ligne rejetée avec son motif : **L'id de déclinaison de produit 999999 n'existe pas**, quand le numéro ne correspond à aucune combinaison, et **La valeur « plein » de la colonne stock n'est pas un nombre (id de déclinaison de produit 25)**.

Une ligne refusée n'empêche pas les lignes correctes d'être écrites. Corrigez les lignes refusées dans le fichier et renvoyez-les seules.

Si le fichier lui-même est inutilisable, par exemple s'il manque une colonne, l'import échoue en entier et le stock reste comme avant. La raison s'affiche dans un message d'erreur sur le formulaire ou, sur la page dédiée, en rouge sous le badge **En échec**. Le bouton **Retour à l'import** de cette page revient au formulaire.

## Le résultat

Le stock des combinaisons listées est celui du fichier. Ouvrez la fiche d'un produit, onglet **Combinaisons**, pour le vérifier (voir [Fixer le prix, la TVA et le stock d'un produit](/catalog/set-price-stock/)).
