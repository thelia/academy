---
title: Notifier un autre outil avec un webhook
description: Faire prévenir automatiquement un autre logiciel (gestion, comptabilité, logistique) quand une commande est payée ou qu'un client s'inscrit.
sidebar:
  order: 180
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:settings/webhooks
  - thelia-templates/default-twig:configuration/index.html.twig:124
  - thelia-templates/default-twig:configuration/webhook/list.html.twig:20
  - thelia-templates/default-twig:configuration/webhook/list.html.twig:28
  - thelia-templates/default-twig:configuration/webhook/_fields.html.twig:1
  - thelia-templates/default-twig:configuration/webhook/edit.html.twig:16
  - thelia-templates/default-twig:configuration/webhook/edit.html.twig:25
  - thelia-templates/default-twig:configuration/webhook/edit.html.twig:57
  - thelia-templates/default-twig:configuration/webhook/edit.html.twig:70
  - thelia-templates/default-twig:configuration/webhook/edit.html.twig:104
  - thelia-templates/default-twig:configuration/webhook/deliveries.html.twig:22
  - thelia-templates/default-twig:configuration/webhook/delivery.html.twig:35
  - thelia-templates/default-twig:configuration/webhook/delivery.html.twig:52
  - thelia-templates/default-twig:configuration/webhook/_delete_modal.html.twig:4
  - thelia-templates/default-twig:src/Form/Configuration/WebhookSubscriptionType.php:52
  - thelia-templates/default-twig:src/Form/Configuration/WebhookSubscriptionType.php:61
  - thelia-templates/default-twig:src/Form/Configuration/WebhookSubscriptionType.php:68
  - thelia-templates/default-twig:src/Form/Configuration/WebhookSubscriptionType.php:76
  - thelia-templates/default-twig:src/Controller/Configuration/WebhookSubscriptionController.php:61
  - thelia-templates/default-twig:src/Controller/Configuration/WebhookSubscriptionController.php:229
  - thelia-templates/default-twig:src/Controller/Configuration/WebhookSubscriptionController.php:254
  - thelia-templates/default-twig:src/Controller/Configuration/WebhookSubscriptionController.php:273
  - thelia-templates/default-twig:src/Controller/Configuration/WebhookSubscriptionController.php:276
  - thelia-templates/default-twig:src/Controller/Configuration/WebhookDeliveryController.php:136
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2881
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookEventCatalog.php:23
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/EventListener/PublishWebhookEventsListener.php:45
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/EventListener/PublishWebhookEventsListener.php:65
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/EventListener/PublishWebhookEventsListener.php:86
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/EventListener/PublishWebhookEventsListener.php:146
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookUrlValidator.php:61
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookUrlValidator.php:88
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookSigner.php:19
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookSigner.php:25
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookRetryPolicy.php:19
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookDeliverer.php:60
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookPayloadBuilder.php:36
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookPayloadBuilder.php:63
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/Message/DeliverWebhookHandler.php:59
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/Message/DeliverWebhookHandler.php:74
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/Message/DeliverWebhookHandler.php:82
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/EventListener/WebhookSubscriptionListener.php:80
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/EventListener/WebhookSubscriptionListener.php:101
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/EventListener/WebhookSubscriptionListener.php:116
  - thelia-modules/TheliaCMS:Webhook/WebhookEvents.php:24
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookPublisher.php:65
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookHttpClientFactory.php:27
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookPayloadBuilder.php:62
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookPublisher.php:95
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/Message/DeliverWebhookHandler.php:53
  - thelia-templates/default-twig:src/Controller/Configuration/WebhookSubscriptionController.php:367
  - thelia-templates/default-twig:src/Controller/Customer/CustomerController.php:286
  - thelia/thelia:core/lib/Thelia/Domain/Webhook/WebhookTransportFailure.php:1
---

Un webhook est un message que votre boutique envoie toute seule à un autre outil quand quelque chose se passe. Par exemple, dès qu'une commande est payée, votre logiciel de gestion en est prévenu et prépare l'expédition, sans que vous exportiez quoi que ce soit.

**Avant de commencer :** il vous faut l'adresse web à laquelle l'autre outil reçoit ces messages. Demandez-la à son éditeur ou à son développeur. Elle doit commencer par `https://` et être publique. Il vous faut aussi un compte administrateur autorisé à gérer les webhooks.

## Étape 1 : ouvrir la page

1. Dans le menu à gauche, cliquez sur **Configuration**.
2. Dans le groupe **Services connectés**, cliquez sur **Webhooks**.

