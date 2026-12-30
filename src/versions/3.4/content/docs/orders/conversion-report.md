---
title: Lire le rapport de conversion
description: Ouvrir le rapport de conversion, choisir une période, lire le taux et le tunnel de commande, et exporter le détail par jour.
sidebar:
  order: 105
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:orders/conversion-report
  - thelia-templates/default-twig:_side_nav.html.twig:131
  - thelia-templates/default-twig:_side_nav.html.twig:145
  - thelia-templates/default-twig:reports/conversion.html.twig:30
  - thelia-templates/default-twig:reports/conversion.html.twig:38
  - thelia-templates/default-twig:reports/conversion.html.twig:44
  - thelia-templates/default-twig:reports/conversion.html.twig:49
  - thelia-templates/default-twig:reports/conversion.html.twig:54
  - thelia-templates/default-twig:reports/conversion.html.twig:74
  - thelia-templates/default-twig:reports/conversion.html.twig:89
  - thelia-templates/default-twig:reports/conversion.html.twig:97
  - thelia-templates/default-twig:reports/conversion.html.twig:105
  - thelia-templates/default-twig:reports/conversion.html.twig:120
  - thelia-templates/default-twig:reports/conversion.html.twig:132
  - thelia-templates/default-twig:reports/conversion.html.twig:136
  - thelia-templates/default-twig:reports/conversion.html.twig:154
  - thelia-templates/default-twig:src/Controller/ReportsController.php:42
  - thelia-templates/default-twig:src/Controller/ReportsController.php:49
  - thelia-templates/default-twig:src/Service/Report/ConversionReportProvider.php:45
  - thelia-templates/default-twig:src/Service/Report/ConversionReportProvider.php:59
  - thelia-templates/default-twig:src/Service/Report/ConversionReportProvider.php:80
  - thelia-templates/default-twig:src/Service/Report/ConversionReportProvider.php:91
  - thelia-templates/default-twig:src/Service/Report/ConversionReportProvider.php:101
  - thelia-templates/default-twig:src/Service/Report/ConversionReportProvider.php:132
  - thelia-templates/default-twig:src/Service/Dashboard/PeriodOptions.php:41
  - thelia-templates/default-twig:src/DTO/Dashboard/DateRange.php:62
  - thelia-templates/default-twig:src/DTO/Report/FunnelCoverage.php:37
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:189
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:197
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:217
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:281
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:336
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:396
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:569
  - thelia/thelia:core/lib/Thelia/Domain/Report/ConversionFunnel/ConversionFunnelCalculator.php:30
  - thelia/thelia:core/lib/Thelia/Domain/Report/ConversionFunnel/ConversionFunnelCalculator.php:96
  - thelia/thelia:core/lib/Thelia/Domain/Report/ConversionFunnel/ConversionFunnelCalculator.php:101
  - thelia/thelia:core/lib/Thelia/Domain/Report/ConversionFunnel/ConversionFunnelCalculator.php:107
  - thelia/thelia:core/lib/Thelia/Domain/Report/ConversionFunnel/ConversionFunnelCalculator.php:126
  - thelia/thelia:core/lib/Thelia/Domain/Report/ConversionFunnel/FunnelStep.php:40
  - thelia/thelia:core/lib/Thelia/Domain/Report/ConversionFunnel/FunnelStep.php:49
  - thelia/thelia:core/lib/Thelia/Domain/Cart/Service/CartPurgeHorizon.php:28
  - thelia/thelia:core/lib/Thelia/Domain/Cart/Service/CartPurgeHorizon.php:29
  - thelia/thelia:core/lib/Thelia/Domain/Cart/Service/CartPurgeHorizon.php:68
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ConversionFunnelExport.php:31
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ConversionFunnelExport.php:36
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ConversionFunnelExport.php:40
  - thelia/thelia:core/lib/Thelia/Domain/DataTransfer/Export/Type/ConversionFunnelExport.php:124
  - thelia/thelia:core/lib/Thelia/Config/Resources/export.xml:215
  - thelia/thelia:setup/insert.sql:15881
  - thelia/thelia:setup/insert.sql:15882
  - thelia/thelia:setup/insert.sql:15883
  - thelia/thelia:core/lib/Thelia/Domain/Cart/Service/CartPurger.php:139
  - thelia/thelia:core/lib/Thelia/Command/MaintenancePurgeCommand.php:39
  - thelia-templates/default-twig:src/DTO/Dashboard/DateRange.php:64
