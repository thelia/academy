---
title: Appliquer une règle de prix sur une partie du catalogue
description: Baisser ou fixer le prix de toutes les chaises, d'une marque ou d'une matière pendant une période, vérifier les nouveaux prix avant de les mettre en ligne et régler l'ordre des règles.
sidebar:
  order: 60
thelia: '3.4'
verified: 2026-12-30
sources:
  - capture:marketing/catalog-price-rules
  - thelia-templates/default-twig:_side_nav.html.twig:276
  - thelia-templates/default-twig:catalog-price-rule/list.html.twig:22
  - thelia-templates/default-twig:catalog-price-rule/list.html.twig:26
  - thelia-templates/default-twig:catalog-price-rule/list.html.twig:32
  - thelia-templates/default-twig:catalog-price-rule/list.html.twig:51
  - thelia-templates/default-twig:catalog-price-rule/list.html.twig:61
  - thelia-templates/default-twig:catalog-price-rule/list.html.twig:109
  - thelia-templates/default-twig:catalog-price-rule/list.html.twig:126
  - thelia-templates/default-twig:catalog-price-rule/edit.html.twig:70
  - thelia-templates/default-twig:catalog-price-rule/edit.html.twig:95
  - thelia-templates/default-twig:catalog-price-rule/edit.html.twig:142
  - thelia-templates/default-twig:catalog-price-rule/edit.html.twig:178
  - thelia-templates/default-twig:catalog-price-rule/edit.html.twig:243
  - thelia-templates/default-twig:catalog-price-rule/edit.html.twig:259
  - thelia-templates/default-twig:catalog-price-rule/edit.html.twig:299
  - thelia-templates/default-twig:catalog-price-rule/_preview.html.twig:13
  - thelia-templates/default-twig:src/Form/CatalogPriceRule/CatalogPriceRuleType.php:73
  - thelia-templates/default-twig:src/Form/CatalogPriceRule/CatalogPriceRuleType.php:91
  - thelia-templates/default-twig:src/Form/CatalogPriceRule/CatalogPriceRuleType.php:153
  - thelia-templates/default-twig:src/Form/CatalogPriceRule/CatalogPriceRuleType.php:170
  - thelia-templates/default-twig:src/Form/CatalogPriceRule/CatalogPriceRuleType.php:176
  - thelia-templates/default-twig:src/Service/CatalogPriceRule/CatalogPriceRuleEventFactory.php:38
  - thelia-templates/default-twig:translations/backoffice.fr_FR.php:2409
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/Engine/PriceChainEvaluator.php:22
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/Engine/PriceEffectApplier.php:24
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/Engine/PriceEffectApplier.php:46
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/Engine/RuleEffect.php:44
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/Engine/PriceSegmentBuilder.php:19
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/Scope/ScopeMaterializer.php:156
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/Scope/CategoryCriterionResolver.php:41
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/RuleRepricer.php:40
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/RuleRepricer.php:42
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/CatalogPriceRuleDefinitionValidator.php:84
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/Conversion/SaleToPriceRuleConverter.php:28
  - thelia/thelia:core/lib/Thelia/Action/CatalogPriceRule.php:117
  - thelia/thelia:docs/catalog-price-rules.md:170
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/Scope/ScopeMaterializer.php:157
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/Rule/Scope/ProductCriterionResolver.php:28
  - thelia/thelia:core/lib/Thelia/Model/CatalogPriceRule.php:115
  - thelia/thelia:core/lib/Thelia/Domain/Pricing/EffectivePriceResolver.php:107
  - thelia-templates/default-twig:src/Service/CatalogPriceRule/CatalogPriceRuleListPresenter.php:102
  - thelia-templates/default-twig:catalog-price-rule/list.html.twig:78
---

