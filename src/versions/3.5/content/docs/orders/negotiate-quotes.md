---
title: Négocier un devis avec un acheteur professionnel
description: Activer les devis, recevoir la demande d'un acheteur, chiffrer le devis ligne à ligne, l'envoyer, répondre à une contre-proposition, relancer ou prolonger un devis.
sidebar:
  order: 130
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:orders/negotiate-quotes
  - thelia/thelia:CHANGELOG.md:87
  - thelia/thelia:CHANGELOG.md:88
  - thelia/thelia:CHANGELOG.md:89
  - thelia/thelia:CHANGELOG.md:97
  - thelia/thelia:core/lib/Thelia/Domain/Quote/QuoteTransitions.php:42
  - thelia/thelia:core/lib/Thelia/Domain/Quote/QuoteTransitions.php:99
  - thelia/thelia:core/lib/Thelia/Domain/Quote/QuoteFacade.php:274
  - thelia/thelia:core/lib/Thelia/Domain/Quote/QuoteFacade.php:437
  - thelia/thelia:core/lib/Thelia/Domain/Quote/QuoteFacade.php:479
  - thelia/thelia:core/lib/Thelia/Domain/Quote/QuoteFacade.php:656
  - thelia/thelia:core/lib/Thelia/Domain/Quote/QuoteFacade.php:705
  - thelia/thelia:core/lib/Thelia/Domain/Quote/QuoteFacade.php:863
  - thelia/thelia:core/lib/Thelia/Domain/Quote/QuoteFacade.php:869
  - thelia/thelia:core/lib/Thelia/Domain/Quote/Mail/QuoteMailSubscriber.php:75
  - thelia/thelia:core/lib/Thelia/Domain/Quote/Exception/CounterOfferRefusedException.php:41
  - thelia/thelia:setup/update/sql/3.5.0.sql:269
  - thelia/thelia:setup/update/sql/3.5.0.sql:273
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:215
  - thelia-templates/default-twig:configuration/index.html.twig:26
  - thelia-templates/default-twig:configuration/store/index.html.twig:154
  - thelia-templates/default-twig:src/Form/Configuration/ConfigStoreType.php:227
  - thelia-templates/default-twig:src/Form/Configuration/ConfigStoreType.php:238
  - thelia-templates/default-twig:quote/list.html.twig:34
  - thelia-templates/default-twig:quote/list.html.twig:87
  - thelia-templates/default-twig:quote/view.html.twig:29
  - thelia-templates/default-twig:quote/view.html.twig:42
  - thelia-templates/default-twig:quote/view.html.twig:50
  - thelia-templates/default-twig:quote/view.html.twig:70
  - thelia-templates/default-twig:quote/view.html.twig:114
  - thelia-templates/default-twig:quote/view.html.twig:166
  - thelia-templates/default-twig:quote/_negotiation.html.twig:34
  - thelia-templates/default-twig:quote/_negotiation.html.twig:38
  - thelia-templates/default-twig:quote/_negotiation.html.twig:83
  - thelia-templates/default-twig:quote/_negotiation.html.twig:100
  - thelia-templates/default-twig:quote/_negotiation.html.twig:123
  - thelia-templates/default-twig:quote/_negotiation.html.twig:151
  - thelia-templates/default-twig:quote/_negotiation.html.twig:167
  - thelia-templates/default-twig:quote/_history.html.twig:5
  - thelia-templates/default-twig:customer/edit.html.twig:47
  - thelia-templates/default-twig:src/Service/Quote/QuoteSheetContext.php:108
  - thelia-templates/default-twig:src/Service/Quote/QuoteSheetContext.php:109
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:479
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:4532
  - thelia-templates/flexy:components/Organisms/QuoteRequestButton/Base.html.twig:107
  - thelia-templates/flexy:account-quote-request.html.twig:30
  - thelia-templates/flexy:account-quote-request.html.twig:36
  - thelia-templates/flexy:account-quote-request.html.twig:56
  - thelia-templates/flexy:account-quote.html.twig:103
  - thelia-templates/flexy:components/Organisms/QuoteActions/Base.html.twig:138
  - thelia-templates/flexy:components/Organisms/QuoteActions/Base.html.twig:179
  - thelia-templates/flexy:components/Organisms/QuoteCounterOffer/Base.html.twig:21
  - thelia-templates/flexy:src/Service/QuoteOffer.php:87
  - thelia-templates/flexy:src/Service/QuoteReply.php:73
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:896
  - thelia/thelia:core/lib/Thelia/Scheduler/TheliaSchedule.php
  - thelia/thelia:core/lib/Thelia/Domain/Quote/Acceptance/QuoteOrderCancellationListener.php:193