![La page Configuration, avec la carte Webhooks encadrée](../../../assets/captures/fr/settings/webhooks/menu.png)

Chaque ligne de la liste est un abonnement, qui associe un ou plusieurs événements à surveiller à l'adresse de l'outil à prévenir.

![La liste des abonnements, avec le bouton Ajouter un abonnement encadré](../../../assets/captures/fr/settings/webhooks/list.png)

Si un bandeau jaune affiche **Aucune file de messages n'est configurée.**, votre boutique envoie chaque message au moment même où l'action est enregistrée. Un outil lent peut alors la ralentir de 10 secondes au plus, et un message qui n'a pas abouti n'est pas renvoyé. Pour des envois réessayés automatiquement, demandez à la personne qui gère votre serveur d'ajouter une file de tâches (voir [Suivre les tâches en arrière-plan](/settings/background-jobs/)).

## Étape 2 : ajouter un abonnement

1. Cliquez sur **Ajouter un abonnement**.
2. Dans **Titre**, donnez un nom qui vous parle, par exemple `Prévenir le logiciel de gestion`.
3. Dans **Adresse qui reçoit les requêtes**, collez l'adresse fournie par l'autre outil, par exemple `https://gestion.ma-boutique.fr/webhooks/thelia`.
4. Dans **Événements**, cochez ce qui doit déclencher l'envoi (voir la liste ci-dessous). Il en faut au moins un.
5. Dans **Contenu de la requête**, choisissez ce que le message contient.
6. Laissez **État** sur **Actif**.
7. Cliquez sur **Créer**.