Une règle de prix change le prix d'un groupe de produits que vous décrivez, par exemple toutes les chaises, ou tous les articles en bois d'une marque. Elle suit votre catalogue : un produit ajouté plus tard à la catégorie profite de la règle sans que vous y touchiez. Pour une liste de produits choisis un par un, une [promotion](/marketing/create-sale/) est plus directe.

**Avant de commencer :** il vous faut un compte administrateur. Les catégories, marques ou caractéristiques sur lesquelles vous voulez agir doivent déjà exister dans le catalogue.

## Étape 1 : créer la règle

1. Dans le menu à gauche, cliquez sur **Outils**.
2. Cliquez sur **Règles de prix catalogue**.

La liste montre les règles existantes, avec leur **Priorité**, leur **Effet** (par exemple −15 %), leurs dates, le nombre de **Produits couverts** et leur état.

![Liste des règles de prix catalogue, bouton Nouvelle règle encadré](../../../assets/captures/fr/marketing/catalog-price-rules/list.png)

3. Cliquez sur **Nouvelle règle**.
4. Dans **Nom de la règle**, saisissez un nom qui vous permet de la reconnaître, par exemple `Chaises : 15 % cet hiver`. Ce champ est obligatoire.
5. Cliquez sur **Créer et configurer**.

![Fenêtre Nouvelle règle](../../../assets/captures/fr/marketing/catalog-price-rules/create-modal.png)

La règle est créée désactivée et aucun prix ne change dans la boutique tant que vous ne l'activez pas. L'écran de réglage s'ouvre. Le champ **Description** de l'encadré **Informations générales** est facultatif et ne sert qu'à vous. Vous pouvez y écrire par exemple `Toutes les chaises, 15 % de moins pendant les soldes.`

## Étape 2 : choisir les produits concernés

L'encadré **Périmètre** décrit les produits touchés. Vous choisissez des critères, et un produit est concerné s'il les remplit tous.

![Encadré Périmètre, catégorie Chaises sélectionnée](../../../assets/captures/fr/marketing/catalog-price-rules/scope.png)

1. Dans **Catégories**, cliquez sur **Chaises**. Le champ **Filtrer...** aide à retrouver une catégorie dans une longue liste.
2. Pour viser aussi une marque, une matière ou une couleur, cliquez de la même façon dans **Marques**, **Valeurs de caractéristique** ou **Valeurs de déclinaison**. Maintenez Ctrl (Cmd sur Mac) pour en choisir plusieurs dans la même liste.

Comment les critères se combinent :

- Entre deux listes, c'est un « et ». Avec la catégorie **Chaises** et la marque **MAGIS**, seules les chaises de cette marque sont concernées.
- Dans une même liste, c'est un « ou ». Avec **Chaises** et **Fauteuils**, la règle prend les produits de l'une ou de l'autre.
- Une liste où rien n'est sélectionné ne limite rien. Si toutes les listes sont vides, la règle couvre tout le catalogue.

Quelques précisions sur les listes :

- **Un critère de catégorie couvre aussi les catégories qui en dépendent** est coché par défaut : une règle sur une catégorie touche aussi ses sous-catégories. Décochez-le pour viser la catégorie seule.
- **Valeurs de caractéristique** regroupe des informations sur le produit, par exemple la **Matière** (**Bois**, **Cuir**...).
- **Valeurs de déclinaison** limite la règle aux déclinaisons portant l'une de ces valeurs. Une déclinaison est une version d'un même produit, par exemple une chaise en **Rouge**. Sélectionnez **Rouge** : seules les versions rouges changent de prix.
- **Gabarits de produit** sert à cibler les produits qui utilisent un même modèle de fiche.

### Nommer des produits un par un

La section **Produits nommés** sert à choisir des produits un par un. Elle se combine avec les autres listes par un « et », donc la règle couvre seulement les produits cochés qui remplissent aussi les autres critères. Pour une règle sur une liste de produits choisis un par un, laissez les autres listes vides.

