---
title: Mettre à jour les prix par fichier
description: Envoyer un fichier de tableur pour changer en une fois les prix hors taxes, et au besoin les prix promotionnel, de plusieurs articles.
sidebar:
  order: 270
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/import-prices
  - capture:catalog/import-stock
  - thelia/thelia:core/lib/Thelia/Config/Resources/import.xml:76
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:57
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductPricesImport.php:32
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductPricesImport.php:45
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductPricesImport.php:65
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductPricesImport.php:76
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductPricesImport.php:97
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductPricesImport.php:103
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/AbstractImport.php:29
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/AbstractImport.php:221
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ProductPricesExport.php:33
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ProductPricesExport.php:69
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Job/RunImportJobHandler.php:75
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/CSVSerializer.php:33
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/CSVSerializer.php:193
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:670
  - thelia/thelia:core/lib/Thelia/Config/I18n/fr_FR.php:1080
  - thelia-templates/default-twig:import/edit.html.twig:45
  - thelia-templates/default-twig:import/list.html.twig:47
  - thelia-templates/default-twig:import/job.html.twig:44
  - thelia-templates/default-twig:src/Service/Admin/ImportLaunchAction.php:83
  - thelia-templates/default-twig:src/Controller/ImportController.php:67
  - thelia-templates/default-twig:import/list.html.twig:44
  - thelia-templates/default-twig:export/list.html.twig:43
  - thelia-templates/default-twig:src/Service/Admin/DataTransferPairs.php:61
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductPricesImport.php:47
---

Un fichier de tableur permet de changer le prix de dizaines d'articles en une seule opération. C'est utile pour une hausse de tarif du fournisseur ou pour des soldes. Au lieu d'ouvrir chaque fiche produit, vous envoyez une liste « article, nouveau prix ».

**Avant de commencer :** il vous faut un tableur capable d'enregistrer au format CSV (un tableau enregistré en texte simple), un compte autorisé à lancer des imports et les numéros des combinaisons à modifier. Ces numéros s'obtiennent par un export, décrit dans [Mettre à jour le stock par fichier](/catalog/import-stock/) (étape 1). Ce tutoriel sur le stock détaille aussi l'envoi du fichier et la lecture du compte rendu, qui se font de la même façon. Vous ne trouverez donc ici que ce qui change pour les prix. Un administrateur limité à certains points de vente ne peut pas lancer d'import.

## Ce qu'il faut savoir avant

- Un prix s'attache à une combinaison, c'est-à-dire une variante vendable d'un produit, comme le fauteuil en gris ou en noir. Chaque ligne du fichier désigne une combinaison par son numéro. Les messages d'erreur de l'import l'appellent « id de déclinaison de produit ».
- Le prix du fichier est un prix hors taxes, c'est-à-dire avant l'ajout de la TVA. Pour passer d'un prix TTC à un prix HT, voir [Fixer le prix, la TVA et le stock d'un produit](/catalog/set-price-stock/).
- Le prix du fichier remplace le prix actuel.
- Il n'y a pas de simulation et pas de retour en arrière. Gardez le fichier d'export d'avant la modification, car il contient les anciens prix et permet de les renvoyer.
- Cette page concerne le prix de base du produit. Les prix propres à un groupe de clients se gèrent dans les grilles tarifaires, décrites dans [Créer des grilles tarifaires et des assortiments](/catalog/price-lists/).
- Le fichier des lignes d'une grille tarifaire est un autre import, lancé depuis la grille. Il accepte une colonne `product_ref` pour écrire un palier sur toutes les déclinaisons d'un produit. Voir [Créer des grilles tarifaires et des assortiments](/catalog/price-lists/).

## Étape 1 : préparer le fichier

1. Faites l'export **Prix hors taxes** décrit à l'étape 1 de [Mettre à jour le stock par fichier](/catalog/import-stock/). Il donne une ligne par combinaison avec son numéro (colonne **id**) et son prix actuel (colonne **price**).
2. Créez un nouveau tableau de deux colonnes. Sur la première ligne, écrivez les noms de colonnes `id` et `price`, en minuscules.
3. Recopiez dessous les numéros des combinaisons à modifier et leur nouveau prix hors taxes.

```csv
id,price
12,24.90
13,26.50
14,31
```

Ici, la combinaison 12 passe à 24,90 € HT, la 13 à 26,50 € HT et la 14 à 31 € HT.

Vous pouvez aussi modifier les prix dans le fichier d'export et le renvoyer. L'import reconnaît ses colonnes. La colonne `purchase_price`, qui contient le prix d'achat, n'est pas importée, et le compte rendu vous le dit.