![Le formulaire d'ajout, avec les événements encadrés](../../../assets/captures/fr/settings/webhooks/create-form.png)

Les événements de la boutique :

- **order.created** : une commande est passée (par un client, ou créée à la main dans le back-office).
- **order.status_changed** : l'état d'une commande change.
- **order.paid** : une commande passe à un état « payé ».
- **customer.created** : un compte client est créé, par le client lui-même ou dans le back-office.
- **product.updated** : une fiche produit est modifiée et quelque chose a vraiment changé.

Les événements qui commencent par `cms_` (page publiée ou dépubliée, formulaire envoyé) viennent du module CMS.

Le **Contenu de la requête** a deux choix :

- **Objet complet, tel que l'API d'administration le montre** : le message contient la fiche de l'objet concerné (commande, client, produit…), avec les informations que l'API d'administration en donne. L'API est la porte d'entrée par laquelle d'autres logiciels lisent les données de la boutique.
- **Identifiants seuls** : en plus du nom de l'événement et de sa date, le message ne contient que le numéro interne de l'objet concerné.

Une adresse en `http://` est refusée. Une adresse interne (`localhost`, un nom qui finit par `.local`, `.lan` ou `.internal`, une adresse de réseau privé) l'est aussi, car la boutique n'envoie qu'à des adresses publiques.

## Étape 3 : copier le secret

Après **Créer**, la page de l'abonnement s'ouvre avec un bandeau jaune qui dit **Copiez ce secret maintenant : il n'est affiché qu'une seule fois.**

1. Cliquez dans le champ du bandeau pour sélectionner le texte.
2. Copiez-le et transmettez-le à la personne qui configure l'autre outil.

Le secret est une clé partagée, avec laquelle votre boutique signe chaque message. L'autre outil refait le calcul et vérifie ainsi que le message vient bien de votre boutique.

Le bandeau ne s'affiche qu'une fois et disparaît dès que vous rechargez ou quittez la page. Si vous perdez le secret, cliquez sur **Générer un nouveau secret** sur la page de l'abonnement, puis confirmez. L'ancien cesse de fonctionner tout de suite, donc transmettez aussitôt le nouveau à la personne qui gère l'autre outil.

Pour le développeur de l'autre outil : chaque requête est un envoi `POST` au format JSON. Elle porte trois en-têtes, `X-Thelia-Webhook-Id`, `X-Thelia-Webhook-Timestamp` et `X-Thelia-Webhook-Signature`. La signature est `v1=` suivi du calcul HMAC SHA-256 de `<horodatage>.<corps de la requête>` avec le secret.

## Étape 4 : tester l'abonnement

1. Dans la liste, cliquez sur l'icône en forme de crayon de la ligne (**Modifier**).
2. Dans la carte **Tester la configuration**, cliquez sur **Envoyer une requête d'essai**.

![La page d'un abonnement, avec les boutons Générer un nouveau secret, Envoyer une requête d'essai et Voir les envois encadrés](../../../assets/captures/fr/settings/webhooks/edit.png)

Un message vert **Le destinataire a répondu 200 : la configuration fonctionne.** confirme que l'autre outil a bien reçu la requête. Le chiffre est la réponse de l'outil, et tout nombre de 200 à 299 compte comme une réussite.

Sinon, la page affiche en rouge le nombre reçu, par exemple **Le destinataire a répondu 404. La requête d'essai est dans le journal des envois.**, ou **Le destinataire n'a pas répondu. La requête d'essai est dans le journal des envois.**

Après plusieurs essais d'affilée, la page répond **Trop de requêtes d'essai à la suite. Réessayez dans quelques minutes.**

## Étape 5 : lire le journal des envois

Dans la carte **Journal des envois**, cliquez sur **Voir les envois**. Le bouton **Journal des envois** de la liste ouvre le même journal pour tous les abonnements.

![Le journal des envois d'un abonnement](../../../assets/captures/fr/settings/webhooks/deliveries.png)

Chaque ligne est un message, et les colonnes **Date**, **Abonnement** et **Événement** disent quand, à qui et pourquoi il est envoyé. **Code HTTP** est le chiffre de réponse de l'autre outil, ou un tiret s'il n'a pas répondu. **Tentatives** donne le nombre d'essais et **Durée** le temps pris. L'**État** prend une de ces valeurs :

- **En attente** : le message n'est pas encore parti.
- **Réussi** : l'autre outil a répondu par un code de 200 à 299.
- **En échec** : le message n'a pas abouti.
- **Non envoyé** : l'abonnement n'était plus **Actif** au moment de l'envoi.

Pour retrouver un message, choisissez un **Abonnement**, un **Événement** ou un **État** puis cliquez sur **Filtrer**. L'œil à droite d'une ligne ouvre le détail.

![Le détail d'un envoi en échec](../../../assets/captures/fr/settings/webhooks/delivery.png)

Le détail montre la **Réponse du destinataire** et le **Corps de la requête**, c'est-à-dire le message envoyé. Quand l'envoi échoue, la réponse dit ce qui n'a pas marché.

Sur la capture, l'adresse de l'abonnement n'existe pas, donc la réponse est **Le nom d'hôte de l'adresse est introuvable.** Vous verrez la même chose si l'adresse est mal écrite. Si l'autre outil est éteint, la réponse est plutôt **L'adresse a refusé la connexion.** ou **L'adresse n'a pas répondu à temps.**

Pour renvoyer un message en échec, cliquez sur **Rejouer cet envoi**. Le même message, avec le même identifiant, repart. Le bouton n'existe que si l'abonnement est **Actif**.

## Étape 6 : réactiver un abonnement en erreur

Quand la boutique a une file de tâches, un message en échec est réessayé quatre fois, après 1 minute, 5 minutes, 30 minutes puis 2 heures. Si le cinquième essai échoue, l'abonnement passe à l'état **En erreur** et ne reçoit plus rien.

La colonne **Cause de l'erreur** de la liste en donne la raison, par exemple **La dernière livraison a échoué après 5 tentatives.**, suivie du motif.

Pour le réactiver :

1. Corrigez la cause, par exemple l'adresse de l'autre outil, ou faites-le rallumer s'il est éteint.
2. Ouvrez l'abonnement avec **Modifier**. Le bandeau rouge **Cet abonnement est en erreur et ne reçoit plus rien.** rappelle la situation.
3. Dans **État**, choisissez **Actif**.
4. Cliquez sur **Enregistrer**.

Le message qui a causé l'erreur est **En échec**, et vous pouvez alors le rejouer depuis le journal. Les messages dont le tour d'envoi est arrivé pendant l'erreur sont passés à **Non envoyé** et ne peuvent pas être rejoués, mais ceux dont le tour arrive après la réactivation partent normalement. Ce qui s'est passé dans la boutique pendant l'erreur n'a créé aucun message pour cet abonnement.

Pour mettre un abonnement en pause sans le supprimer, choisissez **Inactif** dans **État**. Pour le supprimer, cliquez sur la corbeille de sa ligne dans la liste et confirmez. Son journal d'envois est supprimé avec lui.

## Le résultat

Votre abonnement est **Actif**, son test a reçu une réponse de l'autre outil et chaque événement choisi y envoie un message. La colonne **Dernier envoi réussi** de la liste indique la date du dernier message reçu par l'outil, ou **Jamais**.