Le texte d'aide de l'écran dit qu'un produit nommé est couvert « quoi qu'en disent les autres critères » : dans la version 3.4, c'est faux.

1. Dans la liste de catégories de la section, cliquez sur une catégorie, par exemple **Fauteuils**.
2. Cliquez sur **Charger les produits**.
3. Cochez les produits à inclure. Saisissez une référence ou un titre dans **Référence ou titre** pour retrouver un produit dans la liste.

Le compteur indique **0 produit(s) nommé(s)** tant que vous n'avez rien coché.

## Étape 3 : régler l'effet

L'encadré **Effet** dit ce que la règle fait au prix.

![Encadré Effet : remise en pourcentage, 15](../../../assets/captures/fr/marketing/catalog-price-rules/effect.png)

1. Dans **Effet**, choisissez l'une des trois possibilités :
   - **Remise en pourcentage** : retire un pourcentage du prix, par exemple 15 %.
   - **Montant de remise, par devise** : retire une somme fixe, par exemple 10 euros.
   - **Prix fixe, par devise** : remplace le prix du produit par le prix que vous indiquez, par exemple 49 euros.
2. Pour un pourcentage, saisissez-le dans **Pourcentage de remise** : plus de 0 et 100 au plus, par exemple `15`. Le libellé porte la mention « facultatif » mais il est obligatoire pour ce type d'effet : l'enregistrement est refusé s'il est vide, à 0 ou au-dessus de 100.
3. Pour un montant ou un prix fixe, saisissez une valeur par devise dans **Valeur par devise, TTC** (une ligne par devise de la boutique, par exemple **EUR**). Une devise laissée vide n'est pas touchée par la règle. Une valeur négative est refusée.

Les montants et prix fixes s'entendent taxes comprises (TTC), le prix que paie le client. Un prix ne descend jamais sous zéro.

Une règle neuve propose d'abord 10 %, donc pensez à changer le chiffre.

## Étape 4 : régler la période et l'ordre

L'encadré **Paramètres**, à droite, règle la vie de la règle.

![Encadré Paramètres : priorité 10, dates de début et de fin](../../../assets/captures/fr/marketing/catalog-price-rules/settings.png)

1. Dans **Date de début**, saisissez le premier moment, sous la forme `2027-01-06 00:00:00` (année, mois, jour, puis heure).
2. Dans **Date de fin**, saisissez la fin, par exemple `2027-02-02 23:59:59`. Sans date de fin, la règle court jusqu'à sa désactivation. Une fin antérieure au début est refusée.
3. Laissez **Afficher le prix catalogue barré à côté du prix de la règle** coché pour montrer l'ancien prix à côté du nouveau, ou décochez-le.

Les dates s'appliquent d'elles-mêmes, sans contrôle périodique. À la date de fin, le prix d'origine revient tout seul.

### Plusieurs règles sur un même produit

Un produit peut être couvert par plusieurs règles. La **Priorité** décide de l'ordre. On applique d'abord la plus petite, puis la suivante, chacune partant du prix que la précédente a laissé. Une règle neuve a la priorité 100.

Prenons une règle A (priorité 10) qui retire 15 % et une règle B (priorité 20) qui retire 5 %. Un produit à 100 € passe à 85 € avec A, puis à 80,75 € avec B. À priorité égale, la règle créée en premier passe d'abord.

Avec **Ne plus examiner les autres règles une fois celle-ci appliquée**, la règle est la dernière et celles qui suivent sont ignorées pour ce produit. C'est utile pour un prix fixe qui ne doit pas se cumuler avec une autre remise.

