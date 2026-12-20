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

  // Films : colle l'identifiant de la vidéo YouTube (la fin de l'adresse après v=)
  films: [
    { titre: "Elle est rentrée plus tôt (V1)", id: "je2F9XcokzU", description: "Fiction réalisée par IA." },
    { titre: "Elle est rentrée plus tôt… — Bande-annonce", id: "gqkvMW2-_uk", vertical: true, description: "Bande-annonce réalisée par IA (format vertical)." },
  ],

  // Romans-photos : chaque image est une planche qui défile
  // Mets tes images dans le dossier romans/nom-du-roman/
  romans: [
    {
      id: "la-fiole-interdite-v2",
      titre: "La Fiole interdite (V2)",
      description: "Élias découvre une fiole dans une pièce secrète. Une gorgée suffit à changer sa vie. Roman-photo en 30 images.",
      couverture: "romans/la-fiole-interdite-v2/couverture.jpg",
      planches: serie("la-fiole-interdite-v2", [
        "Élias marche vers la maison abandonnée.", "Il observe les fenêtres.", "Il hésite devant la porte.",
        "Élias entre dans le hall.", "Il longe les fauteuils couverts de draps.", "Une feuille frémit sous les marches.",
        "Un courant d’air soulève la poussière.", "Élias ouvre le panneau secret.", "Il traverse le passage voûté.",
        "Une fiole repose entre les livres.", "Le liquide violet tourbillonne.", "Élias examine la fiole.",
        "Il hésite à boire.", "Il avale une gorgée.", "Des rubans violets entourent son torse.",
        "Sa silhouette change.", "Il touche sa joue.", "Sa barbe disparaît.",
        "Ses boucles atteignent ses épaules.", "Le jean raccourcit.", "Le jean devient un short.",
        "Les manches se défont.", "Le haut devient un débardeur court.", "Élia lève les yeux.",
        "Une lueur traverse son visage.", "Élia rouvre les yeux.", "Elle franchit le seuil.",
        "Elle court sur le sentier.", "Elle sourit.", "Trois chemins traversent la vallée devant elle."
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
      description: "Du T-shirt gris du matin aux nuits en ville : une transformation en 21 images. Personnage fictif et adulte.",
      couverture: "romans/dylan-ne-travaille-pas/couverture.jpg",
      planches: serie("dylan-ne-travaille-pas", [
        "Dylan en T-shirt gris, dans le couloir.", "Même couloir, même regard.", "Les cheveux sont lissés en arrière.",
        "Un léger sourire apparaît.", "Un trait d’eye-liner souligne les yeux.", "Le maquillage se précise.",
        "Les lèvres prennent un rouge sombre.", "Une perruque blonde change le visage.", "Un grand sourire face à l’objectif.",
        "Haut noir court et jupe violette.", "Résille et bottes noires.", "Portrait : le maquillage est terminé.",
        "Un manteau de fausse fourrure sur les épaules.", "Assise sur une chaise, bottes croisées.", "Dehors, dans la rue, en fin de journée.",
        "Elle s’approche d’une voiture.", "La nuit tombe sur la rue.", "Selfie de nuit, le 19 décembre à 3 h 42.",
        "Perruque rousse et trench beige, le 20 décembre à 17 h 04.", "Dans une chambre d’hôtel, le 20 décembre à 20 h 07.",
        "Perruque brune, la ville derrière la vitre, le 21 décembre à 21 h 14."
      ])
    },
    {
      id: "lana-une-nuit-en-club",
      titre: "Lana, une nuit en club",
      description: "Première sortie en public pour Lana : un visage qui se prépare, la file d’attente d’un club, un premier verre et une rencontre. Roman-photo en 12 images. Personnages fictifs et adultes.",
      couverture: "romans/lana-une-nuit-en-club/couverture.jpg",
      planches: serie("lana-une-nuit-en-club", [
        "Un visage propre, une page blanche.", "Un trait d’eye-liner, et déjà quelqu’un d’autre.", "Prête. Presque.",
        "Dernier coup d’œil avant de partir.", "La file d’attente. Un grand souffle.", "Allez. Un, deux, trois.",
        "Première fois qu’elle se montre ainsi.", "Personne ne me reconnaît. Ou alors tout le monde.", "Une main sur l’épaule.",
        "« Tu es superbe. »", "Lana, je te présente Lucas.", "Déjà complices."
      ])
    },
    {
      id: "elle-est-rentree-plus-tot",
      titre: "Elle est rentrée plus tôt",
      description: "Roman-photo en 33 planches, réalisé par IA. Personnages fictifs et adultes.",
      couverture: "romans/elle-est-rentree-plus-tot/couverture.jpg",
      planches: [
        { image: "romans/elle-est-rentree-plus-tot/001.jpg", legende: "Julie quitte la maison." },
        { image: "romans/elle-est-rentree-plus-tot/002.jpg", legende: "Julie s’éloigne." },
        { image: "romans/elle-est-rentree-plus-tot/003.jpg", legende: "Adrien ferme la porte." },
        { image: "romans/elle-est-rentree-plus-tot/004.jpg", legende: "Adrien ouvre le sac." },
        { image: "romans/elle-est-rentree-plus-tot/005.jpg", legende: "Adrien examine les vêtements." },
        { image: "romans/elle-est-rentree-plus-tot/006.jpg", legende: "Adrien vérifie le couloir." },
        { image: "romans/elle-est-rentree-plus-tot/007.jpg", legende: "Essai du rouge à lèvres." },
        { image: "romans/elle-est-rentree-plus-tot/008.jpg", legende: "Ajustement de la perruque." },
        { image: "romans/elle-est-rentree-plus-tot/009.jpg", legende: "Ajustement de la robe noire." },
        { image: "romans/elle-est-rentree-plus-tot/010.jpg", legende: "Pose des boucles." },
        { image: "romans/elle-est-rentree-plus-tot/011.jpg", legende: "Ajustement des bas." },
        { image: "romans/elle-est-rentree-plus-tot/012.jpg", legende: "Fermeture des chaussures." },
        { image: "romans/elle-est-rentree-plus-tot/couverture.jpg", legende: "Découverte dans le miroir." },
        { image: "romans/elle-est-rentree-plus-tot/014.jpg", legende: "Andrea relève ses cheveux." },
        { image: "romans/elle-est-rentree-plus-tot/015.jpg", legende: "Andrea éclate de rire." },
        { image: "romans/elle-est-rentree-plus-tot/016.jpg", legende: "Andrea danse." },
        { image: "romans/elle-est-rentree-plus-tot/017.jpg", legende: "Andrea traverse la chambre." },
        { image: "romans/elle-est-rentree-plus-tot/018.jpg", legende: "Andrea lève sa coupe." },
        { image: "romans/elle-est-rentree-plus-tot/019.jpg", legende: "Instant de détente." },
        { image: "romans/elle-est-rentree-plus-tot/020.jpg", legende: "Arrivée de Julie et Malik." },
        { image: "romans/elle-est-rentree-plus-tot/021.jpg", legende: "Échange devant la maison." },
        { image: "romans/elle-est-rentree-plus-tot/022.jpg", legende: "Malik ouvre la porte." },
        { image: "romans/elle-est-rentree-plus-tot/023.jpg", legende: "Entrée dans la maison." },
        { image: "romans/elle-est-rentree-plus-tot/024.jpg", legende: "Écoute derrière la porte." },
        { image: "romans/elle-est-rentree-plus-tot/025.jpg", legende: "Ouverture de la chambre." },
        { image: "romans/elle-est-rentree-plus-tot/026.jpg", legende: "Surprise face à Andrea." },
        { image: "romans/elle-est-rentree-plus-tot/027.jpg", legende: "Stupeur de Julie." },
        { image: "romans/elle-est-rentree-plus-tot/028.jpg", legende: "Réaction de Malik." },
        { image: "romans/elle-est-rentree-plus-tot/029.jpg", legende: "Premières explications." },
        { image: "romans/elle-est-rentree-plus-tot/030.jpg", legende: "Discussion au bord du lit." },
        { image: "romans/elle-est-rentree-plus-tot/031.jpg", legende: "Réponse de Julie." },
        { image: "romans/elle-est-rentree-plus-tot/032.jpg", legende: "Sourire de Julie." },
        { image: "romans/elle-est-rentree-plus-tot/033.jpg", legende: "Moment chaleureux entre amis proches." }
      ]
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
    },
    {
      id: "la-fiole-interdite-v1",
      titre: "La Fiole interdite (V1)",
      description: "Storyboard en 12 planches, réalisé par IA. Première version. Personnages fictifs et adultes.",
      couverture: "romans/la-fiole-interdite-v1/003.jpg",
      planches: [
        { image: "romans/la-fiole-interdite-v1/001.jpg", legende: "La maison abandonnée." },
        { image: "romans/la-fiole-interdite-v1/002.jpg", legende: "La porte secrète." },
        { image: "romans/la-fiole-interdite-v1/003.jpg", legende: "La fiole." },
        { image: "romans/la-fiole-interdite-v1/004.jpg", legende: "Il boit la potion." },
        { image: "romans/la-fiole-interdite-v1/005.jpg", legende: "Le cyclone magique." },
        { image: "romans/la-fiole-interdite-v1/006.jpg", legende: "La transformation des pieds." },
        { image: "romans/la-fiole-interdite-v1/007.jpg", legende: "Les jambes se transforment." },
        { image: "romans/la-fiole-interdite-v1/008.jpg", legende: "Le corps devient féminin." },
        { image: "romans/la-fiole-interdite-v1/009.jpg", legende: "Le visage se transforme." },
        { image: "romans/la-fiole-interdite-v1/010.jpg", legende: "La révélation." },
        { image: "romans/la-fiole-interdite-v1/011.jpg", legende: "Son nouveau regard." },
        { image: "romans/la-fiole-interdite-v1/012.jpg", legende: "La Fiole interdite : et si une simple gorgée pouvait tout changer ?" }
      ]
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
  "dylan-ne-travaille-pas": [16, 17, 19, 20, 21],
  "la-fiole-interdite-v2": [24, 25, 26, 27, 28, 29, 30],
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
