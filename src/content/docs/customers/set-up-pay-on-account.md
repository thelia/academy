---
title: Mettre en place le paiement sur compte
description: Autoriser des clients professionnels à commander maintenant et à payer plus tard, dans la limite d'un crédit, puis suivre ce qu'ils doivent, saisir leurs règlements et lister les échéances.
sidebar:
  order: 70
  badge:
    text: Module
    variant: note
thelia: '3.5'
verified: 2026-12-04
sources:
  - capture:customers/set-up-pay-on-account
  - thelia-modules/PayOnAccount:Config/module.xml:5
  - thelia-modules/PayOnAccount:Config/module.xml:28
  - thelia-modules/PayOnAccount:PayOnAccount.php:35
  - thelia-modules/PayOnAccount:Hook/Theme/OrderPlacedThemeHook.php:36
  - thelia-modules/PayOnAccount:I18n/frontOffice/default/fr_FR.php:7
  - thelia/thelia:core/lib/Thelia/Core/Security/Resource/AdminResources.php:129
  - thelia/thelia:core/lib/Thelia/Domain/TradeTerms/TradeTermsResolver.php:106
  - thelia/thelia:core/lib/Thelia/Domain/Credit/Service/OnAccountEligibility.php:55
  - thelia/thelia:core/lib/Thelia/Domain/Credit/Service/OnAccountEligibility.php:64
  - thelia/thelia:core/lib/Thelia/Domain/Credit/Service/OnAccountEligibility.php:69
  - thelia/thelia:core/lib/Thelia/Domain/Credit/Service/OutstandingCalculator.php:51
  - thelia/thelia:core/lib/Thelia/Domain/Credit/Service/SettlementService.php:46
  - thelia/thelia:core/lib/Thelia/Domain/Credit/Service/SettlementService.php:107
  - thelia/thelia:core/lib/Thelia/Domain/Credit/Service/SettlementService.php:131
  - thelia/thelia:core/lib/Thelia/Domain/Credit/Service/SettlementService.php:330
  - thelia/thelia:core/lib/Thelia/Domain/Credit/EventListener/CountOnAccountOrderInOutstandingListener.php:37
  - thelia/thelia:core/lib/Thelia/Domain/Credit/EventListener/SetDueDateOnInvoicingListener.php:42
  - thelia/thelia:core/lib/Thelia/Domain/Credit/DTO/AgeingBracket.php:21
  - thelia-templates/default-twig:configuration/index.html.twig:91
  - thelia-templates/default-twig:credit/trade-terms/list.html.twig:20
  - thelia-templates/default-twig:credit/trade-terms/list.html.twig:98
  - thelia-templates/default-twig:credit/trade-terms/_settings.html.twig:26
  - thelia-templates/default-twig:credit/trade-terms/_settings.html.twig:75
  - thelia-templates/default-twig:credit/trade-terms/_assignments.html.twig:19
  - thelia-templates/default-twig:credit/trade-terms/_assignments.html.twig:114
  - thelia-templates/default-twig:src/Service/Credit/TradeTermsInput.php:54
  - thelia-templates/default-twig:customer/edit.html.twig:42
  - thelia-templates/default-twig:credit/account/view.html.twig:73
  - thelia-templates/default-twig:credit/account/view.html.twig:119
  - thelia-templates/default-twig:credit/account/view.html.twig:128
  - thelia-templates/default-twig:credit/account/view.html.twig:145
  - thelia-templates/default-twig:credit/account/view.html.twig:166
  - thelia-templates/default-twig:credit/_settle_form.html.twig:12
  - thelia-templates/default-twig:credit/_settlement_row.html.twig:11
  - thelia-templates/default-twig:credit/_settlement_row.html.twig:64
  - thelia-templates/default-twig:order/detail.html.twig:437
  - thelia-templates/default-twig:order/_settlements.html.twig:1
  - thelia-templates/default-twig:credit/due-payments/list.html.twig:14
  - thelia-templates/default-twig:credit/due-payments/list.html.twig:20
  - thelia-templates/default-twig:src/Service/Credit/DuePaymentsContext.php:79
  - thelia-templates/default-twig:export/edit.html.twig:36
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:264
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:754
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:1984
  - thelia-templates/flexy:src/Service/OnAccountOffer.php:43
  - thelia-templates/flexy:checkout-confirm.html.twig:24
  - thelia-templates/flexy:components/Organisms/PaymentCard/Base.html.twig:22
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:832
  - thelia-templates/flexy:translations/messages.fr_FR.yaml:833
