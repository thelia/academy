---
title: Exporter son catalogue
description: Télécharger dans un fichier les prix, les informations de référencement ou les textes de vos produits, pour les ouvrir dans un tableur.
sidebar:
  order: 280
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/export-products
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:387
  - thelia-templates/default-twig:src/Controller/DataTransferListController.php:55
  - thelia-templates/default-twig:src/Service/Admin/DataTransferFormOptions.php:37
  - thelia-templates/default-twig:export/list.html.twig:36
  - thelia-templates/default-twig:export/edit.html.twig:73
  - thelia-templates/default-twig:export/edit.html.twig:98
  - thelia-templates/default-twig:export/edit.html.twig:121
  - thelia-templates/default-twig:export/job.html.twig:42
  - thelia-templates/default-twig:src/Service/Admin/ExportLaunchAction.php:47
  - thelia-templates/default-twig:src/Service/Admin/ExportLaunchAction.php:67
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:57
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:68
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:79
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:200
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ProductPricesExport.php:39
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ProductPricesExport.php:77
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ProductTaxedPricesExport.php:52
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ProductSEOExport.php:60
  - thelia/thelia:core/lib/Thelia/Core/Serializer/SerializerManager.php:70
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ProductI18nExport.php:23
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/CSVSerializer.php:33
  - thelia/thelia:core/lib/Thelia/Core/Serializer/Serializer/CSVSerializer.php:146
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/AbstractExport.php:37
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/AbstractExport.php:40
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/AbstractExport.php:239
  - thelia-templates/default-twig:import/list.html.twig:44
  - thelia-templates/default-twig:export/list.html.twig:43
  - thelia-templates/default-twig:src/Service/Admin/DataTransferPairs.php:61
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Import/Type/ProductPricesImport.php:57
  - thelia-templates/default-twig:export/list.html.twig:45
---

Exporter, c'est enregistrer des informations de la boutique dans un fichier que vous ouvrez sur votre ordinateur, par exemple dans un tableur comme Excel ou LibreOffice Calc. C'est utile pour relire tous vos prix d'un coup, les envoyer à votre comptable ou vérifier les textes de vos fiches.

**Avant de commencer :** il vous faut un compte administrateur autorisé à exporter. Aucune donnée n'est modifiée, car l'export ne fait que lire le catalogue.

## Ce que vous pouvez exporter

Cinq exports concernent les produits. Leur nom suit la langue de votre interface.

![Les exports de produits](../../../assets/captures/fr/catalog/export-products/list.png)

- **Prix hors taxes** : une ligne par combinaison de produit et par devise. Une combinaison est une variante, par exemple une couleur. Colonnes : `id`, `product_id`, `product_title`, `attributes`, `ean`, `mpn`, `price`, `promo_price`, `purchase_price`, `currency`, `promo`, `exchange_rate`. Les prix sont hors taxes. `ean` et `mpn` sont les codes d'identification du produit, le code-barres et la référence du fabricant. `promo` indique si la combinaison est en promotion. `attributes` réunit dans une seule case les valeurs de la combinaison, par exemple la couleur et la taille, séparées par des virgules. La colonne `purchase_price` donne le prix d'achat. Elle n'est présente que si votre compte a le droit de voir les prix d'achat. `exchange_rate` donne le taux de change quand le prix est converti depuis la devise par défaut, et reste vide sinon.
- **Références et prix fournisseurs** : une ligne par combinaison et par fournisseur, avec la référence chez le fournisseur, le prix d'achat, le conditionnement et le délai. Il est réservé aux administrateurs qui voient les prix d'achat. Voir [Créer ses fournisseurs](/purchasing/create-suppliers/).
- **Prix des produits TTC** : une ligne par combinaison et par devise, avec les prix toutes taxes comprises. Les colonnes sont les mêmes, sauf `product_title` qui s'appelle ici `title` et `exchange_rate` qui est absente. Deux colonnes s'ajoutent, `tax_id` et `tax_title`, qui donnent la règle de taxe du produit.
- **Informations SEO des produits** : une ligne par produit, avec l'adresse actuelle de sa page et ses textes dans la langue choisie pour l'export. Colonnes : `id`, `ref`, `product_title`, `visible`, `url`, `page_title`, `meta_description`, `meta_keywords`. Le SEO est ce qui permet aux moteurs de recherche de trouver vos pages. Il comprend le titre de la page, sa description affichée dans les résultats et son adresse.
- **Informations I18n des produits** : une ligne par produit, avec `ref`, `product_title`, `product_chapo`, `product_description` et `product_postscriptum`. Les textes sont donnés sans mise en forme. Le chapo est le court texte d'introduction de la fiche, le postscriptum le texte placé après la description.

