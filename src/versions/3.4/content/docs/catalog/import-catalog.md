---
title: Importer son catalogue depuis un fichier CSV ou Excel
description: Charger plusieurs produits d'un coup depuis un tableur, vérifier le résultat par une simulation, puis l'écrire dans le catalogue.
sidebar:
  order: 300
  badge:
    text: Module
    variant: note
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:catalog/import-catalog
  - thelia-modules/CsvImporter:Controller/Admin/ImportScreenController.php:482
  - thelia-modules/CsvImporter:Mapping/HeaderGuesser.php:20
  - thelia-modules/CsvImporter:Mapping/HeaderGuesser.php:22
  - thelia-modules/CsvImporter:Mapping/CatalogField.php:20
  - thelia-modules/CsvImporter:Mapping/MappingValidator.php:68
  - thelia-modules/CsvImporter:Admin/UploadStore.php:28
  - thelia-modules/CsvImporter:Reader/ReaderFactory.php:38
  - thelia-modules/CsvImporter:Reader/XlsxFileReader.php
  - thelia-modules/CsvImporter:Import/RowProcessor.php
  - thelia-modules/CsvImporter:Lookup/SaleElementLocator.php:34
  - thelia-modules/CsvImporter:templates/backOffice/default-twig/CsvImporter/index.html.twig:29
  - thelia-modules/CsvImporter:templates/backOffice/default-twig/CsvImporter/job.html.twig:78
  - thelia-modules/CsvImporter:README.md:58
  - thelia-modules/CsvImporter:README.md:71
  - thelia-modules/CsvImporter:README.md:82
  - thelia-modules/CsvImporter:README.md:110
  - thelia-modules/CsvImporter:Config/module.xml:10
  - thelia-modules/CsvImporter:Hook/ToolsHook.php
  - thelia-modules/CsvImporter:templates/backOffice/default-twig/CsvImporter/tools_entry.html.twig
  - thelia-modules/CsvImporter:templates/backOffice/default-twig/CsvImporter/_status.html.twig
  - thelia-modules/CsvImporter:Import/CatalogImportRunner.php
  - thelia-modules/CsvImporter:Lookup/CatalogLookup.php
  - thelia-modules/CsvImporter:Import/ImportOptions.php
  - thelia-modules/CsvImporter:I18n/backOffice/default-twig/fr_FR.php
  - thelia-modules/CsvImporter:Resources/example/catalog-example.csv
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Product/DTO/ProductWithPSECreateDTO.php:28
---

Vous allez ajouter ou mettre à jour plusieurs produits d'un coup, à partir d'un fichier de tableur. C'est utile quand un fournisseur vous envoie sa liste de nouveautés, ou quand vous reprenez un catalogue tenu dans un tableur. Dix produits se chargent alors en une fois, au lieu de dix fiches à remplir.

**Avant de commencer :** le module **CSV Importer** doit être installé et activé (voir [Installer, activer ou désactiver un module](/settings/manage-modules/)). Il vous faut aussi votre tableau : un classeur Excel (`.xlsx`) ou un fichier CSV, c'est-à-dire un tableau enregistré en texte, que tout tableur sait produire avec **Enregistrer sous** en choisissant le format CSV.

Cette page décrit la version 2.1 du module.

## Étape 1 : préparer le fichier

Le fichier contient un produit par ligne. La première ligne donne le nom des colonnes. Voici un exemple de quatre produits pour une boutique d'arts de la table, au format CSV. Dans un classeur, chaque valeur va dans sa cellule.

```csv
Référence;Titre;Prix HT;Stock;Catégorie;Marque;Description
IMP-THE-001;Théière en fonte;39,90;12;Maison > Cuisine;Maison Dorée;<p>Théière en fonte émaillée, 1,2 L.</p>
IMP-TAS-002;Tasse en grès;8,50;40;Maison > Cuisine;Maison Dorée;<p>Tasse en grès.</p>
IMP-PLA-003;Plaid en laine;59,00;15;Maison > Salon;Nordik;<p>Plaid en laine mérinos.</p>
IMP-CAD-004;Cadre photo;prix à confirmer;10;Maison > Décoration;Luma;<p>Cadre en chêne.</p>
```

Les règles à connaître :

- **Référence** est la seule colonne obligatoire. Elle identifie le produit, donc une référence déjà présente dans la boutique met ce produit à jour et une référence nouvelle en crée un.
- Pour créer un produit, il faut aussi un titre, une catégorie et un prix.
- Le prix est hors taxes. La virgule ou le point sont acceptés pour les centimes : `39,90` ou `39.90`.
- La catégorie s'écrit du niveau le plus haut au plus bas, séparés par `>` : `Maison > Cuisine`. Une catégorie ou une marque qui n'existe pas encore est créée par l'import.
- Une colonne dont le nom commence par `C:` devient une caractéristique du produit, par exemple `C:Matière` avec la valeur `Fonte`.
- Pour un fichier CSV, le séparateur (point-virgule, virgule) et l'encodage sont reconnus seuls.
- Dans un classeur Excel, c'est la première feuille qui est lue. Une formule donne son dernier résultat enregistré. Une cellule sans résultat fait refuser le fichier, et un nouvel enregistrement dans le tableur règle le plus souvent le problème.