---

Le paiement sur compte laisse un client professionnel commander maintenant et vous régler plus tard, par exemple 30 jours après la facture. Vous fixez pour chaque client une limite de crédit : au-delà, le paiement sur compte ne lui est plus proposé.

**Avant de commencer :** le module **Paiement sur compte** est installé sur la boutique (il est livré désactivé). Il faut aussi le droit sur les comptes de crédit des clients (`admin.customer.credit`) : sans lui, les écrans de ce tutoriel n'apparaissent pas. Côté boutique, ce tutoriel décrit le thème Flexy.

## Étape 1 : activer le module

1. Dans le menu de gauche, ouvrez **Modules**, puis **Modules**.
2. Repérez **Paiement sur compte** et cliquez sur son interrupteur.

Les gestes sont ceux d'un moyen de paiement ordinaire : voir [Activer un moyen de paiement](/payment-delivery/enable-payment/). Activé seul, le module ne propose rien à personne : il attend que vous donniez à un client le droit de payer sur compte (étapes 2 à 4).

## Étape 2 : créer des conditions commerciales

Un jeu de conditions commerciales décrit ce qu'un client ou un groupe de clients obtient de vous : délai de règlement, limite de crédit, franco de port, moyens de paiement permis. Par exemple, « Paiement à 30 jours » pour vos clients réguliers.

1. Dans le menu de gauche, cliquez sur **Configuration**.
2. Dans la section **Clients**, cliquez sur **Conditions commerciales**.
3. Cliquez sur **Ajouter des conditions**.
4. Dans la fenêtre **Créer des conditions commerciales**, saisissez le **Code** (par exemple net-30), puis le **Titre** (par exemple Paiement à 30 jours).
5. Cliquez sur **Créer**.

![Liste des conditions commerciales, bouton Ajouter des conditions encadré](../../../assets/captures/fr/customers/set-up-pay-on-account/terms-list.png)

![Fenêtre Créer des conditions commerciales](../../../assets/captures/fr/customers/set-up-pay-on-account/terms-create.png)

Le code accepte des lettres, des chiffres, des points, des tirets et des tirets bas. La fiche s'ouvre : le délai et la limite se règlent dessus. Sans aucun jeu de conditions, les moyens de paiement et de livraison proposés à chaque client sont inchangés.

## Étape 3 : régler le délai et la limite de crédit

Sur la fiche, onglet **Paramètres** :

1. Dans **Délai de règlement (jours)**, saisissez le délai, par exemple 30.
2. Dans **Le délai part de**, choisissez **La date de facture** ou **La fin du mois**. Avec la fin du mois, l'échéance est la fin du mois dans lequel tombe la date de facture augmentée du délai.
3. Dans **Limite d'encours**, saisissez le crédit maximal en devise de la boutique, par exemple 5000. Un champ vide veut dire pas de droit au paiement sur compte.
4. Cliquez sur **Enregistrer**.

