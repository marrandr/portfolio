# Portfolio 42 de Mara Pascal

Site qui présente mes projets de l'École 42 (login : `marrandr`).
Il est statique, construit avec [Astro](https://astro.build), et prévu pour GitHub Pages à l'adresse <https://marrandr.github.io/portfolio/>.

Pour l'architecture du code, voir [dev_doc.md](dev_doc.md).

## Lancer le site en local

Il faut Node.js 22.12 ou plus récent.

```bash
npm install
npm run dev
```

Le site s'ouvre sur <http://localhost:4321/portfolio/>. Le `/portfolio` est nécessaire, comme en ligne.

Pour vérifier la version finale :

```bash
npm run build
npm run preview
```

## Ajouter une vidéo à un projet

1. Exporter la vidéo en **MP4 H.264**, idéalement **moins de 10 Mo**. Avec ffmpeg :

   ```bash
   ffmpeg -i source.mov -vf "scale=-2:720" -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart public/videos/push-swap.mp4
   ```

   Si le fichier reste trop lourd, augmenter `-crf` (28, puis 30) ou raccourcir la vidéo.

2. Créer l'image affichée avant la lecture, ici prise à la deuxième seconde :

   ```bash
   ffmpeg -ss 2 -i public/videos/push-swap.mp4 -frames:v 1 -q:v 3 public/videos/push-swap.jpg
   ```

3. Déclarer les deux fichiers en haut de `src/content/projects/push-swap.md` :

   ```yaml
   video: "videos/push-swap.mp4"
   poster: "videos/push-swap.jpg"
   ```

4. Vérifier la page du projet avec `npm run dev`, puis publier.

Le nom des fichiers est celui du projet : `push-swap`, `fractol`, `minishell`, `philosophers`, `cub3d`, `ft-irc`, `inception` ou `quizly`.

Trois projets attendent une vidéo : `quizly`, `cub3d` et `fractol`. Sans champ `video`, ils affichent « Démo vidéo à venir ». Sur l'accueil, l'image `poster` remplace ce cadre dès qu'elle est déclarée ; la vidéo se lit sur la page du projet.

Les autres projets ont un schéma. Si on leur ajoute une vidéo, elle apparaît au-dessus du schéma sur leur page.

## Ajouter un lien vers le code ou une démo

Dans le fichier Markdown du projet :

```yaml
repo: "https://github.com/utilisateur/depot"
demo: "https://exemple.com"
```

Un champ absent n'affiche aucun bouton.

## Mettre le site en ligne

À faire une seule fois, sur GitHub :

1. Ouvrir le dépôt `marrandr/portfolio`, puis **Settings > Pages**.
2. Dans **Build and deployment**, choisir **GitHub Actions** comme **Source**.

Avec un compte GitHub gratuit, le dépôt doit être public.

Ensuite, chaque `git push` sur `main` construit et publie le site. Le suivi se fait dans l'onglet **Actions**, où l'on peut aussi relancer le déploiement à la main.
