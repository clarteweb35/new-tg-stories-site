// Page « Univers » NON RÉPERTORIÉE : arbre des relations, toutes les fiches (publiées ou non) et toutes les histoires.
// Rien de cela n'apparaît sur le site public : pas de lien, pas de sitemap, pas de llms.txt ni d'API, balise noindex.
// Une fiche personnage devient publique dès qu'une histoire publiée (roman-photo ou BD) la concerne ; l'arbre et les « proches » ne sont jamais publics.
// Adresse (ne pas la communiquer) : https://www.nyxswap.fr/<universDossier>/
window.SITE.universDossier = "univers-7kq2x9";
// Pour forcer la publication d'une fiche avant son histoire, ajouter son identifiant ici.
window.SITE.fichesPubliees = [];
// Histoires pas encore publiées (affichées seulement sur la page Univers) : { titre, resume, personnages: ["id", …] }
window.SITE.histoiresAVenir = [];
// Version PUBLIQUE d'une fiche, limitée à ce que révèlent les histoires publiées (remplace accroche/age/infos/bio/photos sur le site public ;
// la page Univers garde la fiche complète). Une entrée par personnage : { fr: {...}, en: {...}, vignette }.
window.SITE.fichesPubliques = {
  bruno: {
    vignette: "romans/laurence-sous-les-plumes/038.jpg",
    fr: {
      accroche: "Fils de famille nantais, charmeur et provocateur.",
      age: "24 ans en 1974",
      infos: [["Âge", "24 ans en 1974"], ["Origine", "Saint-Mars-du-Désert, près de Nantes, dans une famille fortunée"], ["Études", "Lettres, à Nantes"], ["Caractère", "Charmeur, provocateur"]],
      bio: [
        { titre: "D’où il vient.", texte: "Il est né vers 1950 à Saint-Mars-du-Désert, près de Nantes, dans une famille riche. Il vient du même village que Laurent." },
        { titre: "Ses études.", texte: "Étudiant en lettres à Nantes, il redouble plusieurs fois : il préfère les soirées étudiantes aux cours. C’est ainsi qu’il se retrouve dans la même classe que Laurent, de quatre ans son cadet." },
        { titre: "Son caractère.", texte: "Charmeur, provocateur, un vrai sale gosse. Il harcèle Laurent depuis le jour de sa naissance : à la fac, à la cantine, à la supérette, devant tout le monde." },
        { titre: "Nantes, 1974.", texte: "Un soir, devant le Perroquet Rose, il découvre ce que Laurent fait la nuit." }
      ],
      photos: [
        { src: "romans/laurence-sous-les-plumes/008.jpg", alt: "À la supérette, Bruno se moque de Laurent devant les badauds.", legende: "Sous les plumes (1974)" },
        { src: "romans/laurence-sous-les-plumes/032.jpg", alt: "À la cantine, Bruno embête Laurent.", legende: "Sous les plumes (1974)" },
        { src: "romans/laurence-sous-les-plumes/038.jpg", alt: "Bruno, dans la rue, devant le club.", legende: "Sous les plumes (1974)" }
      ]
    },
    en: {
      accroche: "A wealthy young man from Nantes, charming and provocative.",
      age: "24 years old in 1974",
      infos: [["Age", "24 in 1974"], ["Origin", "Saint-Mars-du-Désert, near Nantes, from a wealthy family"], ["Studies", "Literature, in Nantes"], ["Character", "Charming, provocative"]],
      bio: [
        { titre: "Where he comes from.", texte: "He was born around 1950 in Saint-Mars-du-Désert, near Nantes, into a rich family. He comes from the same village as Laurent." },
        { titre: "His studies.", texte: "A literature student in Nantes, he repeats several years: he prefers student parties to classes. That is how he ends up in the same class as Laurent, who is four years younger." },
        { titre: "His character.", texte: "Charming, provocative, a real brat. He has bullied Laurent since the day Laurent was born: at university, in the canteen, at the corner shop, in front of everyone." },
        { titre: "Nantes, 1974.", texte: "One night, outside the Perroquet Rose, he discovers what Laurent does at night." }
      ],
      photos: [
        { src: "romans/laurence-sous-les-plumes/008.jpg", alt: "At the corner shop, Bruno mocks Laurent in front of the onlookers.", legende: "Under the Feathers (1974)" },
        { src: "romans/laurence-sous-les-plumes/032.jpg", alt: "In the canteen, Bruno picks on Laurent.", legende: "Under the Feathers (1974)" },
        { src: "romans/laurence-sous-les-plumes/038.jpg", alt: "Bruno in the street, outside the club.", legende: "Under the Feathers (1974)" }
      ]
    }
  }
};

// Articles de blog masqués du site public (trop révélateurs) ; ils reviendront quand les histoires concernées seront publiées.
window.SITE.blogMasques = ["les-le-goff"];