![Paramètres des conditions, limite d'encours encadrée](../../../assets/captures/fr/customers/set-up-pay-on-account/terms-settings.png)

Le champ **Limite d'encours** est la seule règle qui ouvre le paiement sur compte. L'encours est ce que le client vous doit : les commandes passées sur compte, moins ce qu'il a déjà réglé.

Les autres champs sont facultatifs :

- **Priorité** : quand plusieurs jeux s'appliquent au même client, le plus petit nombre gagne (100 par défaut). À égalité, le jeu affecté au client l'emporte, puis celui de sa société, puis celui de son groupe.
- **Franco de port à partir de** : un franco propre à ces conditions. Vide, c'est le franco de la boutique.
- **Escompte pour règlement anticipé (%)** : affiché au client, jamais appliqué par la boutique.
- **Actif** : un jeu désactivé ne s'applique à personne et garde ses affectations.

Au bas de la fiche, **Modules de paiement** et **Modules de livraison** donnent une règle par module : **Aucune règle**, **Autoriser** ou **Interdire**. **Interdire** ferme toujours le module aux clients de ces conditions. Dès qu'un jeu en **Autorise** un d'un type, seuls les modules de ce type qu'il autorise restent ouverts : autoriser **Paiement sur compte** retire donc les autres moyens de paiement à ces clients.

## Étape 4 : affecter les conditions à des clients

1. Ouvrez l'onglet **Affectations** de la fiche.
2. Pour un groupe de clients : dans **Groupes auxquels les conditions sont affectées**, sélectionnez-le, puis cliquez sur **Enregistrer les groupes**. Ctrl ou Cmd et clic pour en choisir plusieurs.
3. Pour un client : dans **Affecter à un client**, saisissez au moins 3 caractères de son nom, de son e-mail ou de sa référence, cliquez sur **Recherche**, puis sur **Affecter** en face du bon client.
4. Pour une société : même geste dans **Affecter à une société**, avec son nom ou son SIRET.

![Onglet Affectations, recherche d'un client encadrée](../../../assets/captures/fr/customers/set-up-pay-on-account/assignments.png)

Le tableau **Affecté à** liste les affectations. Le bouton **Retirer** en retire une. Un client sans affectation, ou dont les conditions n'ont pas de limite, ne voit pas le paiement sur compte.

## Ce que voit le client

Au moment de payer, un client qui a le droit voit la carte **Paiement sur compte** avec le délai de ses conditions, par exemple « Paiement à 30 jours à compter de la date de facture ». La boutique ne lui montre jamais ni sa limite, ni son encours, ni un montant.

Le paiement sur compte lui est retiré dans deux cas : son compte est bloqué (étape 6), ou la commande dépasse ce qu'il lui reste de crédit. La page de paiement dit alors : « Le paiement sur compte n'est pas disponible pour cette commande : choisissez un autre moyen de paiement. » La commande n'encaisse rien : elle reste non payée et compte dans l'encours du client.

Sur la page de confirmation, il lit « Paiement dû le » suivi de la date d'échéance, ou « Paiement dû 30 jours après la date de facture » tant que la facture n'est pas établie. Un client sans conditions ni limite ne voit rien de tout cela.

## Étape 5 : suivre le compte d'un client

1. Ouvrez la fiche du client (menu **Clients**, puis **Clients**).
2. Cliquez sur le bouton **Compte**.

![Bouton Compte de la fiche client, encadré](../../../assets/captures/fr/customers/set-up-pay-on-account/customer-account-link.png)

L'écran **Compte** donne l'essentiel en haut :

- **Limite d'encours** : le crédit accordé ;
- **Encours** : ce que le client doit ;
- **Disponible** : ce qui lui reste, qui devient rouge quand l'encours dépasse la limite ;
- **Recalculer** : refait le calcul depuis les commandes et les règlements.

![Compte d'un client : limite, encours, disponible, conditions, ancienneté, commandes et règlements](../../../assets/captures/fr/customers/set-up-pay-on-account/account.png)

Dessous, **Conditions commerciales applicables** dit quel jeu s'applique et d'où il vient (**En provenance de** : le client, sa société ou son groupe). **Ancienneté des sommes dues** range ce qui est dû par retard : **Non échu**, **1 à 30 jours de retard**, **31 à 60 jours de retard**, **61 à 90 jours de retard**, **Plus de 90 jours de retard**.

**Commandes composant l'encours** liste les commandes à régler, avec leur **Échéance**, leur **Solde** et les **Jours de retard**. L'échéance se remplit quand la commande est facturée : jusqu'alors, la commande compte comme non échue. Par défaut, les commandes pas encore expédiées comptent déjà dans l'encours.

## Étape 6 : bloquer un client ou accepter un dépassement

La carte **Décisions de la boutique** donne deux leviers.

![Carte Décisions de la boutique](../../../assets/captures/fr/customers/set-up-pay-on-account/decisions.png)

1. Pour retirer le paiement sur compte à un client en retard, cliquez sur le bouton rouge. Il s'appelle **Bloc** à l'écran en français (c'est un défaut de traduction du logiciel, il bloque bien le compte). Le client porte alors le badge **Bloqué**, et le bouton devient **Débloquer**.
2. Pour accepter une commande qui dépasse la limite une fois, saisissez une date dans **Autoriser un dépassement ponctuel jusqu'au**, puis cliquez sur **Autoriser**. Le badge **Dépassement ponctuel** apparaît. **Révoquer le dépassement** l'annule.

Un client bloqué ne peut pas payer sur compte, même avec un dépassement autorisé et même s'il lui reste du crédit. La date du dépassement ne peut pas être dans le passé.

## Étape 7 : saisir un règlement

Quand le client vous paie (virement, chèque), notez-le sur la commande.

1. Ouvrez la commande, puis l'onglet **Facturation et livraison**.
2. Dans la carte **Règlements**, cliquez sur **Saisir un règlement**.
3. Vérifiez le **Montant** : il propose le solde entier. Saisissez moins pour un règlement partiel.
4. Choisissez la date dans **Payé le**, puis renseignez la **Méthode** (par exemple Virement). La **Référence** et la **Note** sont facultatives.
5. Cliquez sur **Enregistrer le règlement**.

![Carte Règlements d'une commande, formulaire de saisie ouvert](../../../assets/captures/fr/customers/set-up-pay-on-account/settle.png)

Le même formulaire existe sur chaque ligne de **Commandes composant l'encours** de l'écran **Compte**.

- Un montant supérieur au solde est refusé.
- Le règlement qui ramène le solde à zéro passe la commande de non payée à payée.
- Un règlement ne se supprime jamais : **Modifier** demande un **Motif de la modification**, **Annuler** un **Motif de l'annulation**. Le règlement annulé reste dans la liste, barré, avec le badge **Annulée**, qui l'a annulé et pourquoi.
- Annuler un règlement ne remet pas une commande payée en non payée : à vous de décider.

## Étape 8 : lister les échéances

1. Dans le menu de gauche, ouvrez **Clients**, puis **Échéances de paiement**.
2. Pour ne voir que les retards d'une tranche, choisissez-la dans **Retard**, puis cliquez sur **Filtrer**.
3. Pour un seul client ou une seule société, cherchez-le dans **Trouver un client** ou **Trouver une société**.

![Échéancier : commandes restant à régler, de l'échéance la plus ancienne à la plus récente](../../../assets/captures/fr/customers/set-up-pay-on-account/due-payments.png)

L'écran liste les commandes payées sur compte et pas encore soldées, de l'échéance la plus ancienne à la plus récente. Une commande sans échéance n'est pas encore facturée et compte comme non échue. Au-dessus du tableau, le total à régler s'affiche, par exemple **3 commande(s) à régler, 2 680,80 €**.

Pour garder la liste, cliquez sur **Exporter** : l'écran d'export s'ouvre avec les mêmes filtres.

![Écran d'export de l'échéancier](../../../assets/captures/fr/customers/set-up-pay-on-account/export.png)

Choisissez le **Format de fichier**, puis cliquez sur **Exporter**. Les gestes de l'écran d'export sont décrits dans [Exporter les ventes pour la comptabilité](/orders/export-accounting/). Cet export demande le droit d'export en plus du droit sur les comptes de crédit.

## Le résultat

Un client à qui vous avez affecté des conditions avec une limite voit **Paiement sur compte** au moment de payer, tant que son compte n'est pas bloqué et que sa commande tient dans son crédit. Son écran **Compte** montre ce qu'il vous doit, et l'**Échéancier** classe les commandes à encaisser par date. Chaque règlement saisi fait baisser l'encours.
