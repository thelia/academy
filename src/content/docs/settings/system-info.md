---
title: Consulter les informations système
description: Lire la version de Thelia, de PHP et de la base de données, repérer un problème de serveur et copier le récapitulatif pour le donner au support.
sidebar:
  order: 150
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:settings/system-info
  - thelia-templates/default-twig:src/Controller/Configuration/SystemInformationController.php:20
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:46
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:79
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:94
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:106
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:118
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:126
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:140
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:149
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:167
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:176
  - thelia-templates/default-twig:src/Service/Configuration/SystemInformationProvider.php:244
  - thelia-templates/default-twig:src/DTO/Configuration/SystemInformation.php:27
  - thelia-templates/default-twig:configuration/system-information/index.html.twig:27
  - thelia-templates/default-twig:configuration/system-information/index.html.twig:45
  - thelia-templates/default-twig:configuration/system-information/index.html.twig:73
  - thelia-templates/default-twig:configuration/index.html.twig:139
  - thelia-templates/default-twig:assets/controllers/bo-copy-to-clipboard_controller.js
---

La page **Informations système** résume dans quel environnement tourne votre boutique : version de Thelia, de PHP, de la base de données, dossiers du serveur. Quand vous demandez de l'aide à votre hébergeur ou à un développeur, un bouton copie ces informations pour que vous les lui transmettiez.

**Avant de commencer :** il vous faut un compte administrateur. La page est en lecture seule : elle ne modifie rien.

## Étape 1 : ouvrir la page

1. Dans le menu à gauche, cliquez sur **Configuration**.
2. Dans le groupe **Technique**, cliquez sur **Informations système**.

![Page Configuration, carte Informations système](../../../assets/captures/fr/settings/system-info/menu.png)

## Étape 2 : lire les informations

La page se compose de cartes. Chaque ligne est un nom à gauche et sa valeur à droite.

![Page Informations système](../../../assets/captures/fr/settings/system-info/page.png)

- **Thelia** : la **Version** de Thelia, l'**Environnement** et le **Mode debug**, deux réglages destinés aux développeurs (sur la capture, une installation de test : `dev`, debug **Oui**), les modèles actifs du back-office et de la boutique (le thème d'affichage, par exemple `flexy`), et la **Racine du projet**, le dossier du serveur où est installée la boutique.
- **PHP** : PHP est le langage dans lequel Thelia est écrit. La carte donne sa **Version** et des limites : **memory_limit** (mémoire accordée à un traitement), **post_max_size** (taille maximale de tout ce qu'un formulaire envoie en une fois) et **upload_max_filesize** (taille maximale d'un fichier envoyé, par exemple une image), **max_execution_time** (durée maximale d'un traitement, en secondes) et **date.timezone** (le fuseau horaire). La dernière ligne, **OPcache**, est un accélérateur de PHP : le badge est vert avec **Oui** s'il est actif, jaune s'il ne l'est pas.
- **Extensions PHP** : la liste des modules de PHP dont Thelia a besoin. Une pastille verte indique une extension présente, une pastille rouge une extension manquante : dans ce cas, transmettez son nom à votre hébergeur.
- **Symfony** : Symfony est la base technique sur laquelle repose Thelia. La carte donne sa **Version**, la date de **Fin de maintenance** (fin des corrections) et de **Fin de vie** (fin du support), au format mois/année.

## Étape 3 : lire la base de données et le cache

![Carte Base de données](../../../assets/captures/fr/settings/system-info/database.png)

La carte **Base de données** décrit l'endroit où sont enregistrés produits, clients et commandes : **Version du serveur**, **Nom de la base de données**, **Pilote**, **Jeu de caractères** et **Collation** (la façon dont les textes sont enregistrés et triés, notamment les accents), et **sql_mode** (des règles de rigueur de la base). Si la base ne répond pas, chaque ligne affiche **Indisponible** en rouge.

![Carte Cache et journaux](../../../assets/captures/fr/settings/system-info/cache.png)

La carte **Cache et journaux** concerne deux dossiers du serveur :

- le **Répertoire de cache** garde des copies de calculs déjà faits pour aller plus vite. La **Taille du cache** indique son poids ; si le dossier contient trop de fichiers pour être compté, la valeur est **Non calculé** ;
- le **Répertoire des journaux** contient les journaux de la boutique. Le **Niveau de journalisation Thelia** dit quel niveau de détail est enregistré.

Chaque dossier porte un badge : **Accessible en écriture** (vert) ou **Non accessible en écriture** (rouge). Si un dossier est en rouge, signalez-le à votre hébergeur.

Le bouton **Configuration avancée** ouvre la page qui permet de vider le cache (voir [Vider le cache de la boutique](/settings/clear-cache/)).

## Étape 4 : copier le récapitulatif

1. En haut à droite de la page, cliquez sur **Copier le récapitulatif**.
2. Le bouton affiche **Copié** pendant 2 secondes : le texte est dans le presse-papiers.
3. Collez-le dans votre message au support, avec le raccourci Ctrl+V (Cmd+V sur Mac).

Le texte copié reprend toutes les cartes, avec la date et l'heure. Il est écrit en anglais, quelle que soit la langue du back-office.

## Le résultat

Vous avez sous les yeux la version de Thelia, de PHP et de la base, et vous savez si un dossier ou une extension pose problème. La version de Thelia se trouve aussi dans la barre du haut (voir [Découvrir le back-office](/getting-started/back-office-tour/)).
