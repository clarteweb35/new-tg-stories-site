// ===== CONTENU DU SITE : modifie seulement ce fichier =====
window.SITE = {
  titre: "New TG Stories",
  accroche: "Films et romans-photos de fiction réalisés par IA. Personnages fictifs et adultes.",
  // Adresse publique du site (sert aux liens de partage et aux pages d aperçu)
  urlSite: "https://www.nyxswap.fr/",

  // Roman-photo mis « à la une » sur l'accueil (identifiant du roman)
  alaune: "dylan-ne-travaille-pas",

  // Page Fanvue : version complète et contenus exclusifs. Le site montre toutes les histoires ; seules les scènes de baiser ou d'intimité sont floutées.
  fanvue: "https://www.fanvue.com/nyxswap.fr",

  // Écran de fin de chaque roman-photo : un bouton n'apparaît que si son adresse est renseignée.
  // MYM : page de la créatrice (le bouton MYM n’apparaît que si cette adresse est renseignée).
  mym: "https://mym.fans/Nyxswap",
  youtube: "https://www.youtube.com/@newTGstories",

  // Films : colle l'identifiant de la vidéo YouTube (la fin de l'adresse après v=)
  films: [
    { titre: "Elle est rentrée plus tôt (V1)", id: "je2F9XcokzU", description: "Fiction réalisée par IA." },
    { titre: "Elle est rentrée plus tôt… — Bande-annonce", id: "gqkvMW2-_uk", vertical: true, description: "Bande-annonce réalisée par IA (format vertical)." },
    { titre: "Lana, une nuit en club : le prologue", id: "GYtknu5TPlU", vertical: true, description: "Le prologue en vidéo (format vertical), réalisé par IA. Personnages fictifs et adultes." },
    { titre: "Dylan ne travaille pas aujourd’hui", id: "5HFBBmYPg8Y", vertical: true, description: "Le roman-photo en vidéo (format vertical), réalisé par IA. Personnages fictifs et adultes." },
  ],

  // Romans-photos : chaque image est une planche qui défile
  // Mets tes images dans le dossier romans/nom-du-roman/
  romans: [
    {
      id: "la-fiole-interdite-v2",
      titre: "La Fiole interdite (V2)",
      description: "Élias découvre une fiole dans une pièce secrète. Une gorgée suffit à changer sa vie. Roman-photo en 27 images.",
      couverture: "romans/la-fiole-interdite-v2/couverture.jpg",
      planches: serie("la-fiole-interdite-v2", [
        "Élias marche vers la maison abandonnée.", "Il observe les fenêtres.", "Il hésite devant la porte.",
        "Élias entre dans le hall.", "Il longe les fauteuils couverts de draps.", "Une feuille frémit sous les marches.",
        "Un courant d’air soulève la poussière.", "Élias ouvre le panneau secret.", "Il traverse le passage voûté.",
        "Une fiole repose entre les livres.", "Le liquide violet tourbillonne.", "Élias examine la fiole.",
        "Il hésite à boire.", "Il avale une gorgée.", "Des rubans violets entourent son torse.",
        "Sa silhouette change.", "Il touche sa joue.", "Sa barbe disparaît.",
        "Ses boucles atteignent ses épaules.", "Le jean devient un short.",
        "Les manches se défont.", "Le haut devient un débardeur court.", "Élia lève les yeux.",
        "Une lueur traverse son visage.", "Élia rouvre les yeux.", "Elle franchit le seuil.",
        "Elle court sur le sentier."
      ])
    },
    {
      id: "makeover-patrick",
      titre: "Makeover Patrick",
      description: "Du premier portrait à la robe bordeaux, le relooking de Patrick en 12 images.",
      couverture: "romans/makeover-patrick/couverture.jpg",
      planches: serie("makeover-patrick", [
        "Patrick en T-shirt gris.", "Patrick dans le couloir lumineux.", "Les traits du visage changent.",
        "Un sourire se dessine.", "Le maquillage souligne les yeux.", "Les cheveux s’allongent.",
        "Des boucles encadrent le visage.", "Une chemise noire remplace le T-shirt.",
        "Une veste complète la tenue.", "Portrait en veste noire.", "Portrait en robe bordeaux.",
        "Vue en pied dans le couloir, en robe bordeaux et bottes noires."
      ])
    },
    {
      id: "dylan-ne-travaille-pas",
      titre: "Dylan ne travaille pas aujourd’hui",
      description: "Du T-shirt gris du matin aux nuits en ville : une transformation en 27 images, heure par heure. Personnage fictif et adulte.",
      couverture: "romans/dylan-ne-travaille-pas/couverture.jpg",
      planches: serie("dylan-ne-travaille-pas", [
        "Carte titre : Dylan ne travaille pas aujourd’hui.",
        "Dylan en T-shirt gris, dans le couloir.",
        "10 h 30 : Même couloir, même regard.",
        "Même couloir, même regard.",
        "10 h 45 : Les cheveux sont lissés en arrière.",
        "Les cheveux sont lissés en arrière.",
        "11 h 00 : Un léger sourire apparaît.",
        "Un léger sourire apparaît.",
        "11 h 20 : Un trait d’eye-liner souligne les yeux.",
        "Un trait d’eye-liner souligne les yeux.",
        "11 h 45 : Le maquillage se précise.",
        "Le maquillage se précise.",
        "12 h 10 : Les lèvres prennent un rouge sombre.",
        "Les lèvres prennent un rouge sombre.",
        "12 h 40 : Une perruque blonde change le visage.",
        "Une perruque blonde change le visage.",
        "13 h 15 : Le maquillage est terminé.",
        "Le maquillage est terminé.",
        "13 h 30 : Haut noir court et jupe violette.",
        "Haut noir court et jupe violette.",
        "13 h 50 : Résille et bottes noires.",
        "Résille et bottes noires.",
        "14 h 30 : Un manteau de fausse fourrure sur les épaules.",
        "Un manteau de fausse fourrure sur les épaules.",
        "16 h 30 : Dehors, en fin de journée.",
        "Dehors, en fin de journée.",
        "Dernière page : plus de contenus sur nyxswap.fr, liens Fanvue et MYM."
      ])
    },
    {
      id: "lana-une-nuit-en-club",
      titre: "Lana, une nuit en club",
      description: "Première sortie en public pour Lana : un réveil tardif, un visage qui se prépare, la file d’attente d’un club, un premier verre et une rencontre. Roman-photo en 13 images. Personnages fictifs et adultes.",
      couverture: "romans/lana-une-nuit-en-club/couverture.jpg",
      planches: serie("lana-une-nuit-en-club", [
        "Réveil. Elle hésite à rester au lit.", "Un visage propre, une page blanche.", "Un trait d’eye-liner, et déjà quelqu’un d’autre.", "Prête. Presque.",
        "Dernier coup d’œil avant de partir.", "La file d’attente. Un grand souffle.", "Allez. Un, deux, trois.",
        "Première fois qu’elle se montre ainsi.", "Personne ne me reconnaît. Ou alors tout le monde.", "Une main sur l’épaule.",
        "« Tu es superbe. »", "Lana, je te présente Lucas.", "Déjà complices."
      ])
    },
    {
      id: "elle-est-rentree-plus-tot-v3",
      titre: "Elle est rentrée plus tôt (V3)",
      description: "Une maison vide, un téléphone posé sur la commode, et quelqu’un qui rentre plus tôt que prévu. Roman-photo en 35 planches, version 3, réalisé par IA. Personnages fictifs et adultes.",
      couverture: "romans/elle-est-rentree-plus-tot-v3/couverture.jpg",
      planches: serie("elle-est-rentree-plus-tot-v3", [
        "Adrien règle le cadrage d’un téléphone posé sur la commode.",
        "Adrien retire sa casquette.",
        "Adrien regarde les vêtements.",
        "Adrien devant le miroir.",
        "Adrien se rase devant le miroir.",
        "Le maquillage est appuyé.",
        "Adrien enfile la perruque.",
        "Le lit vide.",
        "Andréa lisse sa jupe.",
        "Andréa met les bijoux.",
        "Andréa enfile les ballerines.",
        "Andréa devant le miroir.",
        "Andréa traverse la chambre.",
        "Andréa, assise face à l’objectif.",
        "Julie et Malik arrivent (vue caméra).",
        "Malik ferme la porte.",
        "Un rire dans la chambre.",
        "Julie, la main sur la poignée.",
        "Andréa entend la poignée.",
        "La porte s’ouvre.",
        "Andréa se lève d’un bond.",
        "Julie, la main sur la bouche.",
        "Julie et Malik dans la chambre.",
        "Andréa regarde ses mains.",
        "Julie et Malik devant le chemisier.",
        "Andréa répond à Julie.",
        "Julie demande un prénom.",
        "Andréa donne son prénom.",
        "Julie sourit, Malik parle.",
        "Julie et Andréa s’assoient.",
        "Julie et Andréa éclatent de rire sur le lit.",
        "Malik, appuyé contre la porte.",
        "Un baiser sur le bord du lit.",
        "Malik fait signe de garder le secret.",
        "Fin."
      ])
    }
  ]
};

