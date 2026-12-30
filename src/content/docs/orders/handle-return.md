---
title: Traiter un retour client
description: Lire une demande de retour, l'accepter ou la refuser, noter l'arrivée du colis et clore le dossier, ou ouvrir un retour vous-même.
sidebar:
  order: 160
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/handle-return
  - thelia-templates/default-twig:src/Controller/Order/OrderReturnController.php:79
  - thelia-templates/default-twig:src/Controller/Order/OrderReturnController.php:153
  - thelia-templates/default-twig:src/Controller/Order/OrderReturnController.php:192
  - thelia-templates/default-twig:src/Controller/Order/OrderReturnController.php:260
  - thelia-templates/default-twig:src/Controller/Order/OrderReturnController.php:307
  - thelia-templates/default-twig:src/Controller/Order/OrderReturnController.php:416
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:230
  - thelia-templates/default-twig:order-return/list.html.twig:19
  - thelia-templates/default-twig:order-return/list.html.twig:45
  - thelia-templates/default-twig:order-return/list.html.twig:75
  - thelia-templates/default-twig:order-return/list.html.twig:94
  - thelia-templates/default-twig:order-return/list.html.twig:112
  - thelia-templates/default-twig:order-return/list.html.twig:124
  - thelia-templates/default-twig:order-return/list.html.twig:134
  - thelia-templates/default-twig:order-return/list.html.twig:176
  - thelia-templates/default-twig:order-return/detail.html.twig:51
  - thelia-templates/default-twig:order-return/detail.html.twig:86
  - thelia-templates/default-twig:order-return/detail.html.twig:129
  - thelia-templates/default-twig:order-return/detail.html.twig:165
  - thelia-templates/default-twig:order-return/detail.html.twig:205
  - thelia-templates/default-twig:order-return/detail.html.twig:211
  - thelia-templates/default-twig:order-return/reception.html.twig:27
  - thelia-templates/default-twig:order-return/reception.html.twig:42
  - thelia-templates/default-twig:order-return/reception.html.twig:50
  - thelia-templates/default-twig:order-return/reception.html.twig:51
  - thelia-templates/default-twig:order/_returns_card.html.twig:16
  - thelia-templates/default-twig:order/_return_open_modal.html.twig:25
  - thelia-templates/default-twig:order/_return_open_modal.html.twig:52
  - thelia-templates/default-twig:order/_return_open_modal.html.twig:71
  - thelia-templates/default-twig:src/Service/OrderReturn/OrderReturnDetailPresenter.php:50
  - thelia-templates/default-twig:src/Service/OrderReturn/OrderReturnDetailPresenter.php:200
  - thelia-templates/default-twig:src/Service/OrderReturn/OrderReturnListRowPresenter.php:345
  - thelia-templates/default-twig:src/Service/OrderReturn/OrderReturnFilters.php:53
  - thelia-templates/default-twig:src/Service/OrderReturn/OrderReturnFilters.php:128
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:324
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:454
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/OrderReturnStateMachine.php:37
  - thelia/thelia:core/lib/Thelia/Action/OrderReturn.php:144
  - thelia/thelia:core/lib/Thelia/Action/OrderReturn.php:214
  - thelia/thelia:core/lib/Thelia/Action/OrderReturn.php:236
  - thelia/thelia:core/lib/Thelia/Action/OrderReturn.php:282
  - thelia/thelia:core/lib/Thelia/Action/OrderReturn.php:308
  - thelia/thelia:core/lib/Thelia/Action/OrderReturn.php:313
  - thelia/thelia:core/lib/Thelia/Action/OrderReturn.php:494
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/EventListener/SendOrderReturnStatusEmailListener.php:49
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/RefundAmountCalculator.php:26
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/RefundAmountCalculator.php:40
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/RefundAmountCalculator.php:155
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/ReturnEligibilityChecker.php:165
  - thelia/thelia:core/lib/Thelia/Model/OrderReturn.php:34
  - thelia/thelia:setup/insert.sql:2208
  - thelia/thelia:setup/insert.sql:2325
  - thelia-templates/email:order_return_status_changed.html.twig:20
  - thelia-templates/flexy:components/Organisms/OrderReturn/Block.html.twig:15
  - thelia-templates/flexy:components/Forms/OrderReturn/Request.html.twig:20
  - thelia-templates/flexy:components/Forms/OrderReturn/Request.html.twig:75
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/Service/UnansweredRequestExpirer.php:46
  - thelia/thelia:core/lib/Thelia/Domain/OrderReturn/OrderReturnStateMachine.php:45
  - thelia-templates/default-twig:src/Service/OrderReturn/OrderReturnDetailPresenter.php:171
  - thelia-templates/default-twig:configuration/index.html.twig:78
  - thelia/thelia:setup/update/sql/3.5.0.sql
