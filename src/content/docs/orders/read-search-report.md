---
title: Lire les recherches faites sur sa boutique
description: Voir ce que vos visiteurs tapent dans la recherche de la boutique, repérer les recherches qui ne trouvent rien, créer un synonyme ou une redirection, exporter le rapport et régler le journal.
sidebar:
  order: 120
thelia: '3.5'
verified: 2026-12-30
sources:
  - capture:orders/read-search-report
  - thelia-templates/default-twig:configuration/index.html.twig:134
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:362
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:363
  - thelia-templates/default-twig:src/Service/Navigation/NavigationBuilder.php:372
  - thelia-templates/default-twig:src/Controller/Reporting/SearchLogController.php:40
  - thelia-templates/default-twig:src/Controller/Reporting/SearchLogController.php:57
  - thelia-templates/default-twig:src/Controller/Reporting/SearchLogController.php:74
  - thelia-templates/default-twig:src/Service/SearchLog/SearchLogContext.php:24
  - thelia-templates/default-twig:src/Service/SearchLog/SearchLogScreens.php:148
  - thelia-templates/default-twig:src/Service/SearchLog/SearchLogScreens.php:176
  - thelia-templates/default-twig:src/Service/SearchLog/SearchLogScreens.php:208
  - thelia-templates/default-twig:src/Service/SearchLog/SearchLogScreens.php:296
  - thelia-templates/default-twig:src/Service/SearchLog/SearchLogScreens.php:307
  - thelia-templates/default-twig:src/Service/Dashboard/DashboardStatsProvider.php:223
  - thelia-templates/default-twig:src/DTO/Dashboard/DateRange.php:27
  - thelia-templates/default-twig:src/DTO/Dashboard/DateRange.php:79
  - thelia-templates/default-twig:src/DTO/Dashboard/DateRange.php:105
  - thelia-templates/default-twig:components/Dashboard/Dashboard.html.twig:173
  - thelia-templates/default-twig:components/Dashboard/Dashboard.html.twig:195
  - thelia-templates/default-twig:reports/search/_layout.html.twig:33
  - thelia-templates/default-twig:reports/search/_layout.html.twig:44
  - thelia-templates/default-twig:reports/search/_layout.html.twig:74
  - thelia-templates/default-twig:reports/search/_layout.html.twig:90
  - thelia-templates/default-twig:reports/search/_layout.html.twig:102
  - thelia-templates/default-twig:reports/search/terms.html.twig:9
  - thelia-templates/default-twig:reports/search/terms.html.twig:23
  - thelia-templates/default-twig:reports/search/without_results.html.twig:9
  - thelia-templates/default-twig:reports/search/without_results.html.twig:19
  - thelia-templates/default-twig:src/Controller/Configuration/SearchSynonymController.php:262
  - thelia-templates/default-twig:configuration/variable/list.html.twig:29
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:4438
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:4443
  - thelia/thelia:core/lib/Thelia/Domain/Search/Log/SearchLogListener.php:75
  - thelia/thelia:core/lib/Thelia/Domain/Search/Log/SearchLogSettings.php:21
  - thelia/thelia:core/lib/Thelia/Domain/Search/Log/SearchLogMaintenancePurgeListener.php:29
  - thelia/thelia:core/lib/Thelia/Domain/Search/Log/Statistics/SearchLogStatistics.php:75
  - thelia/thelia:core/lib/Thelia/Domain/Search/Log/Statistics/SearchLogStatistics.php:159
  - thelia/thelia:setup/update/sql/3.5.0.sql:783
  - thelia-templates/default-twig:src/Form/Configuration/SearchSynonymType.php:61
  - thelia-templates/default-twig:src/Service/SearchLog/SearchLogScreens.php:51
  - thelia/thelia:core/lib/Thelia/Domain/Search/Log/SearchLogSettings.php:26
  - thelia/thelia:core/lib/Thelia/Domain/Search/Log/PersonalDataInSearchTerm.php:19
  - thelia/thelia:core/lib/Thelia/Domain/Search/Dictionary/SearchTermNormalizer.php:28
  - thelia/thelia:core/lib/Thelia/Config/Resources/packages/framework.php:256
  - thelia/thelia:setup/update/sql/3.5.0.sql:789
  - thelia-templates/flexy:components/Layouts/Subheader/Search.php:41
  - thelia-templates/flexy:src/Service/ProductSearch.php:133
  - thelia-templates/default-twig:configuration/search_synonym/list.html.twig
  - thelia-templates/default-twig:configuration/search_redirect/list.html.twig
---

Le journal de recherche garde en mémoire ce que vos visiteurs tapent dans la recherche de la boutique. Il vous dit ce qu'ils cherchent, et surtout ce qu'ils cherchent sans le trouver, comme un « tapis » que vous ne vendez pas, ou un « canapé » que vous vendez sous le nom de « sofa ».

