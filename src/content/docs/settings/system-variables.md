---
title: Modifier un paramètre de configuration
description: Changer la valeur d'un paramètre technique de la boutique, comprendre les lignes verrouillées et savoir quand ne rien toucher.
sidebar:
  order: 140
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:settings/system-variables
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:76
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:97
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:132
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:174
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:230
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:233
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:275
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:281
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:291
  - thelia-templates/default-twig:src/Controller/Configuration/ConfigController.php:420
  - thelia-templates/default-twig:src/Form/Config/ConfigType.php:36
  - thelia-templates/default-twig:configuration/variable/list.html.twig:43
  - thelia-templates/default-twig:configuration/variable/list.html.twig:57
  - thelia-templates/default-twig:configuration/index.html.twig:134
  - thelia/thelia:core/lib/Thelia/Model/Config.php:22
  - thelia/thelia:core/lib/Thelia/Model/ConfigQuery.php:174
  - thelia/thelia:core/lib/Thelia/Action/Config.php:84
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Stock/StockSettings.php:39
  - thelia-templates/default-twig:src/Form/Configuration/ConfigStoreType.php:272
  - thelia-templates/default-twig:src/Service/Product/CombinationsTabContextBuilder.php:128
  - thelia-templates/default-twig:src/Repository/ProductRepository.php:155
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Stock/LowStockCrossingListener.php:78
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Stock/LowStockThreshold.php:20
  - thelia/thelia:core/lib/Thelia/Domain/Catalog/Stock/LowStockThreshold.php:61
---

Un paramètre de configuration est un réglage technique de la boutique, enregistré sous la forme d'un nom et d'une valeur. Par exemple, `low_stock_threshold` vaut `5` : une déclinaison (une variante d'un produit, par exemple une taille) est signalée en stock faible quand son stock tombe à 5 ou moins, sauf si vous lui avez donné son propre seuil sur la fiche du produit.

Cette page montre où lire ces réglages et comment en changer un.

**Avant de commencer :** il vous faut un compte administrateur. Beaucoup de réglages ont un écran dédié, plus clair, comme **Informations de la boutique** (voir [Renseigner les informations de sa boutique](/getting-started/store-info/)). Ne passez par cette page que si le réglage n'existe pas ailleurs. Le seuil de stock pris en exemple ici se règle aussi dans **Informations de la boutique**, champ **Seuil de stock bas**.

## Étape 1 : ouvrir la liste des paramètres

1. Dans le menu à gauche, cliquez sur **Configuration**.
2. Dans le groupe **Technique**, cliquez sur **Paramètres de configuration**.

![Liste des paramètres de configuration](../../../assets/captures/fr/settings/system-variables/list.png)

Le tableau a trois colonnes :

- **Objet** : à quoi sert le paramètre, en une phrase.
- **Nom** : le nom technique du paramètre, par exemple `low_stock_threshold`.
- **Valeur** : le réglage actuel.

Cliquez sur **Nom** ou **Valeur** en haut de la colonne pour trier la liste. Certains paramètres n'apparaissent pas : la case **Masqué dans la liste** est cochée sur leur fiche (voir l'étape 4).

## Étape 2 : changer une valeur dans la liste

1. Repérez la ligne du paramètre grâce à sa colonne **Objet**.
2. Cliquez dans la case de la colonne **Valeur** et saisissez la nouvelle valeur, par exemple `10` à la place de `5` pour `low_stock_threshold`.
3. Si vous changez d'avis avant d'enregistrer, cliquez sur la flèche circulaire à droite de la case : elle remet la valeur d'origine.
4. En bas de la page, cliquez sur **Enregistrer les valeurs**.

![Valeur d'un paramètre modifiée dans la liste](../../../assets/captures/fr/settings/system-variables/inline.png)

Le bouton **Enregistrer les valeurs** enregistre toutes les lignes de la page en une fois : relisez celles que vous avez touchées avant de cliquer.

Les valeurs sont des textes bruts. Beaucoup de paramètres attendent `1` pour oui et `0` pour non, ou un nombre. Souvent, la colonne **Objet** donne la forme attendue et ce qui se passe si la valeur est invalide, par exemple « 5 si invalide » pour le seuil de stock.

## Étape 3 : comprendre les lignes sans case de saisie

Certaines lignes n'ont pas de case dans la colonne **Valeur** :

- Une pastille **.env** devant la valeur signifie que la valeur est imposée par un fichier `.env`, un fichier de réglages du serveur (l'infobulle dit : « Cette variable est remplacée dans un fichier .env. »). Le back-office ne peut pas la changer : la ligne n'a ni bouton de modification ni bouton de suppression. Il faut demander à la personne qui gère le serveur.
- Une valeur affichée seule, sans case, appartient à un paramètre protégé. Il ne peut pas être supprimé (pas de bouton corbeille) ; sa valeur ne se change pas dans la liste, mais par le bouton en forme de crayon (étape 4).

![Ligne dont la valeur vient d'un fichier .env](../../../assets/captures/fr/settings/system-variables/env.png)

Le nom à chercher dans le fichier `.env` se déduit du nom du paramètre : `active-front-template` est imposé par `ACTIVE_FRONT_TEMPLATE`, c'est-à-dire le nom en majuscules, avec des `_` à la place des points et des tirets.

## Étape 4 : ouvrir la fiche complète d'un paramètre

1. Sur la ligne du paramètre, cliquez sur le bouton en forme de crayon.
2. Modifiez les champs, puis cliquez sur **Enregistrer les modifications**.

![Fenêtre de modification d'un paramètre](../../../assets/captures/fr/settings/system-variables/edit.png)

- **Nom** : le nom technique. Ne le changez pas : un nom différent n'est plus reconnu par la boutique.
- **Objet** : la phrase qui décrit le paramètre. Dans cette fenêtre, elle s'affiche dans la langue par défaut de la boutique, alors que la liste l'affiche dans la langue de votre back-office.
- **Valeur** : le réglage, facultatif.
- **Masqué dans la liste** : si la case est cochée, le paramètre disparaît de la liste.
- **Empêcher la modification ou la suppression (super-administrateur uniquement)** : si la case est cochée, le paramètre ne peut plus être supprimé et sa valeur ne se change plus dans la liste.
- **Résumé**, **Description**, **Conclusion** : des textes libres, facultatifs.

Cliquez sur **Annuler** pour fermer la fenêtre sans rien changer.

## Étape 5 : ajouter ou supprimer un paramètre

- **Ajouter :** cliquez sur **Ajouter une nouvelle variable**, renseignez **Nom**, **Objet** et **Valeur**, puis cliquez sur **Ajouter cette variable**. Un paramètre que vous créez n'a d'effet que si un module ou le thème de la boutique le lit par son nom : n'en créez un que sur la demande de celui qui l'a développé.
- **Supprimer :** cliquez sur le bouton en forme de corbeille de la ligne et confirmez. Ne supprimez que les paramètres que vous avez créés vous-même.

## Le résultat

La nouvelle valeur apparaît dans la colonne **Valeur** de la liste. Pour `low_stock_threshold`, le bloc **Stock faible** du tableau de bord se base ensuite sur ce seuil (voir [Lire les statistiques du tableau de bord](/getting-started/dashboard-stats/)).