---

Un retour est la demande d'un client qui renvoie un produit déjà reçu. Ce tutoriel suit une demande de bout en bout. Vous la lisez, vous répondez oui ou non, vous notez l'arrivée du colis, puis vous clôturez le dossier.

**Avant de commencer :** les retours doivent être activés, voir [Activer les retours produits](/orders/enable-returns/). Pour compléter les raisons proposées au client, voir [Définir les motifs de retour](/orders/return-reasons/). Une demande arrive quand un client clique sur **Demander un retour** sur la page de sa commande, ou quand vous l'ouvrez vous-même (étape 6).

## Étape 1 : ouvrir la liste des retours

Dans le menu de gauche, cliquez sur **Commandes**, puis sur **Retours**.

![Liste des retours](../../../assets/captures/fr/orders/handle-return/list.png)

Chaque ligne est une demande :

- **Commande** : la référence de la commande, puis la référence du retour (elle commence par `RET`) et la date de la demande.
- **Client**, **Produits** et **Motif** : qui renvoie quoi et pourquoi.
- **Solution attendue** : ce que le client souhaite. Les trois choix possibles sont **Remboursement**, **Avoir**, c'est-à-dire un crédit à dépenser dans votre boutique, et **Échange**.
- **État** : où en est la demande, voir le tableau plus bas.
- **Remboursable** : la somme que le retour représente, taxes comprises.

Pour retrouver une demande, tapez une référence de retour ou de commande, un nom ou une adresse e-mail dans **Recherche**, puis cliquez sur **Appliquer**. Les boutons **Tous les retours**, **Aujourd'hui** et **7 derniers jours** limitent la liste à une période.

![Filtres avancés de la liste des retours](../../../assets/captures/fr/orders/handle-return/filters.png)

**Filtres avancés** ajoute des critères : **État** (un ou plusieurs), **Créées entre** deux dates, **Client**, **Commande** et **Solution attendue**. **Client** et **Commande** n'acceptent qu'un nombre, le numéro interne de la fiche, par exemple `16`. Une référence comme `ORD000000000016` se cherche dans **Recherche**.

### Les états d'un retour

| État | Ce que cela veut dire | Ce que vous pouvez faire ensuite |
|---|---|---|
| **Demandé** | Le client a fait sa demande, vous ne l'avez pas encore traitée. | **Accepter le retour**, **Refuser le retour**, **Demander un complément** ou **Marquer comme expiré** |
| **En attente d'informations** | Vous attendez une réponse du client. | **Remettre en attente de traitement** |
| **Accepté** | Vous avez dit oui, le client peut renvoyer le produit. | **Enregistrer la réception** ou **Marquer comme expiré** |
| **Reçu** | Le colis est arrivé chez vous. | **Marquer comme soldé** |
| **Refusé**, **Réglé**, **Expiré** | Le dossier est clos. | Rien : plus aucun bouton |

Seuls ces passages existent, donc on ne peut ni sauter une étape, ni revenir en arrière après un état final.

Une demande restée à **Demandé** sans réponse peut expirer toute seule. Une boutique installée en 3.5 le fait au bout de 30 jours. Une boutique mise à jour ne le fait pas tant que vous n'avez pas fixé de délai.

Quand elle expire, le client reçoit un e-mail et peut de nouveau demander le retour des articles, si le délai de retour le permet. Le nombre de jours se règle dans [Activer les retours produits](/orders/enable-returns/).

## Étape 2 : lire la demande

Cliquez sur l'icône en forme d'œil, à droite de la ligne.

![Fiche d'un retour à l'état Demandé](../../../assets/captures/fr/orders/handle-return/detail-requested.png)

- **La suite** : les boutons de l'étape suivante. Ils changent selon l'état.
- **Articles retournés** : chaque produit avec la quantité **Demandé**, la quantité **Reçu**, qui reste à 0 tant que le colis n'est pas arrivé, son **Prix unitaire** et le montant **Remboursable**.
- **La demande du client** : le **Motif** choisi, la solution **Attendu** et son **Commentaire**.
- **Montant remboursable** : le total prévu. Il reprend les prix réellement payés, taxes comprises, avec la part de remise, d'un code promo par exemple, qui revenait aux produits renvoyés. **Port inclus** indique si les frais de livraison sont remboursés aussi. **Sur les quantités reçues** reste à 0,00 € jusqu'à l'étape 4, puis le total enregistré sur le retour est recalculé d'après ce qui est vraiment arrivé.
- **Client** : le nom et l'adresse e-mail. **Voir la commande** ouvre la commande d'origine.

## Étape 3 : répondre au client

