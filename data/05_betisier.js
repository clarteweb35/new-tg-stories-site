// Bêtisier : les ratés de la génération d’images (page betisier.html).
window.SITE.betisier = [
  {
    "image": "betisier/01-double-theo.jpg",
    "titre": "Le double de Théo",
    "demande": "Une étreinte entre Théo et Dylan, au bar.",
    "resultat": "Théo est si content qu’il est venu deux fois : regardez à droite, au fond.",
    "en": {
      "titre": "Theo, twice",
      "demande": "A hug at the bar.",
      "resultat": "Theo is so happy he showed up twice: look at the back, on the right."
    }
  },
  {
    "image": "betisier/02-grands-yeux.jpg",
    "titre": "Un air un peu nerveux",
    "demande": "Un selfie devant le club, l’air un peu nerveux.",
    "resultat": "Un peu nerveux, on avait dit. Pas sorti d’un film d’épouvante.",
    "en": {
      "titre": "A little nervous",
      "demande": "A selfie outside the club, looking slightly nervous.",
      "resultat": "We said a little nervous, not straight out of a horror film."
    }
  },
  {
    "image": "betisier/03-biceps.jpg",
    "titre": "La salle de sport",
    "demande": "Andréa, en petite robe noire, devant le miroir.",
    "resultat": "Andréa n’avait pas mentionné ses séances de musculation.",
    "en": {
      "titre": "The gym",
      "demande": "Andréa in a little black dress, in front of the mirror.",
      "resultat": "Andréa never mentioned the weight training."
    }
  },
  {
    "image": "betisier/04-deux-lits.jpg",
    "titre": "Un studio, deux lits",
    "demande": "Le réveil dans un petit studio à un seul lit.",
    "resultat": "L’IA voit grand : un second lit est apparu derrière.",
    "en": {
      "titre": "One studio, two beds",
      "demande": "Waking up in a small studio with a single bed.",
      "resultat": "The AI thinks big: a second bed appeared at the back."
    }
  },
  {
    "image": "betisier/05-couple-changeant.jpg",
    "titre": "Julie et Malik, quatre fois",
    "demande": "Le même couple qui rentre à la maison.",
    "resultat": "Nouveaux visages et nouvelles tenues à chaque image.",
    "en": {
      "titre": "Julie and Malik, four times",
      "demande": "The same couple coming home.",
      "resultat": "New faces and new outfits in every picture."
    }
  },
  {
    "image": "betisier/06-nationaiity.jpg",
    "titre": "L’administration de l’IA",
    "demande": "Une carte d’identité fictive.",
    "resultat": "Il est écrit « Nationaiity ». Le service des cartes a des progrès à faire.",
    "en": {
      "titre": "AI paperwork",
      "demande": "A fictional ID card.",
      "resultat": "It says “Nationaiity”. The ID office still has some work to do."
    }
  }
];

function serie(dossier, descriptions) {
  return descriptions.map((alt, i) => ({
    image: "romans/" + dossier + "/" + String(i + 1).padStart(3, "0") + ".jpg",
    alt
  }));
}
