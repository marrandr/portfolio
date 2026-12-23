# Documentation développeur

Ce document s'adresse à toute personne qui modifie le code du portfolio. Pour l'installation, les vidéos et la mise en ligne, voir [README.md](README.md).

## Vue d'ensemble

- Astro 7, sortie 100 % statique, sans backend.
- CSS simple : styles communs dans `global.css`, le reste dans chaque composant.
- Aucun JavaScript côté client.
- Police Archivo hébergée avec le site (paquet `@fontsource-variable/archivo`).

## Organisation

| Chemin | Rôle |
| --- | --- |
| `astro.config.mjs` | `site` et `base` de GitHub Pages |
| `src/content.config.ts` | Schéma de la collection `projects` |
| `src/content/projects/*.md` | Un fichier par projet |
| `src/data/site.ts` | Nom, rôle, description et contacts |
| `src/utils/url.ts` | `withBase()`, qui préfixe les chemins internes |
| `src/layouts/BaseLayout.astro` | Structure HTML, métadonnées, en-tête et pied de page |
| `src/components/` | `Header`, `Hero`, `ProjectCard`, `Illustration`, `VideoSlot`, `Footer` |
| `src/components/illustrations/` | Un schéma SVG par projet sans vidéo |
| `src/pages/index.astro` | Accueil : présentation et liste des projets |
| `src/pages/projects/[...slug].astro` | Page de détail, générée pour chaque projet |
| `src/pages/404.astro` | Page introuvable |
| `src/styles/global.css` | Couleurs, polices et styles partagés |
| `src/assets/` | Images optimisées par Astro (portrait) |
| `public/` | Fichiers copiés tels quels (vidéos, favicon) |
| `.github/workflows/deploy.yml` | Construction et publication |

## Projets

Le nom du fichier donne l'URL : `push-swap.md` devient `/portfolio/projects/push-swap/`. Le texte sous l'en-tête est le détail affiché sur la page du projet.

| Champ | Type | Obligatoire | Usage |
| --- | --- | --- | --- |
| `title` | texte | oui | Titre |
| `order` | entier positif | oui | Position sur l'accueil |
| `category` | texte | oui | Catégorie |
| `summary` | texte | oui | Résumé sur l'accueil, repris sur la page de détail |
| `stack` | liste | oui | Technologies ; une liste vide masque le bloc |
| `skills` | liste | oui | Compétences, sur la page de détail |
| `illustration` | nom de schéma | non | Schéma affiché à la place de l'emplacement vidéo |
| `caption` | texte | non | Ce que le projet a appris, sous le schéma |
| `video` | texte | non | Chemin depuis `public/`, ex. `videos/push-swap.mp4` |
| `poster` | texte | non | Image affichée avant la lecture |
| `repo` | URL | non | Bouton « Voir le code » |
| `demo` | URL | non | Bouton « Voir la démo » |
| `featured` | booléen | non | Projet affiché en plus grand (`false` par défaut) |

Un champ inconnu ou d'un mauvais type fait échouer le build. En revanche, l'existence des fichiers `video` et `poster` n'est pas vérifiée : il faut contrôler la page.

Pour ajouter un projet, créer un fichier dans `src/content/projects/`. La bande sur l'accueil et la page sont générées automatiquement.

## Liens et `base`

Le site est servi sous `/portfolio`. Un lien écrit `/projects/cub3d/` serait donc cassé en ligne. Tout chemin interne passe par `withBase()` :

```astro
---
import { withBase } from '../utils/url';
---
<a href={withBase('projects/cub3d/')}>cub3D</a>
```

Si le dépôt change de nom, modifier `base` dans `astro.config.mjs`. Avec un domaine personnalisé, mettre ce domaine dans `site` et supprimer `base`.

## Design

Chaque projet occupe une bande pleine largeur, sans grille de cartes. Le bleu s'assombrit d'une bande à l'autre : `index.astro` transmet `depth` à `ProjectCard`, qui mélange `--blue` et `--deep`. L'en-tête, la présentation et le contact sont en bleu clair (`--sky`).

Les couleurs sont des variables CSS en haut de `global.css`. La police est Archivo, élargie (`font-stretch: 125%`) pour les titres.

### Schémas

Les schémas sont des SVG écrits à la main dans `src/components/illustrations/`. Le blanc montre la structure, le jaune ce qui circule ou ce qui est actif. Leurs styles communs sont dans `Illustration.astro`.

Pour en ajouter un :

1. créer le composant SVG, avec `role="img"` et un `aria-label` qui décrit le schéma ;
2. l'ajouter à la liste `drawings` de `Illustration.astro` ;
3. ajouter son nom à l'`enum` `illustration` de `content.config.ts` ;
4. renseigner `illustration` et `caption` dans le fichier du projet.

Garder une largeur de `viewBox` de 480 et des textes d'au moins 19 px, pour rester lisible sur mobile.

À préserver lors d'une modification :

- affichage sans défilement horizontal à 360 px ;
- focus visible et lien « Aller au contenu » ;
- animations uniquement sous `prefers-reduced-motion: no-preference` ;
- contraste suffisant du texte sur toutes les bandes.

## Vérifier avant de publier

```bash
npm run build
npm run preview
```

Contrôler l'accueil et une page de détail à 360 px et en grand écran, puis la navigation avec la touche Tab.

## Déploiement

`deploy.yml` se lance à chaque push sur `main`, ou à la main. `withastro/action` installe les dépendances et construit le site, puis `actions/deploy-pages` le publie. L'action détecte npm grâce à `package-lock.json`, qui doit donc rester dans le dépôt.
