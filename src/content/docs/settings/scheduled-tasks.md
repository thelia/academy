---
title: Mettre en place les tâches automatiques
description: Savoir ce qui ne se fait que si les tâches automatiques de la boutique tournent, quoi demander à l'hébergeur et comment le vérifier.
sidebar:
  order: 168
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/scheduled-tasks
  - thelia/thelia:core/lib/Thelia/Scheduler/TheliaSchedule.php:25
  - thelia/thelia:core/lib/Thelia/Scheduler/TheliaSchedule.php:96
  - thelia/thelia:core/lib/Thelia/Config/Resources/parameters/messenger.php:64
  - thelia/thelia:UPDATE.md:160
  - thelia/thelia:UPGRADE-3.5.md:89
  - thelia-modules/StockAlert:README.md:57
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:31
  - thelia-templates/default-twig:fragments/publication-panel.html.twig:36
  - thelia-templates/default-twig:src/Service/Publication/PublicationStatePresenter.php:77
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:369
  - thelia-modules/TheliaCMS:templates/backOffice/default-twig/side-nav.html.twig:23
  - thelia/thelia:setup/insert.sql:166
  - thelia/thelia:core/lib/Thelia/Command/MaintenancePurgeCommand.php:153
  - thelia-templates/default-twig:src/Service/Reporting/ReportSchedulingPanel.php:56
---

Une tâche automatique est un travail que la boutique fait seule, à heure fixe, par exemple relancer un client qui n'a pas payé. Rien ne la déclenche si le serveur n'est pas réglé pour ça, et aucun écran ne vous le dit d'emblée.

**Avant de commencer :** l'adresse de la personne qui gère votre hébergement, et le dossier où la boutique est installée.

## Ce qui dépend de ces tâches

- Les [promotions](/marketing/create-sale/) démarrent et s'arrêtent à leurs dates.
- Les contenus et dossiers programmés passent en ligne, ou hors ligne.
- Les clients d'une commande non payée sont relancés, puis la commande annulée, selon vos réglages.
- Les [demandes de retour](/orders/handle-return/) sans réponse expirent.
- Les demandes de validation des sociétés sont relancées puis expirent.
- Les [devis](/orders/negotiate-quotes/) dépassés passent à **Expiré**.
- Les [rapports programmés](/orders/schedule-email-reports/) partent par e-mail.
- Les échéances des [abonnements](/orders/follow-subscriptions/) sont prélevées.
- Les alertes de [baisse de prix](/catalog/stock-alerts/) partent.
- La boutique fait son ménage : vieux paniers, journaux, réservations de stock expirées. Elle anonymise aussi les comptes clients inutilisés, si vous avez fixé une durée.

## Étape 1 : transmettre les lignes à l'hébergeur

Il existe deux façons de faire. N'en choisissez qu'une, sinon chaque tâche s'exécute deux fois.

La première est un programme qui tourne en permanence sur le serveur. Demandez à votre hébergeur de garder cette commande en marche :

```
php /chemin/vers/boutique/Thelia messenger:consume scheduler_thelia
```

La seconde est la crontab, la liste des tâches à heure fixe du serveur. Envoyez-lui ces lignes, avec le bon chemin :

```
* * * * * php /chemin/vers/boutique/Thelia sale:check-activation
* * * * * php /chemin/vers/boutique/Thelia content:publish-scheduled
*/10 * * * * php /chemin/vers/boutique/Thelia stock:reservation:purge
*/15 * * * * php /chemin/vers/boutique/Thelia report:send-due
*/15 * * * * php /chemin/vers/boutique/Thelia subscription:bill-due
10 * * * * php /chemin/vers/boutique/Thelia order-approval:process
20 * * * * php /chemin/vers/boutique/Thelia order:unpaid-followup
30 3 * * * php /chemin/vers/boutique/Thelia maintenance:purge
45 3 * * * php /chemin/vers/boutique/Thelia order-return:expire-unanswered
50 3 * * * php /chemin/vers/boutique/Thelia quote:expire
0 4 * * * php /chemin/vers/boutique/Thelia thelia:messenger:purge-failed
```

Si vous activez les alertes de baisse de prix, ajoutez ces deux lignes à la crontab, même quand le programme permanent tourne :

```
*/15 * * * * php /chemin/vers/boutique/Thelia stockalert:price-drop:process
0 3 * * * php /chemin/vers/boutique/Thelia stockalert:price-drop:process --sweep
```

La relance des commandes non payées ne fait rien tant que vous n'avez pas saisi [son calendrier](/orders/cancel-order/). Les demandes de retour expirent après 30 jours sans réponse dans une boutique neuve. Dans une boutique mise à jour depuis une version plus ancienne, elles n'expirent pas tant que vous n'avez pas [fixé un délai](/orders/enable-returns/).

Les liens des e-mails envoyés par ces tâches utilisent le paramètre `url_site`. Vérifiez qu'il contient l'adresse de la boutique, avec [Modifier un paramètre de configuration](/settings/system-variables/).

## Étape 2 : vérifier qu'elles tournent

La publication programmée sert de témoin, car elle passe chaque minute.

1. Dans le menu, cliquez sur **Contenus et référencement**, puis sur **Dossiers et contenus**. Avec le module TheliaCMS, le chemin est **CMS**, puis **Dossiers**.
2. Ouvrez un dossier, puis un contenu en brouillon dont la **Description détaillée** est remplie.
3. Dans le panneau **Publication**, choisissez **Programmer la publication**.
4. Saisissez une **Date de publication** dans quelques minutes, puis cliquez sur **Appliquer**.
5. Attendez l'heure, puis rechargez la page.

![Programmer la publication d'un contenu](../../../assets/captures/fr/settings/scheduled-tasks/publication.png)

Si le contenu est **Publié**, cette tâche tourne. S'il reste **Programmé**, avec la mention **date passée**, le panneau avertit : **La date est passée et rien ne l'a encore appliquée**. Un contenu sans description détaillée dans la langue par défaut de la boutique n'est jamais publié, même quand la tâche tourne. Le tableau de bord signale aussi les contenus dont la date est passée depuis plus d'un jour.

Avec la crontab, ce test ne prouve qu'une ligne, donc demandez à l'hébergeur de confirmer que toutes y sont.

## Le cas des rapports

Sur la page [des rapports programmés](/orders/schedule-email-reports/), la carte **Comment les rapports partent** reprend la commande du programme permanent et la ligne de crontab.

![Carte Comment les rapports partent](../../../assets/captures/fr/settings/scheduled-tasks/reports-card.png)

## Le résultat

Les tâches sont en place quand le contenu témoin est passé à **Publié** tout seul et que l'hébergeur a confirmé le reste.