---

Un devis négocié permet à un acheteur de demander un prix sur son panier, et à vous de répondre ligne à ligne avant qu'il commande. Par exemple, un hôtel veut dix fauteuils et vous demande un tarif.

**Avant de commencer :** il vous faut le droit d'accès aux devis, sans lequel l'entrée **Devis** du menu **Commandes** n'apparaît pas. Côté boutique, ce tutoriel décrit le thème Flexy. Les devis sont désactivés tant que vous ne les activez pas.

## Étape 1 : activer les devis

1. Dans le menu de gauche, ouvrez **Configuration**, puis, dans le groupe **Votre boutique**, cliquez sur **Informations de la boutique**.
2. Dans le bloc **Devis**, ouvrez la liste **Devis** et choisissez le mode.
3. Saisissez la **Validité d'un devis (jours)**, par exemple 30.
4. Cliquez sur **Enregistrer**.

![Réglage des devis](../../../assets/captures/fr/orders/negotiate-quotes/settings.png)

Trois modes existent :

- **Désactivé** : aucun devis, les paniers se commandent tels quels. C'est le réglage de départ.
- **En plus** : l'acheteur peut demander un devis ou commander son panier directement.
- **Devis seul** : un panier ne se commande que par un devis.

La validité est le nombre de jours pendant lesquels l'acheteur peut accepter un devis après son envoi, sauf si vous choisissez une autre date en l'envoyant.

## Étape 2 : voir comment l'acheteur demande un devis

Cette étape se passe dans la boutique, chez l'acheteur. Elle vous montre ce que vous allez recevoir.

1. Dans la boutique, l'acheteur remplit son panier et l'ouvre.
2. Il clique sur **Demander un devis**, sous **Continuer vers la livraison**.

![Le bouton Demander un devis dans le panier](../../../assets/captures/fr/orders/negotiate-quotes/cart.png)

Un visiteur qui n'est pas connecté voit aussi le bouton et se connecte en chemin, car la demande est toujours au nom d'un compte client. Avec le mode **Devis seul**, la commande directe d'un panier ordinaire est refusée.

3. Il peut écrire un **Commentaire pour la boutique**, par exemple « Nous commandons chaque mois : quel tarif pour dix pièces ? ».
4. Il peut indiquer la date à laquelle il a besoin des produits, et choisir l'**Adresse de livraison** et l'**Adresse de facturation**.
5. Il clique sur **Envoyer ma demande**.

![Le formulaire de demande de devis](../../../assets/captures/fr/orders/negotiate-quotes/request-form.png)

Son panier reste inchangé. Un code promo du panier n'est pas repris dans le devis, car c'est vous qui fixez les prix. La page le dit avant l'envoi. Un panier qui contient un pack ou un abonnement ne peut pas faire l'objet d'un devis.

La boutique reçoit un e-mail à chaque demande, puis à chaque réponse de l'acheteur.

## Étape 3 : retrouver la demande

1. Dans le menu de gauche, ouvrez **Commandes**, puis cliquez sur **Devis**.
2. Repérez la ligne dont le **Statut** est **Demandé**. La colonne **Total TTC** porte alors la mention **Montant demandé**, c'est-à-dire le total du panier de l'acheteur.
3. Pour une liste plus courte, utilisez **Référence ou client**, **Statut**, **Total TTC** ou **Valable jusqu'au**, puis cliquez sur **Filtrer**. Un filtre **Société** s'ajoute quand des devis viennent d'entreprises clientes.

