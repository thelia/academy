---
title: Commander à un fournisseur et réceptionner la marchandise
description: Préparer un bon de commande, l'envoyer au fournisseur par e-mail, noter sa confirmation, puis réceptionner la marchandise pour remettre le stock à jour.
sidebar:
  order: 200
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:purchasing/order-from-supplier
  - thelia-templates/default-twig:purchasing/supplier-order/list.html.twig:50
  - thelia-templates/default-twig:purchasing/supplier-order/list.html.twig:101
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:53
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:58
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:64
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:70
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:98
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:104
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:122
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:188
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:216
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:220
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:236
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:244
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:267
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:284
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:319
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:336
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:347
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:385
  - thelia-templates/default-twig:catalog/product/_suppliers_tab.html.twig:140
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/Enum/SupplierOrderState.php:23
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SupplierOrderService.php:79
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SupplierOrderService.php:343
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SupplierOrderSender.php:29
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SupplierOrderSender.php:67
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SupplierOrderReceiver.php:42
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SupplierOrderReceiver.php:68
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SupplierOrderReceiver.php:144
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/ExpectedQuantityReader.php:26
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/RestockDateUpdater.php:20
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SupplierOrderReceiver.php:380
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SupplierOrderReceiver.php:418
  - thelia/thelia:core/lib/Thelia/Domain/Purchasing/SupplierOrder/SupplierOrderReceiver.php:502
  - thelia-templates/default-twig:purchasing/supplier-order/view.html.twig:337
---

Une commande fournisseur est le bon de commande que vous envoyez à un fournisseur pour réapprovisionner votre stock. La boutique le prépare, l'envoie par e-mail, puis remet votre stock à jour quand la marchandise arrive.

Par exemple, vous commandez 4 canapés Nigel bleus à Maison Dupont, et ils arrivent en deux fois.

**Avant de commencer :** le fournisseur existe, avec son e-mail de commande, et il est rattaché aux combinaisons à commander. Voir [Créer ses fournisseurs et les rattacher à ses produits](/purchasing/create-suppliers/).

## Étape 1 : créer la commande

1. Dans le menu de gauche, cliquez sur **Achats**, puis sur **Commandes fournisseur**.
2. Cliquez sur **Nouvelle commande**.
3. Dans **Fournisseur**, choisissez le fournisseur.
4. Cliquez sur **Créer**.

![Fenêtre Nouvelle commande fournisseur, avec le fournisseur choisi](../../../assets/captures/fr/purchasing/order-from-supplier/create.png)

La commande est rédigée dans la devise du fournisseur. Elle porte une référence et l'état **Brouillon** : rien n'est encore envoyé. L'écran **À commander** crée aussi ces brouillons pour vous (voir [Savoir quoi commander](/purchasing/know-what-to-order/)). La boutique peut aussi en créer à chaque vente, comme l'explique la même page.

## Étape 2 : ajouter les articles

1. Dans **Ajouter un article**, saisissez une référence, un nom ou un code EAN (le code-barres du produit). Choisissez la combinaison dans la liste qui s'ouvre.
2. Saisissez au besoin la **Quantité (facultatif)** avant de choisir l'article.
3. Pour changer une quantité ensuite, modifiez-la sur la ligne.

![Commande en brouillon, avec le champ d'ajout d'article encadré](../../../assets/captures/fr/purchasing/order-from-supplier/draft.png)

La référence fournisseur et le prix viennent du rattachement de la combinaison. La quantité est portée au minimum du fournisseur, puis arrondie à son conditionnement. Si vous demandez 3 pièces à un fournisseur qui vend par 2, la ligne porte 4.

Sous les lignes, le total hors taxes se met à jour. Quand le fournisseur a un minimum de commande, un message vous prévient que vous êtes dessous, mais la commande peut tout de même partir. Avec un franco, l'écran indique ce qu'il reste pour l'atteindre.

## Étape 3 : envoyer le bon de commande

1. En haut de la commande, cliquez sur **Bon de commande (PDF)** pour vérifier le document.
2. Cliquez sur **Envoyer**.
3. Dans la fenêtre, écrivez au besoin un **Message** pour le fournisseur.
4. Laissez cochée **Envoyer une copie à la boutique** si vous voulez recevoir le même e-mail.
5. Cliquez sur **Envoyer**.

![Fenêtre Envoyer le bon de commande](../../../assets/captures/fr/purchasing/order-from-supplier/send.png)

Le bon de commande part en PDF à l'adresse **E-mail de commande** du fournisseur. La commande passe à **Envoyée**, avec sa date d'envoi, et la date d'arrivée attendue de chaque ligne se calcule. La boutique prend le délai propre de la ligne, sinon celui du fournisseur, sinon le délai par défaut de la boutique. Les jours de fermeture du fournisseur ne comptent pas.

Si vous avez saisi et enregistré une date dans **Attendue le** avant l'envoi, toutes les lignes prennent cette date à la place.

