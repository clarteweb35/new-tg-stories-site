// Page « Univers » NON RÉPERTORIÉE : arbre des relations, toutes les fiches (publiées ou non) et toutes les histoires.
// Rien de cela n'apparaît sur le site public : pas de lien, pas de sitemap, pas de llms.txt ni d'API, balise noindex.
// Une fiche personnage devient publique dès qu'une histoire publiée (roman-photo ou BD) la concerne ; l'arbre et les « proches » ne sont jamais publics.
// Adresse (ne pas la communiquer) : https://www.nyxswap.fr/<universDossier>/
window.SITE.universDossier = "univers-7kq2x9";
// Pour forcer la publication d'une fiche avant son histoire, ajouter son identifiant ici.
window.SITE.fichesPubliees = [];
// Histoires pas encore publiées (affichées seulement sur la page Univers) : { titre, resume, personnages: ["id", …] }
window.SITE.histoiresAVenir = [];
