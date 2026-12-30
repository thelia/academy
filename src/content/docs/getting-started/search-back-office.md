---
title: Rechercher dans le back-office
description: Retrouver un produit, une combinaison, un client, une commande ou un code promo depuis la barre du haut, par référence, nom, e-mail ou code-barres.
sidebar:
  order: 90
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:getting-started/search-back-office
  - thelia-templates/default-twig:_top_nav.html.twig:30
  - thelia-templates/default-twig:assets/controllers/bo-search-shortcut_controller.js:21
  - thelia-templates/default-twig:search/index.html.twig:93
  - thelia-templates/default-twig:search/index.html.twig:112
  - thelia-templates/default-twig:search/index.html.twig:128
  - thelia-templates/default-twig:src/Controller/SearchController.php:47
  - thelia-templates/default-twig:src/Controller/SearchController.php:57
  - thelia-templates/default-twig:src/Service/Search/SearchGroup.php:24
  - thelia-templates/default-twig:src/Service/Search/SearchResultsPresenter.php:22
  - thelia-templates/default-twig:src/Repository/SearchRepository.php:40
  - thelia-templates/default-twig:src/Service/Search/SearchTerm.php:42
  - thelia-templates/default-twig:config/packages/rate_limiter.yaml:51
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:563
  - thelia/thelia:CHANGELOG.md:162
  - thelia/thelia:CHANGELOG.md:163
  - thelia/thelia:CHANGELOG.md:164
  - thelia/thelia:CHANGELOG.md:166
  - thelia/thelia:CHANGELOG.md:167
  - thelia/thelia:CHANGELOG.md:168
  - thelia-modules/TntSearch:Controller/SearchController.php:21
  - thelia-modules/TntSearch:templates/backOffice/default-twig/TntSearch/search.html.twig
  - thelia/thelia-skeleton:composer.json
---

La barre de recherche du back-office cherche à la fois dans le catalogue, les contenus, les clients, les commandes, les codes promo, les administrateurs et les modules. Elle vous évite de naviguer de menu en menu pour retrouver une fiche. Les réglages ont leur propre recherche, **Rechercher un réglage**, en haut de la page **Configuration**.

Exemple : saisir `PROD001` pour ouvrir le produit de cette référence, ou le nom d'un client pour retrouver sa fiche.

**Avant de commencer :** rien de particulier. Vous ne voyez que ce que votre profil a le droit de consulter.

Si la page de résultats montre des tableaux intitulés **Customer**, **Orders** et **Category**, votre boutique utilise le module TntSearch. Les étapes 2 et 3 ne décrivent pas cette page, donc lisez plutôt [Avec le module TntSearch](#avec-le-module-tntsearch).

## Étape 1 : saisir un terme

1. Cliquez dans le champ **Rechercher...** en haut de n'importe quel écran. Sans la souris, appuyez sur la touche **/** et le curseur y va. La touche ne fait rien si vous êtes déjà en train de saisir dans un champ.
2. Saisissez au moins 2 caractères, par exemple `PROD001`.
3. Validez avec la touche Entrée.

![Champ Rechercher de la barre du haut, encadré](../../../assets/captures/fr/getting-started/search-back-office/field.png)

Avec un seul caractère, la page affiche **Veuillez saisir au moins 2 caractères pour lancer la recherche.**

![Message demandant au moins 2 caractères](../../../assets/captures/fr/getting-started/search-back-office/too-short.png)

## Étape 2 : lire les résultats

Les résultats se présentent par groupe. Un groupe n'apparaît que s'il contient un résultat.

![Résultats pour PROD001 : un produit et cinq combinaisons](../../../assets/captures/fr/getting-started/search-back-office/results.png)

| Groupe | La recherche porte sur |
|---|---|
| Produits | la référence, la référence ou le code-barres d'une combinaison, le titre |
| Combinaisons | la référence, le code-barres (GTIN) |
| Catégories, dossiers, contenus, marques, promotions | le titre |
| Clients | la référence, le prénom, le nom, le nom complet, l'e-mail, le téléphone |
| Commandes | la référence, la référence de facture, la référence de transaction |
| Codes promo | le code, le titre |
| Administrateurs | l'identifiant, le nom, l'e-mail |
| Modules | le code, le titre |

Une combinaison est une variante du produit, par exemple une couleur. Un produit trouvé par une combinaison affiche le nom de cette combinaison sous son titre.

![Résultats pour benali : une fiche client](../../../assets/captures/fr/getting-started/search-back-office/customer.png)

## Étape 3 : comprendre l'ordre et les limites

- Dans chaque groupe, une référence ou un titre identique au terme passe en premier, puis ceux qui commencent par le terme, puis ceux qui le contiennent. Les meilleurs résultats sont donc en haut.
- Pour un produit ou une combinaison, saisissez la référence complète. La boutique la trouve alors tout de suite, même avec un grand catalogue.
- Un code-barres se trouve s'il est saisi en entier. Les espaces et les tirets sont acceptés : `4006381333931`, `4 006381 333931` ou `4006381-333931`. Une partie du code ne trouve rien.
- Les symboles `%` et `_` se cherchent tels quels.
- Un titre s'affiche dans la langue de votre interface. S'il manque dans cette langue, la boutique prend la langue par défaut, puis une autre. La recherche porte sur les titres de toutes les langues.
- Un groupe affiche 25 résultats au plus. S'il y en a davantage, son titre indique par exemple **25 sur 30**. Pour les produits, les clients et les commandes, le lien **Ouvrir la liste filtrée sur ce terme** ouvre la liste complète. Pour les autres groupes, **Voir les 30 résultats** les affiche page par page.
- Les commandes se limitent aux points de vente de l'administrateur.

## Ce qui dépend de votre profil

Un groupe n'est cherché que si votre profil peut consulter la ressource correspondante. Un profil limité au catalogue ne voit ni clients, ni commandes, ni codes promo, ni administrateurs.

Au-delà de 120 recherches en une minute, la page répond **Trop de recherches à la suite. Réessayez dans une minute.**

## Avec le module TntSearch

Une installation standard contient le module TntSearch, activé. La page de résultats est alors la sienne, et non celle des étapes 2 et 3.

La page de TntSearch range les résultats en tableaux pour les clients, les commandes, les catégories, les produits, les dossiers, les contenus et les marques, avec 25 résultats au plus par tableau. Les sept tableaux s'affichent toujours, et celui qui n'a rien trouvé le dit, par exemple « No order found for "PROD001" ». Les titres sont en anglais quelle que soit la langue du back-office.

TntSearch ne cherche ni les combinaisons, ni les promotions, ni les codes promo, ni les administrateurs, ni les modules.

## Le résultat

La page **Résultats de recherche** liste les groupes qui correspondent. Cliquez sur un titre pour ouvrir la fiche.
