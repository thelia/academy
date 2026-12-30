---
title: Personnaliser les statuts de commande
description: Ajouter un statut de commande, régler sa couleur, choisir d'où et vers où une commande peut passer, et lui attacher une action automatique.
sidebar:
  order: 140
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/order-statuses
  - thelia-templates/default-twig:configuration/index.html.twig:69
  - thelia-templates/default-twig:configuration/index.html.twig:73
  - thelia-templates/default-twig:configuration/order-status/list.html.twig:23
  - thelia-templates/default-twig:configuration/order-status/list.html.twig:29
  - thelia-templates/default-twig:configuration/order-status/list.html.twig:42
  - thelia-templates/default-twig:configuration/order-status/list.html.twig:47
  - thelia-templates/default-twig:configuration/order-status/list.html.twig:100
  - thelia-templates/default-twig:configuration/order-status/edit.html.twig:76
  - thelia-templates/default-twig:configuration/order-status/_transitions_tab.html.twig:6
  - thelia-templates/default-twig:configuration/order-status/_transitions_tab.html.twig:13
  - thelia-templates/default-twig:configuration/order-status/_actions_tab.html.twig:5
  - thelia-templates/default-twig:configuration/order-status/_actions_tab.html.twig:22
  - thelia-templates/default-twig:configuration/order-status/_actions_tab.html.twig:68
  - thelia-templates/default-twig:src/Form/Order/OrderStatusType.php:41
  - thelia-templates/default-twig:src/Form/Order/OrderStatusType.php:50
  - thelia-templates/default-twig:src/Form/Order/OrderStatusType.php:67
  - thelia-templates/default-twig:src/Controller/Configuration/OrderStatusController.php:143
  - thelia-templates/default-twig:src/Controller/Configuration/OrderStatusController.php:341
  - thelia-templates/default-twig:src/Controller/Configuration/OrderStatusController.php:460
  - thelia-templates/default-twig:src/Controller/Configuration/OrderStatusController.php:519
  - thelia-templates/default-twig:src/Service/OrderStatus/OrderStatusTransitionsContextBuilder.php:57
  - thelia-templates/default-twig:src/Service/OrderStatus/OrderStatusActionPresenter.php:59
  - thelia-templates/default-twig:src/Service/OrderStatus/OrderStatusActionPresenter.php:131
  - thelia-templates/default-twig:src/Service/OrderStatus/OrderStatusActionPresenter.php:134
  - thelia-templates/default-twig:src/Repository/OrderStatusRepository.php:64
  - thelia/thelia:core/lib/Thelia/Action/OrderStatus.php:64
  - thelia/thelia:core/lib/Thelia/Action/OrderStatus.php:68
  - thelia/thelia:core/lib/Thelia/Action/OrderStatus.php:105
  - thelia/thelia:core/lib/Thelia/Action/OrderStatus.php:116
  - thelia/thelia:core/lib/Thelia/Action/OrderStatus.php:131
  - thelia/thelia:core/lib/Thelia/Model/OrderStatus.php:153
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderStatusTransitionGraph.php:39
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderStatusTransitionGraph.php:50
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderStatusTransitionGraph.php:97
  - thelia/thelia:core/lib/Thelia/Domain/Order/StatusAction/OrderStatusActionRunner.php:234
  - thelia/thelia:core/lib/Thelia/Domain/Order/StatusAction/Effect/AllocateInvoiceRefAction.php:12
  - thelia/thelia:core/lib/Thelia/Domain/Order/StatusAction/Effect/AbstractEmailAction.php:30
  - thelia/thelia:core/lib/Thelia/Domain/Order/StatusAction/Effect/AdjustStockAction.php:25
  - thelia/thelia:setup/thelia.sql:2047
  - thelia/thelia:core/lib/Thelia/Action/Order.php:589
  - thelia/thelia:core/lib/Thelia/Action/Order.php:434
  - thelia/thelia:core/lib/Thelia/Domain/Order/EventListener/SendShippingEmailListener.php:68
  - thelia-templates/default-twig:src/Service/Order/OrderStatusChangeContextBuilder.php:70
  - thelia-templates/default-twig:order/detail.html.twig:46
  - thelia/thelia:setup/insert.sql:2190
  - thelia/thelia:setup/insert.sql:2200
  - thelia/thelia:setup/insert.sql:2205
  - thelia/thelia:setup/insert.sql:2228
  - thelia-templates/default-twig:order/detail.html.twig:28
  - thelia-templates/default-twig:order/list.html.twig:78
  - thelia-templates/default-twig:order/list.html.twig:425
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:194
  - thelia-templates/default-twig:components/Dashboard/Dashboard.html.twig:91
  - thelia-templates/default-twig:customer/edit.html.twig:452
  - thelia/thelia:core/lib/Thelia/Domain/Order/Service/OrderStatusCatalog.php:64
  - thelia-templates/default-twig:src/Service/OrderStatus/OrderStatusTransitionsContextBuilder.php:42
  - thelia/thelia:core/lib/Thelia/Domain/Order/EventListener/StockOperationActionListener.php
