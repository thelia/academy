---
title: Consulter le journal d'administration
description: Retrouver qui a créé ou modifié quoi dans le back-office, et à quel moment.
sidebar:
  order: 160
thelia: '3.4'
verified: 2026-12-11
sources:
  - capture:settings/admin-logs
  - thelia-templates/default-twig:configuration/index.html.twig:85
  - thelia-templates/default-twig:configuration/admin-logs/list.html.twig:22
  - thelia-templates/default-twig:configuration/admin-logs/list.html.twig:38
  - thelia-templates/default-twig:configuration/admin-logs/list.html.twig:55
  - thelia-templates/default-twig:configuration/admin-logs/list.html.twig:72
  - thelia-templates/default-twig:configuration/admin-logs/list.html.twig:97
  - thelia-templates/default-twig:configuration/admin-logs/_entries.html.twig:6
  - thelia-templates/default-twig:configuration/admin-logs/_entries.html.twig:21
  - thelia-templates/default-twig:configuration/admin-logs/_entries.html.twig:29
  - thelia-templates/default-twig:src/Controller/Configuration/AdminLogsController.php:60
  - thelia-templates/default-twig:src/Controller/Configuration/AdminLogsController.php:137
  - thelia-templates/default-twig:src/Service/Admin/AdminAccessChecker.php:73
  - thelia-templates/default-twig:src/Controller/Catalog/ProductAdvancedController.php:764
  - thelia/thelia:core/lib/Thelia/Controller/Admin/SessionController.php:471
  - thelia-templates/default-twig:src/Service/Admin/AdminFormAction.php:221
  - thelia/thelia:core/lib/Thelia/Model/AdminLogQuery.php:33
  - thelia/thelia:core/lib/Thelia/Model/AdminLogQuery.php:37
---

Le journal d'administration garde la trace des actions faites dans le back-office, l'espace d'administration de la boutique. Il note qui a fait quoi et à quel moment, donc il vous aide à retrouver l'auteur d'une modification, par exemple une fiche produit modifiée par erreur.

**Avant de commencer :** votre compte doit avoir accès au journal. Si la carte **Gestion des logs** n'apparaît pas dans **Configuration**, il n'a pas ce droit. Voir [Limiter les droits avec un profil d'administration](/settings/admin-profiles/).

## Étape 1 : ouvrir le journal

1. Dans le menu, cliquez sur **Configuration**.
2. Dans la section **Système**, cliquez sur **Gestion des logs**. Un log est une ligne du journal.

La page s'ouvre sur un formulaire de filtres. Elle n'affiche aucune ligne tant que vous n'avez pas cliqué sur **Voir les logs**.

## Étape 2 : choisir ce que vous cherchez

![Filtres du journal](../../../assets/captures/fr/settings/admin-logs/filters.png)

1. Dans **De** et **A**, choisissez la première et la dernière date. À l'ouverture, **De** est réglé sur il y a 7 jours et **A** sur aujourd'hui. Le jour de la date **A** est compris.
2. Sous **Administrateurs**, laissez cochées les personnes dont vous voulez voir les actions. Décochez les autres.
3. Sous **Ressources**, choisissez les parties du back-office concernées. Un nom comme `admin.product` désigne les produits, `admin.order` les commandes, `admin.configuration.tag` les étiquettes.
4. Sous **Modules**, choisissez les modules concernés.

Tout est coché au départ et l'écran n'a pas de bouton pour tout décocher. Pour une recherche précise, il est donc plus rapide de réduire l'intervalle de dates ou de décocher des administrateurs, puis de lire la colonne **Ressource** du résultat.

## Étape 3 : afficher les entrées

Cliquez sur **Voir les logs**.

![Entrées du journal](../../../assets/captures/fr/settings/admin-logs/results.png)

Le bloc **Entrées de journal** affiche le nombre de lignes trouvées en haut à droite, puis un tableau :

- **Date** : le jour et l'heure de l'action.
- **Administration** : l'identifiant de la personne qui l'a faite.
- **Ressource** : la partie du back-office, l'action, puis le numéro de l'élément quand il y en a un, séparés par `:`. Exemple : `admin.product:UPDATE:32` veut dire « produit numéro 32 modifié ». `CREATE` signifie créé, `UPDATE` modifié.
- **Message** : une phrase qui décrit l'action, par exemple `Product BANC-PIN-01 (ID 31) created`. Les messages sont en anglais, même si le back-office est en français.

Si le tableau indique **Aucune entrée de journal ne correspond au filtre actuel.**, élargissez les dates.

## Ce que le journal contient

- Des créations et modifications faites depuis le back-office, par exemple sur les produits, les profils ou les réglages. Certains gestes n'y laissent pas de ligne. Par exemple, un prix modifié dans l'onglet **Combinaisons** d'un produit n'y apparaît pas.
- Les accès refusés : quand une personne tente une action que son profil n'autorise pas, le message commence par `User is not granted for resources`.
- Les connexions sont enregistrées elles aussi, mais le tableau ne les affiche pas avec les filtres d'origine.

## Le résultat

Le tableau liste les actions de la période choisie, de la plus ancienne à la plus récente. Vous y lisez l'auteur, l'heure et l'élément touché.
