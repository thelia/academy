---
title: Suivre les tâches en arrière-plan
description: Lire la page Tâches en arrière-plan pour savoir si un e-mail, un export ou un import est parti, et relancer ce qui a échoué.
sidebar:
  order: 170
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:settings/background-jobs
  - thelia-templates/default-twig:configuration/index.html.twig:136
  - thelia-templates/default-twig:configuration/background-jobs/index.html.twig:26
  - thelia-templates/default-twig:configuration/background-jobs/index.html.twig:51
  - thelia-templates/default-twig:configuration/background-jobs/index.html.twig:57
  - thelia-templates/default-twig:configuration/background-jobs/index.html.twig:76
  - thelia-templates/default-twig:configuration/background-jobs/index.html.twig:114
  - thelia-templates/default-twig:configuration/background-jobs/index.html.twig:143
  - thelia-templates/default-twig:configuration/background-jobs/index.html.twig:181
  - thelia-templates/default-twig:fragments/_job_status.html.twig:3
  - thelia-templates/default-twig:src/Controller/Configuration/BackgroundJobsController.php:73
  - thelia-templates/default-twig:src/Controller/Configuration/BackgroundJobsController.php:94
  - thelia-templates/default-twig:src/Controller/Configuration/BackgroundJobsController.php:100
  - thelia-templates/default-twig:src/Controller/Configuration/BackgroundJobsController.php:107
  - thelia-templates/default-twig:src/Service/Admin/BackgroundJobsScreen.php:28
  - thelia-templates/default-twig:src/Service/Admin/BackgroundJobsScreen.php:53
  - thelia-templates/default-twig:src/Repository/DataTransferRepository.php:165
  - thelia-templates/default-twig:src/Repository/DataTransferRepository.php:208
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2788
  - thelia/thelia:core/lib/Thelia/Messenger/Monitoring/BackgroundJobsMonitor.php:72
  - thelia/thelia:core/lib/Thelia/Messenger/Monitoring/BackgroundJobsMonitor.php:80
  - thelia/thelia:core/lib/Thelia/Messenger/Monitoring/BackgroundJobsMonitor.php:109
  - thelia/thelia:core/lib/Thelia/Messenger/Monitoring/BackgroundJobsMonitor.php:145
  - thelia/thelia:core/lib/Thelia/Messenger/Monitoring/BackgroundJobsMonitor.php:251
  - thelia/thelia:core/lib/Thelia/Config/Resources/packages/framework.php:355
  - thelia/thelia:core/lib/Thelia/Config/Resources/packages/framework.php:375
  - thelia/thelia:core/lib/Thelia/Config/Resources/packages/framework.php:383
  - thelia/thelia:.env:44
  - thelia/thelia:.env:55
  - thelia/thelia:core/lib/Thelia/Config/Resources/parameters/messenger.php:23
  - thelia/thelia:core/lib/Thelia/Scheduler/EventListener/RecurringTaskFailureListener.php:59
  - thelia-templates/default-twig:src/Service/Admin/BackgroundJobsScreen.php:58
  - thelia/thelia:core/lib/Thelia/Scheduler/TheliaSchedule.php:30
  - thelia/thelia:core/lib/Thelia/Scheduler/EventListener/RecurringTaskFailureListener.php:33
---

Certaines opérations (un e-mail, un export, un import…) peuvent être confiées à un programme du serveur qui les fait un peu plus tard, pour ne pas vous faire attendre devant l'écran. On les appelle des tâches en arrière-plan.

Cela ne se passe que si votre serveur a une file d'attente. Sans file, elles s'exécutent tout de suite, dans la page qui les demande. Cette page vous dit où elles en sont et vous permet de relancer celles qui ont échoué.

Exemples de tâches : l'envoi d'un e-mail à un client, la préparation d'un fichier d'export, un import de produits, la mise à jour de la recherche du site.

**Avant de commencer :** il vous faut un compte administrateur autorisé à voir cette page.

## Étape 1 : ouvrir la page

1. Dans le menu à gauche, cliquez sur **Configuration**.
2. Dans le groupe **Technique**, cliquez sur **Tâches en arrière-plan**.

![Le groupe Technique de la page Configuration, avec la carte Tâches en arrière-plan encadrée](../../../assets/captures/fr/settings/background-jobs/menu.png)

## Étape 2 : lire les trois cases du haut

![Les trois cases File d'attente, En attente et En échec](../../../assets/captures/fr/settings/background-jobs/summary.png)

- **File d'attente** : indique si la boutique met les tâches en file, comme des clients à un guichet.
  - **Aucun** : il n'y a pas de file. Chaque tâche s'exécute tout de suite, dans la page qui l'a demandée. C'est le cas sur la capture.
  - **Configurée** : les tâches attendent qu'un programme du serveur les exécute (on l'appelle le worker, mot que la case affiche dans ce cas).
