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
      titre: "Exemple de roman-photo",
      description: "Montre le fonctionnement du lecteur. À remplacer par tes propres romans.",
      couverture: "romans/exemple/1.svg",
      planches: [
        { image: "romans/exemple/1.svg", legende: "Première planche." },
        { image: "romans/exemple/2.svg", legende: "Deuxième planche." },
        { image: "romans/exemple/3.svg", legende: "Troisième planche." }
      ]
    }
  ]
};
