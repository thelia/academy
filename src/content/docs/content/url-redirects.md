---
title: Rediriger une ancienne adresse
description: Ce que devient l'adresse d'une page renommée, les pages introuvables et les redirections à ajouter.
sidebar:
  order: 95
thelia: '3.5.0'
verified: 2026-12-30
sources:
  - capture:content/url-redirects
  - thelia/thelia:core/lib/Thelia/Model/Tools/UrlRewritingTrait.php:237
  - thelia/thelia:core/lib/Thelia/Core/Routing/RewritingRouter.php:181
  - thelia-modules/RewriteUrl:Hook/ConfigurationHook.php
  - thelia-modules/RewriteUrl:templates/backOffice/default-twig/RewriteUrl/tab-module.html.twig
  - thelia-modules/RewriteUrl:templates/backOffice/default-twig/manage-errors-url.html.twig
  - thelia-modules/RewriteUrl:EventListeners/KernelExceptionListener.php
  - thelia-modules/RewriteUrl:Controller/Admin/ManageErrorUrlController.php:78
---

Une adresse déjà publiée, dans un moteur de recherche ou dans un e-mail, doit continuer à mener quelque part. Thelia redirige souvent tout seul, et le reste se règle à la main.

**Avant de commencer :** il vous faut le module **RewriteUrl**, présent dans une installation standard, et un compte qui a le droit de le voir, d'y créer et de le modifier.

## Ce qui se fait tout seul

Une page a sa propre adresse, distincte de son nom. Renommer un produit ne change donc pas son adresse.

Si vous modifiez l'adresse elle-même, dans le champ **URL réécrite** de l'onglet **SEO**, l'ancienne redirige vers la nouvelle. Le navigateur et les moteurs de recherche sont envoyés sur la bonne page, avec le code 301, qui veut dire « déplacée définitivement ». Voir [Optimiser le référencement d'un produit](/content/product-seo/).

Une page supprimée, elle, répond « introuvable ».

## Étape 1 : voir les adresses d'une page

1. Ouvrez la fiche du produit, par exemple depuis **Catalogue**, puis **Produits**.
2. Cliquez sur l'onglet **SEO** et descendez sous le formulaire.

Le bloc liste les **URLs actuelles** et les **URLs redirigées**. Il est aussi présent sur les fiches de catégorie, de marque, de dossier et de contenu.

![Adresses d'un produit sous l'onglet SEO](../../../assets/captures/fr/content/url-redirects/product-tab.png)

Dans la liste du bas, la colonne **Redirigée vers** affiche un numéro et non une adresse. C'est celui de la ligne de la liste du haut vers laquelle l'ancienne adresse renvoie.

Sous les listes, **Nouvelle URL** permet d'ajouter une adresse à la page :

1. Choisissez la **Langue**, puis saisissez l'adresse dans **URL**, sans la barre `/` du début, déjà affichée devant le champ.
2. Dans **Comportement**, gardez **Rediriger sur l'url par défaut** pour que la nouvelle adresse renvoie vers l'actuelle.
3. Dans **Type**, gardez **301**, sauf redirection provisoire, pour laquelle on prend 302.
4. Cliquez sur **Ajouter**.

Avant de supprimer un produit, envoyez ses adresses vers une autre page. Cette action est irréversible.

1. Cliquez sur **Rediriger toutes les URLs**.
2. Dans la fenêtre, tapez au moins quatre caractères du titre ou de la référence de la page de destination.
3. Choisissez la page dans la liste, puis cliquez sur **Valider**.

## Étape 2 : traiter les pages introuvables

La boutique note les adresses demandées qui ne mènent nulle part, avec le nombre de visites, mais pas les fichiers manquants, comme les images.

1. Dans le menu, cliquez sur **Contenus et référencement**, puis sur **Erreurs 404**.
2. Sur la ligne d'une adresse souvent visitée, faites défiler la liste vers la droite et cliquez sur **Redirection**.
3. Saisissez l'adresse de destination, en commençant par `/`, par exemple `/nibbler-tabouret.html`.
4. Cliquez sur **Enregistrer**.

![Liste des pages introuvables](../../../assets/captures/fr/content/url-redirects/errors.png)

Le bouton **Sources** montre les pages d'où venaient les visiteurs. **Supprimer les Erreurs** vide la liste entière, donc n'y touchez que lorsque vous avez tout traité.

## Le résultat

Quand vous ouvrez l'ancienne adresse, la boutique vous envoie sur la nouvelle page.