Cette priorité ne concerne que les règles de prix. Celle des codes promo se règle à part (voir [Choisir l'ordre et le cumul des promotions](/marketing/promotion-priority/)).

## Étape 5 : choisir les clients concernés

L'encadré **Cible** dit à qui s'adresse le prix.

![Encadré Cible : Tout le monde, Clients nommés uniquement, Groupes de clients uniquement](../../../assets/captures/fr/marketing/catalog-price-rules/audience.png)

- **Tout le monde** : le prix vaut pour tous les visiteurs. C'est le choix par défaut.
- **Clients nommés uniquement** : une liste apparaît. Sélectionnez au moins un client.
- **Groupes de clients uniquement** : une liste apparaît. Sélectionnez au moins un groupe (voir [Créer des groupes de clients](/customers/customer-groups/)).

Un prix réservé n'est pas enregistré à l'avance. Il est calculé pour chaque client au moment où il consulte la boutique. Sans le droit de consulter les clients, un compte administrateur ne peut pas changer cette cible. Un avertissement s'affiche à la place et la cible actuelle est conservée à l'enregistrement.

## Étape 6 : prévisualiser les prix

Avant d'activer, vérifiez ce que la règle donnerait.

1. Dans l'encadré **Prévisualisation**, cliquez sur **Prévisualiser les prix**.

![Prévisualisation : prix avant et après la règle](../../../assets/captures/fr/marketing/catalog-price-rules/preview.png)

La phrase au-dessus du tableau indique combien de produits et de déclinaisons la règle couvre, ici **14 produit(s), 39 déclinaison(s)**. Le tableau montre, pour un échantillon, la **Référence**, le prix **Avant (TTC)** et le prix **Après (TTC)**. Un prix grisé est un prix que cette règle ne change pas.

La prévisualisation part du formulaire tel qu'il est à l'écran, donc elle fonctionne avant l'enregistrement et ne modifie rien.

## Étape 7 : activer la règle

1. Dans l'encadré **Paramètres**, cochez **Activer cette règle**.
2. Cliquez sur **Enregistrer** en haut à droite.

Dans la liste, la colonne **État/région** donne l'état de chaque règle : **Inactif**, **Programmée** (activée, mais sa date de début n'est pas arrivée), **En cours** ou **Expiré** (sa date de fin est passée). Une règle **Programmée** n'a pas encore d'effet : les prix changent à la date prévue.

Pour couper une règle plus tard, décochez la case et enregistrez, ou cliquez sur son état dans la colonne **État/région** de la liste. Un clic sur **Inactif** l'active.

Les prix se recalculent à l'enregistrement. Si la règle touche plus de 5 000 déclinaisons (réglage de la boutique), le calcul est reporté et la liste affiche alors **Prix en attente** à côté de la règle.

Le bouton **Recalculer les prix en attente**, au-dessus de la liste, termine ce travail tout de suite. Il sert aussi après un changement de taux de TVA ou de devise, qui remet les règles actives en attente.

## Supprimer une règle

Dans la colonne **Actions** de la liste, le bouton rouge supprime la règle après confirmation. Les produits qu'elle couvrait reviennent aussitôt au prix qu'ils ont sans elle, soit leur prix catalogue si aucune autre règle ni promotion ne les concerne.

Depuis la liste des promotions, l'action **Convertir en règle de prix catalogue** (menu à trois points) crée des règles désactivées équivalentes à une promotion et laisse la promotion intacte. Vous coupez l'une et activez l'autre vous-même.

## Le résultat

La règle apparaît dans la liste avec sa priorité, son effet, ses dates, le nombre de produits couverts et son état.

![La règle Chaises : 15 % cet hiver dans la liste](../../../assets/captures/fr/marketing/catalog-price-rules/result.png)

Une fois la règle active et sa période ouverte, les produits couverts affichent le nouveau prix dans la boutique. La règle remplace aussi le prix promotionnel d'une [promotion](/marketing/create-sale/) partout où la boutique en affiche un.

Exceptions : une promotion réservée à un client, ou à son groupe, l'emporte pour lui si elle donne un prix plus bas. Pour un client dont le groupe a ses propres prix ou une remise de groupe, c'est le prix le plus bas qui s'applique.