function serie(dossier, descriptions) {
  return descriptions.map((alt, i) => ({
    image: "romans/" + dossier + "/" + String(i + 1).padStart(3, "0") + ".jpg",
    alt
  }));
}

// Planches floutées (scènes de baiser ou d'intimité) : numéros des images dont le fichier est flouté.
// Pour flouter ou dé-flouter une planche : changer ici ET remplacer le fichier .jpg correspondant.
window.SITE.floutees = {
  "la-fiole-interdite-v2": [22, 23, 24, 25, 26, 27],
  "makeover-patrick": [10, 11, 12],
  "elle-est-rentree-plus-tot-v3": [31, 32, 33, 34]
};
window.SITE.romans.forEach(r => {
  const nums = window.SITE.floutees[r.id] || [];
  r.planches.forEach(p => {
    const n = parseInt((p.image.match(/(\d+)\.jpg$/) || [])[1], 10);
    if (nums.includes(n)) { const k = p.alt ? "alt" : "legende"; p[k] = (p[k] || "") + " (image floutée)"; p.floutee = true; }
  });
});

// Dernière planche « page cliquable » : l'image est suivie des boutons Fanvue et MYM (pas d'écran de fin générique).
window.SITE.romans.forEach(r => { if (r.id === "dylan-ne-travaille-pas") r.planches[r.planches.length - 1].liens = true; });
