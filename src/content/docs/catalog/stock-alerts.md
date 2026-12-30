---
title: Prévenir d'un retour en stock ou d'une baisse de prix
description: Régler les alertes que le client demande sur la fiche produit, et les alertes de stock bas pour vous.
sidebar:
  order: 350
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:catalog/stock-alerts
  - thelia-modules/StockAlert:README.md
  - thelia-modules/StockAlert:StockAlert.php:72
  - thelia-modules/StockAlert:Hook/StockAlertHook.php
  - thelia-modules/StockAlert:EventListeners/StockAlertManager.php:269
  - thelia-modules/StockAlert:Form/StockAlertConfig.php:32
  - thelia-modules/StockAlert:Form/PriceDropAlertConfig.php
  - thelia-modules/StockAlert:templates/theme_hook/productAlerts.html.twig
  - thelia-templates/flexy:components/Organisms/PseSelector/Base.html.twig:299
---

Sur la fiche d'un produit épuisé, le client peut laisser son adresse pour être prévenu du retour en stock. Il peut aussi demander à l'être quand le prix baisse.

**Avant de commencer :** il faut le module **StockAlert**, présent dans une installation standard, et la gestion du stock activée.

## Ce que voit le client

Sous le choix de la déclinaison, le bloc **Alertes sur cette déclinaison** apparaît. Le client d'une déclinaison épuisée saisit son adresse dans **Adresse email**, puis clique sur **Prévenez-moi**. Quand le stock repasse au-dessus de zéro, la boutique lui envoie un e-mail, une seule fois.

![Alerte sur un produit épuisé](../../../assets/captures/fr/catalog/stock-alerts/storefront.png)

## Étape 1 : régler les alertes de stock

1. Dans le menu, cliquez sur **Clients**, puis sur **Alertes stock et prix**.
2. Pour recevoir vous-même un e-mail quand un stock baisse, gardez cochées **Activer les alertes sur le stock des produits** et **Notifier les clients lorsque le produit est à nouveau disponible**. Elles le sont à l'installation. Malgré son libellé, la seconde case commande votre e-mail, pas celui des clients.
3. Dans **Seuil de stock pour déclencher l'envoie d'email**, saisissez la quantité, par exemple `3`.
4. Dans **Adresse email**, saisissez les destinataires, séparés par des virgules sans espace. Il en faut au moins un, même si l'écran indique que le champ est facultatif.
5. Cliquez sur **Enregistrer**.

![Réglages des alertes de stock](../../../assets/captures/fr/catalog/stock-alerts/settings.png)

Vous recevez l'alerte quand une commande change de statut et qu'un de ses produits est au seuil ou en dessous. Un produit dont le poids est à zéro n'y figure pas, car l'alerte écarte ainsi les produits dématérialisés. Pensez donc à remplir le poids des autres.

Deux cases concernent le client. **Proposer la lettre d'information** ajoute une case d'inscription à son formulaire, et **Envoyer un accusé de réception** lui confirme sa demande. La liste **Abonnements des clients**, sur la même page, montre les demandes en attente.

## Étape 2 : activer l'alerte de baisse de prix

Cette alerte est désactivée au départ.

1. Dans le bloc **Alerte de baisse de prix**, cochez **Activer l'alerte de baisse de prix**.
2. Dans **Seuil de baisse de prix (%)**, indiquez la baisse minimale qui déclenche un e-mail.
3. Réglez au besoin la durée de vie d'une inscription et le nombre maximum d'inscriptions par adresse, puis cliquez sur **Enregistrer**.
4. Demandez à votre hébergeur d'ajouter les lignes `stockalert:price-drop:process` à la crontab, comme indiqué dans [Mettre en place les tâches automatiques](/settings/scheduled-tasks/). Sans elles, aucun e-mail de baisse de prix ne part.

![Réglages de l'alerte de baisse de prix](../../../assets/captures/fr/catalog/stock-alerts/price-drop.png)

Le bouton **Produits suivis** compte les inscriptions par produit, sans montrer les adresses.

## Le résultat

Quand vous passez la quantité d'un produit à zéro, sa fiche propose l'alerte. Quand vous remettez du stock, l'e-mail part aux inscrits.