![La liste des devis](../../../assets/captures/fr/orders/negotiate-quotes/list.png)

4. Cliquez sur la référence du devis pour l'ouvrir.

La fiche donne le client, ses adresses, la date de besoin, son commentaire et les lignes demandées. L'onglet **Historique** liste les révisions.

![La fiche d'une demande de devis](../../../assets/captures/fr/orders/negotiate-quotes/asked.png)

## Étape 4 : chiffrer le devis

Vous répondez en écrivant une nouvelle version du devis, appelée révision. Elle part des lignes de la révision précédente, que vous modifiez.

1. Sur la fiche du devis, cliquez sur **Chiffrer le devis**.
2. Dans la colonne **Prix proposé HT**, saisissez le prix unitaire hors taxes de chaque ligne, par exemple 90 pour un produit à 98 au catalogue.
3. Dans la colonne **Quantité proposée**, saisissez la quantité, par exemple 10.
4. Pour retirer une ligne, cliquez sur le bouton en forme de corbeille.
5. Pour ajouter un produit, saisissez son titre ou sa référence dans **Ajouter un produit** (deux lettres au moins), puis cliquez sur **Ajouter**.

![Les lignes du devis à chiffrer](../../../assets/captures/fr/orders/negotiate-quotes/pricing.png)

Le **Prix du catalogue** reste affiché pour comparer. Les totaux se recalculent pendant la saisie.

6. Dans le bloc suivant, saisissez la **Remise TTC** (par exemple 100). L'envoi est refusé si la remise dépasse le total TTC des lignes.
7. Saisissez le **Port hors taxes** (par exemple 40) et choisissez le **Module de livraison**.
8. Choisissez **Valable jusqu'au**. Laissé vide, ce champ prend la date du jour plus la validité du réglage.
9. Écrivez un **Mot de la boutique** : l'acheteur le lit avec le devis. C'est du texte brut, donc les balises sont retirées.

![La remise, le port, la validité et le mot de la boutique](../../../assets/captures/fr/orders/negotiate-quotes/terms.png)

Le port et le transporteur que vous choisissez seront imposés à l'acheteur au moment de payer.

10. Vérifiez les totaux en bas de page.

![Les totaux du devis](../../../assets/captures/fr/orders/negotiate-quotes/totals.png)

**Remise consentie sur les lignes** compare vos prix au catalogue. Pour garder votre travail sans l'envoyer, cliquez sur **Enregistrer le brouillon** et la révision reste un **Brouillon**.

## Étape 5 : envoyer le devis

1. Cliquez sur **Envoyer à l'acheteur**.
2. Dans la fenêtre **Envoyer le devis à l'acheteur**, cliquez sur **Envoyer à l'acheteur**.

![La confirmation d'envoi](../../../assets/captures/fr/orders/negotiate-quotes/send.png)

Le brouillon est enregistré tel qu'il est à l'écran, puis l'acheteur est prévenu par e-mail. Le devis passe à l'état **Envoyé** et sa révision ne peut plus être modifiée. Vous pourrez en écrire une nouvelle quand l'acheteur aura fait une contre-proposition, ou quand le devis aura expiré.

Vérifiez donc vos prix avant l'envoi, car l'acheteur peut accepter le devis tel quel. Si vous avez fait une erreur, **Dupliquer** crée un autre devis à corriger, mais le premier reste valable jusqu'à sa date.

![Un devis envoyé](../../../assets/captures/fr/orders/negotiate-quotes/sent.png)

## Étape 6 : lire la réponse de l'acheteur

Dans son compte, l'acheteur trouve le devis sous **Mes devis**, avec l'état **Devis reçu**. Il a trois réponses.

![Le devis vu par l'acheteur](../../../assets/captures/fr/orders/negotiate-quotes/buyer-quote.png)

- **Accepter le devis et payer** : il passe au paiement, aux prix du devis. Le devis accepté donne une seule commande.
- **Faire une contre-proposition** : il propose une autre quantité ou un autre prix unitaire sur une ou plusieurs lignes, sans en ajouter ni en retirer. Une ligne laissée vide n'est pas discutée.
- **Refuser le devis** : après **Oui, refuser ce devis**, le devis est clos et ne peut plus être accepté.

Il peut aussi cliquer sur **Télécharger le devis** pour obtenir le document.

![La contre-proposition de l'acheteur](../../../assets/captures/fr/orders/negotiate-quotes/buyer-counter.png)

Vous suivez l'état du devis dans la liste : **Accepté** puis **Commandé** quand la commande est passée, **Refusée**, ou **Contre-proposition**.

## Étape 7 : répondre à une contre-proposition

1. Ouvrez le devis dont l'état est **Contre-proposition**.
2. Cliquez sur **Chiffrer le devis**.
3. Lisez les colonnes **Prix demandé par l'acheteur** et **Quantité demandée par l'acheteur** à côté de vos propres prix.
4. Modifiez vos prix ou gardez-les, puis envoyez comme à l'étape 5.

![Les demandes de l'acheteur à côté de vos prix](../../../assets/captures/fr/orders/negotiate-quotes/countered.png)

Vous n'êtes pas obligé de suivre la demande. Chaque envoi crée une révision de plus. Ouvrez l'onglet **Historique** pour les lire. Chaque ligne dit qui l'a écrite (**Boutique** ou **Acheteur**), sa date, son état et son total.

![L'historique des révisions](../../../assets/captures/fr/orders/negotiate-quotes/history.png)

Sur une révision envoyée, **Ouvrir** la lit telle qu'elle est partie. **Reprendre comme base d'une nouvelle révision** repart de ses lignes, quand le devis est à l'état **Contre-proposition** ou **Expiré**.

## Étape 8 : relancer, prolonger ou écrire un devis soi-même

Un devis envoyé reste valable jusqu'à sa date incluse. Le lendemain, les [tâches planifiées](/settings/scheduled-tasks/) de la boutique le passent à **Expiré** et l'acheteur ne peut plus l'accepter. Il voit alors **Demander une prolongation à la boutique**.

1. Ouvrez le devis.
2. Pour prolonger, choisissez une date postérieure dans **Prolonger la validité jusqu'au**, puis cliquez sur **Prolonger**. Cela marche sur un devis **Envoyé** ou **Expiré**, et un devis expiré repart chez l'acheteur, qui reçoit de nouveau l'e-mail du devis. Prolonger un devis encore valable n'envoie pas d'e-mail.

![La prolongation de la validité](../../../assets/captures/fr/orders/negotiate-quotes/extend.png)

3. Pour rappeler un devis **Envoyé** à l'acheteur, cliquez sur **Relancer l'acheteur**. L'e-mail du devis lui est renvoyé et la date apparaît dans **Dernière relance**. La relance ne part jamais seule.
4. Pour repartir d'un devis existant, cliquez sur **Dupliquer**.

Vous pouvez aussi écrire un devis pour un client sans demande de sa part.

5. Ouvrez la fiche du client dans **Clients**.
6. Cliquez sur **Créer un devis**, puis chiffrez-le comme à l'étape 4.

![Le bouton Créer un devis sur la fiche d'un client](../../../assets/captures/fr/orders/negotiate-quotes/customer-quote.png)

Un client invité, sans compte, n'a pas de devis, et un client anonymisé non plus. Pour un client rattaché à une société, le rôle doit donner la permission de demander des devis. Les rôles **Administrateur de la société** et **Acheteur** l'ont.

## Le résultat

Chaque devis apparaît dans **Commandes**, **Devis** avec son état, son total et sa date de validité. Quand l'acheteur accepte et paie, une seule commande est créée aux prix de la dernière révision envoyée, et la fiche du devis renvoie vers elle. Si cette commande est annulée, le devis redevient **Accepté** et l'acheteur peut la repasser.