Vous avez trois réponses.

1. **Accepter le retour** : le client est prévenu par e-mail qu'il peut renvoyer les articles. Le retour passe à **Accepté**.
2. **Demander un complément** : utilisez-le quand il vous manque une information, par exemple une photo. Le retour passe à **En attente d'informations** et l'e-mail invite le client à vous contacter. Quand il a répondu, cliquez sur **Remettre en attente de traitement** pour reprendre la demande.
3. **Refuser le retour** : une fenêtre s'ouvre.

![Fenêtre de refus d'un retour](../../../assets/captures/fr/orders/handle-return/refuse.png)

Dans **Motif envoyé au client**, expliquez pourquoi, par exemple `Le produit a été utilisé, nous ne pouvons pas le reprendre.` Ce texte est repris dans l'e-mail du client. Cliquez ensuite sur **Refuser le retour**. Un retour refusé ne peut plus être rouvert.

Chaque changement d'état envoie un e-mail au client, tant que l'envoi d'e-mails de votre boutique fonctionne : demande reçue, complément demandé, accepté, refusé, colis reçu, dossier réglé, retour expiré.

## Étape 4 : noter l'arrivée du colis

Quand le colis du client arrive, ouvrez le retour accepté.

![Fiche d'un retour à l'état Accepté](../../../assets/captures/fr/orders/handle-return/detail-accepted.png)

1. Cliquez sur **Enregistrer la réception**.
2. Dans la colonne **Reçu**, vérifiez la quantité arrivée. Elle est préremplie avec la quantité demandée. Baissez-la si le client a renvoyé moins. Elle ne peut pas dépasser la quantité demandée.
3. Dans la colonne **État**, choisissez **Bon état** ou **Abîmé**.
4. Dans la colonne **Remettre en stock**, laissez la case cochée si le produit peut être revendu et doit rejoindre votre stock. Décochez-la sinon, car choisir **Abîmé** ne la décoche pas.
5. Cliquez sur **Enregistrer la réception**.

![Page de réception d'un retour](../../../assets/captures/fr/orders/handle-return/reception.png)

Le retour passe à **Reçu** et le montant remboursable est recalculé sur les quantités reçues.

La case **Remettre en stock** est cochée par défaut. Un réglage de la boutique, `order_return_restock_mode`, peut la verrouiller. À `auto`, tout ce qui est reçu retourne en stock et à `never`, rien n'y retourne. Un message en haut de la page l'indique alors. Ce réglage se trouve dans **Configuration**, carte **Retours**, comme décrit dans [Activer les retours produits](/orders/enable-returns/).

Si le colis n'arrive jamais, cliquez sur **Marquer comme expiré** depuis la fiche du retour accepté. Le dossier est clos.

## Étape 5 : rembourser et clore le dossier

Sur un retour à l'état **Reçu**, le bouton **Marquer comme soldé** passe le retour à **Réglé** et prévient le client. Il ne rembourse rien et sert seulement à noter que vous avez fini. Faites donc le remboursement avant, depuis la commande, comme décrit dans [Rembourser le paiement d'une commande](/orders/refund-order-payment/). Si le client demandait un avoir, voir [Accorder un avoir et le faire utiliser](/orders/pay-with-credit-notes/).

## Étape 6 : ouvrir un retour vous-même

Si un client vous prévient par téléphone qu'il renvoie un colis, vous pouvez créer la demande à sa place.

1. Ouvrez la commande, puis repérez le bloc **Retours**.
2. Cliquez sur **Ouvrir un retour**.
3. Dans **Quantité**, saisissez le nombre d'exemplaires renvoyés, ligne par ligne. **Encore retournable** indique ce qui reste possible.
4. Dans **Motif**, choisissez la raison, ou laissez **Aucun motif**.
5. Dans **Commentaire**, notez ce que le client vous a dit.
6. Cochez **Rembourser aussi le port** si vous remboursez aussi les frais de livraison.
7. Cliquez sur **Ouvrir le retour**.

![Bloc Retours d'une commande](../../../assets/captures/fr/orders/handle-return/order-card.png)

![Fenêtre d'ouverture d'un retour](../../../assets/captures/fr/orders/handle-return/open-return.png)

Le bouton n'apparaît que s'il reste un produit à retourner sur la commande. Le délai de retour ne s'applique qu'au client, donc vous pouvez ouvrir un retour même s'il est dépassé. La fiche du retour porte la mention **Ouvert par le marchand**. Le retour part de l'état **Demandé**, donc il vous reste à l'accepter.

## Le résultat

La demande apparaît dans **Retours** avec son état, le client reçoit un e-mail à chaque étape, et la commande d'origine affiche le retour dans son bloc **Retours**.