Les règles du fichier :

- Les cellules sont séparées par des virgules ou des points-virgules. La boutique reconnaît le séparateur dans la première ligne.
- Le prix s'écrit avec un point pour les centimes : `24.90`. Un prix avec une virgule (`24,90`) est refusé.
- Une cellule vide, un texte (`sur devis`) ou un nombre supérieur ou égal à 10 000 000 000 fait refuser la ligne.
- Un prix de `0` est accepté et écrit tel quel, donc relisez les prix pour repérer un zéro saisi par erreur.
- Une ligne qui n'a pas le même nombre de cellules que la première ligne est refusée, et le compte rendu la cite avec son numéro.

## Étape 2 : ajouter un prix promotionnel (facultatif)

Trois colonnes facultatives permettent de gérer une promotion et la devise en même temps que le prix.

| Colonne | Ce qu'elle fait | Exemple |
|---|---|---|
| `promo_price` | Le prix promotionnel hors taxes. | `19.90` |
| `promo` | `1` active la promotion sur la combinaison, `0` la désactive. | `1` |
| `currency` | Le code de la devise du prix, par exemple `EUR` ou `USD`. | `EUR` |

```csv
id,price,promo_price,promo
12,24.90,19.90,1
13,26.50,0,0
```

Précautions :

- Écrire `promo_price` ne suffit pas, car le client paie le prix normal tant que `promo` n'est pas à `1`.
- Dans `promo`, écrivez `0` ou `1`. Un autre texte, par exemple `oui`, fait refuser la ligne. Une cellule vide laisse la promotion comme elle est.
- `promo` s'applique à la combinaison, pas à une devise en particulier.
- Une cellule `promo_price` vide fait refuser la ligne. Écrivez `0` pour une combinaison sans prix promotionnel, ou retirez la colonne du fichier.
- Sans colonne `currency`, le prix est écrit dans la devise par défaut de la boutique. Un code de devise inconnu ou mal écrit, par exemple `EURO`, fait refuser la ligne.
- Le fichier d'export a aussi une colonne `exchange_rate`, le taux de change du prix. Laissez-la telle quelle. Un prix en devise que vous n'avez pas changé continue ainsi de suivre la devise par défaut.

Dans l'exemple, la ligne 13 n'a pas de promotion : `promo_price` vaut `0` et `promo` vaut `0`.

## Étape 3 : envoyer le fichier

1. Dans le menu à gauche, cliquez sur **Outils**, puis sur **Importer**.
2. Dans le groupe **Produits**, sur la ligne **Prix hors taxes**, cliquez sur **Importer**. Le formulaire de l'import s'ouvre.
3. Dans **Fichier**, cliquez sur **Choisir un fichier** et choisissez votre fichier.
4. Cliquez sur **Importer ce fichier**.

Sous le titre, **Partir de l'export :** vous mène à l'export des prix, pour récupérer un fichier à jour. Ce lien demande le droit d'exporter. Il figure aussi sur le formulaire de l'import.

![Le formulaire d'import des prix, avec le champ Fichier encadré](../../../assets/captures/fr/catalog/import-prices/form.png)

Le texte bleu rappelle les colonnes attendues. Le champ **Langue** n'a pas d'effet sur cet import.

## Étape 4 : lire le compte rendu

Le compte rendu se lit comme pour le stock : un message sur le formulaire, ou une page dédiée si l'import passe par une file d'attente. Voici la page dédiée obtenue avec un fichier de trois lignes, dont deux erronées.

```csv
id,price
23,638
999999,20
24,sur devis
```

![Page de résultat : 1 ligne modifiée, 2 lignes refusées](../../../assets/captures/fr/catalog/import-prices/result.png)

- **1 ligne(s) modifiée(s).** compte les prix écrits.
- **L'id de déclinaison de produit 999999 n'existe pas** : le numéro ne correspond à aucune combinaison.
- **La valeur « sur devis » de la colonne price n'est pas un nombre (id de déclinaison de produit 24)** : le prix doit être un nombre.

Une ligne refusée n'empêche pas les lignes correctes d'être écrites. Corrigez les lignes refusées et renvoyez-les seules. Si le fichier est inutilisable, par exemple s'il manque une colonne, l'import échoue en entier et les prix restent comme avant.

## Le résultat

Les prix du fichier sont ceux de la boutique. Ouvrez la fiche d'un produit, onglet **Prix et stock**, pour contrôler le **Prix HT** (voir [Fixer le prix, la TVA et le stock d'un produit](/catalog/set-price-stock/)).