---

Un statut de commande dit où en est une commande, par exemple payée ou expédiée. Thelia en fournit huit. Vous pouvez en ajouter d'autres, comme « Prêt pour le retrait » si vous remettez des colis en main propre, et régler ce qui se passe quand une commande y entre.

**Avant de commencer :** il faut un compte qui a accès à la configuration. Pour changer le statut d'une commande, voyez [Faire avancer une commande](/orders/process-order/).

## Étape 1 : ouvrir la liste des statuts

1. Dans le menu, cliquez sur **Configuration**.
2. Dans le groupe **Tunnel de commande**, cliquez sur **Statut des commandes**.

![Liste des statuts de commande](../../../assets/captures/fr/orders/order-statuses/list.png)

Chaque ligne est un statut :

- **Titre** : le nom affiché dans le back-office.
- **Code** : le nom technique du statut, que Thelia et les modules utilisent pour le reconnaître, par exemple `paid`. Deux statuts ne peuvent pas avoir le même code.
- **Couleur** : la couleur de l'étiquette du statut, partout où le back-office l'affiche : liste des commandes, fiche d'une commande, fiche client, menu et tableau de bord.
- **Commandes** : le nombre de commandes qui ont ce statut. Un clic sur ce nombre ouvre la liste de ces commandes.
- **Position** : l'ordre dans lequel les statuts sont proposés, par exemple dans la liste déroulante d'une commande.

Les six premiers statuts (de **Non payée** à **Remboursée**) sont protégés, car Thelia s'appuie sur eux pour savoir si une commande est payée, expédiée ou annulée. Ils n'ont pas de bouton de suppression et leur code ne change pas. **Partiellement expédiée** et **En attente de capture** sont ajoutés à l'installation sans être protégés, donc vous pouvez les supprimer.

## Étape 2 : créer un statut

1. Cliquez sur **Ajouter un nouveau statut de commande**.
2. Dans **Nom du statut de commande**, saisissez le nom, par exemple `Prêt pour le retrait`.
3. Dans **Code du statut de commande**, saisissez un code en minuscules, sans accent ni espace, par exemple `ready_for_pickup`. Chaque code doit être différent de ceux qui existent déjà.
4. Dans **Équivalent à**, choisissez comment Thelia doit traiter ce statut (voir plus bas). Pour « Prêt pour le retrait », **Traitement**.
5. Dans **Couleur**, saisissez un code couleur, par exemple `#2e86de` (un bleu).
6. Cliquez sur **Créer**.