La dernière ligne de l'exemple a volontairement un prix illisible, et vous verrez plus bas ce qu'en fait le rapport.

## Des tailles ou des couleurs : les déclinaisons

Une déclinaison est une version d'un produit, par exemple le casque en taille M. Dans le fichier, chaque déclinaison a sa ligne, avec sa propre référence, son prix et son stock.

```csv
Référence;Modèle;Titre;Prix HT;Stock;Catégorie;D:Taille
CASQUE-S;CASQUE;Casque jet;72,90;4;Sport > Casques;S
CASQUE-M;CASQUE;Casque jet;72,90;6;Sport > Casques;M
CASQUE-L;CASQUE;Casque jet;75,90;2;Sport > Casques;L
```

- Une colonne dont le nom commence par `D:` porte ce qui distingue les déclinaisons : `D:Taille`, `D:Couleur`. L'attribut, ici la taille, et ses valeurs sont créés s'ils n'existent pas.
- Une autre colonne, ici **Modèle**, donne la référence commune du produit. À l'étape 3, choisissez **Référence du produit** dans sa liste **Contient**, car ce choix n'est pas deviné. Sans lui, chaque ligne crée un produit à part.
- Chaque déclinaison à créer demande un prix. La première ligne d'un produit à créer demande aussi un titre et une catégorie.
- Un produit qui existe déjà sans déclinaison n'est pas transformé en produit à déclinaisons. La ligne est refusée avec son motif.
- La combinaison d'une déclinaison existante (sa taille, sa couleur) n'est jamais réécrite. Si le fichier en donne une autre, le rapport le signale.

## Étape 2 : envoyer le fichier

1. Dans le menu à gauche, cliquez sur **Outils**.
2. Dans le groupe **Transfert de données**, cliquez sur **Import du catalogue**.

![La page Outils, avec la carte Import du catalogue encadrée](../../../assets/captures/fr/catalog/import-catalog/tools.png)

Le bloc **Importer un fichier** s'affiche.

![Le formulaire Importer un fichier](../../../assets/captures/fr/catalog/import-catalog/upload-form.png)

3. Dans **Fichier (CSV, TSV, TXT ou XLSX)**, cliquez sur **Choisir un fichier** et choisissez votre fichier. Il fait 50 Mo au plus.
4. Laissez **Correspondance des colonnes** sur **Nouveau profil, deviné d'après le fichier** pour un premier import.
5. Dans **Nom du nouveau profil**, tapez un nom qui parle, par exemple `Fournisseur Maison Dorée`. Si vous le laissez vide, le nom du fichier est utilisé.
6. Dans **L'import peut**, gardez **Créer les nouveaux produits et mettre à jour les existants**. Les deux autres choix limitent l'import : **Mettre à jour les produits existants seulement** ou **Créer les nouveaux produits seulement**.
7. Cliquez sur **Envoyer et associer les colonnes**.

Un profil retient à quoi correspond chaque colonne. Le mois suivant, quand le même fournisseur envoie un fichier de même forme, choisissez son profil dans **Correspondance des colonnes**, et vous n'aurez rien à réassocier.

Le champ **Archive d'images (facultative)** reçoit un fichier .zip des photos nommées dans une colonne image. Sans archive, seules les images données par une adresse web sont chargées.

## Étape 3 : vérifier les colonnes et lancer la simulation

La page suivante montre le tableau **Ce que contient chaque colonne**. Pour chaque **Colonne du fichier**, la liste **Contient** propose le champ deviné d'après son nom. Avec le fichier de l'exemple, les sept colonnes sont reconnues : **Prix HT** devient **Prix**, **Catégorie** devient **Catégorie**.

![Le tableau Ce que contient chaque colonne, avec le bouton Enregistrer et simuler encadré](../../../assets/captures/fr/catalog/import-catalog/mapping.png)

1. Relisez chaque ligne du tableau. Une colonne `D:Taille` s'affiche déjà en **Déclinaison : Taille**.
2. Corrigez une colonne mal devinée en choisissant le bon champ dans sa liste **Contient**, par exemple **Description courte**. La liste propose aussi les champs destinés aux moteurs de recherche, comme **Méta-titre** et **Méta-description**.
3. Choisissez **Ignorée** pour une colonne que vous ne voulez pas importer, par exemple une colonne de notes internes.
4. Cliquez sur **Enregistrer et simuler**.

Une simulation est un essai à blanc qui lit tout le fichier et calcule ce que l'import ferait, sans rien écrire dans le catalogue.

Si la référence n'est associée à aucune colonne, la page affiche **La colonne qui porte la référence est obligatoire** et la simulation ne part pas. Le bouton **Enregistrer la correspondance** garde vos choix sans simuler.

## Étape 4 : lire le rapport de simulation

La simulation tourne en arrière-plan. Pendant ce temps, la page affiche **Le travail attend son démarrage. Cette page se rafraîchit toute seule.**, puis le nombre de lignes lues. Le rapport s'affiche de lui-même à la fin.

