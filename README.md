# Site New TG Stories
Site statique : aucune installation, aucun outil de construction.

- `index.html` : la page d'accueil. Ouvre-la dans un navigateur pour voir le site.
- `js/data.js` : **tout le contenu** (films, romans-photos). C'est le seul fichier à modifier.
- `js/lecteur.js` : le diaporama des romans-photos.
- `js/app.js`, `js/outils.js` : affichage de l'accueil et petits outils.
- `css/style.css`, `css/lecteur.css` : le style.
- `mentions-legales.html` : les mentions légales.

Ajouter un film : `{ titre, id, description }` (l'id est la fin de l'adresse YouTube, après `v=`).
Ajouter un roman-photo : mettre les images dans `romans/nom-du-roman/` et les lister dans `planches`.

Mise en ligne : chaque `git push` sur `main` met à jour https://clarteweb35.github.io/new-tg-stories-site/