Pour les clients, les commandes ou les contenus, ouvrez les autres catégories de la même liste. Cette page ne traite que les produits.

## Étape 1 : ouvrir la liste des exports

1. Dans le menu de gauche, cliquez sur **Outils**.
2. Dans la liste qui se déplie, cliquez sur **Exporter**.

![Le menu Outils déplié, lien Exporter](../../../assets/captures/fr/catalog/export-products/menu.png)

La page **Exports disponibles** s'ouvre. Les exports sont rangés par catégorie. Les produits sont dans la catégorie **Produits**.

## Étape 2 : choisir l'export

Cliquez sur **Exporter**, à droite de la ligne voulue, par exemple **Prix hors taxes**. Un clic sur le titre ouvre la même page.

Sous le titre des prix hors taxes, **Réimporter ce fichier :** ouvre l'import qui relit ce fichier. Ce lien demande le droit d'importer. Avant de renvoyer des prix, lisez [Mettre à jour les prix par fichier](/catalog/import-prices/).

## Étape 3 : régler le fichier

![Formulaire d'export](../../../assets/captures/fr/catalog/export-products/form.png)

1. Dans **Format de fichier**, choisissez le type de fichier. **CSV (.csv)** est le choix habituel, car un tableur l'ouvre directement. Les colonnes sont séparées par des virgules et la première ligne contient les noms des colonnes. La liste propose aussi **JSON**, **XML** et **YAML**, des formats destinés à d'autres logiciels.
2. Dans **Langue**, choisissez la langue des textes du fichier, comme les titres et les descriptions. La langue par défaut de la boutique est déjà choisie.
3. Pour recevoir une archive à la place du fichier seul, activez **Compresser la sortie**. Le champ **Format d'archive** apparaît.

![Formulaire d'export avec la compression activée](../../../assets/captures/fr/catalog/export-products/compress.png)

4. Dans **Format d'archive**, choisissez le format de l'archive, par exemple **Tar (.tar)**. Seuls les formats disponibles sur votre serveur sont proposés.

Les cases pour joindre les images et les documents à l'archive n'apparaissent que pour les exports qui en contiennent. Les exports de produits n'en ont pas.

## Étape 4 : lancer l'export

1. Cliquez sur **Exporter**.
2. Récupérez le fichier. Deux cas, selon un réglage technique de votre boutique, la file d'attente (les tâches longues sont alors faites en arrière-plan, sans bloquer la page) :
   - sans file d'attente, le téléchargement démarre tout de suite ;
   - avec une file d'attente, une page de suivi s'ouvre. Elle indique le nombre de lignes écrites, se met à jour toute seule, puis affiche un bouton **Télécharger** suivi du nom du fichier.

Pour suivre les exports et les autres tâches, voir [Suivre les tâches en arrière-plan](/settings/background-jobs/).

Si le fichier n'est plus disponible, la page de suivi vous le dit. Relancez alors l'export.

## Le résultat

Un fichier se télécharge dans le dossier de votre navigateur. Ouvert dans un tableur, il montre les lignes et les colonnes décrites plus haut.

Pour charger des produits depuis un fichier, voir [Importer son catalogue depuis un fichier CSV ou Excel](/catalog/import-catalog/).
