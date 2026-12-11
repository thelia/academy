---
title: Consulter et exporter les abonnés à la newsletter
description: Voir la liste des personnes inscrites à votre newsletter, la télécharger dans un fichier et arrêter les inscriptions.
sidebar:
  order: 80
thelia: '3.5.0'
verified: 2026-12-11
sources:
  - capture:marketing/newsletter-subscribers
  - thelia-templates/default-twig:newsletter/list.html.twig:20
  - thelia-templates/default-twig:components/DataTable/DataTable.html.twig:86
  - thelia-templates/default-twig:newsletter/list.html.twig:38
  - thelia-templates/default-twig:newsletter/list.html.twig:44
  - thelia-templates/default-twig:src/Controller/NewsletterController.php:69
  - thelia-templates/default-twig:src/Controller/NewsletterController.php:71
  - thelia-templates/default-twig:src/Controller/NewsletterController.php:126
  - thelia-templates/default-twig:src/Controller/NewsletterController.php:156
  - thelia-templates/default-twig:src/Controller/NewsletterController.php:169
  - thelia-templates/default-twig:src/Controller/NewsletterController.php:171
  - thelia-templates/default-twig:src/Controller/NewsletterController.php:186
  - thelia-templates/default-twig:src/Controller/NewsletterController.php:196
  - thelia-templates/default-twig:components/DataTable/cells/actions.html.twig:86
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:3483
  - thelia/thelia:core/lib/Thelia/Action/Newsletter.php:39
  - thelia/thelia:core/lib/Thelia/Action/Newsletter.php:67
  - thelia-templates/flexy:src/Form/CustomerInformationsForm.php:98
  - thelia/thelia:core/lib/Thelia/Domain/Marketing/Service/NewsletterSubscriber.php:44
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:299
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:325
  - thelia-templates/flexy:src/Controller/CustomerController.php:251
---

Une newsletter est un e-mail d'information que vous envoyez à des clients qui ont demandé à le recevoir, par exemple pour annoncer des soldes. Thelia garde la liste de ces personnes et vous permet de la télécharger pour l'utiliser dans votre outil d'envoi d'e-mails. Thelia ne fabrique ni n'envoie la newsletter elle-même.

**Avant de commencer :** il vous faut un compte administrateur qui a accès au menu **Clients**.

## Étape 1 : ouvrir la liste

1. Dans le menu à gauche, cliquez sur **Clients**.
2. Cliquez sur **Inscrits à la newsletter**.

![Le menu Clients avec l'entrée Inscrits à la newsletter encadrée](../../../assets/captures/fr/marketing/newsletter-subscribers/menu.png)

## Étape 2 : lire la liste

La page **Abonnés à la newsletter** affiche une ligne par personne inscrite.

![Liste des abonnés à la newsletter](../../../assets/captures/fr/marketing/newsletter-subscribers/list.png)

Les colonnes :

- **ID** : le numéro que Thelia donne à l'inscription.
- **E-MAIL**, **PRÉNOM**, **NOM** : ce que la personne a indiqué en s'inscrivant.
- **PARAMÈTRE RÉGIONAL** : un drapeau qui indique la langue de la boutique que la personne utilisait quand elle s'est inscrite. Passez la souris dessus pour lire le code, par exemple `fr_FR`.
- **INSCRIT LE** : la date et l'heure de l'inscription.

Pour trier, cliquez sur le nom d'une colonne : **ID**, **E-MAIL**, **PRÉNOM**, **NOM** ou **INSCRIT LE**. Un second clic inverse l'ordre. Par défaut, les inscriptions les plus récentes sont en haut.

Les personnes qui se sont désabonnées n'apparaissent plus dans cette liste.

## Étape 3 : exporter la liste

L'export crée un fichier au format CSV, que vous ouvrez dans un tableur (Excel, LibreOffice Calc) ou que vous importez dans votre outil d'envoi d'e-mails.

1. Cliquez sur **Exporter en CSV**, en haut à droite.
2. Enregistrez le fichier. Il s'appelle `newsletter-subscribers-` suivi de la date du jour, par exemple `newsletter-subscribers-2026-12-11.csv`.

![Bouton Exporter en CSV](../../../assets/captures/fr/marketing/newsletter-subscribers/export.png)

Le fichier contient une ligne par inscription, avec les colonnes `email`, `firstname`, `lastname`, `locale` et `created_at`. Les titres de colonnes sont en anglais. Les valeurs sont séparées par des virgules : si votre tableur affiche tout dans une seule colonne ou déforme les accents, utilisez sa fonction d'importation de texte et choisissez la virgule comme séparateur et l'encodage UTF-8.

Attention : le fichier contient aussi les personnes qui se sont désabonnées, alors que la liste à l'écran les masque. Le fichier n'a pas de colonne qui les distingue. Ne l'utilisez pas tel quel pour un envoi sans avoir retiré ces personnes de votre côté.

## Étape 4 : retirer un abonné

1. Sur la ligne de la personne, cliquez sur le bouton rouge en forme de corbeille. Son nom au survol est **Se désabonner**.

Il n'y a pas de question de confirmation : le clic suffit. La personne disparaît de la liste, mais Thelia garde sa fiche, marquée comme désabonnée.

## Étape 5 : arrêter ou reprendre les inscriptions

En haut de la page, une phrase indique l'état : **L'inscription à la newsletter est activée** ou **L'inscription à la newsletter est désactivée**. Le bouton à côté change cet état. Il n'apparaît que si votre compte a le droit de modifier la newsletter.

![Interrupteur d'inscription à la newsletter](../../../assets/captures/fr/marketing/newsletter-subscribers/switch.png)

Ce que change le bouton **Désactiver l'inscription à la newsletter** :

- la case « J'accepte de recevoir des offres promotionnelles par le biais de la newsletter. » disparaît du formulaire de création de compte de la boutique ;
- une nouvelle demande d'inscription n'est pas enregistrée ;
- les abonnés déjà inscrits sont conservés.

La page affiche alors l'avertissement « La boutique ne propose plus l'inscription à la newsletter. Les abonnés existants sont conservés. » Le bouton devient **Activer l'inscription à la newsletter** pour revenir en arrière.

## D'où viennent les abonnés

Un client s'inscrit en cochant la case « J'accepte de recevoir des offres promotionnelles par le biais de la newsletter. » quand il crée son compte sur la boutique, à l'étape **Vos informations**. Son prénom, son nom et la langue de la boutique qu'il utilisait sont repris au moment de l'inscription.
