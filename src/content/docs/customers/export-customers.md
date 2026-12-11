---
title: Exporter ses clients
description: Télécharger la liste de vos clients, ou celle des abonnés à la newsletter, dans un fichier que vous ouvrez dans un tableur.
sidebar:
  order: 120
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:customers/export-customers
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:384
  - thelia-templates/default-twig:export/list.html.twig:44
  - thelia-templates/default-twig:export/edit.html.twig:73
  - thelia-templates/default-twig:export/edit.html.twig:82
  - thelia-templates/default-twig:export/edit.html.twig:93
  - thelia-templates/default-twig:src/Controller/ExportController.php:67
  - thelia-templates/default-twig:src/Service/Admin/ExportLaunchAction.php:67
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1057
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:35
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:46
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/CustomerExport.php:32
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/CustomerExport.php:59
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/CustomerExport.php:83
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/CustomerExport.php:85
  - thelia/thelia:core/lib/Thelia/Action/Newsletter.php:73
  - thelia-templates/default-twig:export/job.html.twig:46
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/MailingExport.php:31
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/MailingExport.php:49
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Job/ExportJobLauncher.php:31
  - thelia/thelia:core/lib/Thelia/Config/Resources/packages/framework.php:350
  - thelia-templates/default-twig:src/Repository/DataTransferRepository.php:208
---

Exporter, c'est enregistrer des informations de la boutique dans un fichier que vous ouvrez sur votre ordinateur, par exemple dans un tableur (Excel, LibreOffice Calc). Pour vos clients, c'est utile pour préparer un courrier, alimenter un outil d'envoi d'e-mails en nombre ou garder une copie de votre fichier clients.

**Avant de commencer :** il vous faut un compte administrateur autorisé à exporter. L'export ne modifie aucun client.

## Ce que vous pouvez exporter

La catégorie **Clients** contient deux exports (elle s'appelle **Customers** si la boutique est en anglais par défaut, voir l'étape 2). Les statistiques sur vos clients (ventes par client, cohortes, valeur vie client, segments) sont rangées ailleurs, dans la catégorie **Rapports**.

- **Clients** : une ligne par client. Colonnes : `ref` (la référence du client), `title` (sa civilité), `first_name` (son prénom), `last_name` (son nom), `email`, `discount` (sa remise), `customer_group` et `customer_group_title` (son groupe de clients), `is_registered_to_newsletter` (un numéro si son e-mail figure dans la liste de la newsletter, vide sinon ; un abonné qui s'est désinscrit garde son numéro dans cette colonne), `sign_up_date` (sa date d'inscription), puis son adresse par défaut : `company` (la société), `address1`, `address2`, `address3` (les lignes de l'adresse), `zipcode` (le code postal), `city` (la ville), `country` (le pays), `phone` et `cellphone` (les téléphones fixe et portable). Seule l'adresse par défaut est exportée, pas les autres adresses du client. Le mot de passe n'est pas exporté.
- **Mailing** : une ligne par abonné à la newsletter qui ne s'est pas désinscrit. Colonnes : `Identifier`, `Email`, `FirstName`, `LastName`, `Locale` (la langue de l'abonné).

L'export **Clients** reprend tous les comptes de la boutique, y compris ceux qui ont été anonymisés (voir [Exporter ou anonymiser les données d'un client](/customers/personal-data/)) : leur nom y vaut `anonymous` et leur e-mail se termine par `anonymous.invalid`.

## Étape 1 : ouvrir la liste des exports

1. Dans le menu de gauche, cliquez sur **Outils**.
2. Cliquez sur **Exporter**.

![Le menu Outils, entrée Exporter encadrée](../../../assets/captures/fr/customers/export-customers/menu.png)

La page **Exports disponibles** s'ouvre. Les exports sont rangés par catégorie.

## Étape 2 : choisir l'export

1. Repérez la carte de la catégorie des clients.
2. Cliquez sur le bouton de téléchargement, à droite de la ligne voulue : **2 - Customers** pour tous les clients, **1 - Mailing** pour les abonnés à la newsletter.

![Les exports de clients](../../../assets/captures/fr/customers/export-customers/list.png)

Le numéro devant le nom est celui de l'export. Les noms et les descriptions suivent la langue par défaut de la boutique : sur la capture elle est en anglais, d'où **Customers** et non **Clients**. Avec le français par défaut, l'export s'appelle **Clients** et sa description est « Exporter toutes les informations à propos de vos clients ».

## Étape 3 : régler le fichier

![Le formulaire d'export](../../../assets/captures/fr/customers/export-customers/form.png)

1. Dans **Format de fichier**, gardez **CSV (.csv)** pour ouvrir le fichier dans un tableur. La liste propose aussi **JSON**, **XML** et **YAML**, des formats destinés à d'autres logiciels.
2. Dans **Langue**, choisissez la langue du fichier. Elle sert aux textes traduits : la civilité, le titre du groupe de clients et le nom du pays. La langue par défaut de la boutique est préchoisie.
3. Pour recevoir une archive plutôt que le fichier seul, activez **Compresser la sortie** et choisissez son format. Le détail est dans [Exporter son catalogue](/catalog/export-products/).

## Étape 4 : lancer l'export

1. Cliquez sur **Exporter**.
2. Récupérez le fichier. Tout dépend d'un réglage technique de votre boutique, la file d'attente : quand elle est en place, les tâches longues sont faites en arrière-plan, sans bloquer votre écran. Sans file d'attente, le téléchargement démarre tout de suite. Avec une file d'attente, une page de suivi s'ouvre, puis propose un bouton **Télécharger** suivi du nom du fichier. Pour suivre les exports en cours, voir [Suivre les tâches en arrière-plan](/settings/background-jobs/).

## Le résultat

Un fichier se télécharge dans le dossier de votre navigateur. Ouvert dans un tableur, il montre une ligne par client, ou par abonné pour **Mailing**, avec les colonnes décrites plus haut.

Pour exporter les données d'un seul client avec tout son historique, voir [Exporter ou anonymiser les données d'un client](/customers/personal-data/).
