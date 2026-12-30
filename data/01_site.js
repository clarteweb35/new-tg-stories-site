// Réglages généraux, films (window.SITE créé ici)
window.SITE = {
  titre: "New TG Stories",
  accroche: "Films et romans-photos de fiction réalisés par IA. Personnages fictifs et adultes.",
  // Adresse publique du site (sert aux liens de partage et aux pages d aperçu)
  urlSite: "https://www.nyxswap.fr/",

  // Roman-photo mis « à la une » sur l'accueil (identifiant du roman)
  alaune: "dylan-ne-travaille-pas",

  // Page Fanvue : version complète et contenus exclusifs. Le site montre toutes les histoires en entier.
  fanvue: "https://www.fanvue.com/nyxswap.fr",

  // Écran de fin de chaque roman-photo : un bouton n'apparaît que si son adresse est renseignée.
  // MYM : page de la créatrice (le bouton MYM n’apparaît que si cette adresse est renseignée).
  mym: "https://mym.fans/Nyxswap",
  youtube: "https://www.youtube.com/@newTGstories",
  // Instagram : compte @nyxswap.ai (lien ajouté au pied de toutes les pages par ajouter-rgpd.js)
  instagram: "https://www.instagram.com/nyxswap.ai/",

  // Films : colle l'identifiant de la vidéo YouTube (la fin de l'adresse après v=)
  films: [
    { titre: "Elle est rentrée plus tôt (V1)", id: "je2F9XcokzU", vertical: true, description: "Fiction réalisée par IA." },
    { titre: "Elle est rentrée plus tôt… — Bande-annonce", id: "gqkvMW2-_uk", vertical: true, bandeAnnonce: true, description: "Bande-annonce réalisée par IA (format vertical)." },
    { titre: "Lana, une nuit en club : le prologue", id: "GYtknu5TPlU", vertical: true, description: "Le prologue en vidéo (format vertical), réalisé par IA. Personnages fictifs et adultes." },
    { titre: "Dylan ne travaille pas aujourd’hui", id: "5HFBBmYPg8Y", vertical: true, description: "Le roman-photo en vidéo (format vertical), réalisé par IA. Personnages fictifs et adultes." },
    // Vidéos hébergées sur le site (lecture directe) avec un lien vers YouTube : fichier = vidéo dans videos/, poster = image d'aperçu, youtube = lien « Voir sur YouTube ».
    { titre: "Lana, une nuit au Californique", fichier: "videos/lana-une-nuit-au-californique.mp4", poster: "romans/lana-et-lucas-californique/couverture.jpg", youtube: "https://www.youtube.com/watch?v=eVN2c6P1G8E", vertical: true, description: "Le roman-photo en vidéo, heure par heure, de 19 h à 13 h 47, avec une bande-son de club (format vertical), réalisé par IA. Personnages fictifs et adultes." },
    { titre: "Dylan ne travaille pas aujourd’hui : la version complète", fichier: "videos/dylan-ne-travaille-pas-version-complete.mp4", poster: "romans/dylan-ne-travaille-pas/couverture.jpg", youtube: "https://www.youtube.com/watch?v=5HFBBmYPg8Y", vertical: true, description: "La version complète du roman-photo en vidéo (format vertical), réalisée par IA. Personnages fictifs et adultes." },
    { titre: "J’ai une proposition : la bande-annonce", fichier: "videos/j-ai-une-proposition-bande-annonce.mp4", poster: "romans/clement-j-ai-une-proposition/couverture.jpg", youtube: "https://www.youtube.com/shorts/v3u3HxVWdHE", vertical: true, bandeAnnonce: true, description: "La bande-annonce du roman-photo (format vertical, 45 s), réalisée par IA. Personnages fictifs et adultes." },
    { titre: "J’ai une proposition : le roman-photo en vidéo", id: "04mqHCL5iDQ", description: "Le journal d’Adrien en vidéo (format horizontal, 1 min 46) : un mariage dans les vignes, un makeover et un shooting dans un studio de télé. Réalisé par IA. Personnages fictifs et adultes." },
  ],

};