**Avant de commencer :** il faut le droit de lecture sur le journal de recherche (`admin.search.log`). Sans lui, les entrées du menu et la carte du tableau de bord n'apparaissent pas. Le journal ne contient que les recherches faites depuis sa mise en service, rien sur les recherches passées. Il compte les recherches que le visiteur lance lui-même avec la recherche du thème Flexy. Les suggestions qui s'affichent pendant qu'il tape ne comptent pas.

## Étape 1 : jeter un coup d'œil au tableau de bord

1. Dans le menu de gauche, cliquez sur **Accueil**. Le **Tableau de bord** s'ouvre.
2. Repérez la carte **Recherches des 7 derniers jours**.

![Carte des recherches des 7 derniers jours, lien des recherches sans résultat encadré](../../../assets/captures/fr/orders/read-search-report/dashboard.png)

La carte liste les cinq termes les plus recherchés sur les sept derniers jours, avec leur nombre de recherches. En haut à droite, le lien dit combien de recherches n'ont rien donné, par exemple **33 recherches sans résultat**. Cette carte ne change pas quand vous changez la période du tableau de bord.

3. Cliquez sur **Voir les termes recherchés** pour ouvrir le rapport.

## Étape 2 : ouvrir le rapport

1. Dans le menu de gauche, cliquez sur **Statistiques**.
2. Cliquez sur **Recherches des clients**.

![Menu Statistiques déplié, entrée Recherches des clients encadrée](../../../assets/captures/fr/orders/read-search-report/menu.png)

L'écran **Rapport de recherche** s'ouvre sur deux onglets : **Termes recherchés** et **Recherches sans résultat**. L'entrée **Recherches sans résultat** du menu ouvre directement le second.

## Étape 3 : choisir la période et filtrer

1. Cliquez sur **Aujourd'hui**, **7 jours**, **30 jours**, **90 jours**, **Ce mois-ci** ou **Cette année**. Sans choix, l'écran affiche les 30 derniers jours.
2. Pour des dates précises, saisissez-les dans **De** et **à**, puis cliquez sur **Appliquer**. Les dates vont jusqu'à aujourd'hui, sur trois ans au plus. Des dates refusées ramènent à 30 jours.
3. Pour une seule langue de la boutique, choisissez-la dans **Langue**.
4. Pour un mot précis, saisissez-le dans **Terme**, puis cliquez sur **Appliquer**. Le filtre garde les termes qui contiennent ce mot, sans tenir compte des majuscules ni des accents.

![Boutons de période encadrés](../../../assets/captures/fr/orders/read-search-report/period.png)

Le filtre de langue et le filtre de terme s'appliquent aux deux onglets. Quand ils ne laissent aucun terme, l'écran affiche **Aucune recherche de la période ne correspond à cette langue ou à ce terme.**

## Étape 4 : lire les termes recherchés

L'onglet **Termes recherchés** donne une ligne par terme, du plus recherché au moins recherché. Cliquez sur le titre d'une colonne pour trier.

![Tableau des termes recherchés](../../../assets/captures/fr/orders/read-search-report/terms.png)

| Colonne | Ce qu'elle dit |
|---------|----------------|
| **Terme** | ce que le visiteur a tapé, en minuscules et sans accent : « canapé » devient « canape » |
| **Langue** | la langue de la recherche |
| **Recherches** | le nombre de fois où ce terme a été recherché sur la période |
| **Résultats en moyenne** | le nombre moyen de produits trouvés. 0 veut dire que la boutique ne répond pas à ce terme |
| **Ajout au panier** | la part des recherches suivies d'un ajout au panier pendant la même visite |
| **Tendance** | les recherches de la période moins celles de la période précédente de même durée : +4 veut dire quatre recherches de plus |

Deux précautions de lecture, données aussi sous le tableau :

- **Ajout au panier** est un minimum. Une recherche faite avant que la visite ait une session, la première d'un nouveau visiteur par exemple, n'est jamais rattachée à un ajout au panier.
- Un terme qui n'a pas été recherché sur la période n'est pas listé.

Si la période précédente remonte plus loin que la durée de conservation du journal, la colonne **Tendance** n'a pas de chiffre. L'écran écrit **Pas de tendance : la période précédente remonte plus loin que la durée de conservation du journal de recherche.**

## Étape 5 : trouver ce que vos visiteurs cherchent sans le trouver

1. Cliquez sur l'onglet **Recherches sans résultat**.
2. Lisez la liste, qui commence par les termes le plus souvent sans résultat.