---

Le rapport de conversion compte les paniers qui aboutissent à une commande payée et montre à quelle étape vos clients s'arrêtent. Par exemple, sur 10 paniers qui contiennent un article, il dit combien sont finalement payés.

Le **taux de conversion** est ce pourcentage. Si 8 paniers sur 10 deviennent des commandes payées, il est de 80 %.

**Avant de commencer :** votre profil doit avoir le droit de voir les commandes, sinon le menu **Rapports** n'affiche pas **Conversion**. Le bouton d'export demande en plus le droit d'export.

## Étape 1 : ouvrir le rapport

1. Dans le menu de gauche, cliquez sur **Rapports**.
2. Cliquez sur **Conversion**.

![Menu Rapports déplié, entrée Conversion encadrée](../../../assets/captures/fr/orders/conversion-report/menu.png)

Le rapport s'ouvre sur les 30 derniers jours.

## Étape 2 : choisir la période

![Boutons de période](../../../assets/captures/fr/orders/conversion-report/period.png)

Cliquez sur **Aujourd'hui**, **7 jours**, **30 jours**, **90 jours**, **Ce mois-ci** ou **Cette année**. Le bouton choisi est en couleur. Ce rapport n'a pas de champ pour saisir des dates précises.

À droite des boutons, les deux dates affichées sont celles que le rapport a vraiment utilisées. Elles peuvent être plus proches d'aujourd'hui que la période choisie, comme l'explique l'encadré bleu de l'étape suivante.

## Étape 3 : lire le taux et l'encadré sur les paniers supprimés

![Rapport de conversion sur 90 jours](../../../assets/captures/fr/orders/conversion-report/report.png)

Un encadré bleu peut s'afficher au-dessus du taux : **La commande de maintenance purge les paniers sans commande après 30 jours**. Il apparaît quand la période choisie remonte plus loin que ce délai.

Il signifie ceci :

- Ici, « commande de maintenance » ne désigne pas une commande de client, mais une tâche d'entretien lancée sur le serveur de la boutique.
- Cette tâche supprime les paniers qui n'ont pas donné de commande, une fois le délai passé. Par défaut, ce délai est de 30 jours pour les paniers des visiteurs non connectés et de 60 jours pour les autres. Le rapport retient le plus court des deux.
- Les commandes, elles, restent. Comparer des commandes à des paniers qui n'existent plus fausserait le résultat.
- Le rapport commence donc à la date limite. L'encadré donne les dates utilisées, par exemple **du 17 nov. 2026 au 17 déc. 2026**.

Avec les délais par défaut, l'encadré n'apparaît pas sur **Aujourd'hui**, **7 jours** et **30 jours**.

Sous l'encadré, le **Taux de conversion** est écrit en gros, avec son calcul : **Commandes payées ÷ paniers avec au moins une ligne**. Dans la capture, 10 commandes payées pour 14 paniers avec un article donnent 71,4 %.

Une commande compte comme payée quand son statut est **Payée**, **Traitement**, **Envoyée**, **Partiellement expédiée** ou un statut que vous avez rattaché à l'un d'eux. Un tiret à la place du taux signifie qu'il n'y a aucun panier avec un article sur la période : le calcul est impossible.

## Étape 4 : lire le tunnel de commande

Le tunnel de commande est le chemin d'un client, du panier à la commande payée. Chaque ligne du tableau est une étape. Les clients qui s'arrêtent en route ne passent pas à l'étape suivante.

![Tableau du tunnel de commande](../../../assets/captures/fr/orders/conversion-report/funnel.png)

Les trois colonnes :

