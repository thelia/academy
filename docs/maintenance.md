# Maintenance

L'académie suit le logiciel. Deux moments la font bouger : une fonctionnalité qui arrive, une version qui sort.

## Deux versions en ligne

Le site sert deux copies des pages, réglées dans `versions.config.mjs` :

| Copie | Dossier | Adresse | Décrit |
|---|---|---|---|
| publiée | `src/versions/<version>/content/docs/` (pages) et `src/versions/<version>/assets/captures/` (images) | `/…`, `/en/…` | la dernière version de Thelia publiée |
| à paraître | `src/content/docs/` et `src/assets/captures/` | `/next/…`, `/en/next/…` | `main` : ce qui est fusionné mais pas encore publié |

Les pages de `/next/` portent un bandeau « pas encore publiée » avec un lien vers la même page publiée. Elles sont hors de la recherche du site et en `noindex`. Les liens s'écrivent toujours comme pour la racine (`/catalog/create-product/`) : le build les fait pointer vers `/next/` dans la copie à paraître.

`npm run check` contrôle les deux copies. Une page ne peut pas déclarer dans `thelia` une version plus récente que celle de son dossier.

## Une fonctionnalité arrive

Seulement ce qu'un marchand voit ou utilise : nouvel écran, nouveau réglage, nouveau module. Une correction de bug, un changement technique ou un détail d'affichage ne demandent rien.

1. Chercher la page qui en parle déjà : `grep -ril "<mot-clé>" src/content/docs`. La compléter plutôt que d'en créer une.
2. Sinon, `npm run new -- <section>/<page> "<Titre>"`.
3. Décrire les écrans dans `captures/<section>/<page>.yaml`, puis `npm run capture -- captures/<section>/<page>.yaml`.
4. Écrire la page en français, chaque affirmation vérifiée et citée dans `sources` (voir le [guide de rédaction](style-guide.md)).
5. Traduire : `npm run new -- <section>/<page> --en`, traduire, puis `npm run check -- --stamp en/<section>/<page>`.
6. `npm run check && npm run build`, puis une PR.

Ce travail se fait dans `src/content/docs/` : la page paraît sous `/next/`, et passe à la racine à la sortie de la version. Elle porte `thelia: '<version à venir>'`, y compris quand seul un chemin de menu change.

Une erreur dans la version publiée (libellé faux, étape manquante, lien cassé) se corrige dans les deux copies : la page de `src/versions/<version>/` et celle de `src/content/docs/`, si elle ne l'est pas déjà. Une page traduite de la copie publiée se tamponne avec `npm run check -- --stamp en/<section>/<page> --published`. La copie publiée ne reçoit jamais une fonctionnalité de la version à venir.

## Une version sort

Avant la sortie, la copie à paraître (`src/content/docs/`) est complète et relue :

1. Mettre l'instance de captures sur la version publiée, avec les données de démonstration.
2. Lister les pages touchées par le changement :
   `npm run impacted -- --repo thelia/thelia=<clone> --repo thelia-templates/default-twig=<clone> --from <version précédente> --to <version>`
3. Relire chaque page listée contre le code et l'écran. Corriger, passer `thelia` à la nouvelle version, mettre `verified` à jour.
4. Refaire toutes les captures : `npm run capture`. Regarder le diff des images dans la PR, un écran qui change doit correspondre à un texte relu.
5. `npm run check -- --release <version>` doit passer : aucune traduction manquante ou en retard.

Puis basculer : la copie à paraître devient la version publiée, figée dans son propre dossier (exemple pour la sortie de 3.5, la 3.4 étant en ligne) :

6. Figer la nouvelle version : copier les pages et les captures, sans rien changer à leurs chemins relatifs.
   ```bash
   mkdir -p src/versions/3.5/content src/versions/3.5/assets
   cp -r src/content/docs src/versions/3.5/content/docs
   cp -r src/assets/captures src/versions/3.5/assets/captures
   ```
   Git ne stocke pas deux fois une image identique : la copie ne grossit pas le dépôt.
7. Retirer l'ancienne copie publiée : `git rm -r src/versions/3.4`. Elle reste dans l'historique git.
8. Dans `versions.config.mjs`, passer `published` à `{ version: '3.5', dir: 'src/versions/3.5' }` et `next.version` à `'3.6'`.
9. `npm run check && npm run build`, puis contrôler dans `dist/` une page à la racine et sa jumelle sous `/next/`. Juste après la bascule, les deux copies sont identiques : `/next/` ne diffère qu'à la première fonctionnalité 3.6 fusionnée.
10. Fusionner : le site se redéploie à chaque push sur `main`.

## Variables du script de captures

| Variable | Rôle |
|---|---|
| `ACADEMY_BASE_URL` | adresse de l'instance Thelia à capturer |
| `ACADEMY_ADMIN_LOGIN`, `ACADEMY_ADMIN_PASSWORD` | compte administrateur de cette instance |
| `CHROME_PATH` | Chrome ou Chromium, si ce n'est pas `/usr/bin/google-chrome` |