![Tableau des recherches sans résultat, avec les boutons d'action](../../../assets/captures/fr/orders/read-search-report/without-results.png)

Chaque ligne donne le **Terme**, sa **Langue**, le nombre de **Recherches sans résultat** et la **Dernière recherche**. Un terme sort de la liste dès que sa dernière recherche de la période trouve des résultats, par exemple après la création d'un synonyme ou d'une redirection.

Une recherche sans résultat n'est pas toujours un manque dans votre catalogue. Elle montre souvent un mot que vos clients emploient et que vous n'employez pas.

## Étape 6 : répondre à une recherche sans résultat

Deux boutons se trouvent en fin de ligne, dans la colonne **Actions**. Passez la souris dessus pour lire leur nom.

- **Créer un synonyme** : dire à la recherche que ce mot veut dire la même chose qu'un autre. Pour « canape », par exemple, les termes équivalents « canapé » ou « sofa ».
- **Créer une redirection** : envoyer ceux qui tapent ce mot vers une page de la boutique. Pour « tapis », par exemple, la catégorie qui s'en approche.

Ces boutons demandent le droit de création sur la configuration.

1. Cliquez sur le bouton voulu.
2. Dans la fenêtre **Nouveaux synonymes** (ou **Nouvelle redirection**), le **Terme** est déjà rempli, avec sa **Langue**. Complétez la fiche. Pour un synonyme, saisissez un terme équivalent par ligne dans **Termes équivalents**.
3. Cliquez sur **Créer**.

![Fenêtre Nouveaux synonymes, terme déjà rempli, bouton Créer encadré](../../../assets/captures/fr/orders/read-search-report/synonym.png)

Avec la case **Dans les deux sens** cochée, chercher l'un des termes équivalents trouve aussi le terme. La case **Actif** met le synonyme en service. Quand un visiteur refait la recherche et trouve des produits, le terme sort de la liste de l'onglet.

## Étape 7 : exporter le rapport

1. Réglez la période, la langue et le terme comme vous voulez les garder.
2. Cliquez sur **Exporter**.

Vous recevez un fichier CSV de l'onglet affiché, avec les mêmes filtres, sur toutes les lignes et non sur la seule page affichée. Il s'ouvre dans un tableur. La langue y est écrite sous la forme d'un code, par exemple `en_US`.

## Gérer la liste des synonymes et des redirections

Les synonymes et les redirections déjà créés se retrouvent dans **Configuration**, groupe **Recherche**, sous **Synonymes de recherche** et **Redirections de recherche**. Chaque écran a une liste par langue.

- Modifiez ou supprimez une ligne avec les boutons en fin de ligne.
- Créez une entrée sans passer par le rapport avec **Ajouter un synonyme** ou **Ajouter une redirection**.
- Ajoutez-en beaucoup à la fois avec **Importer**, à partir d'un fichier CSV de 1 Mo au plus, séparé par des points-virgules.

## Régler le journal

Trois réglages se trouvent dans **Configuration**, groupe **Technique**, sur l'écran **Paramètres de configuration**. Cherchez les noms dans la colonne **Nom**.

| Nom | Ce qu'il règle | Valeur d'origine |
|-----|----------------|------------------|
| `search_log_enabled` | tenir ou non le journal (1 = oui, 0 = non) | 1 |
| `search_log_retention_days` | le nombre de jours pendant lesquels une recherche est gardée | 90 |
| `search_log_sample_rate` | la part des recherches écrites, en pourcentage (100 = toutes) | 100 |

- Avec le journal à 0, plus aucune recherche n'est écrite. Les rapports gardent les recherches déjà écrites, et l'écran le dit.
- Avec un pourcentage inférieur à 100, les écrans comptent les recherches gardées, pas toutes celles de la boutique.
- Au-delà de la durée de conservation, une recherche est supprimée par la tâche de maintenance de la boutique, pas par le back-office.

## Ce que le journal ne garde pas

Le journal ne note ni le visiteur, ni son adresse, ni son compte. Il note seulement le terme, la langue, le nombre de produits trouvés et la date. Un visiteur peut pourtant taper une donnée personnelle par erreur. Une recherche qui contient une adresse e-mail, un numéro de téléphone, un numéro de carte bancaire ou un IBAN n'est pas écrite.

Le filtre a deux limites. Il ne reconnaît ni un numéro de téléphone étranger écrit sans l'indicatif du pays, ni un numéro de carte collé à son cryptogramme. Pensez à noter la durée de conservation dans votre registre des traitements de données personnelles.

Le journal ne retient pas plus de 30 recherches par minute pour une même adresse de visiteur, donc une personne ou un robot qui lance des centaines de recherches ne remplit pas le rapport.

## Le résultat

La carte du tableau de bord et les deux onglets de **Statistiques** montrent les termes que vos visiteurs recherchent, ceux qui ne trouvent rien et leur évolution. Chaque terme sans résultat peut recevoir un synonyme ou une redirection depuis sa ligne, et le rapport s'exporte en CSV.
