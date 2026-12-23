# Documentation développeur

Ce document s'adresse à toute personne qui modifie le code du portfolio. Pour l'installation, les vidéos et la mise en ligne, voir [README.md](README.md).

## Vue d'ensemble

- Astro 7, sortie 100 % statique, sans backend.
- CSS simple : styles communs dans `global.css`, le reste dans chaque composant.
- Aucun JavaScript côté client.
- Polices Inter et JetBrains Mono hébergées avec le site (paquets `@fontsource-variable`).

## Organisation

| Chemin | Rôle |
| --- | --- |
| `astro.config.mjs` | `site` et `base` de GitHub Pages |
| `src/content.config.ts` | Schéma de la collection `projects` |
| `src/content/projects/*.md` | Un fichier par projet |
| `src/data/site.ts` | Nom, rôle, description et contacts |
| `src/utils/url.ts` | `withBase()`, qui préfixe les chemins internes |
| `src/layouts/BaseLayout.astro` | Structure HTML, métadonnées, en-tête et pied de page |
| `src/components/` | `Header`, `Hero`, `ProjectCard`, `VideoSlot`, `Footer` |
| `src/pages/index.astro` | Accueil : présentation et grille des projets |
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
| `order` | entier positif | oui | Position dans la grille |
| `category` | texte | oui | Catégorie |
| `summary` | texte | oui | Résumé de la carte, repris sur la page de détail |
| `stack` | liste | oui | Technologies ; une liste vide masque le bloc |
| `skills` | liste | oui | Compétences, sur la page de détail |
| `video` | texte | non | Chemin depuis `public/`, ex. `videos/push-swap.mp4` |
| `poster` | texte | non | Image affichée avant la lecture |
| `repo` | URL | non | Bouton « Voir le code » |
| `demo` | URL | non | Bouton « Voir la démo » |
| `featured` | booléen | non | Carte plus large (`false` par défaut) |

Un champ inconnu ou d'un mauvais type fait échouer le build. En revanche, l'existence des fichiers `video` et `poster` n'est pas vérifiée : il faut contrôler la page.

Pour ajouter un projet, créer un fichier dans `src/content/projects/`. La carte et la page sont générées automatiquement.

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

Les couleurs et les polices sont des variables CSS en haut de `global.css`. La carte `ProjectCard` reprend la forme d'un ticket : la classe `.seam` dessine la perforation et ses encoches.

La grille a une colonne sur mobile, deux à partir de 42rem et trois à partir de 64rem. La carte `featured` occupe deux colonnes. Sur deux colonnes, la carte qui la précède s'élargit si elle laisserait un trou.

À préserver lors d'une modification :

- affichage sans défilement horizontal à 360 px ;
- focus visible et lien « Aller au contenu » ;
- animations uniquement sous `prefers-reduced-motion: no-preference` ;
- un seul lien par carte, étendu à toute sa surface.

## Vérifier avant de publier

```bash
npm run build
npm run preview
```

Contrôler l'accueil et une page de détail à 360 px et en grand écran, puis la navigation avec la touche Tab.

## Déploiement

`deploy.yml` se lance à chaque push sur `main`, ou à la main. `withastro/action` installe les dépendances et construit le site, puis `actions/deploy-pages` le publie. L'action détecte npm grâce à `package-lock.json`, qui doit donc rester dans le dépôt.