- **Nombre** : combien de paniers ou de commandes sont arrivés à cette étape.
- **vs étape préc.** : le pourcentage par rapport à la ligne du dessus. Exemple : 14 paniers avec un article sur 85 paniers créés donnent 16,5 %.
- **vs paniers avec une ligne** : le pourcentage par rapport à la ligne **Paniers avec au moins une ligne**, avec une barre pour le voir d'un coup d'œil.

Un tiret s'affiche à la place du pourcentage quand le calcul est impossible, par exemple quand la ligne du dessus est à 0.

Le tableau a deux blocs. Le bloc **Paniers** suit les paniers :

- **Paniers créés** : tous les paniers de la période, même vides.
- **Paniers avec au moins une ligne** : les paniers qui contiennent au moins un article. Un article offert par une promotion ne suffit pas.
- **Mode de livraison choisi** : parmi eux, ceux où l'acheteur a choisi un mode de livraison.
- **Mode de paiement choisi** : parmi eux, ceux où l'acheteur a choisi un mode de livraison et un mode de paiement.

Le bloc **Commandes** suit les commandes :

- **Commandes passées** : les commandes créées sur la période, d'où qu'elles viennent. Cette ligne n'a pas de pourcentage **vs étape préc.**
- **Commandes payées** : parmi elles, celles qui ont un des statuts payés vus à l'étape 3.

Deux lignes demandent de la prudence :

- Sous **Mode de livraison choisi** et **Mode de paiement choisi**, la mention **Valeur minimale : effacé si l'acheteur revient au panier** prévient que ces deux choix sont effacés quand l'acheteur retourne sur la page du panier. Le vrai nombre peut donc être plus élevé.
- **Commandes passées** peut dépasser **Paniers avec au moins une ligne** : par exemple 12 commandes pour 10 paniers, soit 120,0 %. Une commande passée sur la période peut venir d'un panier créé avant. Une phrase sous le tableau le rappelle quand les commandes dépassent les paniers qui portent un mode de paiement.

Ce tunnel ne compte pas les visites. Pour savoir combien de personnes ont vu une page, la phrase grise sous les boutons de période conseille un outil de mesure d'audience, par exemple avec le module GoogleTagManager.

## Un second onglet : les recherches sans résultat

Sous la phrase grise, la page a deux onglets : **Tunnel de commande**, ouvert au départ, et **Recherches sans résultat**. Ce second onglet lit le journal du module TntSearch.

Il liste les mots que vos visiteurs ont cherchés sans rien trouver, avec leur langue et le nombre de recherches, et propose **Gérer les synonymes de recherche** quand le module le permet. Si le module n'est pas installé ou pas activé, l'onglet vous le dit.

## Étape 5 : exporter le détail par jour

Le détail par jour met les mêmes chiffres dans un fichier, un jour par ligne.

1. En haut à droite, cliquez sur **Exporter le détail par jour**.
2. Le formulaire de l'export s'ouvre. Il ne reprend pas la période du rapport, donc choisissez **Date de début** et **Date de fin**, puis cliquez sur **Exporter**. Les gestes sont ceux de [Exporter ses commandes](/orders/export-orders/).

Le fichier CSV se nomme `conversion_funnel.csv`. Il a une ligne par jour, y compris les jours sans panier, avec ces colonnes : `date`, `carts_created`, `carts_with_items`, `carts_with_delivery_module`, `carts_with_payment_module`, `orders_created`, `orders_paid`. Les six dernières colonnes reprennent les six lignes du tableau, dans l'ordre. Il n'y a pas de taux par jour, car les commandes d'un jour peuvent venir de paniers créés d'autres jours et ce taux serait trompeur.

Une date de début plus ancienne que la date limite de conservation des paniers, expliquée à l'étape 3, est ramenée à cette date limite.

## Pour aller plus loin

Pour les ventes par catégorie, par produit et par client, voir [Lire ses ventes par catégorie, produit et client](/orders/read-sales-reports/).

## Le résultat

Vous savez quelle part de vos paniers finit en commande payée, et à quelle étape vos clients s'arrêtent. Les commandes plus anciennes que la date limite des paniers restent visibles sur le [tableau de bord](/getting-started/back-office-tour/).
