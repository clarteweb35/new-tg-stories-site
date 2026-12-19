# Site New TG Stories
Site statique : aucune installation, aucun outil de construction.

- `index.html` : la page d'accueil. Ouvre-la dans un navigateur pour voir le site.
- `js/data.js` : **tout le contenu** (films, romans-photos). C'est le seul fichier à modifier.
- `js/lecteur.js` : le diaporama des romans-photos.
- `js/app.js`, `js/outils.js` : affichage de l'accueil et petits outils.
- `css/style.css`, `css/lecteur.css` : le style.
- `mentions-legales.html` : les mentions légales.
- `histoires/` : pages d'aperçu pour le partage (générées par `creer-pages.js`, ne pas modifier à la main).
- `creer-pages.js` : script facultatif (Node) qui génère `histoires/`.

Ajouter un film : `{ titre, id, description }` (l'id est la fin de l'adresse YouTube, après `v=`).
Ajouter un roman-photo : mettre les images dans `romans/nom-du-roman/`, créer une vignette `couverture.jpg` (640 px de large), puis le décrire dans `planches` avec un `id` (lettres minuscules, chiffres et tirets).
Ensuite, lancer `node creer-pages.js` : cela crée la page d'aperçu `histoires/<id>/` utilisée pour le partage sur les réseaux.

Adresses de partage :
- `.../histoires/<id>/` : lien à partager (aperçu avec titre, description et image, puis ouverture du lecteur) ;
- `.../#<id>/<numéro>` : lien direct vers une planche (ex. `#makeover-patrick/5`).
Le bouton « Partager » du lecteur propose le partage du téléphone, la copie du lien et des liens WhatsApp, Telegram, Facebook, X et e-mail. Aucun script ni traceur tiers n'est chargé.

Mise en ligne : chaque `git push` sur `main` met à jour https://www.nyxswap.fr/

## Référencement (SEO / GEO)
Après toute modification de `js/data.js`, lancer `node creer-pages.js`. Il régénère le contenu de l'accueil (cartes, titre, JSON-LD),
les pages `histoires/<id>/`, `robots.txt`, `sitemap.xml` et `llms.txt`. Ne pas modifier à la main ce qui est entre les repères `<!--GEN:...-->` de `index.html`.
`a-propos.html` (avec sa FAQ et son JSON-LD) se modifie à la main.