- **En attente** : le nombre de tâches qui attendent leur tour. Sans file, la case affiche un tiret.
- **En échec** : le nombre de tâches qui n'ont pas abouti. Le chiffre passe en rouge dès qu'il dépasse zéro.

Le choix d'avoir une file ou non est un réglage du serveur (la variable `MESSENGER_TRANSPORT_DSN`, écrite sur la case). Il ne se change pas depuis cette page : demandez-le à votre hébergeur ou à la personne qui s'occupe de votre serveur.

## Étape 3 : traiter une tâche en échec

La liste **Tâches en échec** ne concerne qu'une boutique avec une file (case **Configurée**). Sans file, une tâche qui échoue le fait directement dans la page qui l'a demandée : elle n'est ni réessayée ni ajoutée à cette liste. Le cadre des tâches planifiées, plus bas, peut apparaître dans les deux cas.

Le cadre **Tâches en échec** affiche **Aucune tâche n'a échoué.** quand tout va bien. Sinon, il liste les 100 dernières, la plus récente d'abord. Pour un e-mail, la boutique réessaie d'abord trois fois, après 30 secondes, 2 minutes puis 8 minutes. Elle ne classe la tâche en échec qu'ensuite. Un export ou un import qui échoue est classé en échec tout de suite.

Chaque ligne a cinq colonnes :

- **Tâche** : ce que la boutique devait faire. Pour un e-mail, ce sont l'objet et le destinataire.
- **Motif** : pourquoi ça a échoué. Pour un e-mail, c'est la réponse du serveur d'envoi, sans les identifiants. Pour une erreur interne, la ligne dit seulement **La tâche a échoué à cause d'une erreur du serveur. Le détail est dans le journal du serveur.** Transmettez cette phrase à la personne qui gère votre serveur.
- **Échec le** : la date et l'heure.
- **Tentatives** : le nombre de réessais déjà faits.
- **Actions** : les boutons **Rejouer** et **Supprimer**. Chacun n'apparaît que si votre compte a le droit correspondant (modifier, supprimer) sur cette page.

Pour réessayer, cliquez sur **Rejouer** sur la ligne. La tâche repart avec un compteur de tentatives remis à zéro. Le message **La tâche est de retour dans la file d'attente.** (ou **La tâche a été exécutée de nouveau.** s'il n'y a pas de file) confirme l'envoi. Si elle échoue encore, la page affiche **La tâche a de nouveau échoué. Le détail est dans le journal du serveur.**

Pour abandonner une tâche, cliquez sur **Supprimer** puis confirmez. Elle disparaît et ne pourra plus être rejouée.

Une tâche que la boutique ne sait plus lire n'a pas de bouton **Rejouer** : elle ne peut être que supprimée.

Si une tâche planifiée (une tâche qui se lance à heure fixe) a échoué, un cadre **Tâches planifiées en échec** apparaît en dessous. Ces tâches ne se rejouent pas à la main : elles repartent à leur prochain horaire, et la ligne d'une tâche disparaît dès qu'une de ses exécutions réussit.

Un e-mail qui ne part pas peut aussi venir du réglage d'envoi : voir [Vérifier l'envoi des e-mails de la boutique](/settings/mailing-test/).

## Étape 4 : suivre un export ou un import

Les cadres **Exports récents** et **Imports récents** montrent vos 20 dernières demandes. Un administrateur ne voit que les siennes, sauf s'il est super-administrateur : il voit alors celles de tous.

![Le cadre Imports récents, avec le bouton Détails encadré](../../../assets/captures/fr/settings/background-jobs/imports.png)

Chaque ligne indique le nom de l'export ou de l'import, la date de la demande, le nombre de lignes traitées et un état :

- **En attente** : la tâche n'a pas encore démarré.
- **En cours** : elle tourne.
- **Terminé** : elle a abouti.
- **En échec** : elle s'est arrêtée sur une erreur.

Cliquez sur **Détails** pour ouvrir la page de la tâche : le compte rendu, et pour un export le lien de téléchargement du fichier. Ce bouton n'apparaît que si votre compte a accès aux exports (ou aux imports).

Le nom d'un export ou d'un import s'affiche dans la langue par défaut de la boutique, pas dans celle de votre interface. Il peut donc être en anglais alors que le menu est en français.

## Le résultat

Vous savez si les tâches de la boutique sont en attente ou en échec, et vous avez relancé ou supprimé celles qui avaient échoué. Si le nombre **En échec** reste à zéro, rien n'est bloqué.
