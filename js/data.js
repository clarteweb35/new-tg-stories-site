// ===== CONTENU DU SITE : modifie seulement ce fichier =====
window.SITE = {
  titre: "New TG Stories",
  accroche: "Films, romans-photos et histoires.",

  // Films : colle l'identifiant de la vidéo YouTube (la fin de l'adresse après v=)
  films: [
    { titre: "Elle est rentrée plus tôt (V1)", id: "je2F9XcokzU", description: "Fiction réalisée par IA." },
    { titre: "Elle est rentrée plus tôt… — Bande-annonce", id: "gqkvMW2-_uk", vertical: true, description: "Bande-annonce 100 % IA (format vertical)." },
  ],

  // Romans-photos : chaque image est une planche qui défile
  // Mets tes images dans le dossier romans/nom-du-roman/
  romans: [
    {
      titre: "Elle est rentrée plus tôt",
      description: "Roman-photo en 33 planches, réalisé par IA. Personnages fictifs et adultes.",
      couverture: "romans/elle-est-rentree-plus-tot/013.jpg",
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
        { image: "romans/elle-est-rentree-plus-tot/013.jpg", legende: "Découverte dans le miroir." },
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
    }
  ]
};