Le rapport commence par cinq compteurs : **Créés**, **Mis à jour**, **Inchangés**, **Ignorés** et **Échec**. Le message **C'était une simulation : rien n'a été écrit dans le catalogue.** vous rappelle que rien n'a changé.

Avec le fichier de l'exemple, la simulation compte 3 produits créés et 1 échec.

![Le rapport de simulation : 3 créés, 1 échec, le bloc Importer pour de vrai et le détail des lignes](../../../assets/captures/fr/catalog/import-catalog/simulation.png)

Le tableau **Rapport** détaille chaque ligne avec **Ligne**, **Résultat**, **Référence** et **Message**. Le numéro de ligne est celui du fichier : la ligne 1 porte les noms de colonnes, le premier produit est donc en ligne 2.

- Chaque produit à créer a sa ligne **Créé**.
- Chaque catégorie ou marque qui n'existe pas encore a sa ligne **Nouvel élément lié**, par exemple **Création (marque) : "Nordik"** ou **Création (catégorie) : "Maison > Cuisine"**. L'exemple en compte 5.
- La ligne de `IMP-CAD-004` porte le résultat **Échec** et le message **La valeur "prix à confirmer" de la colonne "Prix HT" n'est pas un nombre**.

Les boutons au-dessus du tableau filtrent le rapport. Cliquez sur **Échec (1)** pour ne voir que les lignes refusées.

![Le rapport filtré sur Échec (1) : seule la ligne 5 reste](../../../assets/captures/fr/catalog/import-catalog/report-failed.png)

**Télécharger en CSV** enregistre le rapport pour le lire dans votre tableur.

## Étape 5 : comprendre les lignes refusées

Une ligne fausse n'arrête pas l'import. Elle est refusée avec son motif, et les autres lignes passent. Les motifs les plus courants :

- un prix ou un stock qui n'est pas un nombre ;
- un produit à créer sans titre, sans catégorie ou sans prix : **Un produit à créer demande une valeur dans :** suivi des champs manquants ;
- une référence vide : **La référence est absente** ;
- une référence déjà vue plus haut dans le fichier : la ligne est **Ignoré**, avec **La référence a déjà été traitée à la ligne** suivi du numéro.

Deux cas donnent un avertissement au rapport plutôt qu'un refus :

- un stock écrit « au moins », par exemple `15+` ou `>15`, est lu `15` ;
- un code-barres (EAN ou GTIN) invalide est écarté, et le produit est créé ou mis à jour sans lui.

Une cellule vide n'efface jamais ce que contient déjà un produit existant. Pour retirer une valeur, faites-le dans la fiche du produit.

Vous pouvez importer tout de suite les lignes correctes, puis corriger le fichier et refaire un import plus tard. Vous pouvez aussi corriger d'abord le fichier et repartir de l'étape 2. Les produits déjà importés apparaîtront alors en **Inchangé**.

## Étape 6 : importer pour de vrai

Sous les compteurs de la simulation, le bloc **Importer pour de vrai** rappelle ce qui va être écrit, par exemple **Le catalogue est écrit exactement comme le montre cette simulation : 3 à créer, 0 à mettre à jour.**

1. Cochez **J'ai lu le rapport de cette simulation**.
2. Cliquez sur **Importer dans le catalogue**.

L'import tourne en arrière-plan, comme la simulation, puis affiche son propre rapport. Chaque ligne s'écrit à part, donc la ligne refusée n'empêche pas les trois autres d'entrer dans le catalogue.

L'import réel n'est possible que depuis une simulation terminée, et une seule fois par simulation. La simulation doit dater de moins de 24 heures, et la correspondance des colonnes ne doit pas avoir changé depuis. Sinon, la page vous demande de simuler à nouveau.

Les produits créés sont en ligne tout de suite, visibles sur la boutique. Pour préparer des produits avant de les montrer, voir [Mettre un produit en ligne ou hors ligne](/catalog/publish-product/).

## Textes en plusieurs langues et fichiers de fournisseur

Un profil peut aussi adapter le fichier sans que vous le retouchiez. L'écran ne propose pas ces réglages, donc demandez-les à votre développeur. Il les enregistre une fois dans le profil, et l'écran les garde quand vous changez une colonne.

- **Langues :** une colonne de titre ou de description par langue de la boutique, par exemple le français et l'anglais.
- **Règles :** multiplier un prix d'achat pour obtenir le prix de vente, convertir des grammes en kilos, remplacer `NR` par `Noir`, écarter une famille de produits.
- **Fichier :** lire une autre feuille du classeur, ou regrouper des déclinaisons quand le fichier n'a pas de référence commune.
- **Déclinaison proposée d'abord :** par exemple la taille M.

Avec des règles, la simulation montre leur effet sur les premières lignes. Pour le voir, filtrez le rapport sur **Information**.

## Le résultat

Les produits importés apparaissent dans **Catalogue**, dans les catégories données par le fichier. La page **Import du catalogue** garde la liste **Imports récents**. Chaque simulation et chaque import y figurent avec leur fichier, leur **Statut** et le nombre de lignes traitées, et un clic sur le numéro rouvre le rapport.