![Fenêtre de création d'un statut](../../../assets/captures/fr/orders/order-statuses/create.png)

La couleur doit comporter exactement six chiffres ou lettres de a à f après le dièse, sinon le formulaire la refuse. Le nouveau statut se place en dernier dans la liste.

### À quoi sert « Équivalent à »

Thelia déclenche certaines opérations selon le sens du statut. Par exemple, les produits d'une commande payée peuvent sortir du stock, et le client est prévenu quand sa commande est expédiée. Thelia ne peut pas deviner le sens d'un statut que vous inventez, donc ce champ le lui dit. Si vous y choisissez **Traitement**, les commandes de votre statut sont traitées comme des commandes en traitement.

Les choix sont **Non payée**, **Payée**, **Traitement**, **Envoyée**, **Annulée** et **Remboursée**. Si vous choisissez **Rien, ce statut se suffit à lui-même**, Thelia ne lui donne aucun des sens des six statuts de base.

Parmi les statuts livrés avec Thelia, **Partiellement expédiée** est équivalent à **Payée** et **En attente de capture** est équivalent à **Non payée**.

## Étape 3 : modifier un statut

1. Dans la liste, cliquez sur le crayon de la ligne du statut.
2. Dans l'onglet **Général**, changez les champs voulus.
3. Cliquez sur **Enregistrer**.

![Onglet Général d'un statut](../../../assets/captures/fr/orders/order-statuses/edit-general.png)

- Le nom et les trois zones de texte (**Résumé**, **Description détaillée**, **Conclusion**) s'enregistrent par langue. Le menu de langue, en haut à droite de l'onglet, choisit la langue que vous modifiez. Ces trois zones sont facultatives et aucun des thèmes livrés ne les affiche.
- Sur un statut protégé, le champ **Équivalent à** n'existe pas, et le code saisi est ignoré, car le statut garde son code d'origine.

![Onglet Général d'un statut protégé](../../../assets/captures/fr/orders/order-statuses/edit-protected.png)

## Étape 4 : choisir où une commande peut aller

Par défaut, une commande peut passer de n'importe quel statut à n'importe quel autre. L'onglet **Transitions** permet de limiter ces passages. Une transition est un passage d'un statut à un autre.

1. Ouvrez le statut, puis l'onglet **Transitions**.
2. Cochez les statuts vers lesquels une commande de ce statut peut aller.
3. Cliquez sur **Enregistrer les transitions**.

Tant que rien n'est coché, l'étiquette **Statut libre** s'affiche et la commande peut aller partout.

![Transitions d'un statut libre](../../../assets/captures/fr/orders/order-statuses/transitions-free.png)

Dès qu'une case est cochée, l'étiquette devient **Restreint** et seuls les statuts cochés restent possibles. Par exemple, depuis un statut « Vérification antifraude », on n'autorise que **Payée** et **Annulée**.

![Transitions d'un statut restreint](../../../assets/captures/fr/orders/order-statuses/transitions-restricted.png)

- La règle est appliquée partout où un statut peut changer : back-office, API (les logiciels reliés à votre boutique), modules de paiement et tâches planifiées (les traitements que la boutique lance seule). Pour libérer le statut, décochez toutes les cases, puis cliquez sur **Enregistrer les transitions**. Un statut qui a un **Équivalent à** suit aussi les transitions de ce statut de base. Il ne redevient libre que si aucune case n'est cochée non plus sur ce statut de base.
- Autoriser un statut de base autorise aussi les statuts qui se déclarent équivalents à lui. Sur la capture, **Payée** est cochée et **Partiellement expédiée** l'est aussi, parce qu'elle est équivalente à **Payée**.
- Si aucune transition ne mène à un statut et qu'aucun autre statut n'est libre, un avertissement **Aucune transition ne mène vers : …** s'affiche sur la liste et sur cet onglet. Aucune commande ne pourrait alors atteindre ce statut. Ajoutez une transition vers lui, ou laissez un statut libre.

Pour faire passer une commande par un chemin que cette règle interdit, voyez [Forcer un statut hors des transitions autorisées](/orders/force-status/).

## Étape 5 : ajouter une action automatique

Une action est une tâche que Thelia fait seule quand une commande arrive dans le statut. Elle se règle dans l'onglet **Actions**.

![Onglet Actions d'un statut](../../../assets/captures/fr/orders/order-statuses/actions.png)

Le tableau liste les actions du statut : **Ordre d'exécution**, **Déclencheur**, **Action**, **Paramètres**, **Échecs** et **Actif**. Les actions s'exécutent dans cet ordre, une fois le statut enregistré. Faites glisser une ligne pour changer l'ordre.

1. Cliquez sur **Ajouter une action**.
2. Dans **Déclencheur**, choisissez quand l'action part :
   - **Quand une commande entre dans ce statut, quel que soit son statut précédent** ;
   - **Seulement quand une commande vient d'un statut donné** : une liste **En provenance de** apparaît pour choisir ce statut ;
   - **Quand une commande dans ce statut est modifiée (e-mail seulement)**.
3. Dans **Action**, choisissez ce qui doit se passer.
4. Remplissez le réglage qui apparaît, s'il y en a un.
5. Cliquez sur **Ajouter**.

![Fenêtre d'ajout d'une action](../../../assets/captures/fr/orders/order-statuses/add-action.png)

Les actions possibles :

| Action | Ce qu'elle fait | Réglage |
|---|---|---|
| **Envoyer un e-mail au client** | Envoie un message au client, dans sa langue | **Message** : un modèle d'e-mail de la boutique |
| **Envoyer un e-mail aux gestionnaires de la boutique** | Envoie un message à l'équipe de la boutique | **Message** : un modèle d'e-mail de la boutique |
| **Ajuster le stock** | Remet les quantités commandées en stock, les retire ou laisse le stock tel quel | **Opération de stock**, et au besoin des modules de paiement ou de livraison |
| **Numéroter la facture** | Donne un numéro de facture à la commande, si elle n'en a pas | aucun |
| **Libérer les codes promo** | Rend à leurs codes promo les utilisations consommées par la commande | aucun |

L'action **Ajuster le stock** remplace la règle habituelle de Thelia pour les changements de statut qu'elle couvre. Elle propose trois choix dans **Opération de stock** : **Remettre les quantités commandées en stock**, **Retirer les quantités commandées du stock** et **Laisser le stock tel quel**.

Deux listes facultatives la limitent à certaines commandes : **Seulement pour les commandes payées avec** et **Seulement pour les commandes livrées par**. Une action limitée à un module supprimé ou désactivé est ignorée, et le back-office le signale.

Pour savoir d'avance ce qui arrivera au stock, servez-vous du bloc **Vérifier l'opération de stock d'un changement de statut**, sous le tableau :

1. Dans **Référence de la commande**, choisissez ou saisissez une commande.
2. Dans **La passer à**, choisissez le statut.
3. Cliquez sur **Vérifier**.

Le résultat s'affiche sous ces champs. Ni le stock ni la commande ne changent.

Le champ **Message** liste les modèles d'e-mail par leur nom interne. Leur texte se modifie dans [Modifier le texte des e-mails envoyés aux clients](/settings/email-templates/).

La colonne **Actif** active ou coupe une action sans la supprimer. Thelia livre quatre actions déjà créées, qui reproduisent ce qu'il fait de lui-même : numéroter la facture à l'entrée dans **Payée** et libérer les codes promo à l'entrée dans **Non payée**, **Annulée** et **Remboursée**. Elles sont inactives pour que rien ne se fasse en double. Ne les activez pas sans raison.

Une action qui échoue, comme un e-mail qui ne part pas, n'annule pas le changement de statut, et les actions suivantes s'exécutent quand même. L'échec s'affiche dans la colonne **Échecs** et dans le bloc **Derniers échecs** sous le tableau. **Ajuster le stock** fait exception, car cette action s'applique en même temps que le changement de statut. Si le stock ne suffit pas, le changement est refusé.

## Étape 6 : changer l'ordre ou supprimer un statut

- **Ordre :** dans la liste, faites glisser une ligne par la poignée à gauche. La nouvelle position est enregistrée tout de suite.
- **Suppression :** cliquez sur la corbeille de la ligne, puis confirmez. Un statut protégé n'a pas de corbeille. Thelia refuse aussi de supprimer un statut qui a encore des commandes et affiche un message qui l'explique. La suppression retire en même temps les transitions et les actions qui citent ce statut.

## Le résultat

Le nouveau statut apparaît dans la liste, avec sa couleur. Il est proposé dans la liste déroulante d'une commande, sauf si les transitions du statut actuel de cette commande ne l'autorisent pas. Les passages que vous avez limités sont appliqués dès l'enregistrement.