Sans e-mail de commande, l'envoi est refusé et il faut l'ajouter sur la fiche du fournisseur. Si vous avez passé la commande autrement (téléphone, portail du fournisseur), cliquez sur **Marquer comme envoyée**. La commande change alors d'état sans envoyer d'e-mail.

## Étape 4 : noter la confirmation du fournisseur

Quand le fournisseur confirme, notez ses quantités et ses dates, car la boutique s'en sert pour savoir ce qui arrive et quand.

1. Dans le bloc **Confirmation du fournisseur**, cliquez sur **Afficher**.
2. Saisissez la **Date de l'accusé** et la **Référence de l'accusé**.
3. Sur chaque ligne, saisissez la **Quantité confirmée** et la **Date confirmée**.
4. Cliquez sur **Enregistrer la confirmation**.

![Bloc Confirmation du fournisseur déplié, avec la date confirmée d'une ligne](../../../assets/captures/fr/purchasing/order-from-supplier/confirmation.png)

Une ligne attend la quantité confirmée, ou commandée quand rien n'est confirmé, moins ce qui est déjà reçu. Sa date d'arrivée est la date confirmée. Quand cette date diffère de la date prévue, la ligne porte le repère **Confirmé**.

## Étape 5 : réceptionner la marchandise

1. Ouvrez la commande dans **Commandes fournisseur**.
2. Dans le bloc **Réception**, saisissez sur chaque ligne ce qui est arrivé dans **Reçu maintenant**. Vous pouvez aussi scanner un code EAN, et chaque scan ajoute une pièce à la ligne.
3. Cliquez sur **Réceptionner**.

Si tout est arrivé, cliquez sur **Tout reçu**.

![Bloc Réception : commandé, déjà reçu, reste attendu et reçu maintenant](../../../assets/captures/fr/purchasing/order-from-supplier/reception.png)

Avant de valider, regardez la case **Recalculer le coût moyen**. Elle est cochée au départ. Le coût de chaque article devient la moyenne de votre stock et de ce qui arrive, selon les quantités.

Par exemple, vous avez 100 pièces à 3,00 € et vous en recevez 10 à 4,50 €. Le coût devient environ 3,14 €, et non 4,50 €.

- Décochez la case pour garder le coût tel quel.
- Une ligne sans prix ne change pas le coût.
- Sans coût connu, ou avec un stock vide ou négatif, le prix reçu devient le coût.
- Un prix dans une autre devise est d'abord converti dans celle de la boutique.
- Le calcul ne compte pas le stock propre à un point de vente.

La case n'apparaît qu'avec le droit de modifier les prix d'achat.

Le stock des combinaisons augmente de ce que vous avez saisi. Vous pouvez saisir plus que prévu, car le surplus est accepté. Chaque réception est datée et signée dans le bloc **Réceptions**.

![Bloc Réceptions : date, personne, lignes et état](../../../assets/captures/fr/purchasing/order-from-supplier/received.png)

Pour défaire une erreur de saisie, cliquez sur **Annuler la dernière réception**. Elle retire le stock ajouté, même s'il a été vendu depuis, et remet la commande dans son état d'avant. Le coût d'avant la réception revient aussi, sauf s'il a changé entre-temps.

## Étape 6 : suivre l'état de la commande

La commande suit ces états, que la liste des commandes permet de filtrer :

- **Brouillon** : en préparation, rien n'est envoyé.
- **Envoyée** : envoyée au fournisseur, rien n'est reçu.
- **Partiellement reçue** : une partie est arrivée, le reste est attendu.
- **Entièrement reçue** : tout ce qui était commandé, ou confirmé, est arrivé.
- **Soldée** : une commande partiellement reçue dont vous avez abandonné le reste.
- **Annulée** : abandonnée avant toute réception.

![Liste des commandes fournisseur, avec leur état, leur total et leur date attendue](../../../assets/captures/fr/purchasing/order-from-supplier/list.png)

Pour abandonner ce qui n'arrivera pas, cliquez sur **Solder la commande** sur une commande partiellement reçue. Pour abandonner une commande où rien n'est arrivé, cliquez sur **Annuler la commande**.

Une commande dont la date attendue est dépassée porte le repère **En retard**. La case **En retard seulement** de la liste ne montre que celles-là.

## Dire à vos clients quand le stock revient

Si des clients ont commandé en précommande (voir [Vendre en précommande et suivre son stock](/catalog/sell-on-preorder/)), la date de réassort qu'ils voient peut suivre vos commandes fournisseur. Dans l'en-tête de la commande, la case **Mettre à jour la date de réassort des articles en précommande** est cochée par défaut.

Pour chaque combinaison de la commande, la date de réassort devient alors la date d'arrivée attendue la plus proche parmi vos commandes envoyées.

Sur la fiche d'un produit, l'onglet **Fournisseurs** affiche **Commandé** à côté d'une combinaison, suivi de la quantité en route. Ce qui n'est encore qu'en brouillon porte la mention **en brouillon**.

## Le résultat

Votre commande est dans **Commandes fournisseur** avec son état, et le stock de vos produits reflète ce que vous avez réceptionné.
