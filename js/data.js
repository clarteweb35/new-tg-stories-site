// FICHIER GÉNÉRÉ par creer-pages.js à partir de data/*.js : ne pas modifier ici, modifier les fichiers de data/.

// ----- data/01_site.js -----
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
  ],

};

// ----- data/02_personnages.js -----
  // Personnages : la grille de personnages.html et une fiche par personnage principal (personnage/<id>/) sont générées par creer-pages.js.
  // « autres » : les proches du personnage, présentés dans sa fiche (photo facultative : sans photo, une pastille avec l'initiale s'affiche).
  // « histoires » : ids de romans-photos. Âges, bios et liens : à relire.
window.SITE.personnages = [
    {
      id: "andrea", nom: "Andréa", alias: "Adrien", age: "28 ans",
      accroche: "Adrien, seul à la maison, devient Andréa.",
      vignette: "personnages/andrea-visage.jpg",
      photos: [
        { src: "personnages/adrien.jpg", alt: "Portrait d’Adrien, cheveux bruns, fine barbichette, T-shirt noir", legende: "Adrien" },
        { src: "personnages/andrea-visage.jpg", alt: "Portrait d’Andréa, perruque blonde mi-longue, maquillage appuyé, chemisier écru", legende: "Andréa" },
        { src: "personnages/andrea-trois-quarts.jpg", alt: "Andréa de trois quarts, perruque blonde, boucles d’oreilles argentées", legende: "Andréa, de trois quarts" },
        { src: "personnages/andrea-en-pied.jpg", alt: "Andréa en pied, chemisier écru, jupe bleu ardoise, ballerines noires", legende: "Andréa, en pied" }
      ],
      infos: [
        ["Âge", "28 ans"], ["Prénom d’usage", "Andréa"],
        ["Origine", "Lyon"],
        ["Vit à", "Paris, dans un grand appartement d’un quartier populaire, avec sa compagne Julie"],
        ["Santé", "Maladie de Crohn, diagnostiquée en 2020 (pendant le Covid)"],
        ["Métier", "Informaticien dans l’entreprise fondée par Bruno, en télétravail"],
        ["Situation", "En couple avec Julie"],
        ["Cheveux", "Bruns, courts sur les côtés, plus longs et ondulés sur le dessus (perruque blonde mi-longue pour Andréa)"],
        ["Yeux", "Bruns"],
        ["Silhouette", "Fine et élancée"],
        ["Style d’Andréa", "Chemisier écru, jupe bleu ardoise, ballerines noires, boucles d’oreilles en boules argentées, bracelet fin"]
      ],
      bio: [
        { titre: "Origines.", texte: "Lyon, entre un père cheminot et une mère couturière : c’est elle qui lui a appris à reconnaître un tissu au toucher." },
        { titre: "Parcours et installation.", texte: "Monté à Paris après des études d’informatique, il vit depuis deux ans avec sa compagne Julie dans un grand appartement d’un quartier populaire. Sa chambre lui sert aussi de petit studio pour se filmer." },
        { titre: "Le Crohn.", texte: "En 2020, en plein Covid, après des mois de douleurs que personne ne prenait au sérieux, on lui diagnostique la maladie de Crohn : une maladie inflammatoire chronique de l’intestin, qui évolue par poussées imprévisibles entre des périodes de rémission. Douleurs, urgences, fatigue qui écrase tout, traitements lourds : en poussée, le bureau et les transports sont hors de portée. Le confinement avait rendu le télétravail naturel, il l’est resté. De l’extérieur, rien ne se voit, et c’est bien là le problème : « Tu n’as pas l’air malade » est la phrase qu’il entend le plus. Il aimerait qu’on sache que ce n’est ni du stress ni un simple mal de ventre. L’AFA Crohn RCH France informe et soutient les malades et leurs proches." },
        { titre: "Ce qu’il fait.", texte: "Informaticien dans l’entreprise fondée par Bruno : il développe et dépanne des sites et des applications. Il travaille de chez lui, ce que sa maladie rend nécessaire, et cela lui laisse parfois des après-midi entiers de silence, la maison vide." },
        { titre: "Double facette.", texte: "Adrien, c’est le look décontracté : T-shirt, jogging, casquette, une fine barbichette. Andréa, c’est le visage rasé, la perruque blonde, le maquillage et des tenues plus féminines et soignées. Il se filme pour se voir de l’extérieur, avant de se montrer un jour à d’autres." },
        { titre: "Routine et QG.", texte: "Marché du samedi, friperies, café allongé devant l’écran et playlists calmes pendant qu’il travaille. Son QG : la commode de la chambre, d’où son téléphone voit tout." },
        { titre: "Petits travers.", texte: "Plie ses vêtements au carré, range toujours la même casquette au même endroit et recommence chaque prise tant que le cadrage n’est pas parfait." },
        { titre: "Vie à deux.", texte: "Julie est sa compagne. Elle ne sait rien d’Andréa jusqu’à cet après-midi où elle rentre plus tôt que prévu, avec son collègue Malik. La découverte est gênante, puis la conversation s’ouvre avec curiosité et bienveillance." }
      ],
      histoires: ["elle-est-rentree-plus-tot-v3"],
      carrousel: [
        { roman: "elle-est-rentree-plus-tot-v3", image: "romans/elle-est-rentree-plus-tot-v3/001.jpg" },
        { roman: "elle-est-rentree-plus-tot-v3", image: "romans/elle-est-rentree-plus-tot-v3/003.jpg" },
        { roman: "elle-est-rentree-plus-tot-v3", image: "romans/elle-est-rentree-plus-tot-v3/006.jpg" },
        { roman: "elle-est-rentree-plus-tot-v3", image: "romans/elle-est-rentree-plus-tot-v3/007.jpg" },
        { roman: "elle-est-rentree-plus-tot-v3", image: "romans/elle-est-rentree-plus-tot-v3/009.jpg" },
        { roman: "elle-est-rentree-plus-tot-v3", image: "romans/elle-est-rentree-plus-tot-v3/010.jpg" },
        { roman: "elle-est-rentree-plus-tot-v3", image: "romans/elle-est-rentree-plus-tot-v3/013.jpg" },
        { roman: "elle-est-rentree-plus-tot-v3", image: "romans/elle-est-rentree-plus-tot-v3/014.jpg" },
        { roman: "elle-est-rentree-plus-tot-v3", image: "romans/elle-est-rentree-plus-tot-v3/024.jpg" }
      ],
      autres: [
        { nom: "Julie", age: "29 ans", role: "Sa compagne", photo: "personnages/julie.jpg", alt: "Portrait de Julie, cheveux châtains ondulés, pull vert sauge",
          texte: "Chargée de projet marketing dans l’entreprise fondée par Bruno, à Paris, où elle travaille avec Malik. Elle rentre plus tôt que prévu et découvre Andréa ; après la surprise, elle demande son prénom et s’assoit pour parler.",
          liens: "Compagne d’Adrien. Rentre avec son collègue Malik." },
        { nom: "Malik", age: "32 ans", role: "Collègue de Julie", photo: "personnages/malik.jpg", alt: "Portrait de Malik, barbe soignée, chemise bleu marine",
          texte: "Directeur artistique dans la même entreprise que Julie. Originaire de Marseille, musicien, passionné de photographie. Il l’accompagne ce jour-là et prend la situation avec bienveillance.",
          liens: "Collègue de Julie, qui l’invite à la maison. Il rencontre Andréa le jour même." }
      ]
    },
    {
      id: "patrick", nom: "Patrick Serpault", age: "54 ans",
      accroche: "Artisan le jour, bordeaux le week-end.",
      vignette: "personnages/patrick-veste.jpg",
      photos: [
        { src: "personnages/patrick-naturel.jpg", alt: "Portrait de Patrick, cheveux gris ondulés, T-shirt gris, couloir lumineux", legende: "Patrick" },
        { src: "personnages/patrick-boucles.jpg", alt: "Patrick, cheveux bouclés, maquillé, T-shirt gris", legende: "Les boucles" },
        { src: "personnages/patrick-veste.jpg", alt: "Patrick en veste noire sur chemise noire, couloir lumineux", legende: "En veste noire" }
      ],
      infos: [
        ["Âge", "54 ans"], ["Origine", "Nantes"],
        ["Vit à", "Un appartement traversant lumineux, au bout d’un couloir orné d’un tableau de plage"],
        ["Métier", "Artisan touche-à-tout (rénovation légère, agencement), régisseur ponctuel"],
        ["Famille", "Marié à Christiane depuis vingt ans ; des adolescents, et une belle-fille, Chloé"],
        ["Cheveux", "Bouclés, un peu clairsemés ; barbe de trois jours"],
        ["Style", "T-shirt gris délavé le jour ; robe bordeaux ajustée, collants opaques, bottes hautes en cuir et bijoux dorés le soir"],
        ["Goûts", "Playlists rock et synth-pop des années 80, brocantes du dimanche"]
      ],
      bio: [
        { titre: "Origines.", texte: "Nantes, avec une enfance partagée entre les chantiers navals de Saint-Nazaire et les étés sur la côte atlantique." },
        { titre: "Parcours et installation.", texte: "Ancien technicien de maintenance dans l’industrie avant de se reconvertir dans la rénovation légère et l’agencement. Il vit aujourd’hui dans un appartement traversant lumineux, au bout d’un couloir où trône un tableau de plage qui lui rappelle ses repères." },
        { titre: "Ce qu’il fait.", texte: "Artisan touche-à-tout et régisseur ponctuel pour des tournages, des expositions ou des réceptions privées. En semaine, il gère des devis, des petits chantiers et des dépannages sans chichis." },
        { titre: "Double facette.", texte: "Au quotidien, T-shirt gris délavé, barbe de trois jours, cheveux bouclés un peu clairsemés et pragmatisme calme. Le soir ou le week-end, il assume un registre beaucoup plus affirmé : robe bordeaux ajustée, collants opaques, bottes hautes en cuir, bijoux dorés et rouge à lèvres, pour des soirées privées, des cabarets ou des shootings où il retrouve un autre rapport à l’espace et au regard." },
        { titre: "Routine et QG.", texte: "Café serré tôt le matin, brocantes du dimanche, apéros tardifs chez des amis et longues playlists rock ou synth-pop des années 80." },
        { titre: "Petits travers.", texte: "Garde des vis et des chutes de câble « au cas où » dans trois boîtes différentes, hésite toujours avant de jeter un pot de peinture entamé et passe un temps fou à régler la hauteur de ses cadres." },
        { titre: "Vie de famille.", texte: "Marié depuis vingt ans avec Christiane, qu’il a rencontrée à l’époque où il travaillait encore sur les chantiers industriels. Ils ont des adolescents, et Chloé, la fille aînée de Christiane, est sa belle-fille." },
        { titre: "Organisation du quotidien.", texte: "La maison tourne autour des emplois du temps du lycée, des entraînements de sport et des repas du soir. Patrick gère les devis, les petits chantiers de rénovation et les imprévus logistiques de la famille sans faire de vagues." },
        { titre: "L’équilibre avec sa double facette.", texte: "Christiane est dans la confidence depuis des années et respecte totalement ce jardin secret. Pour les ados, Patrick reste surtout le père en T-shirt gris un peu fatigué qui bricole, râle sur la vaisselle dans l’évier et fait des blagues plates. Il réserve ses sorties en robe bordeaux et bottes en cuir aux week-ends où les enfants sont chez leurs grands-parents ou en soirée chez des amis, afin de garder une séparation claire entre sa vie de père et son espace personnel." },
        { titre: "Ambiance à la maison.", texte: "Pragmatique et bienveillante. Il écoute ses playlists des années 80 dans le salon pendant que les ados lèvent les yeux au ciel avec leurs casques sur les oreilles, et il trouve toujours une excuse technique pour vérifier le niveau de l’étagère du couloir juste à côté du tableau de la plage." }
      ],
      histoires: ["makeover-patrick"],
      carrousel: [
        { roman: "makeover-patrick", image: "romans/makeover-patrick/001.jpg" },
        { roman: "makeover-patrick", image: "romans/makeover-patrick/005.jpg" },
        { roman: "makeover-patrick", image: "romans/makeover-patrick/006.jpg" },
        { roman: "makeover-patrick", image: "romans/makeover-patrick/007.jpg" },
        { roman: "makeover-patrick", image: "romans/makeover-patrick/008.jpg" },
        { roman: "makeover-patrick", image: "romans/makeover-patrick/009.jpg" }
      ],
      autres: [
        { nom: "Christiane", age: "", role: "La femme de Patrick", photo: "personnages/christine.jpg", alt: "Christiane, portrait",
          texte: "Mariée à Patrick depuis vingt ans, rencontrée à l’époque où il travaillait sur les chantiers industriels. Dans la confidence depuis des années, elle respecte totalement son jardin secret.",
          liens: "Épouse de Patrick, mère de leurs adolescents et de Chloé." }
      ]
    },
    {
      id: "dylan", nom: "Dylan Jones", alias: "Lana", age: "26 ans",
      accroche: "Monteur vidéo le jour, Lana quand la nuit tombe.",
      vignette: "personnages/lana-blonde.jpg",
      photos: [
        { src: "personnages/dylan-naturel.jpg", alt: "Portrait de Dylan, au naturel, en T-shirt gris", legende: "Dylan, au naturel" },
        { src: "personnages/lana-blonde.jpg", alt: "Portrait de Lana, perruque blond platine, maquillage violet, créoles", legende: "Lana, perruque blond platine" }
      ],
      infos: [
        ["Âge", "26 ans (né le 14 mars 2000)"], ["Nom d’usage", "Dylan JONES (ou Lana)"],
        ["Origine", "Portland, Oregon"],
        ["Vit à", "Paris, dans un petit studio à Belleville (depuis trois semaines)"],
        ["Métier", "Monteur vidéo dans l’entreprise fondée par Bruno, designer de génériques"],
        ["Famille", "Père technicien son, mère professeure d’arts plastiques, frère Théo"],
        ["Cheveux", "Mi-longs, bruns, souvent en bataille (perruque blond platine le soir)"],
        ["Yeux", "Marron-noisette"],
        ["Signes distinctifs", "En soirée : maquillage assumé, créoles, rouge sombre, faux ongles noirs"]
      ],
      bio: [
        { titre: "Origines.", texte: "Portland, Oregon. Dylan a grandi entre les librairies indépendantes et les pluies de la côte Pacifique, avec un père technicien son et une mère professeure d’arts plastiques." },
        { titre: "Arrivée à Paris.", texte: "Installé il y a trois semaines grâce à un visa vacances-travail prolongé par un contrat de travail, avec le soutien de son frère Théo qui vit à Paris depuis 2018, il habite un petit studio à Belleville." },
        { titre: "Ce qu’il fait.", texte: "Monteur vidéo et designer de génériques dans l’entreprise fondée par Bruno, à Paris. Il a quitté les États-Unis parce qu’il voulait changer de vie. Les jours de repos, il fait de la retouche photo, du sound design expérimental et du repérage dans l’Est parisien." },
        { titre: "Double facette.", texte: "En journée, il vit en T-shirt gris délavé, cheveux en bataille, café froid sur le bureau et cernes de fin de montage. Le soir ou le week-end, il bascule volontiers vers une esthétique beaucoup plus travaillée : maquillage assumé, perruque blond platine, créoles et rouge sombre, pour des soirées drag et clubbing alternatives, des performances ou des shootings entre amis à Pigalle et République. Il lui arrive aussi parfois de se vendre." },
        { titre: "Routine et QG.", texte: "Grasse matinée quand il n’a pas de rush, balades le long des quais, disquaires du 11e, dîners tardifs au comptoir et sessions de montage nocturnes quand Paris se calme." }
      ],
      histoires: ["dylan-ne-travaille-pas", "lana-une-nuit-en-club"],
      carrousel: [
        { roman: "dylan-ne-travaille-pas", image: "romans/dylan-ne-travaille-pas/002.jpg" },
        { roman: "dylan-ne-travaille-pas", image: "romans/dylan-ne-travaille-pas/010.jpg" },
        { roman: "dylan-ne-travaille-pas", image: "romans/dylan-ne-travaille-pas/016.jpg" },
        { roman: "dylan-ne-travaille-pas", image: "romans/dylan-ne-travaille-pas/018.jpg" },
        { roman: "dylan-ne-travaille-pas", image: "romans/dylan-ne-travaille-pas/020.jpg" },
        { roman: "dylan-ne-travaille-pas", image: "romans/dylan-ne-travaille-pas/022.jpg" },
        { roman: "dylan-ne-travaille-pas", image: "romans/dylan-ne-travaille-pas/026.jpg" },
        { roman: "lana-une-nuit-en-club", image: "romans/lana-une-nuit-en-club/003.jpg" },
        { roman: "lana-une-nuit-en-club", image: "romans/lana-une-nuit-en-club/004.jpg" },
        { roman: "lana-une-nuit-en-club", image: "romans/lana-une-nuit-en-club/006.jpg" },
        { roman: "lana-une-nuit-en-club", image: "romans/lana-une-nuit-en-club/008.jpg" }
      ],
      galerie: { titre: "Les selfies de Lana quand elle sort", titreEn: "Lana’s selfies on a night out", photos: [
        { src: "personnages/lana-selfie-1.jpg", fr: "Avant de partir, dans sa chambre", en: "Before heading out, in her bedroom" },
        { src: "personnages/lana-selfie-2.jpg", fr: "À l’entrée du Californique", en: "At the door of Le Californique" },
        { src: "personnages/lana-selfie-3.jpg", fr: "Au bar, un verre à la main", en: "At the bar, drink in hand" },
        { src: "personnages/lana-selfie-4.jpg", fr: "Au bar avec Théo", en: "At the bar with Théo" },
        { src: "personnages/lana-selfie-5.jpg", fr: "Premier selfie avec Lucas", en: "First selfie with Lucas" },
        { src: "personnages/lana-selfie-7.jpg", fr: "Sur la piste avec Lucas", en: "On the dance floor with Lucas" },
        { src: "personnages/lana-selfie-6.jpg", fr: "Au vestiaire avec Théo, Chloé et Lucas", en: "At the cloakroom with Théo, Chloé and Lucas" }
      ] },
      galerie2: { titre: "Les tenues de Lana", titreEn: "Lana’s outfits", photos: [
        { src: "personnages/dylan-tenue-1.jpg", fr: "Petite robe noire, boléro blanc et cuissardes vernies", en: "Little black dress, white bolero and patent thigh-high boots" },
        { src: "personnages/dylan-tenue-2.jpg", fr: "Satin bordeaux et plateformes", en: "Burgundy satin and platforms" },
        { src: "personnages/dylan-tenue-3.jpg", fr: "Robe violette, fourrure et résille", en: "Purple dress, faux fur and fishnets" },
        { src: "personnages/dylan-tenue-4.jpg", fr: "Robe rouge, escarpins noirs", en: "Red dress, black pumps" },
        { src: "personnages/dylan-tenue-5.jpg", fr: "Jean et pull, au naturel", en: "Jeans and jumper, low-key" },
        { src: "personnages/dylan-tenue-6.jpg", fr: "Robe d’été fleurie", en: "Floral summer dress" },
        { src: "personnages/dylan-tenue-7.jpg", fr: "Cardigan, robe verte et bottes", en: "Cardigan, green dress and boots" },
        { src: "personnages/dylan-tenue-8.jpg", fr: "Chemisier satiné et pantalon noir", en: "Satin blouse and black trousers" }
      ] },
      documents: [{ src: "personnages/dylan-carte-fictive.jpg", alt: "Carte d’identité américaine fictive de Dylan Jones, numéro et code-barres masqués, filigrane « généré par IA »", legende: "Carte d’identité fictive de Dylan Jones. Document imaginaire, non valide, généré par IA ; numéro et code-barres masqués." }],
      autres: [
        { nom: "Théo", age: "34 ans", role: "Son frère", photo: "personnages/theo.jpg", alt: "Portrait de Théo, cheveux bruns ondulés, chemise gris-bleu ouverte sur un T-shirt blanc",
          texte: "Responsable de salle dans un restaurant du 11e, installé à Paris depuis 2018, d’abord comme photographe. Toujours partant pour une sortie, il a aidé son frère à s’y installer. Il sait que Dylan est homo et transgenre, et le soutient sans réserve : c’est lui qui organise la rencontre avec Lucas, sans le prévenir.",
          liens: "Frère de Dylan, ami de Lucas. Passe la fin de soirée avec Chloé." },
        { nom: "Lucas", age: "32 ans", role: "L’ami de Théo", photo: "personnages/lucas.jpg", alt: "Portrait de Lucas, barbe courte soignée, blazer anthracite sur chemise blanche",
          texte: "Originaire de Marseille et musicien, il est architecte d’intérieur indépendant : il partage ses journées entre chantiers, devis et rendez-vous clients, et ses soirées entre amis. Il fait la connaissance de Dylan un soir dans un club, présenté par Théo.",
          liens: "Ami de Théo. Rencontre Dylan (Lana) au club." },
        { nom: "Chloé", age: "26 ans", role: "La rencontre de Théo", photo: "personnages/chloe.jpg", alt: "Chloé, longue chevelure blonde ondulée, robe rouge cerise",
          texte: "Secrétaire du patron dans l’entreprise où travaille Dylan : elle jongle entre agendas, rendez-vous et soirées. En fin de soirée, elle rit avec Théo et pose avec Dylan sur le selfie de groupe.",
          liens: "Croisée au club avec Théo. Amie de la fin de soirée de Dylan." }
      ]
    },
    {
      "id": "laurence",
      "nom": "Laurence Moreau",
      "alias": "Lady Extravaganza",
      "age": "72 ans",
      "accroche": "Femme d’affaires le jour, Lady Extravaganza sur scène.",
      "vignette": "personnages/laurence.jpg",
      "photos": [
        {
          "src": "personnages/laurence.jpg",
          "alt": "Portrait de Laurence, cheveux blancs relevés, gilet beige",
          "legende": "Laurence"
        },
        {
          "src": "personnages/lady-extravaganza.jpg",
          "alt": "Lady Extravaganza, perruque blonde, plumes roses, maquillage de scène",
          "legende": "Lady Extravaganza"
        },
        {
          "src": "personnages/laurence-1994.jpg",
          "alt": "Laurence en 1994, tailleur bordeaux et chemisier en satin",
          "legende": "En 1994"
        }
      ],
      "infos": [
        [
          "Âge",
          "72 ans"
        ],
        [
          "Vit à",
          "Lyon"
        ],
        [
          "Métier",
          "Patronne du cabaret L’Extravagance, ancienne scénariste et productrice"
        ],
        [
          "Situation",
          "Mariée à Bruno"
        ]
      ],
      "bio": [
        {
          "titre": "Les débuts.",
          "texte": "Étudiante en lettres à Nantes au début des années 1970, elle monte sur scène au Perroquet Rose sous le nom de Lady Extravaganza. Sa transition commence en 1982."
        },
        {
          "titre": "La réussite.",
          "texte": "Montée à Paris, elle devient scénariste puis productrice de séries, et construit sa fortune par elle-même."
        },
        {
          "titre": "Aujourd’hui.",
          "texte": "Installée à Lyon, mariée à Bruno, son amour de jeunesse, elle dirige L’Extravagance et accompagne Noé vers Jade."
        }
      ],
      "histoires": [],
      "carrousel": [],
      "autres": []
    },
    {
      "id": "noe",
      "nom": "Noé Le Goff",
      "alias": "Jade",
      "age": "24 ans",
      "accroche": "Informaticien réservé, Noé découvre Jade.",
      "vignette": "personnages/noe.jpg",
      "photos": [
        {
          "src": "personnages/noe.jpg",
          "alt": "Noé, cheveux bruns mi-longs, lunettes, pull gris",
          "legende": "Noé"
        }, { "src": "personnages/noe-pied.jpg", "alt": "Noé en pied, pull gris, pantalon sombre et baskets", "legende": "Noé, en pied" }
      ],
      "infos": [
        [
          "Âge",
          "24 ans"
        ],
        [
          "Vit à",
          "Lyon"
        ],
        [
          "Métier",
          "Informaticien"
        ],
        [
          "Famille",
          "Demi-frère de Chloé"
        ]
      ],
      "bio": [
        {
          "titre": "Qui est Noé.",
          "texte": "Réservé, androgyne, peu à l’aise avec les sentiments, il passe plus de temps devant ses écrans que dehors."
        },
        {
          "titre": "La rencontre.",
          "texte": "Dans un cadre associatif LGBTQIA+, il rencontre Laurence et découvre peu à peu sa féminité sous le prénom de Jade."
        },
        {
          "titre": "Les premiers pas.",
          "texte": "Laurence l’accompagne dans ses premières sorties, puis vers sa transition et la découverte du drag."
        }
      ],
      "histoires": [],
      "carrousel": [],
      "autres": []
    },
    {
      "id": "sofiane",
      "nom": "Sofiane",
      "age": "47 ans",
      "accroche": "Barbier à Marseille, il rêve de devenir drag queen.",
      "vignette": "personnages/sofiane.jpg",
      "photos": [
        {
          "src": "personnages/sofiane.jpg",
          "alt": "Sofiane, cheveux noirs bouclés, barbe soignée, tenue noire de barbier",
          "legende": "Sofiane"
        },
        {
          "src": "personnages/sofiane-salon.jpg",
          "alt": "Sofiane dans son salon de coiffure, bras croisés",
          "legende": "Au salon"
        },
        {
          "src": "personnages/sofiane-drag.jpg",
          "alt": "Sofiane en drag, costume violet à paillettes et plumes",
          "legende": "En drag"
        }
      ],
      "infos": [
        [
          "Âge",
          "47 ans"
        ],
        [
          "Vit à",
          "Marseille"
        ],
        [
          "Métier",
          "Barbier, ancien comédien"
        ],
        [
          "Silhouette",
          "Athlétique"
        ]
      ],
      "bio": [
        {
          "titre": "Origines.",
          "texte": "Français d’origine algérienne, il a grandi dans un quartier de Marseille où vivent toujours ses parents, attachés aux traditions."
        },
        {
          "titre": "Parcours.",
          "texte": "Comédien, il a joué dans une série de Laurence sans percer, avant de se reconvertir dans la coiffure."
        },
        {
          "titre": "Le rêve.",
          "texte": "Il veut monter sur scène en drag queen. Gabriel, son client et ami, devient son mentor."
        }
      ],
      "histoires": [],
      "carrousel": [],
      "autres": []
    },
    {
      "id": "gabriel",
      "nom": "Gabriel Guyot",
      "age": "32 ans",
      "accroche": "Ancien maçon, drag queen professionnelle.",
      "vignette": "personnages/gabriel.jpg",
      "photos": [
        {
          "src": "personnages/gabriel.jpg",
          "alt": "Gabriel, cheveux courts, chemise et pantalon noirs, chez le barbier",
          "legende": "Gabriel"
        }
      ],
      "infos": [
        [
          "Âge",
          "32 ans"
        ],
        [
          "Vit à",
          "Marseille"
        ],
        [
          "Métier",
          "Drag queen à L’Arc en Ciel Club"
        ],
        [
          "Silhouette",
          "Athlétique"
        ]
      ],
      "bio": [
        {
          "titre": "Parcours.",
          "texte": "Ancien maçon, il a traversé bien des difficultés avant de vivre de son art."
        },
        {
          "titre": "Transmission.",
          "texte": "Il transmet son expérience à Sofiane, sans enjoliver les difficultés du métier."
        },
        {
          "titre": "Amitiés.",
          "texte": "Avec Malik et Lucas, amis de Marseille, il partage un projet musical."
        }
      ],
      "histoires": [],
      "carrousel": [],
      "autres": []
    },
    {
      "id": "marcel",
      "nom": "Marcel Le Goff (I)",
      "alias": "Madeleine de Montmartre",
      "age": "39 ans en 1925",
      "accroche": "Soldat de 1914, puis artiste de cabaret sous le nom de Madeleine.",
      "vignette": "personnages/marcel.jpg",
      "photos": [
        {
          "src": "personnages/marcel.jpg",
          "alt": "Marcel, casquette, veste et gilet bruns",
          "legende": "Marcel"
        },
        {
          "src": "personnages/marcel-soldat.jpg",
          "alt": "Marcel en uniforme de soldat français, casque et fusil",
          "legende": "Soldat, 1914"
        },
        {
          "src": "personnages/marcel-blesse.jpg",
          "alt": "Marcel blessé, tête bandée, bras en écharpe, appuyé sur une canne",
          "legende": "Blessé, 1916"
        }
      ],
      "infos": [
        [
          "Époque",
          "Années 1906-1925"
        ],
        [
          "Origine",
          "Saint-Mars-du-Désert (Loire-Inférieure)"
        ],
        [
          "Vit à",
          "Paris"
        ],
        [
          "Métier",
          "Garçon de café, costumier, puis artiste de cabaret"
        ],
        [
          "Famille",
          "Veuf, un fils ; arrière-grand-père de Bruno"
        ]
      ],
      "bio": [
        {
          "titre": "Origines.",
          "texte": "Né dans une famille de laboureurs, il quitte la Bretagne à 20 ans pour Paris. Devenu veuf, il confie son fils à ses parents."
        },
        {
          "titre": "La guerre.",
          "texte": "Mobilisé en 1914 et blessé à Verdun, il est réformé en 1917 et en garde une légère claudication."
        },
        {
          "titre": "Madeleine.",
          "texte": "Costumier au Moulin Bleu, il se produit à partir de 1921 sous le nom de Madeleine : chansons sentimentales, imitations de vedettes, et une vie modeste."
        }
      ],
      "histoires": [],
      "carrousel": [],
      "autres": []
    },
    {
      "id": "bruno",
      "nom": "Bruno Le Goff",
      "age": "76 ans",
      "accroche": "Héritier, chef d’entreprise, et mari de Laurence.",
      "vignette": "personnages/bruno.jpg",
      "photos": [
        {
          "src": "personnages/bruno.jpg",
          "alt": "Portrait de Bruno, cheveux gris, costume sombre, dans sa bibliothèque",
          "legende": "Bruno"
        }
      ],
      "infos": [
        [
          "Âge",
          "76 ans"
        ],
        [
          "Origine",
          "Famille fortunée de Nantes"
        ],
        [
          "Métier",
          "Fondateur d’une entreprise dont le siège est à Paris"
        ],
        [
          "Situation",
          "Marié à Laurence, après trois premiers mariages"
        ],
        [
          "Famille",
          "Père de Chloé et de Noé"
        ]
      ],
      "bio": [
        {
          "titre": "La famille.",
          "texte": "Arrière-petit-fils de Marcel I, petit-fils de Marcel II, qui a bâti la fortune familiale dans le transport à Nantes, et fils de Marcel III."
        },
        {
          "titre": "La jeunesse.",
          "texte": "Charmeur et provocateur, il préfère les soirées étudiantes aux cours. En lettres, à Nantes, il rencontre Laurence, son amour de jeunesse."
        },
        {
          "titre": "L’entreprise.",
          "texte": "Il fonde sa propre entreprise, installée à Paris. Andréa, Julie et Dylan y travaillent."
        },
        {
          "titre": "Les retrouvailles.",
          "texte": "En 2019, l’achat d’un immeuble parisien pour son siège le remet sur la route de Laurence. Ils sont désormais mariés."
        }
      ],
      "histoires": [],
      "carrousel": [],
      "autres": []
    },
    {
      "id": "julie",
      "nom": "Julie Roussel",
      "age": "29 ans",
      "accroche": "La compagne d’Andréa.",
      "vignette": "personnages/julie.jpg",
      "photos": [
        {
          "src": "personnages/julie.jpg",
          "alt": "Portrait de Julie, cheveux châtains ondulés",
          "legende": "Julie"
        }
      ],
      "infos": [
        [
          "Âge",
          "29 ans"
        ],
        [
          "Vit à",
          "Paris"
        ],
        [
          "Métier",
          "Chargée de projet marketing dans l’entreprise fondée par Bruno"
        ],
        [
          "Situation",
          "En couple avec Andréa"
        ]
      ],
      "bio": [
        {
          "titre": "La découverte.",
          "texte": "Un après-midi, elle rentre plus tôt que prévu avec son collègue Malik et découvre Andréa. Après la surprise, elle demande son prénom et s’assoit pour parler."
        }
      ],
      "histoires": [
        "elle-est-rentree-plus-tot-v3"
      ],
      "carrousel": [],
      "autres": []
    },
    {
      "id": "malik",
      "nom": "Malik",
      "age": "32 ans",
      "accroche": "Collègue de Julie, musicien venu de Marseille.",
      "vignette": "personnages/malik.jpg",
      "photos": [
        {
          "src": "personnages/malik.jpg",
          "alt": "Portrait de Malik, barbe soignée, chemise bleu marine",
          "legende": "Malik"
        }
      ],
      "infos": [
        [
          "Âge",
          "32 ans"
        ],
        [
          "Origine",
          "Marseille"
        ],
        [
          "Métier",
          "Directeur artistique, collègue de Julie"
        ],
        [
          "Passions",
          "Musique et photographie"
        ]
      ],
      "bio": [
        {
          "titre": "La rencontre.",
          "texte": "Il accompagne Julie le jour où elle découvre Andréa, et prend la situation avec bienveillance."
        },
        {
          "titre": "La musique.",
          "texte": "Avec Gabriel et Lucas, ses amis de Marseille, il partage un projet musical."
        }
      ],
      "histoires": [
        "elle-est-rentree-plus-tot-v3"
      ],
      "carrousel": [],
      "autres": []
    },
    {
      "id": "christiane",
      "nom": "Christiane Serpault (née Kristina Kovačević)",
      "age": "",
      "accroche": "La mère de Chloé et la femme de Patrick.",
      "vignette": "personnages/christine.jpg",
      "photos": [
        {
          "src": "personnages/christine.jpg",
          "alt": "Portrait de Christiane, cheveux mi-longs, chemisier clair",
          "legende": "Christiane"
        }
      ],
      "infos": [
        [
          "Famille",
          "Mère de Chloé et d’autres enfants"
        ],
        [
          "Situation",
          "Mariée à Patrick"
        ]
      ],
      "bio": [
        {
          "titre": "Sa famille.",
          "texte": "Elle a eu Chloé très jeune, puis d’autres enfants avec Patrick."
        },
        {
          "titre": "La confidence.",
          "texte": "Elle connaît depuis des années le jardin secret de Patrick et le respecte totalement."
        }
      ],
      "histoires": [],
      "carrousel": [],
      "autres": []
    },
    {
      "id": "chloe",
      "nom": "Chloé Le Goff",
      "age": "26 ans",
      "accroche": "Secrétaire le jour, fille de Bruno.",
      "vignette": "personnages/chloe-portrait.jpg",
      "photos": [
        {
          "src": "personnages/chloe-portrait.jpg",
          "alt": "Chloé, portrait : longue chevelure blonde, yeux bleu-vert, taches de rousseur",
          "legende": "Chloé, le portrait"
        },
        {
          "src": "personnages/chloe.jpg",
          "alt": "Chloé, longue chevelure blonde ondulée, robe rouge cerise",
          "legende": "Chloé"
        }
      ],
      "infos": [
        [
          "Âge",
          "26 ans"
        ],
        [
          "Métier",
          "Secrétaire du patron dans l’entreprise fondée par Bruno"
        ],
        [
          "Famille",
          "Fille de Bruno et de Christiane, demi-sœur de Noé"
        ]
      ],
      "bio": [
        {
          "titre": "Au travail.",
          "texte": "Son père l’a fait embaucher comme secrétaire du dirigeant."
        },
        {
          "titre": "Au club.",
          "texte": "Un soir, elle rencontre Théo et finit la nuit à rire avec lui, Dylan et Lucas."
        }
      ],
      "histoires": [
        "lana-une-nuit-en-club"
      ],
      "carrousel": [],
      "autres": []
    },
    {
      "id": "theo",
      "nom": "Théo Jones",
      "age": "34 ans",
      "accroche": "Le frère de Dylan, son premier soutien.",
      "vignette": "personnages/theo.jpg",
      "photos": [
        {
          "src": "personnages/theo.jpg",
          "alt": "Portrait de Théo, cheveux bruns ondulés, chemise gris-bleu",
          "legende": "Théo"
        }
      ],
      "infos": [
        [
          "Âge",
          "34 ans"
        ],
        [
          "Origine",
          "Portland, Oregon"
        ],
        [
          "Vit à",
          "Paris, depuis 2018"
        ],
        [
          "Métier",
          "Responsable de salle dans un restaurant du 11e"
        ]
      ],
      "bio": [
        {
          "titre": "Le grand frère.",
          "texte": "Il a aidé Dylan à s’installer à Paris et le soutient sans réserve."
        },
        {
          "titre": "L’entremetteur.",
          "texte": "C’est lui qui présente Lucas à Lana, sans prévenir ni l’un ni l’autre."
        }
      ],
      "histoires": [
        "lana-une-nuit-en-club"
      ],
      "carrousel": [],
      "autres": []
    },
    {
      "id": "lucas",
      "nom": "Lucas",
      "age": "32 ans",
      "accroche": "Architecte d’intérieur et musicien.",
      "vignette": "personnages/lucas.jpg",
      "photos": [
        {
          "src": "personnages/lucas.jpg",
          "alt": "Portrait de Lucas, barbe courte soignée, blazer anthracite",
          "legende": "Lucas"
        }
      ],
      "infos": [
        [
          "Âge",
          "32 ans"
        ],
        [
          "Origine",
          "Marseille"
        ],
        [
          "Métier",
          "Architecte d’intérieur indépendant"
        ]
      ],
      "bio": [
        {
          "titre": "La rencontre.",
          "texte": "Ami de Théo, il fait la connaissance de Lana un soir dans un club."
        },
        {
          "titre": "La musique.",
          "texte": "Avec Gabriel et Malik, il partage un projet musical."
        }
      ],
      "histoires": [
        "lana-une-nuit-en-club"
      ],
      "carrousel": [],
      "autres": []
    },
    {
      "id": "marcel-2",
      "nom": "Marcel Le Goff (II)",
      "age": "",
      "accroche": "Parti de rien, il a fondé la fortune familiale.",
      "vignette": "",
      "photos": [],
      "infos": [
        [
          "Origine",
          "Loire-Inférieure"
        ],
        [
          "Activité",
          "Transport routier et logistique portuaire à Nantes"
        ],
        [
          "Famille",
          "Fils de Marcel et de Jeanne, grand-père de Bruno"
        ]
      ],
      "bio": [
        {
          "titre": "L’enfance.",
          "texte": "Élevé par ses grands-parents laboureurs, il apprend la mécanique à 14 ans."
        },
        {
          "titre": "L’ascension.",
          "texte": "Premier camion en 1932, entreprise de transport en 1936, forte croissance après la guerre."
        },
        {
          "titre": "L’héritage.",
          "texte": "Dans les années 1970, il transmet peu à peu ses affaires à son fils, Marcel III, le père de Bruno."
        }
      ],
      "histoires": [],
      "carrousel": [],
      "autres": []
    },
    {
      "id": "jeanne",
      "nom": "Jeanne",
      "age": "",
      "accroche": "L’épouse de Marcel.",
      "vignette": "personnages/jeanne.jpg",
      "photos": [
        {
          "src": "personnages/jeanne.jpg",
          "alt": "Jeanne en robe de mariée en dentelle, bouquet blanc",
          "legende": "Jeanne, le jour du mariage"
        }
      ],
      "infos": [
        [
          "Époque",
          "1888-1910"
        ],
        [
          "Origine",
          "Saint-Mars-du-Désert"
        ],
        [
          "Situation",
          "Mariée à Marcel en 1909"
        ]
      ],
      "bio": [
        {
          "titre": "Une vie brève.",
          "texte": "Née Jeanne Marie Renaud, elle épouse Marcel à Saint-Mars-du-Désert. Elle meurt des suites de son accouchement, laissant un fils, Marcel."
        }
      ],
      "histoires": [],
      "carrousel": [],
      "autres": []
    },
    {
      "id": "camille",
      "nom": "Camille",
      "age": "32 ans",
      "accroche": "La collègue qui accueille Lana.",
      "vignette": "personnages/camille.jpg",
      "photos": [
        {
          "src": "personnages/camille.jpg",
          "alt": "Portrait de Camille, cheveux châtains courts, pull moutarde",
          "legende": "Camille"
        },
        {
          "src": "personnages/camille-pied.jpg",
          "alt": "Camille en pied, pull moutarde et jean",
          "legende": "En pied"
        }
      ],
      "infos": [
        [
          "Âge",
          "32 ans"
        ],
        [
          "Vit à",
          "Paris"
        ],
        [
          "Travail",
          "Chargée de recrutement (RH), dans la même entreprise que Lana"
        ]
      ],
      "bio": [
        {
          "titre": "Le premier jour.",
          "texte": "Sourire facile, elle apporte un café à Lana puis l’invite à déjeuner. La peur recule."
        }
      ],
      "histoires": [
        "lana-premier-jour-au-bureau"
      ],
      "carrousel": [],
      "autres": []
    },
    {
      "id": "vidal",
      "nom": "M. Vidal",
      "age": "50 ans",
      "accroche": "Le manager au ton posé.",
      "vignette": "personnages/vidal.jpg",
      "photos": [
        {
          "src": "personnages/vidal.jpg",
          "alt": "Portrait de M. Vidal, cheveux poivre et sel, chemise bleue",
          "legende": "M. Vidal"
        },
        {
          "src": "personnages/vidal-pied.jpg",
          "alt": "M. Vidal en pied, chemise bleue et pantalon gris",
          "legende": "En pied"
        }
      ],
      "infos": [
        [
          "Âge",
          "50 ans"
        ],
        [
          "Métier",
          "Manager de Lana"
        ]
      ],
      "bio": [
        {
          "titre": "L’accueil.",
          "texte": "Il accueille Lana simplement, par son prénom, et la présente à Camille."
        }
      ],
      "histoires": [
        "lana-premier-jour-au-bureau"
      ],
      "carrousel": [],
      "autres": []
    },
    {
      "id": "elias",
      "nom": "Élias",
      "alias": "Élia",
      "age": "environ 25 ans",
      "accroche": "Une gorgée, et Élias devient Élia.",
      "vignette": "personnages/elias.jpg",
      "photos": [
        {
          "src": "personnages/elias.jpg",
          "alt": "Élias, boucles brunes, légère barbe, T-shirt noir",
          "legende": "Élias"
        },
        {
          "src": "personnages/elia.jpg",
          "alt": "Élia, longues boucles brunes, T-shirt noir",
          "legende": "Élia"
        },
        {
          "src": "personnages/elia-pied.jpg",
          "alt": "Élia entourée de rubans violets, débardeur noir et short",
          "legende": "La transformation"
        }
      ],
      "infos": [
        [
          "Âge",
          "environ 25 ans"
        ],
        [
          "Signes",
          "Yeux bruns, sourcils marqués, cheveux bouclés"
        ]
      ],
      "bio": [
        {
          "titre": "La maison.",
          "texte": "Explorateur curieux, il entre dans une maison abandonnée et découvre un passage sous l’escalier."
        },
        {
          "titre": "La fiole.",
          "texte": "Un liquide violet, une seule gorgée, et Élias devient Élia."
        }
      ],
      "histoires": [
        "la-fiole-interdite-v2"
      ],
      "carrousel": [],
      "autres": []
    }
];

// ----- data/03_personnages_en.js -----
  // Version anglaise des personnages (pages /en/). Même clés que « personnages » : traduire les textes, pas les identifiants.
window.SITE.personnagesEn = {
    julie: {
      "accroche": "Andréa’s partner.",
      "age": "29 years old",
      "photos": [
        {
          "alt": "Portrait of Julie, wavy chestnut hair",
          "legende": "Julie"
        }
      ],
      "infos": [
        [
          "Age",
          "29"
        ],
        [
          "Lives in",
          "Paris"
        ],
        [
          "Job",
          "Marketing project manager at the company founded by Bruno"
        ],
        [
          "Relationship",
          "With Andréa"
        ]
      ],
      "bio": [
        {
          "titre": "The discovery.",
          "texte": "One afternoon she comes home early with her colleague Malik and discovers Andréa. After the surprise, she asks her name and sits down to talk."
        }
      ],
      "autres": []
    },
    malik: {
      "accroche": "Julie’s colleague, a musician from Marseille.",
      "age": "32 years old",
      "photos": [
        {
          "alt": "Portrait of Malik, neat beard, navy shirt",
          "legende": "Malik"
        }
      ],
      "infos": [
        [
          "Age",
          "32"
        ],
        [
          "Origin",
          "Marseille"
        ],
        [
          "Job",
          "Art director, Julie’s colleague"
        ],
        [
          "Passions",
          "Music and photography"
        ]
      ],
      "bio": [
        {
          "titre": "The meeting.",
          "texte": "He is with Julie the day she discovers Andréa, and takes it kindly."
        },
        {
          "titre": "Music.",
          "texte": "With Gabriel and Lucas, his friends from Marseille, he shares a music project."
        }
      ],
      "autres": []
    },
    christiane: {
      "accroche": "Chloé’s mother and Patrick’s wife.",
      "age": "",
      "photos": [
        {
          "alt": "Portrait of Christiane, shoulder-length hair, light blouse",
          "legende": "Christiane"
        }
      ],
      "infos": [
        [
          "Family",
          "Mother of Chloé and other children"
        ],
        [
          "Relationship",
          "Married to Patrick"
        ]
      ],
      "bio": [
        {
          "titre": "Family.",
          "texte": "She had Chloé very young, then other children with Patrick."
        },
        {
          "titre": "Trust.",
          "texte": "She has known about Patrick’s secret garden for years and fully respects it."
        }
      ],
      "autres": []
    },
    chloe: {
      "accroche": "A secretary by day, Bruno’s daughter.",
      "age": "26 years old",
      "photos": [
        {
          "alt": "Chloé, portrait: long blond hair, blue-green eyes, freckles",
          "legende": "Chloé, close-up"
        },
        {
          "alt": "Chloé, long wavy blond hair, cherry-red dress",
          "legende": "Chloé"
        }
      ],
      "infos": [
        [
          "Age",
          "26"
        ],
        [
          "Job",
          "Secretary to the boss at the company founded by Bruno"
        ],
        [
          "Family",
          "Daughter of Bruno and Christiane, Noé’s half-sister"
        ]
      ],
      "bio": [
        {
          "titre": "At work.",
          "texte": "Her father got her hired as the boss’s secretary."
        },
        {
          "titre": "At the club.",
          "texte": "One evening she meets Théo and ends the night laughing with him, Dylan and Lucas."
        }
      ],
      "autres": []
    },
    theo: {
      "accroche": "Dylan’s brother and first supporter.",
      "age": "34 years old",
      "photos": [
        {
          "alt": "Portrait of Théo, wavy brown hair, grey-blue shirt",
          "legende": "Théo"
        }
      ],
      "infos": [
        [
          "Age",
          "34"
        ],
        [
          "Origin",
          "Portland, Oregon"
        ],
        [
          "Lives in",
          "Paris, since 2018"
        ],
        [
          "Job",
          "Floor manager at a restaurant in the 11th arrondissement"
        ]
      ],
      "bio": [
        {
          "titre": "Big brother.",
          "texte": "He helped Dylan settle in Paris and supports him fully."
        },
        {
          "titre": "Matchmaker.",
          "texte": "He is the one who introduces Lucas to Lana, without warning either of them."
        }
      ],
      "autres": []
    },
    lucas: {
      "accroche": "Interior architect and musician.",
      "age": "32 years old",
      "photos": [
        {
          "alt": "Portrait of Lucas, short neat beard, charcoal blazer",
          "legende": "Lucas"
        }
      ],
      "infos": [
        [
          "Age",
          "32"
        ],
        [
          "Origin",
          "Marseille"
        ],
        [
          "Job",
          "Freelance interior architect"
        ]
      ],
      "bio": [
        {
          "titre": "The meeting.",
          "texte": "A friend of Théo’s, he meets Lana one evening at a club."
        },
        {
          "titre": "Music.",
          "texte": "He shares a music project with Gabriel and Malik."
        }
      ],
      "autres": []
    },
    "marcel-2": {
      "accroche": "He started with nothing and founded the family fortune.",
      "age": "",
      "photos": [],
      "infos": [
        [
          "Origin",
          "Western France"
        ],
        [
          "Business",
          "Road haulage and port logistics in Nantes"
        ],
        [
          "Family",
          "Son of Marcel and Jeanne, Bruno’s grandfather"
        ]
      ],
      "bio": [
        {
          "titre": "Childhood.",
          "texte": "Raised by his grandparents, farm labourers, he learned mechanics at 14."
        },
        {
          "titre": "The rise.",
          "texte": "His first truck in 1932, his haulage company in 1936, strong growth after the war."
        },
        {
          "titre": "Legacy.",
          "texte": "In the 1970s he gradually handed the business to his son, Marcel III, Bruno’s father."
        }
      ],
      "autres": []
    },
    jeanne: {
      "accroche": "Marcel’s wife.",
      "age": "",
      "photos": [
        {
          "alt": "Jeanne in a lace wedding dress with a white bouquet",
          "legende": "Jeanne on her wedding day"
        }
      ],
      "infos": [
        [
          "Period",
          "1888-1910"
        ],
        [
          "Origin",
          "Saint-Mars-du-Désert"
        ],
        [
          "Relationship",
          "Married Marcel in 1909"
        ]
      ],
      "bio": [
        {
          "titre": "A short life.",
          "texte": "Born Jeanne Marie Renaud, she married Marcel in Saint-Mars-du-Désert. She died after childbirth, leaving a son, Marcel."
        }
      ],
      "autres": []
    },
    camille: {
      "accroche": "The colleague who welcomes Lana.",
      "age": "32 years old",
      "photos": [
        {
          "alt": "Portrait of Camille, short chestnut hair, mustard sweater",
          "legende": "Camille"
        },
        {
          "alt": "Camille full length, mustard sweater and jeans",
          "legende": "Full length"
        }
      ],
      "infos": [
        [
          "Age",
          "32"
        ],
        [
          "Lives in",
          "Paris"
        ],
        [
          "Work",
          "Recruitment officer (HR), at the same company as Lana"
        ]
      ],
      "bio": [
        {
          "titre": "The first day.",
          "texte": "With her easy smile, she brings Lana a coffee, then asks her to lunch. The fear recedes."
        }
      ],
      "autres": []
    },
    vidal: {
      "accroche": "A calm, even-voiced manager.",
      "age": "50 years old",
      "photos": [
        {
          "alt": "Portrait of Mr Vidal, salt-and-pepper hair, blue shirt",
          "legende": "Mr Vidal"
        },
        {
          "alt": "Mr Vidal full length, blue shirt and grey trousers",
          "legende": "Full length"
        }
      ],
      "infos": [
        [
          "Age",
          "50"
        ],
        [
          "Job",
          "Lana’s manager"
        ]
      ],
      "bio": [
        {
          "titre": "The welcome.",
          "texte": "He welcomes Lana simply, by her name, and introduces her to Camille."
        }
      ],
      "autres": []
    },
    elias: {
      "accroche": "One sip, and Élias becomes Élia.",
      "age": "about 25",
      "photos": [
        {
          "alt": "Élias, dark curls, light stubble, black T-shirt",
          "legende": "Élias"
        },
        {
          "alt": "Élia, long dark curls, black T-shirt",
          "legende": "Élia"
        },
        {
          "alt": "Élia wrapped in violet ribbons, black top and shorts",
          "legende": "The transformation"
        }
      ],
      "infos": [
        [
          "Age",
          "about 25"
        ],
        [
          "Features",
          "Brown eyes, strong eyebrows, curly hair"
        ]
      ],
      "bio": [
        {
          "titre": "The house.",
          "texte": "A curious explorer, he enters an abandoned house and finds a passage under the stairs."
        },
        {
          "titre": "The vial.",
          "texte": "A violet liquid, a single sip, and Élias becomes Élia."
        }
      ],
      "autres": []
    },
    bruno: {
      "accroche": "An heir, a company founder, and Laurence’s husband.",
      "age": "76 years old",
      "photos": [
        {
          "alt": "Portrait of Bruno, grey hair, dark suit, in his library",
          "legende": "Bruno"
        }
      ],
      "infos": [
        [
          "Age",
          "76"
        ],
        [
          "Origin",
          "A wealthy family from Nantes"
        ],
        [
          "Job",
          "Founder of a company headquartered in Paris"
        ],
        [
          "Relationship",
          "Married to Laurence, after three earlier marriages"
        ],
        [
          "Family",
          "Father of Chloé and Noé"
        ]
      ],
      "bio": [
        {
          "titre": "Family.",
          "texte": "Great-grandson of Marcel I, grandson of Marcel II, who built the family fortune in transport in Nantes, and son of Marcel III."
        },
        {
          "titre": "Youth.",
          "texte": "Charming and provocative, he preferred student parties to classes. Studying literature in Nantes, he met Laurence, his youthful love."
        },
        {
          "titre": "The company.",
          "texte": "He founded his own company, based in Paris. Andréa, Julie and Dylan work there."
        },
        {
          "titre": "Reunion.",
          "texte": "In 2019, buying a Paris building for his headquarters brought him back to Laurence. They are now married."
        }
      ],
      "autres": []
    },
    laurence: {
      "accroche": "A businesswoman by day, Lady Extravaganza on stage.",
      "age": "72 years old",
      "photos": [
        {
          "alt": "Portrait of Laurence, white hair pinned up, beige cardigan",
          "legende": "Laurence"
        },
        {
          "alt": "Lady Extravaganza, blond wig, pink feathers, stage makeup",
          "legende": "Lady Extravaganza"
        },
        {
          "alt": "Laurence in 1994, burgundy suit and satin blouse",
          "legende": "In 1994"
        }
      ],
      "infos": [
        [
          "Age",
          "72"
        ],
        [
          "Lives in",
          "Lyon"
        ],
        [
          "Job",
          "Owner of the L’Extravagance cabaret, former screenwriter and producer"
        ],
        [
          "Relationship",
          "Married to Bruno"
        ]
      ],
      "bio": [
        {
          "titre": "Beginnings.",
          "texte": "A literature student in Nantes in the early 1970s, she went on stage at Le Perroquet Rose as Lady Extravaganza. Her transition began in 1982."
        },
        {
          "titre": "Success.",
          "texte": "In Paris she became a screenwriter, then a series producer, and built her own fortune."
        },
        {
          "titre": "Today.",
          "texte": "Living in Lyon and married to Bruno, her youthful love, she runs L’Extravagance and guides Noé towards Jade."
        }
      ],
      "autres": []
    },
    noe: {
      "accroche": "A reserved IT developer, Noé discovers Jade.",
      "age": "24 years old",
      "photos": [
        {
          "alt": "Noé, shoulder-length dark hair, glasses, grey sweater",
      "legende": "Noé" }, { "alt": "Noé full length, grey sweater, dark trousers and trainers",
          "legende": "Noé, full length"
        }
      ],
      "infos": [
        [
          "Age",
          "24"
        ],
        [
          "Lives in",
          "Lyon"
        ],
        [
          "Job",
          "IT developer"
        ],
        [
          "Family",
          "Chloé’s half-brother"
        ]
      ],
      "bio": [
        {
          "titre": "Who Noé is.",
          "texte": "Reserved, androgynous and unsure with feelings, he spends more time at his screens than outside."
        },
        {
          "titre": "The meeting.",
          "texte": "Through an LGBTQIA+ group he meets Laurence and gradually discovers his femininity under the name Jade."
        },
        {
          "titre": "First steps.",
          "texte": "Laurence goes with Jade on the first outings, then through her transition and her discovery of drag."
        }
      ],
      "autres": []
    },
    sofiane: {
      "accroche": "A Marseille barber who dreams of becoming a drag queen.",
      "age": "47 years old",
      "photos": [
        {
          "alt": "Sofiane, curly black hair, neat beard, black barber’s outfit",
          "legende": "Sofiane"
        },
        {
          "alt": "Sofiane in his barbershop, arms folded",
          "legende": "At the shop"
        },
        {
          "alt": "Sofiane in drag, purple sequinned costume with feathers",
          "legende": "In drag"
        }
      ],
      "infos": [
        [
          "Age",
          "47"
        ],
        [
          "Lives in",
          "Marseille"
        ],
        [
          "Job",
          "Barber, former actor"
        ],
        [
          "Build",
          "Athletic"
        ]
      ],
      "bio": [
        {
          "titre": "Origins.",
          "texte": "French of Algerian descent, he grew up in a Marseille neighbourhood where his parents, attached to tradition, still live."
        },
        {
          "titre": "Background.",
          "texte": "As an actor he appeared in one of Laurence’s series without breaking through, then retrained as a barber."
        },
        {
          "titre": "The dream.",
          "texte": "He wants to go on stage as a drag queen. Gabriel, his customer and friend, becomes his mentor."
        }
      ],
      "autres": []
    },
    gabriel: {
      "accroche": "A former bricklayer, now a professional drag queen.",
      "age": "32 years old",
      "photos": [
        {
          "alt": "Gabriel, short hair, black shirt and trousers, at the barber’s",
          "legende": "Gabriel"
        }
      ],
      "infos": [
        [
          "Age",
          "32"
        ],
        [
          "Lives in",
          "Marseille"
        ],
        [
          "Job",
          "Drag queen at L’Arc en Ciel Club"
        ],
        [
          "Build",
          "Athletic"
        ]
      ],
      "bio": [
        {
          "titre": "Background.",
          "texte": "A former bricklayer, he went through many hardships before making a living from his art."
        },
        {
          "titre": "Passing it on.",
          "texte": "He passes his experience on to Sofiane, without sugar-coating how hard the job is."
        },
        {
          "titre": "Friendships.",
          "texte": "With Malik and Lucas, friends from Marseille, he shares a music project."
        }
      ],
      "autres": []
    },
    marcel: {
      "accroche": "A soldier of 1914, then a cabaret artist named Madeleine.",
      "age": "39 in 1925",
      "photos": [
        {
          "alt": "Marcel, flat cap, brown jacket and waistcoat",
          "legende": "Marcel"
        },
        {
          "alt": "Marcel in French army uniform with helmet and rifle",
          "legende": "Soldier, 1914"
        },
        {
          "alt": "Marcel wounded, head bandaged, arm in a sling, leaning on a stick",
          "legende": "Wounded, 1916"
        }
      ],
      "infos": [
        [
          "Period",
          "1906-1925"
        ],
        [
          "Origin",
          "Saint-Mars-du-Désert, western France"
        ],
        [
          "Lives in",
          "Paris"
        ],
        [
          "Job",
          "Waiter, costume maker, then cabaret artist"
        ],
        [
          "Family",
          "Widower with a son; Bruno’s great-grandfather"
        ]
      ],
      "bio": [
        {
          "titre": "Origins.",
          "texte": "Born to a family of farm labourers, he left Brittany for Paris at 20. After being widowed, he entrusted his son to his parents."
        },
        {
          "titre": "The war.",
          "texte": "Called up in 1914 and wounded at Verdun, he was discharged in 1917 and kept a slight limp."
        },
        {
          "titre": "Madeleine.",
          "texte": "A costume maker at Le Moulin Bleu, he began performing as Madeleine in 1921: sentimental songs, impressions of stars, and a modest life."
        }
      ],
      "autres": []
    },
    andrea: {
      accroche: "Alone at home, Adrien becomes Andréa.", age: "28 years old",
      photos: [
        { alt: "Portrait of Adrien, dark hair, thin goatee, black T-shirt", legende: "Adrien" },
        { alt: "Portrait of Andréa, shoulder-length blond wig, bold makeup, cream blouse", legende: "Andréa" },
        { alt: "Andréa in three-quarter view, blond wig, silver ball earrings", legende: "Andréa, three-quarter view" },
        { alt: "Andréa full length, cream blouse, slate-blue skirt, black ballet flats", legende: "Andréa, full length" }
      ],
      infos: [
        ["Age", "28"], ["Name used", "Andréa"], ["Origin", "Lyon"],
        ["Lives in", "Paris, in a large apartment in a working-class neighbourhood, with his partner Julie"],
        ["Health", "Crohn’s disease, diagnosed in 2020 (during Covid)"],
        ["Job", "IT developer at the company founded by Bruno, working from home"],
        ["Relationship", "With Julie"],
        ["Hair", "Dark brown, short at the sides, longer and wavy on top (shoulder-length wavy blond wig for Andréa)"],
        ["Eyes", "Brown"], ["Build", "Slim and slender"],
        ["Andréa’s style", "Cream blouse, slate-blue skirt, black ballet flats, silver ball earrings, thin bracelet"]
      ],
      bio: [
        { titre: "Origins.", texte: "Lyon, between a railway-worker father and a seamstress mother: she taught him to recognise a fabric by touch." },
        { titre: "Background and home.", texte: "He moved to Paris after studying computer science and has lived for two years with his partner Julie in a large apartment in a working-class neighbourhood. His bedroom doubles as a small studio for filming himself." },
        { titre: "Crohn’s.", texte: "In 2020, in the middle of Covid, after months of pain nobody took seriously, he is diagnosed with Crohn’s disease: a chronic inflammatory bowel disease that comes in unpredictable flares between periods of remission. Pain, urgency, crushing fatigue, heavy treatments: in a flare, the office and public transport are out of reach. The lockdown had made working from home natural, and it stayed that way. From the outside nothing shows, and that is the problem: “You don’t look ill” is the sentence he hears most. He would like people to know it is neither stress nor a simple stomach ache. AFA Crohn RCH France informs and supports patients and their families." },
        { titre: "What he does.", texte: "IT developer at the company founded by Bruno: he builds and fixes websites and applications. He works from home, which his illness makes necessary, and it sometimes leaves him whole afternoons of silence in an empty house." },
        { titre: "Two sides.", texte: "Adrien is the relaxed look: T-shirt, joggers, cap, a thin goatee. Andréa is the clean-shaven face, the blond wig, the makeup and more feminine, polished outfits. He films himself to see himself from the outside, before one day showing himself to others." },
        { titre: "Routine and HQ.", texte: "Saturday market, thrift shops, a long coffee in front of the screen and calm playlists while he works. His HQ: the bedroom dresser, from which his phone sees everything." },
        { titre: "Little quirks.", texte: "Folds his clothes into perfect squares, always puts the same cap back in the same place, and redoes every take until the framing is perfect." },
        { titre: "Life together.", texte: "Julie is his partner. She knows nothing about Andréa until the afternoon she comes home earlier than planned, with her colleague Malik. The discovery is awkward, then the conversation opens up with curiosity and kindness." }
      ],
      autres: [
        { role: "His partner", texte: "Marketing project manager at the Paris company founded by Bruno, where she works with Malik. She comes home earlier than planned and discovers Andréa; after the shock, she asks for her name and sits down to talk.", liens: "Adrien’s partner. Comes home with her colleague Malik." },
        { role: "Julie’s colleague", texte: "Art director at the same company as Julie. From Marseille, a musician with a passion for photography. He comes along that day and takes the situation with kindness.", liens: "Julie’s colleague, whom she invites over. He meets Andréa the same day." }
      ]
    },
    patrick: {
      accroche: "Craftsman by day, burgundy at the weekend.", age: "54 years old",
      photos: [
        { alt: "Portrait of Patrick, wavy grey hair, grey T-shirt, bright hallway", legende: "Patrick" },
        { alt: "Patrick with curly hair, made up, grey T-shirt", legende: "The curls" },
        { alt: "Patrick in a black jacket over a black shirt, bright hallway", legende: "In a black jacket" }
      ],
      infos: [
        ["Age", "54"], ["Origin", "Nantes"],
        ["Lives in", "A bright through-apartment, at the end of a hallway hung with a beach painting"],
        ["Job", "Jack-of-all-trades craftsman (light renovation, fitting-out), occasional stage manager"],
        ["Family", "Married to Christiane for twenty years; teenage children and a stepdaughter, Chloé"],
        ["Hair", "Curly and a little thin; three-day stubble"],
        ["Style", "Faded grey T-shirt by day; fitted burgundy dress, opaque tights, high leather boots and gold jewellery in the evening"],
        ["Tastes", "80s rock and synth-pop playlists, Sunday flea markets"]
      ],
      bio: [
        { titre: "Origins.", texte: "Nantes, with a childhood split between the Saint-Nazaire shipyards and summers on the Atlantic coast." },
        { titre: "Background and home.", texte: "A former industrial maintenance technician who retrained in light renovation and fitting-out. He now lives in a bright through-apartment, at the end of a hallway where a beach painting reminds him of his bearings." },
        { titre: "What he does.", texte: "Jack-of-all-trades craftsman and occasional stage manager for film shoots, exhibitions and private receptions. During the week he handles quotes, small building jobs and no-fuss repairs." },
        { titre: "Two sides.", texte: "Day to day: faded grey T-shirt, three-day stubble, curly, slightly thinning hair and calm pragmatism. In the evening or at the weekend he takes on a much bolder look: fitted burgundy dress, opaque tights, high leather boots, gold jewellery and lipstick, for private parties, cabarets or photo shoots where he finds a different relationship to space and to being looked at." },
        { titre: "Routine and HQ.", texte: "Strong coffee early in the morning, Sunday flea markets, late drinks at friends’ places and long 80s rock or synth-pop playlists." },
        { titre: "Little quirks.", texte: "Keeps screws and offcuts of cable “just in case” in three different boxes, always hesitates before throwing away a half-used tin of paint, and spends ages adjusting the height of his picture frames." },
        { titre: "Family life.", texte: "Married for twenty years to Christiane, whom he met back when he still worked on industrial sites. They have teenage children, and Chloé, Christiane’s eldest daughter, is his stepdaughter." },
        { titre: "Running the day.", texte: "The house revolves around school timetables, sports practice and evening meals. Patrick deals with the quotes, the small renovation jobs and the family’s logistical surprises without making waves." },
        { titre: "Balancing his two sides.", texte: "Christiane has been in on it for years and fully respects this secret garden. To the kids, Patrick is mostly the slightly tired dad in a grey T-shirt who tinkers, grumbles about the dishes in the sink and tells flat jokes. He keeps his outings in the burgundy dress and leather boots for weekends when the kids are at their grandparents’ or out with friends, to keep a clear line between his life as a father and his personal space." },
        { titre: "Atmosphere at home.", texte: "Practical and kind. He plays his 80s playlists in the living room while the teenagers roll their eyes behind their headphones, and he always finds a technical excuse to check the level of the hallway shelf right next to the beach painting." }
      ],
      autres: [
        { role: "Patrick’s wife", texte: "Married to Patrick for twenty years; they met when he still worked on industrial sites. She has been in on his secret for years and fully respects it.", liens: "Patrick’s wife, mother of their teenagers and of Chloé." }
      ]
    },
    dylan: {
      accroche: "Video editor by day, Lana when night falls.", age: "26 years old",
      documents: [{ alt: "Fictional American ID card for Dylan Jones, number and barcode masked, “AI-generated” watermark", legende: "Fictional ID card for Dylan Jones. An imaginary, invalid, AI-generated document; number and barcode masked." }],
      photos: [
        { alt: "Portrait of Dylan, natural look, grey T-shirt", legende: "Dylan, natural look" },
        { alt: "Portrait of Lana, platinum blond wig, purple eye makeup, hoop earrings", legende: "Lana, platinum blond wig" }
      ],
      infos: [
        ["Age", "26 (born 14 March 2000)"], ["Name used", "Dylan JONES (or Lana)"], ["Origin", "Portland, Oregon"],
        ["Lives in", "Paris, in a small studio in Belleville (for three weeks)"],
        ["Job", "Video editor at the company founded by Bruno, title-sequence designer"],
        ["Family", "Father a sound technician, mother an art teacher, brother Théo"],
        ["Hair", "Shoulder-length, brown, usually messy (platinum blond wig at night)"],
        ["Eyes", "Hazel-brown"],
        ["Distinguishing features", "In the evening: bold makeup, hoop earrings, dark red lips, black false nails"]
      ],
      bio: [
        { titre: "Origins.", texte: "Portland, Oregon. Dylan grew up among independent bookshops and the rain of the Pacific coast, with a sound-technician father and an art-teacher mother." },
        { titre: "Arriving in Paris.", texte: "He settled here three weeks ago on a working-holiday visa extended by an employment contract, with the support of his brother Théo, who has lived in Paris since 2018. He lives in a small studio in Belleville." },
        { titre: "What he does.", texte: "Video editor and title-sequence designer at the Paris company founded by Bruno. He left the United States because he wanted to change his life. On his days off, he does photo retouching, experimental sound design and location scouting in eastern Paris." },
        { titre: "Two sides.", texte: "By day he lives in a faded grey T-shirt, messy hair, cold coffee on the desk and the dark circles of the end of an edit. In the evening or at the weekend he gladly switches to a far more polished look: bold makeup, platinum blond wig, hoops and dark red lips, for alternative drag and clubbing nights, performances or shoots with friends in Pigalle and République. Now and then he also sells himself." },
        { titre: "Routine and HQ.", texte: "Sleeping in when there is no rush, walks along the quays, record shops in the 11th, late dinners at the counter and night-time editing sessions when Paris quietens down." }
      ],
      autres: [
        { role: "His brother", texte: "Floor manager at a restaurant in the 11th arrondissement, in Paris since 2018, at first as a photographer. Always up for a night out, he helped his brother settle in. He knows Dylan is gay and transgender, and supports him fully: it is Théo who sets up the meeting with Lucas, without warning him.", liens: "Dylan’s brother, Lucas’s friend. Spends the end of the night with Chloé." },
        { role: "Théo’s friend", texte: "From Marseille and a musician, he is a freelance interior architect: his days go between building sites, quotes and client meetings, his evenings among friends. He meets Dylan one night at a club, introduced by Théo.", liens: "Théo’s friend. Meets Dylan (Lana) at the club." },
        { role: "Théo’s date", texte: "Secretary to the boss at the company where Dylan works, juggling diaries, meetings and parties. At the end of the night, she laughs with Théo and poses with Dylan in the group selfie.", liens: "Met at the club with Théo. A friend of Dylan’s end of the night." }
      ]
    }
};

// ----- data/04_romans.js -----
  // Romans-photos : chaque image est une planche qui défile
  // Mets tes images dans le dossier romans/nom-du-roman/
window.SITE.romans = [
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
      description: "Du T-shirt gris du matin aux nuits en ville : une transformation en 35 images, heure par heure. Personnage fictif et adulte.",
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
        "16 h 45 : Elle s’approche d’une voiture.",
        "Elle s’approche d’une voiture.",
        "17 h 03 : Petit tour en forêt.",
        "Écran noir.",
        "3 h 35 : Il est tard. La rue est déserte.",
        "De nuit, un billet à la main.",
        "3 h 42 : Une rue vide. Elle se photographie.",
        "Un selfie dans la rue vide.",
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
      id: "lana-et-lucas-californique",
      titre: "Lana, une nuit au Californique",
      description: "De 19 h à 13 h 47, heure par heure : Dylan se prépare, devient Lana, retrouve son frère Théo au club, rencontre Lucas, danse maladroitement à côté de lui, puis le slow, le selfie de 4 h 37, le baiser de 5 h 02 et le réveil au studio. Roman-photo en 45 images. Personnages fictifs et adultes.",
      couverture: "romans/lana-et-lucas-californique/couverture.jpg",
      planches: serie("lana-et-lucas-californique", [
        "Carte titre : Lana, une nuit au Californique.",
        "19 h 00 : Le réveil.",
        "Le réveil, assis au bord du lit.",
        "20 h 00 : Un visage propre, une page blanche.",
        "Le fond de teint, devant le miroir.",
        "21 h 00 : Dernière retouche.",
        "Dernière retouche à la coiffeuse.",
        "22 h 00 : La perruque, la tenue. Elle apparaît.",
        "La perruque brune, devant le miroir.",
        "Un selfie avant de partir.",
        "22 h 30 : La file d’attente. Un grand souffle.",
        "Devant l’entrée du Californique.",
        "Un selfie devant le club.",
        "22 h 50 : Un verre pour tenir.",
        "Elle commande au bar.",
        "Un selfie au bar.",
        "23 h 00 : Une main sur l’épaule.",
        "Théo la reconnaît au bar.",
        "23 h 15 : « Tu es superbe. »",
        "Dylan et Théo, l’étreinte entre frères.",
        "23 h 30 : « Lana, je te présente Lucas. »",
        "Lana rencontre Lucas.",
        "23 h 40 : Un toast.",
        "Lana et Lucas trinquent au bar.",
        "0 h 15 : Chacun sa part de piste, à un mètre l’un de l’autre.",
        "Côte à côte sur la piste, un peu gênés.",
        "0 h 45 : Sur la piste, la musique ne compte plus.",
        "Le slow.",
        "1 h 00 : La fin de soirée approche.",
        "Au salon, en fin de soirée.",
        "4 h 37 : Une photo pour s’en souvenir.",
        "Le selfie de groupe au vestiaire.",
        "5 h 02 : Devant le club.",
        "Devant le club, un baiser.",
        "5 h 35 : Devant chez elle.",
        "Devant l’immeuble, la porte tenue ouverte.",
        "5 h 45 : « Chez moi, c’est un peu le bazar. »",
        "L’arrivée au studio.",
        "5 h 55 : Le temps d’une douche.",
        "Le studio, pendant que Lucas prend sa douche.",
        "11 h 00 : Le studio, vide, attend.",
        "Le studio vide, sous la guirlande.",
        "13 h 47 : Elle se voit. Elle rit. Il la regarde.",
        "Le lendemain, au lit, le téléphone à la main.",
        "Le selfie du réveil."
      ])
    },
    {
      id: "lana-premier-jour-au-bureau",
      titre: "Lana, premier jour au bureau",
      description: "Du réveil en pyjama à l’open space : la préparation de Lana heure par heure, puis son premier jour dans une nouvelle entreprise. Roman-photo heure par heure, du réveil au déjeuner avec Camille, puis le retour le soir. Personnages fictifs et adultes.",
      couverture: "romans/lana-premier-jour-au-bureau/couverture.jpg",
      planches: serie("lana-premier-jour-au-bureau", [
        "Carte titre : Lana, premier jour au bureau.",
        "6 h 50 : Il fallait se rendre à l’évidence : Dylan ne pouvait plus faire marche arrière.",
        "Le réveil, en pyjama, les cheveux en bataille.",
        "7 h 00 : Une page blanche.",
        "Le fond de teint, devant le miroir.",
        "7 h 10 : Un trait, et déjà quelqu’un d’autre.",
        "Le trait d’eye-liner.",
        "7 h 20 : Le rouge. La touche qui change tout.",
        "Le rouge à lèvres.",
        "7 h 25 : Lana est prête à affronter un nouveau monde.",
        "La perruque.",
        "7 h 30 : Les fausses hanches, pour être en confiance.",
        "Les fausses hanches, en tenue de sport devant le miroir.",
        "7 h 35 : Tout est prêt. Sauf elle.",
        "La tenue du premier jour, posée sur le lit.",
        "7 h 40 : Les boutons, un à un.",
        "Le chemisier, bouton après bouton.",
        "7 h 45 : Les bottes. Elle prend de la hauteur.",
        "Les bottes.",
        "7 h 50 : La veste. Presque.",
        "La veste.",
        "7 h 55 : Cette fois, elle y va.",
        "En tenue complète, le sac à l’épaule.",
        "8 h 10 : « Ça va bien se passer. »",
        "Un selfie rapide avant de partir.",
        "8 h 40 : Un grand souffle.",
        "Devant l’immeuble.",
        "8 h 55 : Lana doit encore assumer un peu d’être un garçon.",
        "À l’accueil, un badge au nom de Dylan JONES.",
        "9 h 00 : Quatre étages pour faire demi-tour.",
        "Dans l’ascenseur.",
        "9 h 05 : Personne ne lève les yeux.",
        "Elle entre dans l’open space.",
        "9 h 15 : « Camille, voici Lana. »",
        "M. Vidal présente Lana à Camille.",
        "9 h 30 : Un bureau, rien qu’à elle.",
        "À son bureau, devant l’écran.",
        "10 h 30 : Un café, et un peu moins de peur.",
        "Un café avec Camille.",
        "11 h 30 : Elle oublie qu’elle avait peur.",
        "Elle replace une mèche, concentrée sur son écran.",
        "12 h 30 : Déjà amies.",
        "Le déjeuner avec Camille, un éclat de rire.",
        "18 h 10 : Demain aussi.",
        "Elle quitte le bureau.",
        "19 h 30 : La perruque sur les genoux. Le sourire reste.",
        "De retour au studio, sans la perruque.",
        "Dernière page : plus sur nyxswap.fr, liens Fanvue et MYM."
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
    },
    {
      id: "clement-j-ai-une-proposition",
      titre: "J’ai une proposition (2018)",
      description: "Septembre 2018, un mariage dans les vignes près de Lyon. Entre deux plats, Clément glisse à son cousin Adrien : « J’ai une proposition. » Un makeover et un shooting avec une maquilleuse anglaise et un photographe américain, dans un vrai studio de télé. Une journée en 18 scènes, à lire sur téléphone, et une suite à venir : Le retour à Lyon. Personnages fictifs et adultes.",
      couverture: "romans/clement-j-ai-une-proposition/couverture.jpg",
      planches: serie("clement-j-ai-une-proposition", ["Septembre 2018. Mariage de Manon et Lorenzo, dans un domaine viticole près de Lyon.","Samedi 29 septembre. Manon, la sœur d’Adrien, se marie. Clément et Adrien, les cousins inséparables, sont placés côte à côte.","Les deux cousins de dos, à la grande table du mariage.","Photo de famille. Consigne : l’air sérieux.","Clément et Adrien posent, l’air faussement sérieux.","Ils se regardent. Fin de la photo sérieuse.","Les deux cousins éclatent de rire à table.","Manon, la mariée, s’invite entre les deux cousins. Pour elle, le sourire est obligatoire.","Manon, la mariée, entre Clément et Adrien, tous trois souriants à la table du mariage.","Entre deux plats, Clément entraîne Adrien à l’écart. Il a une idée en tête.","Clément et Adrien marchent au bord des vignes, un verre à la main.","« J’ai une proposition », annonce Clément. Adrien déteste ces mots dans sa bouche.","Clément fait sa proposition à Adrien, au milieu des vignes.","Un stage dans un club, une maquilleuse anglaise, un photographe américain, et Clément en interprète. Adrien cherche le piège. Le piège, c’est lui : il a dit oui. Le vin blanc est coupable.","Clément explique son plan à Adrien, qui lève un sourcil.","Quelques jours plus tard.","Jeudi 4 octobre, 9 h 47. Devant le studio de télé où Clément fait son stage, Adrien a déjà envie de rentrer.","Les deux cousins devant les studios MEGArama.","9 h 56. À l’accueil, Sophie serre la main d’Adrien avec un enthousiasme inquiétant.","Sophie serre la main d’Adrien à l’accueil, Clément à côté.","10 h 17. Là-haut, le salon : fauteuils, miroirs, perruque blonde. Personne n’ose rien toucher.","Sophie montre aux deux cousins le salon de maquillage ; ils n’osent rien toucher.","10 h 29. Sophie inspecte le visage d’Adrien comme un melon au marché. Clément, derrière, savoure.","Sophie observe le visage nu d’Adrien pendant que Clément sourit derrière.","10 h 45. Les faux cils. Adrien ne bouge plus, ne respire plus. Dans sa tête, il prépare sa vengeance.","Adrien, les yeux fermés, pendant la pose des faux cils.","12 h 30. Dans le miroir, deux inconnues. Clément, pardon, Océane, est aux anges.","Océane et Andréa se découvrent dans le miroir.","12 h 42. Océane et… Andréa, apparemment. Sophie les regarde comme ses deux chefs-d’œuvre.","Océane et Andréa rient dans la loge, Sophie derrière elles.","13 h 20. Ce studio est le sien : Laurence Moreau, propriétaire des lieux et de plusieurs cabarets, est venue exprès voir les deux cousins.","Laurence Moreau, la propriétaire du studio, est venue exprès saluer les deux cousins.","14 h 33. Théo ne parle pas un mot de français, Océane traduit tout, et Andréa fait n’importe quoi. Ça marche.","Dans le studio photo, Théo dirige, Océane traduit, Sophie retouche.","15 h 15. Sophie revient avec la deuxième tenue. Les bottes à plateforme regardent Andréa. Andréa les regarde.","Sophie présente les tenues et les chaussures de la deuxième série.","16 h 08. Le résultat. Andréa n’a jamais autant ri devant un objectif.","Portrait d’Océane et Andréa en tenues techno, noir et bordeaux.","16 h 15. Dos à dos, façon films d’espions. Mission accomplie : personne ne dirait qu’elles sont cousins.","Océane et Andréa dos à dos, façon films d’espions.","16 h 32. Un dernier selfie avant de tout démaquiller. Pour la postérité. Et pour le chantage.","Selfie de groupe : Océane, Andréa, Sophie et Théo dans le studio.","Deuxième selfie de groupe : tout le monde rit.","Troisième selfie de groupe, les visages serrés.","Quatrième selfie de groupe, dernier cadrage.","Les quatre selfies collés comme des tirages posés de travers sur une table.","17 h 43. Andréa n’était pas prête pour la suite…","Andréa, sans perruque et stupéfaite, pendant qu’Océane lui parle dans la loge.","À suivre sur nyxswap.fr : Le retour à Lyon.","Carte noire : les personnages de ce roman."])
    },
    {
      id: "laurence-sous-les-plumes",
      titre: "Sous les plumes (1974)",
      description: "Nantes, 1974. Le jour, Laurent subit la fac, la ferme familiale et Bruno, le garçon du village qui le harcèle depuis sa naissance. La nuit, il devient Lady Extravaganza, la star du Perroquet Rose. Une double vie en 42 écrans, à lire sur téléphone. Personnages fictifs et adultes.",
      couverture: "romans/laurence-sous-les-plumes/couverture.jpg",
      planches: serie("laurence-sous-les-plumes", ["Nantes (France), 1974.","Lundi, sur le campus : pour Laurent, chaque jour est un enfer.","Laurent dans un couloir de la fac.","Laurent baisse les yeux.","Le week-end, chez ses parents, à Saint-Mars-du-Désert : personne ne lui demande comment il va.","La ferme familiale.","Double peine : Bruno vient du même village et le harcèle depuis le jour où Laurent est né.","À la supérette, Bruno se moque de Laurent devant les badauds.","Écran noir.","Au Perroquet Rose, plusieurs soirs par semaine, la rue est pleine.","Les gens se pressent devant le Perroquet Rose.","La salle est comble.","Madame Émeraude, Lady Extravaganza et les autres : des artistes pas comme les autres.","Madame Émeraude sur scène.","Une star est attendue.","Lady Extravaganza se prépare dans sa loge.","Lady, reflétée dans le miroir de sa loge.","Laurent est Lady Extravaganza tous les vendredis et samedis soir, et parfois même le jeudi !","Lady entre en scène.","Tout le monde l’adore et l’attend.","Lady sur scène, un bras tendu vers la salle.","9 h 50. Et en plus, elle chante divinement bien… Si l’on n’était pas au Perroquet Rose, on s’y tromperait.","Gros plan sur Lady Extravaganza, deuxième cadrage.","Gros plan sur Lady Extravaganza.","Dimanche, 4 h 30 du matin : Laurence, apprêtée et moderne.","Laurence quitte le club.","Fatiguée, mais tellement heureuse…","Laurence en plan serré, au petit matin.","Chez elle, Laurence s’efface un peu. Laurent reprend sa place.","Dans la mansarde, Laurence retire sa perruque.","Lundi, à la cantine : tout recommence.","À la cantine, Bruno embête Laurent.","À la ferme, les ordres pleuvent.","Laurent sur le tracteur, sa mère lui crie dessus.","Jeudi : elle fait le show.","Lady en robe, corset et boa devant une salle comble.","Mais un soir, tout bascule.","Bruno, dans la rue, devant le club.","Et plus rien ne sera jamais pareil.","Bruno, bouche bée, au bar.","À suivre…","Carte noire : les personnages de ce roman.","Carte noire : la suite de l’histoire de Laurence et de Bruno est sur la page du roman, sur nyxswap.fr."])
    }
];

// ----- data/04b_romans_en.js -----
// Version anglaise du site : textes de l'accueil, des films et des romans-photos (une ligne anglaise par ligne française).
// Les « alts » suivent l'ordre d'origine des images de chaque roman (avant la fusion heure + photo de 11_fusion.js).
window.SITE.en = {
  accroche: "Fictional films, photo stories and comics made with AI. Fictional adult characters.",
  films: [
    { titre: "She came home early (V1)", description: "Fiction made with AI." },
    { titre: "She came home early… — Trailer", description: "Trailer made with AI (vertical format)." },
    { titre: "Lana, a night at the club: the prologue", description: "The prologue as a video (vertical format), made with AI. Fictional adult characters." },
    { titre: "Dylan isn’t working today", description: "The photo story as a video (vertical format), made with AI. Fictional adult characters." },
    { titre: "Lana, a night at the Californique", description: "The photo story as a video, hour by hour, from 7 pm to 1:47 pm, with a club soundtrack (vertical format), made with AI. Fictional adult characters." },
    { titre: "Dylan isn’t working today: the full version", description: "The full version of the photo story as a video (vertical format), made with AI. Fictional adult characters." },
    { titre: "I Have a Proposal: the trailer", description: "The trailer for the photo story (vertical format, 45 s), made with AI. Fictional adult characters." }
  ],
  romans: {
    "la-fiole-interdite-v2": {
      titre: "The Forbidden Vial (V2)",
      description: "Élias finds a vial in a secret room. One sip is enough to change his life. Photo story in 27 images.",
      alts: ["Élias walks towards the abandoned house.", "He studies the windows.", "He hesitates at the door.", "Élias steps into the hall.", "He walks past the armchairs covered in sheets.",
        "A leaf trembles under the stairs.", "A draught stirs up the dust.", "Élias opens the secret panel.", "He crosses the vaulted passage.", "A vial rests between the books.",
        "The purple liquid swirls.", "Élias examines the vial.", "He hesitates to drink.", "He swallows a sip.", "Purple ribbons wrap around his chest.",
        "His silhouette changes.", "He touches his cheek.", "His beard disappears.", "His curls reach his shoulders.", "The jeans become shorts.",
        "The sleeves come undone.", "The top turns into a short tank top.", "Élia looks up.", "A glow crosses her face.", "Élia opens her eyes again.",
        "She steps across the threshold.", "She runs along the path."]
    },
    "makeover-patrick": {
      titre: "Patrick’s Makeover",
      description: "From the first portrait to the burgundy dress, Patrick’s makeover in 12 images.",
      alts: ["Patrick in a grey T-shirt.", "Patrick in the bright hallway.", "His features change.", "A smile appears.", "Makeup brings out the eyes.", "The hair grows longer.",
        "Curls frame the face.", "A black shirt replaces the T-shirt.", "A jacket completes the outfit.", "Portrait in a black jacket.", "Portrait in a burgundy dress.",
        "Full-length view in the hallway, in a burgundy dress and black boots."]
    },
    "dylan-ne-travaille-pas": {
      titre: "Dylan isn’t working today",
      description: "From the grey T-shirt of the morning to nights out in town: a transformation in 35 images, hour by hour. Fictional adult character.",
      alts: ["Title card: Dylan isn’t working today.", "Dylan in a grey T-shirt, in the hallway.", "10:30 am: Same hallway, same gaze.", "Same hallway, same gaze.",
        "10:45 am: The hair is slicked back.", "The hair is slicked back.", "11:00 am: A faint smile appears.", "A faint smile appears.",
        "11:20 am: A line of eyeliner defines the eyes.", "A line of eyeliner defines the eyes.", "11:45 am: The makeup gets sharper.", "The makeup gets sharper.",
        "12:10 pm: The lips turn a dark red.", "The lips turn a dark red.", "12:40 pm: A blonde wig changes the face.", "A blonde wig changes the face.",
        "1:15 pm: The makeup is done.", "The makeup is done.", "1:30 pm: Short black top and purple skirt.", "Short black top and purple skirt.",
        "1:50 pm: Fishnets and black boots.", "Fishnets and black boots.", "2:30 pm: A faux-fur coat over the shoulders.", "A faux-fur coat over the shoulders.",
        "4:30 pm: Outside, at the end of the day.", "Outside, at the end of the day.", "4:45 pm: She walks up to a car.", "She walks up to a car.",
        "5:03 pm: A little trip to the forest.", "Black screen.", "3:35 am: It’s late. The street is empty.", "At night, a banknote in hand.",
        "3:42 am: An empty street. She photographs herself.", "A selfie in the empty street.", "Last page: more content at nyxswap.fr, Fanvue and MYM links."]
    },
    "lana-une-nuit-en-club": {
      titre: "Lana, a night at the club",
      description: "Lana’s first time out in public: a late wake-up, a face taking shape, the queue outside a club, a first drink and a meeting. Photo story in 13 images. Fictional adult characters.",
      alts: ["Waking up. She hesitates to stay in bed.", "A clean face, a blank page.", "A line of eyeliner, and already someone else.", "Ready. Almost.", "One last look before leaving.",
        "The queue. A deep breath.", "Come on. One, two, three.", "The first time she shows herself like this.", "Nobody recognises me. Or maybe everyone does.", "A hand on her shoulder.",
        "“You look amazing.”", "Lana, meet Lucas.", "Already accomplices."]
    },
    "lana-et-lucas-californique": {
      titre: "Lana, a night at the Californique",
      description: "From 7 pm to 1:47 pm, hour by hour: Dylan gets ready, becomes Lana, meets her brother Théo at the club, meets Lucas, dances awkwardly next to him, then the slow dance, the 4:37 am selfie, the 5:02 am kiss and the wake-up at the studio. Photo story in 45 images. Fictional adult characters.",
      alts: ["Title card: Lana, a night at the Californique.", "7:00 pm: The alarm.", "Waking up, sitting on the edge of the bed.", "8:00 pm: A clean face, a blank page.",
        "Foundation, in front of the mirror.", "9:00 pm: One last touch-up.", "One last touch-up at the dressing table.", "10:00 pm: The wig, the outfit. She appears.",
        "The brown wig, in front of the mirror.", "A selfie before leaving.", "10:30 pm: The queue. A deep breath.", "In front of the Californique’s entrance.",
        "A selfie in front of the club.", "10:50 pm: A drink to keep going.", "She orders at the bar.", "A selfie at the bar.", "11:00 pm: A hand on her shoulder.",
        "Théo recognises her at the bar.", "11:15 pm: “You look amazing.”", "Dylan and Théo, a brotherly hug.", "11:30 pm: “Lana, meet Lucas.”", "Lana meets Lucas.",
        "11:40 pm: A toast.", "Lana and Lucas clink glasses at the bar.", "12:15 am: Each with their share of the dance floor, a metre apart.", "Side by side on the dance floor, a little shy.",
        "12:45 am: On the dance floor, the music no longer matters.", "The slow dance.", "1:00 am: The evening is winding down.", "In the lounge, late in the evening.",
        "4:37 am: A photo to remember it.", "The group selfie at the cloakroom.", "5:02 am: In front of the club.", "In front of the club, a kiss.",
        "5:35 am: In front of her place.", "In front of the building, the door held open.", "5:45 am: “My place is a bit of a mess.”", "Arriving at the studio.",
        "5:55 am: Time for a shower.", "The studio, while Lucas takes a shower.", "11:00 am: The empty studio waits.", "The empty studio, under the string lights.",
        "1:47 pm: She sees herself. She laughs. He watches her.", "The next day, in bed, phone in hand.", "The wake-up selfie."]
    },
    "lana-premier-jour-au-bureau": {
      titre: "Lana, first day at the office",
      description: "From waking up in pyjamas to the open space: Lana’s preparation hour by hour, then her first day at a new company. Hour-by-hour photo story, from waking up to lunch with Camille, then the evening return. Fictional adult characters.",
      alts: ["Title card: Lana, first day at the office.", "6:50 am: There was no denying it: Dylan could no longer turn back.", "Waking up in pyjamas, hair a mess.", "7:00 am: A blank page.",
        "Foundation, in front of the mirror.", "7:10 am: One line, and already someone else.", "The eyeliner.", "7:20 am: The red. The touch that changes everything.", "The lipstick.",
        "7:25 am: Lana is ready to face a new world.", "The wig.", "7:30 am: The padded hips, for confidence.", "The padded hips, in workout clothes in front of the mirror.",
        "7:35 am: Everything is ready. Except her.", "The first-day outfit, laid out on the bed.", "7:40 am: The buttons, one by one.", "The blouse, button after button.",
        "7:45 am: The boots. She gains height.", "The boots.", "7:50 am: The jacket. Almost.", "The jacket.", "7:55 am: This time, she’s going.", "In full outfit, bag on her shoulder.",
        "8:10 am: “It’ll be fine.”", "A quick selfie before leaving.", "8:40 am: A deep breath.", "In front of the building.",
        "8:55 am: Lana still has to play at being a boy a little longer.", "At reception, a badge in the name of Dylan JONES.", "9:00 am: Four floors to turn back.", "In the lift.",
        "9:05 am: Nobody looks up.", "She walks into the open space.", "9:15 am: “Camille, this is Lana.”", "Mr Vidal introduces Lana to Camille.", "9:30 am: A desk, all her own.",
        "At her desk, in front of the screen.", "10:30 am: A coffee, and a little less fear.", "A coffee with Camille.", "11:30 am: She forgets she was afraid.",
        "She tucks back a strand of hair, focused on her screen.", "12:30 pm: Already friends.", "Lunch with Camille, a burst of laughter.", "6:10 pm: Tomorrow too.",
        "She leaves the office.", "7:30 pm: The wig on her lap. The smile stays.", "Back at the studio, without the wig.", "Last page: more at nyxswap.fr, Fanvue and MYM links."]
    },
    "elle-est-rentree-plus-tot-v3": {
      titre: "She came home early (V3)",
      description: "An empty house, a phone propped on the dresser, and someone coming home earlier than planned. Photo story in 35 pages, version 3, made with AI. Fictional adult characters.",
      alts: ["Adrien adjusts the framing of a phone propped on the dresser.", "Adrien takes off his cap.", "Adrien looks at the clothes.", "Adrien in front of the mirror.", "Adrien shaves in front of the mirror.",
        "The makeup is heavy.", "Adrien puts on the wig.", "The empty bed.", "Andréa smooths her skirt.", "Andréa puts on the jewellery.", "Andréa slips on the ballet flats.",
        "Andréa in front of the mirror.", "Andréa walks across the bedroom.", "Andréa, seated facing the lens.", "Julie and Malik arrive (camera view).", "Malik closes the door.",
        "A laugh in the bedroom.", "Julie, her hand on the handle.", "Andréa hears the handle.", "The door opens.", "Andréa jumps to her feet.", "Julie, her hand over her mouth.",
        "Julie and Malik in the bedroom.", "Andréa looks at her hands.", "Julie and Malik in front of the blouse.", "Andréa answers Julie.", "Julie asks for a name.", "Andréa gives her name.",
        "Julie smiles, Malik speaks.", "Julie and Andréa sit down.", "Julie and Andréa burst out laughing on the bed.", "Malik, leaning against the door.", "A kiss on the edge of the bed.",
        "Malik signals to keep the secret.", "The end."]
    },
    "clement-j-ai-une-proposition": {
      titre: "I Have a Proposal (2018)",
      description: "September 2018, a wedding among the vines near Lyon. Between two courses, Clément whispers to his cousin Adrien: “I have a proposal.” A makeover and a photo shoot with a British makeup artist and an American photographer, in a real TV studio. One day in 18 scenes, made for reading on a phone, with a sequel on the way: The Return to Lyon. Fictional adult characters.",
      alts: ["September 2018. Manon and Lorenzo’s wedding, at a vineyard near Lyon.","Saturday 29 September. Manon, Adrien’s sister, is getting married. Clément and Adrien, the inseparable cousins, are seated side by side.","The two cousins from behind at the long wedding table.","Family photo. Instructions: look serious.","Clément and Adrien pose with mock-serious faces.","They look at each other. End of the serious photo.","The two cousins burst out laughing at the table.","Manon, the bride, squeezes in between the two cousins. For her, smiling is compulsory.","Manon, the bride, between Clément and Adrien, all three smiling at the wedding table.","Between two courses, Clément leads Adrien aside. He has an idea.","Clément and Adrien walk along the vines, a glass in hand.","“I have a proposal,” Clément announces. Adrien hates those words coming out of his mouth.","Clément makes his proposal to Adrien, among the vines.","An internship at a club, a British makeup artist, an American photographer, and Clément as interpreter. Adrien looks for the catch. The catch is him: he said yes. The white wine is guilty.","Clément explains his plan to Adrien, who raises an eyebrow.","A few days later.","Thursday 4 October, 9:47 a.m. Outside the TV studio where Clément is interning, Adrien already wants to go home.","The two cousins outside the MEGArama studios.","9:56 a.m. At reception, Sophie shakes Adrien’s hand with worrying enthusiasm.","Sophie shakes Adrien’s hand at reception, Clément beside him.","10:17 a.m. Upstairs, the salon: armchairs, mirrors, a blonde wig. Nobody dares touch anything.","Sophie shows the two cousins the makeup salon; they don’t dare touch anything.","10:29 a.m. Sophie inspects Adrien’s face like a melon at the market. Clément, behind, is savouring it.","Sophie studies Adrien’s bare face while Clément smiles behind.","10:45 a.m. The false lashes. Adrien stops moving, stops breathing. In his head, he plans his revenge.","Adrien, eyes closed, while the false lashes go on.","12:30 p.m. In the mirror, two strangers. Clément, sorry, Océane, is over the moon.","Océane and Andréa discover themselves in the mirror.","12:42 p.m. Océane and… Andréa, apparently. Sophie looks at them like her two masterpieces.","Océane and Andréa laugh in the dressing room, Sophie behind them.","1:20 p.m. This studio is hers: Laurence Moreau, owner of the premises and of several cabarets, came specially to see the two cousins.","Laurence Moreau, the studio’s owner, came specially to greet the two cousins.","2:33 p.m. Théo doesn’t speak a word of French, Océane translates everything, and Andréa does whatever. It works.","In the photo studio, Théo directs, Océane translates, Sophie retouches.","3:15 p.m. Sophie comes back with the second outfit. The platform boots look at Andréa. Andréa looks at them.","Sophie presents the outfits and shoes of the second set.","4:08 p.m. The result. Andréa has never laughed so much in front of a lens.","Portrait of Océane and Andréa in techno outfits, black and burgundy.","4:15 p.m. Back to back, spy-film style. Mission accomplished: nobody would guess they are cousins.","Océane and Andréa back to back, spy-film style.","4:32 p.m. One last selfie before removing the makeup. For posterity. And for blackmail.","Group selfie: Océane, Andréa, Sophie and Théo in the studio.","Second group selfie: everybody is laughing.","Third group selfie, faces squeezed together.","Fourth group selfie, final framing.","The four selfies laid out like prints on a table.","5:43 p.m. Andréa wasn’t ready for what comes next…","Andréa, wigless and stunned, while Océane talks to her in the dressing room.","Coming up on nyxswap.fr: The Return to Lyon.","Black card: the characters of this novel."]
    },
    "laurence-sous-les-plumes": {
      titre: "Under the Feathers (1974)",
      description: "Nantes, 1974. By day, Laurent endures university, the family farm and Bruno, the boy from the village who has bullied him since birth. By night, he becomes Lady Extravaganza, the star of the Perroquet Rose. A double life in 42 screens, made for reading on a phone. Fictional adult characters.",
      alts: ["Nantes (France), 1974.","Monday, on campus: for Laurent, every day is hell.","Laurent in a corridor at university.","Laurent lowers his eyes.","At the weekend, at his parents’ in Saint-Mars-du-Désert, nobody asks him how he is.","The family farm.","Double blow: Bruno comes from the same village and has bullied him since the day Laurent was born.","At the corner shop, Bruno mocks Laurent in front of the onlookers.","Black screen.","At the Perroquet Rose, several nights a week, the street is packed.","People crowd in front of the Perroquet Rose.","The room is full.","Madame Émeraude, Lady Extravaganza and the others: not your ordinary performers.","Madame Émeraude on stage.","A star is expected.","Lady Extravaganza gets ready in her dressing room.","Lady, reflected in her dressing-room mirror.","Laurent is Lady Extravaganza every Friday and Saturday night, and sometimes even on Thursdays!","Lady walks on stage.","Everyone adores her and waits for her.","Lady on stage, one arm stretched towards the audience.","9:50 p.m. And on top of that, she sings divinely… If this weren’t the Perroquet Rose, you would be fooled.","Close-up of Lady Extravaganza, second framing.","Close-up of Lady Extravaganza.","Sunday, 4:30 a.m.: Laurence, polished and modern.","Laurence leaves the club.","Tired, but so happy…","Laurence in a tight shot, in the early morning.","At home, Laurence fades a little. Laurent takes his place again.","In the attic room, Laurence takes off her wig.","Monday, in the canteen: it all starts again.","In the canteen, Bruno pesters Laurent.","On the farm, the orders rain down.","Laurent on the tractor, his mother shouting at him.","Thursday: she puts on a show.","Lady in a dress, corset and boa in front of a packed room.","But one night, everything changes.","Bruno, in the street, outside the club.","And nothing will ever be the same again.","Bruno, open-mouthed, at the bar.","To be continued…","Black card: the characters of this novel.","Black card: the rest of Laurence and Bruno’s story is on the novel’s page at nyxswap.fr."]
    }
  }
};

// ----- data/05_betisier.js -----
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

// ----- data/06_romans_suite.js -----
// Planches floutées (scènes de baiser ou d'intimité) : numéros des images dont le fichier est flouté.
// Pour flouter ou dé-flouter une planche : changer ici ET remplacer le fichier .jpg correspondant.
// Plus aucune planche floutée (décision du 2026-12-23) : tout est publié en entier.
window.SITE.floutees = {};
window.SITE.romans.forEach(r => {
  const nums = window.SITE.floutees[r.id] || [];
  r.planches.forEach(p => {
    const n = parseInt((p.image.match(/(\d+)\.jpg$/) || [])[1], 10);
    if (nums.includes(n)) { const k = p.alt ? "alt" : "legende"; p[k] = (p[k] || "") + " (image floutée)"; p.floutee = true; }
  });
});

// ----- data/07_personnages_suite.js -----
// Marcel Le Goff (III), père de Bruno
window.SITE.personnages.splice(window.SITE.personnages.findIndex(x => x.id === "marcel-2") + 1, 0, {
  id: "marcel-3", nom: "Marcel Le Goff (III)", age: "", accroche: "Le père de Bruno.", vignette: "", photos: [],
  infos: [["Famille", "Fils de Marcel II, père de Bruno"]],
  bio: [{ titre: "La succession.", texte: "Dans les années 1970, il reprend peu à peu les affaires fondées par son père." }],
  histoires: [], carrousel: [], autres: []
});
window.SITE.personnagesEn["marcel-3"] = {
  accroche: "Bruno’s father.", infos: [["Family", "Son of Marcel II, father of Bruno"]],
  bio: [{ titre: "Taking over.", texte: "In the 1970s he gradually took over the business his father had founded." }]
};

// Portraits de Marcel II et de Marcel III
[
  ["marcel-2", "Marcel II", "Marcel Le Goff (II), cheveux bruns bouclés, chemise rayée aux manches retroussées, gilet brun et foulard gris", "Marcel Le Goff (II), curly brown hair, striped shirt with rolled-up sleeves, brown waistcoat and grey neckerchief"],
  ["marcel-3", "Marcel III", "Marcel Le Goff (III), moustache grise, casquette, long manteau sombre et canne", "Marcel Le Goff (III), grey moustache, flat cap, long dark coat and walking stick"]
].forEach(([id, legende, alt, altEn]) => {
  const p = window.SITE.personnages.find(x => x.id === id);
  p.vignette = "personnages/" + id + ".jpg";
  p.photos = [{ src: p.vignette, alt, legende }];
  window.SITE.personnagesEn[id].photos = [{ alt: altEn, legende }];
});

// M. Vidal vient de Nantes et a fréquenté le même lycée que Patrick
(() => {
  const trouver = id => window.SITE.personnages.find(x => x.id === id), en = window.SITE.personnagesEn;
  const vidal = trouver("vidal"), patrick = trouver("patrick");
  vidal.infos.splice(1, 0, ["Origine", "Nantes"]);
  en.vidal.infos.splice(1, 0, ["Origin", "Nantes"]);
  vidal.bio.unshift({ titre: "Nantes.", texte: "Il vient de Nantes et a fréquenté le même lycée que Patrick." });
  en.vidal.bio.unshift({ titre: "Nantes.", texte: "He comes from Nantes and went to the same high school as Patrick." });
  patrick.bio[0].texte += " Il a fréquenté le même lycée que M. Vidal.";
  en.patrick.bio[0].texte += " He went to the same high school as Mr Vidal.";
})();

// Noé vient de Marseille, suit à Lyon une formation de M. Vidal ; il est en rupture avec son père, Bruno
(() => {
  const trouver = id => window.SITE.personnages.find(x => x.id === id), EN = window.SITE.personnagesEn;
  const ajouter = (id, rang, fr, en) => {
    trouver(id).bio.splice(rang, 0, { titre: fr[0], texte: fr[1] });
    EN[id].bio.splice(rang, 0, { titre: en[0], texte: en[1] });
  };
  trouver("noe").infos.find(i => i[0] === "Vit à")[1] = "Marseille";
  EN.noe.infos[1][1] = "Marseille";
  ajouter("noe", 1, ["Lyon.", "Il vient de Marseille et fait un court séjour à Lyon pour suivre une formation donnée par M. Vidal."],
    ["Lyon.", "He comes from Marseille and is in Lyon for a short stay, to attend a training course given by Mr Vidal."]);
  ajouter("noe", 2, ["Son père.", "Il est en rupture avec son père, Bruno. C’est Laurence qui permettra leur nouvelle rencontre."],
    ["His father.", "He has broken off contact with his father, Bruno. It is Laurence who will bring them together again."]);
  ajouter("bruno", trouver("bruno").bio.length, ["Son fils.", "Noé est en rupture avec lui. C’est Laurence qui permettra leur nouvelle rencontre."],
    ["His son.", "Noé has broken off contact with him. It is Laurence who will bring them together again."]);
  ajouter("vidal", trouver("vidal").bio.length, ["La formation.", "À Lyon, il donne une formation que suit Noé."],
    ["The course.", "In Lyon he gives a training course that Noé attends."]);
})();

// Bruno en 1972
window.SITE.personnages.find(x => x.id === "bruno").photos.push({ src: "personnages/bruno-1972.jpg", alt: "Bruno en 1972, veste en velours côtelé et pantalon évasé", legende: "Bruno, 1972" });
(window.SITE.personnagesEn.bruno.photos ||= []).push({ alt: "Bruno in 1972, corduroy jacket and flared trousers", legende: "Bruno, 1972" });

// ----- data/08_arbre.js -----
// Arbre des relations affiché sur les fiches personnages (x sur 1000, y sur 800 ; cadre = visage dans la photo, en % de sa largeur).
window.SITE.arbre = {
  personnes: [
    {"id":"jeanne","nom":"Jeanne","x":220,"y":60,"photo":"personnages/jeanne.jpg","cadre":[9,20,28],"fiche":"jeanne"},
    {"id":"camille","nom":"Camille","x":380,"y":860,"photo":"personnages/camille.jpg","cadre":[15,10,70],"fiche":"camille"},
    {"id":"vidal","nom":"M. Vidal","x":540,"y":860,"photo":"personnages/vidal.jpg","cadre":[15,10,70],"fiche":"vidal"},
    {"id":"marcel","nom":"Marcel I","x":390,"y":60,"photo":"personnages/marcel.jpg","cadre":[35,1,23],"fiche":"marcel"},
    {"id":"marcel-2","nom":"Marcel II","photo":"personnages/marcel-2.jpg","cadre":[34,3,34],"x":560,"y":60,"fiche":"marcel-2"},
    {"id":"marcel-3","nom":"Marcel III","photo":"personnages/marcel-3.jpg","cadre":[31,3,34],"x":730,"y":60,"fiche":"marcel-3"},
    {"id":"patrick","nom":"Patrick","x":80,"y":220,"photo":"personnages/patrick-veste.jpg","cadre":[22,8,56],"fiche":"patrick"},
    {"id":"christiane","nom":"Christiane","x":240,"y":220,"photo":"personnages/christine.jpg","cadre":[20,16,60],"fiche":"christiane"},
    {"id":"bruno","nom":"Bruno","x":500,"y":220,"photo":"personnages/bruno.jpg","cadre":[24,8,28],"fiche":"bruno"},
    {"id":"laurence","nom":"Laurence","x":720,"y":220,"photo":"personnages/laurence.jpg","cadre":[21,16,66],"fiche":"laurence"},
    {"id":"chloe","nom":"Chloé","x":320,"y":390,"photo":"personnages/chloe.jpg","cadre":[40,2,22],"fiche":"chloe"},
    {"id":"noe","nom":"Noé","x":620,"y":390,"photo":"personnages/noe.jpg","cadre":[8,27,84],"fiche":"noe"},
    {"id":"sofiane","nom":"Sofiane","x":900,"y":390,"photo":"personnages/sofiane.jpg","cadre":[39,1,22],"fiche":"sofiane"},
    {"id":"ploy","nom":"Ploy","x":90,"y":860,"photo":"personnages/ploy.jpg","cadre":[33,3,26],"fiche":"ploy"},
    {"id":"theo","nom":"Théo","x":120,"y":540,"photo":"personnages/theo.jpg","cadre":[37,3,32],"fiche":"theo"},
    {"id":"dylan","nom":"Dylan","x":340,"y":560,"photo":"personnages/lana-blonde.jpg","cadre":[15,8,70],"fiche":"dylan"},
    {"id":"julie","nom":"Julie","x":540,"y":560,"photo":"personnages/julie.jpg","cadre":[17,24,66],"fiche":"julie"},
    {"id":"andrea","nom":"Andréa","x":730,"y":560,"photo":"personnages/andrea-visage.jpg","cadre":[15,10,70],"fiche":"andrea"},
    {"id":"gabriel","nom":"Gabriel","x":900,"y":600,"photo":"personnages/gabriel.jpg","cadre":[36,1,23],"fiche":"gabriel"},
    {"id":"lucas","nom":"Lucas","x":230,"y":720,"photo":"personnages/lucas.jpg","cadre":[32,6,34],"fiche":"lucas"},
    {"id":"clement","nom":"Clément","x":890,"y":790,"photo":"personnages/clement.jpg","cadre":[33,1,32],"fiche":"clement"},
    {"id":"sophie-mitchell","nom":"Sophie","x":90,"y":700,"photo":"personnages/sophie-visage.jpg","cadre":[15,10,70],"fiche":"sophie-mitchell"},
    {"id":"nicolas","nom":"Nicolas","x":900,"y":210,"photo":"personnages/nicolas.jpg","cadre":[30,2,40],"fiche":"nicolas"},
    {"id":"emma","nom":"Emma","x":900,"y":60,"photo":"personnages/emma-visage.jpg","cadre":[15,10,70],"fiche":"emma"},
    {"id":"malik","nom":"Malik","x":640,"y":720,"photo":"personnages/malik.jpg","cadre":[18,18,64],"fiche":"malik"}
  ],
  liens: [
    {"a":"nicolas","b":"patrick","cfr":"chargé de TP à l’IUT","cen":"lab instructor at the IUT","fr":"Patrick est le chargé de TP de marketing de Nicolas à l’IUT de Bordeaux.","en":"Patrick is Nicolas’s marketing lab instructor at the IUT in Bordeaux.","pli":180},
    {"a":"emma","b":"nicolas","cfr":"Erasmus à Bordeaux","cen":"Erasmus in Bordeaux","fr":"Emma, étudiante Erasmus, rencontre Nicolas et devient le guide de Nikki.","en":"Emma, an Erasmus student, meets Nicolas and becomes Nikki’s guide."},
    {"a":"nicolas","b":"sofiane","cfr":"camarades de promotion","cen":"classmates","fr":"Nicolas et Sofiane sont dans la même promotion à l’IUT de Bordeaux.","en":"Nicolas and Sofiane are in the same class at the IUT in Bordeaux."},
    {"a":"clement","b":"andrea","cfr":"cousins","cen":"cousins","fr":"Clément (Océane) est le cousin d’Adrien (Andréa).","en":"Clément (Océane) is Adrien’s (Andréa’s) cousin."},
    {"a":"sophie-mitchell","b":"theo","cfr":"en couple (2018)","cen":"couple (2018)","fr":"Sophie et Théo sont en couple en 2018.","en":"Sophie and Théo are a couple in 2018."},
    {"a":"sophie-mitchell","b":"clement","cfr":"makeover","cen":"makeover","fr":"Sophie fait d’Adrien et de Clément Andréa et Océane.","en":"Sophie turns Adrien and Clément into Andréa and Océane.","pli":260},
    {"a":"theo","b":"clement","cfr":"interprète","cen":"interpreter","fr":"Clément (Océane) sert d’interprète à Théo pendant le shooting.","en":"Clément (Océane) interprets for Théo during the shoot.","pli":-240},
    {"a":"jeanne","b":"marcel","cfr":"mariés (1909)","cen":"married (1909)","fr":"Marcel épouse Jeanne en 1909.","en":"Marcel married Jeanne in 1909."},
    {"a":"dylan","b":"camille","cfr":"accueil au bureau","cen":"office welcome","fr":"Camille accueille Lana au bureau.","en":"Camille welcomes Lana at the office."},
    {"a":"dylan","b":"vidal","cfr":"manager","cen":"manager","fr":"M. Vidal est le manager de Lana.","en":"Mr Vidal is Lana’s manager."},
    {"a":"vidal","b":"camille","cfr":"présente Lana","cen":"introduces Lana","fr":"M. Vidal présente Lana à Camille.","en":"Mr Vidal introduces Lana to Camille."},
    {"a":"bruno","b":"julie","cfr":"employeur","cen":"employer","fr":"Bruno a fondé l’entreprise où travaille Julie.","en":"Bruno founded the company where Julie works.","pli":0},
    {"a":"bruno","b":"andrea","cfr":"employeur","cen":"employer","fr":"Bruno a fondé l’entreprise où travaille Andréa.","en":"Bruno founded the company where Andréa works.","pli":210},
    {"a":"patrick","b":"vidal","cfr":"même lycée","cen":"same high school","fr":"Patrick et M. Vidal ont fréquenté le même lycée à Nantes.","en":"Patrick and Mr Vidal went to the same high school in Nantes."},
    {"a":"vidal","b":"noe","cfr":"formation","cen":"training course","fr":"M. Vidal donne à Lyon une formation que suit Noé.","en":"Mr Vidal gives a training course in Lyon that Noé attends."},
    {"a":"marcel","b":"marcel-2","cfr":"père","cen":"father","fr":"Marcel I est le père de Marcel II.","en":"Marcel I is Marcel II’s father."},
    {"a":"marcel-2","b":"marcel-3","cfr":"père","cen":"father","fr":"Marcel II est le père de Marcel III.","en":"Marcel II is Marcel III’s father."},
    {"a":"marcel-3","b":"bruno","cfr":"père","cen":"father","fr":"Marcel III est le père de Bruno.","en":"Marcel III is Bruno’s father."},
    {"a":"bruno","b":"laurence","cfr":"mariés","cen":"married","fr":"Bruno et Laurence sont mariés.","en":"Bruno and Laurence are married."},
    {"a":"bruno","b":"chloe","cfr":"père","cen":"father","fr":"Bruno est le père de Chloé.","en":"Bruno is Chloé’s father."},
    {"a":"bruno","b":"noe","cfr":"père, en rupture","cen":"father, estranged","fr":"Bruno est le père de Noé, qui est en rupture avec lui.","en":"Bruno is Noé’s father; Noé has broken off contact with him."},
    {"a":"christiane","b":"chloe","cfr":"mère","cen":"mother","fr":"Christiane est la mère de Chloé.","en":"Christiane is Chloé’s mother."},
    {"a":"patrick","b":"christiane","cfr":"mariés","cen":"married","fr":"Patrick et Christiane sont mariés.","en":"Patrick and Christiane are married."},
    {"a":"patrick","b":"chloe","cfr":"beau-père","cen":"stepfather","fr":"Patrick est le beau-père de Chloé.","en":"Patrick is Chloé’s stepfather.","pli":70},
    {"a":"chloe","b":"noe","cfr":"demi-sœur et frère","cen":"half-siblings","fr":"Chloé et Noé sont demi-sœur et demi-frère.","en":"Chloé and Noé are half-siblings."},
    {"a":"laurence","b":"noe","cfr":"belle-mère","cen":"stepmother","fr":"Laurence, belle-mère de Noé, l’accompagne vers Jade.","en":"Laurence, Noé’s stepmother, guides Noé towards Jade."},
    {"a":"laurence","b":"sofiane","cfr":"série","cen":"TV series","fr":"Sofiane a joué dans une série de Laurence.","en":"Sofiane acted in one of Laurence’s series."},
    {"a":"bruno","b":"dylan","cfr":"employeur","cen":"employer","fr":"Bruno a fondé l’entreprise où travaille Dylan.","en":"Dylan works at Bruno’s company."},
    {"a":"chloe","b":"dylan","cfr":"secrétaire du patron","cen":"boss’s secretary","fr":"Chloé est la secrétaire du patron de Dylan.","en":"Chloé is secretary to Dylan’s boss."},
    {"a":"chloe","b":"theo","cfr":"rencontre au club","cen":"met at the club","fr":"Chloé et Théo se rencontrent au club.","en":"Chloé and Théo meet at the club.","pli":-40},
    {"a":"theo","b":"dylan","cfr":"frère","cen":"brother","fr":"Théo est le frère de Dylan.","en":"Théo is Dylan’s brother."},
    {"a":"theo","b":"lucas","cfr":"amis","cen":"friends","fr":"Théo et Lucas sont amis.","en":"Théo and Lucas are friends."},
    {"a":"dylan","b":"lucas","cfr":"idylle","cen":"romance","fr":"Dylan et Lucas : une histoire qui commence.","en":"Dylan and Lucas: a relationship is beginning."},
    {"a":"dylan","b":"julie","cfr":"collègues","cen":"colleagues","fr":"Dylan et Julie travaillent dans la même entreprise.","en":"Dylan and Julie work at the same company."},
    {"a":"julie","b":"andrea","cfr":"en couple","cen":"couple","fr":"Julie et Andréa sont en couple.","en":"Julie and Andréa are a couple."},
    {"a":"camille","b":"julie","cfr":"ex-colocataires","cen":"former flatmates","fr":"Camille et Julie ont été colocataires à Portland.","en":"Camille and Julie were flatmates in Portland."},
    {"a":"julie","b":"sofiane","cfr":"ex","cen":"exes","fr":"Sofiane est un ex de Julie.","en":"Sofiane is Julie’s ex."},
    {"a":"camille","b":"gabriel","cfr":"dix jours d’amour","cen":"ten days of love","fr":"Camille et Gabriel vivent dix jours d’amour à Pattaya, puis restent en contact musicalement et artistiquement.","en":"Camille and Gabriel share ten days of love in Pattaya, then stay in touch musically and artistically."},
    {"a":"camille","b":"theo","cfr":"Pattaya","cen":"Pattaya","fr":"Camille et Théo étaient à Pattaya.","en":"Camille and Théo were in Pattaya."},
    {"a":"gabriel","b":"theo","cfr":"Pattaya","cen":"Pattaya","fr":"Gabriel et Théo étaient à Pattaya.","en":"Gabriel and Théo were in Pattaya."},
    {"a":"theo","b":"ploy","cfr":"rencontre","cen":"meeting","fr":"Théo rencontre Ploy à Pattaya.","en":"Théo meets Ploy in Pattaya."},
    {"a":"julie","b":"malik","cfr":"collègues","cen":"colleagues","fr":"Malik est le collègue de Julie.","en":"Malik is Julie’s colleague."},
    {"a":"andrea","b":"malik","cfr":"découverte","cen":"discovery","fr":"Malik découvre Andréa, avec Julie.","en":"Malik discovers Andréa, along with Julie."},
    {"a":"gabriel","b":"sofiane","cfr":"mentor","cen":"mentor","fr":"Gabriel est le mentor de Sofiane.","en":"Gabriel is Sofiane’s mentor."},
    {"a":"gabriel","b":"malik","cfr":"musique","cen":"music","fr":"Gabriel et Malik : amis et projet musical.","en":"Gabriel and Malik: friends with a music project.","pli":50},
    {"a":"gabriel","b":"lucas","cfr":"musique","cen":"music","fr":"Gabriel et Lucas : amis et projet musical.","en":"Gabriel and Lucas: friends with a music project.","pli":230},
    {"a":"malik","b":"lucas","cfr":"musique","cen":"music","fr":"Malik et Lucas : amis et projet musical.","en":"Malik and Lucas: friends with a music project.","pli":-30}
  ]
};

// ----- data/09_personnages_liens.js -----
// Bruno rattaché aux fiches des personnages qui lui sont liés (bloc « Autour de … »)
[
  ["andrea",["Fondateur de l’entreprise","Company founder","Il a fondé l’entreprise où travaillent Andréa et Julie.","He founded the company where Andréa and Julie work.","Employeur d’Andréa et de Julie.","Andréa’s and Julie’s employer."]],
  ["dylan",["Fondateur de l’entreprise","Company founder","Il a fondé l’entreprise où travaille Dylan. Chloé, sa fille, y est secrétaire du patron.","He founded the company where Dylan works. His daughter Chloé is the boss’s secretary there.","Employeur de Dylan, père de Chloé.","Dylan’s employer, Chloé’s father."]],
  ["laurence",["Son mari","Her husband","Son amour de jeunesse, retrouvé en 2019.","Her youthful love, found again in 2019.","Marié à Laurence.","Married to Laurence."]],
  ["noe",["Son père","Noé’s father","Fondateur d’une entreprise à Paris, marié à Laurence.","Founder of a company in Paris, married to Laurence.","Père de Noé et de Chloé.","Father of Noé and Chloé."]],
  ["marcel",["Son arrière-petit-fils","His great-grandson","Héritier de la fortune bâtie par Marcel II, le fils de Marcel I.","Heir to the fortune built by Marcel II, Marcel I’s son.","Petit-fils de Marcel II.","Marcel II’s grandson."]]
].forEach(([id, [roleFr, roleEn, texteFr, texteEn, lienFr, lienEn]]) => {
  const p = window.SITE.personnages.find(x => x.id === id), en = window.SITE.personnagesEn[id];
  p.autres = p.autres || []; en.autres = en.autres || [];
  while (en.autres.length < p.autres.length) en.autres.push({});
  p.autres.push({ nom: "Bruno", age: "76 ans", role: roleFr, photo: "personnages/bruno.jpg", alt: "Portrait de Bruno", texte: texteFr, liens: lienFr, fiche: "bruno" });
  en.autres.push({ role: roleEn, texte: texteEn, liens: lienEn });
});

// Et Marcel sur la fiche de Bruno
(() => {
  const p = window.SITE.personnages.find(x => x.id === "bruno"), en = window.SITE.personnagesEn.bruno;
  p.autres = p.autres || []; en.autres = en.autres || [];
  p.autres.push({ nom: "Marcel Le Goff (I)", age: "39 ans en 1925", role: "Son arrière-grand-père", photo: "personnages/marcel.jpg", alt: "Portrait de Marcel", texte: "Soldat de 1914, puis artiste de cabaret à Paris sous le nom de Madeleine.", liens: "Père de Marcel II, le grand-père de Bruno.", fiche: "marcel" });
  p.autres.push({ nom: "Marcel Le Goff (II)", age: "", role: "Son grand-père", photo: "personnages/marcel-2.jpg", alt: "Portrait de Marcel II", texte: "Il a fondé la fortune familiale dans le transport à Nantes.", liens: "Fils de Marcel I, père de Marcel III.", fiche: "marcel-2" });
  p.autres.push({ nom: "Marcel Le Goff (III)", age: "", role: "Son père", photo: "personnages/marcel-3.jpg", alt: "Portrait de Marcel III", texte: "Il reprend les affaires familiales dans les années 1970.", liens: "Fils de Marcel II, père de Bruno.", fiche: "marcel-3" });
  en.autres.push({ age: "39 in 1925", role: "His great-grandfather", texte: "A soldier in 1914, then a cabaret artist in Paris under the name Madeleine.", liens: "Father of Marcel II, Bruno’s grandfather." });
  en.autres.push({ role: "His grandfather", texte: "He built the family fortune in transport in Nantes.", liens: "Son of Marcel I, father of Marcel III." });
  en.autres.push({ role: "His father", texte: "He took over the family business in the 1970s.", liens: "Son of Marcel II, father of Bruno." });
})();

// La page Personnages ne présente que les personnages travestis et transgenres.
// Les autres ont leur fiche, ouverte depuis les fiches de ceux-ci.
window.SITE.grille = ["andrea", "patrick", "dylan", "laurence", "noe", "sofiane", "gabriel", "marcel", "elias", "ploy", "nicolas"];

// Jeanne sur la fiche de Marcel ; M. Vidal et Camille sur celle de Dylan
[
  ["marcel", "jeanne", "Sa femme", "His wife", "Née Jeanne Marie Renaud, elle l’épouse à Saint-Mars-du-Désert et meurt des suites de son accouchement.", "Born Jeanne Marie Renaud, she married him in Saint-Mars-du-Désert and died after giving birth.", "Mariés en 1909.", "Married in 1909."],
  ["dylan", "vidal", "Son manager", "His manager", "Il accueille Lana simplement, par son prénom, et la présente à Camille.", "He welcomes Lana simply, by her first name, and introduces her to Camille.", "Manager de Lana au bureau.", "Lana’s manager at the office."],
  ["dylan", "camille", "Sa collègue", "His colleague", "Sourire facile, elle apporte un café à Lana puis l’invite à déjeuner.", "Quick to smile, she brings Lana a coffee and then invites her to lunch.", "Accueille Lana au bureau.", "Welcomes Lana at the office."]
].forEach(([chez, qui, roleFr, roleEn, texteFr, texteEn, lienFr, lienEn]) => {
  const p = window.SITE.personnages.find(x => x.id === chez), en = window.SITE.personnagesEn[chez], q = window.SITE.personnages.find(x => x.id === qui);
  p.autres = p.autres || []; en.autres = en.autres || [];
  while (en.autres.length < p.autres.length) en.autres.push({});
  p.autres.push({ nom: q.nom, age: q.age, role: roleFr, photo: q.vignette, alt: q.photos[0].alt, texte: texteFr, liens: lienFr });
  en.autres.push({ role: roleEn, texte: texteEn, liens: lienEn });
});

// Camille et Julie, anciennes colocataires à Portland : Camille s’intéresse d’emblée à Dylan, qui vient de la même ville
(() => {
  const fiche = id => [window.SITE.personnages.find(x => x.id === id), window.SITE.personnagesEn[id]];
  const bio = (id, titre, texte, titreEn, texteEn) => {
    const [p, en] = fiche(id);
    p.bio.push({ titre, texte }); en.bio = en.bio || []; en.bio.push({ titre: titreEn, texte: texteEn });
  };
  const autour = (id, autreId, nom, fr, anglais) => {
    const [p, en] = fiche(id), a = fiche(autreId)[0];
    p.autres = p.autres || []; en.autres = en.autres || [];
    while (en.autres.length < p.autres.length) en.autres.push({});
    p.autres.push(Object.assign({ nom, age: a.age, photo: a.vignette, alt: nom + ", portrait", fiche: autreId }, fr));
    en.autres.push(anglais);
  };
  bio("camille", "Portland.", "Elle a vécu à Portland, où Julie était sa colocataire. Quand elle apprend que Dylan vient de la même ville, elle s’intéresse tout de suite à lui.",
    "Portland.", "She lived in Portland, where Julie was her flatmate. When she learns that Dylan comes from the same city, she takes an interest in him straight away.");
  bio("julie", "Portland.", "Avant Paris, elle a vécu à Portland, en colocation avec Camille. Les deux amies travaillent aujourd’hui dans la même entreprise.",
    "Portland.", "Before Paris, she lived in Portland and shared a flat with Camille. The two friends now work at the same company.");
  autour("camille", "julie", "Julie", { role: "Son ancienne colocataire", texte: "Elles ont partagé un appartement à Portland.", liens: "Aujourd’hui collègues à Paris." },
    { role: "Her former flatmate", texte: "They shared a flat in Portland.", liens: "Now colleagues in Paris." });
  autour("julie", "camille", "Camille", { role: "Son ancienne colocataire", texte: "Elles ont partagé un appartement à Portland.", liens: "Aujourd’hui collègues à Paris." },
    { role: "Her former flatmate", texte: "They shared a flat in Portland.", liens: "Now colleagues in Paris." });
})();

// Sofiane est un ex de Julie
(() => {
  const fiche = id => [window.SITE.personnages.find(x => x.id === id), window.SITE.personnagesEn[id]];
  const autour = (id, autreId, nom, fr, anglais) => {
    const [p, en] = fiche(id), a = fiche(autreId)[0];
    p.autres = p.autres || []; en.autres = en.autres || [];
    while (en.autres.length < p.autres.length) en.autres.push({});
    p.autres.push(Object.assign({ nom, age: a.age, photo: a.vignette, alt: nom + ", portrait", fiche: autreId }, fr));
    en.autres.push(anglais);
  };
  autour("julie", "sofiane", "Sofiane", { role: "Son ex", texte: "Barbier à Marseille, ancien comédien.", liens: "Ancien compagnon de Julie." },
    { role: "Her ex", texte: "A barber in Marseille and former actor.", liens: "Julie’s former partner." });
  autour("sofiane", "julie", "Julie", { role: "Son ex", texte: "Chargée de projet marketing à Paris, aujourd’hui en couple avec Andréa.", liens: "Ancienne compagne de Sofiane." },
    { role: "His ex", texte: "A marketing project manager in Paris, now in a relationship with Andréa.", liens: "Sofiane’s former partner." });
})();

// Vacances à Pattaya : Gabriel et Camille s’y rencontrent, Théo est là aussi
(() => {
  const fiche = id => [window.SITE.personnages.find(x => x.id === id), window.SITE.personnagesEn[id]];
  const bio = (id, texte, texteEn) => {
    const [p, en] = fiche(id);
    p.bio.push({ titre: "Pattaya.", texte }); en.bio = en.bio || []; en.bio.push({ titre: "Pattaya.", texte: texteEn });
  };
  const autour = (id, autreId, nom, fr, anglais) => {
    const [p, en] = fiche(id), a = fiche(autreId)[0];
    p.autres = p.autres || []; en.autres = en.autres || [];
    while (en.autres.length < p.autres.length) en.autres.push({});
    p.autres.push(Object.assign({ nom, age: a.age, photo: a.vignette, alt: nom + ", portrait", fiche: autreId }, fr));
    en.autres.push(anglais);
  };
  bio("camille", "En vacances à Pattaya, entre bronzette et aventures, elle rencontre sur la plage un homme calme, sans perruque ni maquillage : Gabriel. C’est au cabaret qu’elle découvre la reine de scène. Quand elle comprend qu’il est les deux, elle en tombe éperdument amoureuse, pour dix jours. Ils restent ensuite en contact, musicalement et artistiquement.", "On holiday in Pattaya, between sunbathing and flings, she meets a quiet man on the beach, with no wig and no make-up: Gabriel. Only at the cabaret does she discover the stage queen. When she realises he is both, she falls head over heels in love, for ten days. Afterwards they stay in touch, musically and artistically.");
  bio("gabriel", "Engagé pour un show à Pattaya, il rencontre Camille sur la plage, hors drag. Elle tombe amoureuse de l’homme avant de découvrir l’artiste : dix jours d’amour, puis ils restent en contact, musicalement et artistiquement.", "Booked for a show in Pattaya, he met Camille on the beach, out of drag. She fell for the man before discovering the artist: ten days of love, then they stayed in touch, musically and artistically.");
  bio("theo", "Il accompagne Gabriel à Pattaya. Pendant que son ami et Camille tombent amoureux, il remarque Ploy dans les coulisses du cabaret et découvre qu’aimer est autre chose que soutenir son frère.", "He went to Pattaya with Gabriel. While his friend and Camille were falling in love, he noticed Ploy backstage at the cabaret and found that loving someone is not the same as supporting his brother.");
  const r = (role, texte, liens) => ({ role, texte, liens });
  autour("camille", "gabriel", "Gabriel", r("Dix jours d’amour", "Rencontré sur la plage à Pattaya, hors drag.", "Elle découvre ensuite la reine de scène. Ils restent en contact artistique."), r("Ten days of love", "Met on the beach in Pattaya, out of drag.", "She discovered the stage queen later. They stay in touch artistically."));
  autour("gabriel", "camille", "Camille", r("Dix jours d’amour", "Rencontrée sur la plage à Pattaya.", "Elle a aimé l’homme avant de connaître l’artiste. Ils restent en contact artistique."), r("Ten days of love", "Met on the beach in Pattaya.", "She loved the man before knowing the artist. They stay in touch artistically."));
  autour("camille", "theo", "Théo", r("À Pattaya aussi", "Il était là pendant ces vacances.", "Frère de Dylan."), r("Also in Pattaya", "He was there on that holiday.", "Dylan’s brother."));
  autour("theo", "camille", "Camille", r("Rencontrée à Pattaya", "Collègue de son frère Dylan.", "A rencontré Gabriel pendant ces vacances."), r("Met in Pattaya", "His brother Dylan’s colleague.", "Met Gabriel on that holiday."));
  autour("theo", "gabriel", "Gabriel", r("À Pattaya aussi", "Présent lors des mêmes vacances.", "A rencontré Camille là-bas."), r("Also in Pattaya", "There on the same holiday.", "Met Camille there."));
  autour("gabriel", "theo", "Théo", r("À Pattaya aussi", "Présent lors des mêmes vacances.", "Frère de Dylan."), r("Also in Pattaya", "There on the same holiday.", "Dylan’s brother."));
})();

// Ploy (Ploynaphat) Wattana, rencontrée par Théo au cabaret de Pattaya
window.SITE.personnages.push({
  id: "ploy", trans: true, nom: "Ploy Wattana", age: "27 ans", accroche: "Costumière le jour, danseuse les soirs de spectacle.", vignette: "personnages/ploy.jpg",
  photos: [{ src: "personnages/ploy.jpg", alt: "Ploy, longs cheveux noirs, chapeau de paille et robe d’été blanche", legende: "Ploy" }],
  infos: [["Âge", "27 ans"], ["Nom complet", "Ploynaphat WATTANA (Ploy)"], ["Vit à", "Pattaya, Thaïlande"], ["Métier", "Costumière et danseuse dans un cabaret"]],
  bio: [
    { titre: "Le cabaret.", texte: "Femme trans thaïlandaise (kathoey), elle coud les costumes de scène et monte sur les planches les soirs de spectacle." },
    { titre: "La rencontre.", texte: "Théo la remarque en coulisses. Entre un peu d’anglais et beaucoup de gestes, elle lui fait découvrir son Pattaya : le marché de nuit, la plage à l’aube, sa famille." },
    { titre: "Ce qu’elle veut.", texte: "Ne pas être une parenthèse de vacances." }
  ],
  histoires: [], carrousel: [], autres: []
});
window.SITE.personnagesEn.ploy = {
  photos: [{ alt: "Ploy, long black hair, straw hat and white summer dress", legende: "Ploy" }],
  accroche: "A costume maker by day, a dancer on show nights.", age: "27 years old",
  infos: [["Age", "27"], ["Full name", "Ploynaphat WATTANA (Ploy)"], ["Lives in", "Pattaya, Thailand"], ["Job", "Costume maker and dancer at a cabaret"]],
  bio: [
    { titre: "The cabaret.", texte: "A Thai trans woman (kathoey), she sews the stage costumes and performs on show nights." },
    { titre: "The meeting.", texte: "Théo notices her backstage. With a little English and a lot of gestures, she shows him her Pattaya: the night market, the beach at dawn, her family." },
    { titre: "What she wants.", texte: "Not to be a holiday interlude." }
  ]
};
(() => {
  const fiche = id => [window.SITE.personnages.find(x => x.id === id), window.SITE.personnagesEn[id]];
  const autour = (id, autreId, nom, fr, anglais) => {
    const [p, en] = fiche(id), a = fiche(autreId)[0];
    p.autres = p.autres || []; en.autres = en.autres || [];
    while (en.autres.length < p.autres.length) en.autres.push({});
    p.autres.push(Object.assign({ nom, age: a.age, photo: a.vignette, alt: a.vignette ? nom + ", portrait" : "", fiche: autreId }, fr));
    en.autres.push(anglais);
  };
  autour("theo", "ploy", "Ploy Wattana", { role: "La rencontre de Pattaya", texte: "Costumière et danseuse au cabaret où Gabriel se produit.", liens: "Il hésite entre la promesse de revenir et l’adieu." },
    { role: "The Pattaya encounter", texte: "Costume maker and dancer at the cabaret where Gabriel performs.", liens: "He wavers between promising to return and saying goodbye." });
  autour("ploy", "theo", "Théo", { role: "Le voyageur", texte: "Venu à Pattaya avec son ami Gabriel.", liens: "Frère de Dylan." },
    { role: "The traveller", texte: "Came to Pattaya with his friend Gabriel.", liens: "Dylan’s brother." });
})();

// Nicolas (Nikki), héros de la BD bordelaise de 1999
window.SITE.personnages.push({
  id: "nicolas", nom: "Nicolas Frangeul", age: "20 ans (en 1999)", accroche: "Étudiant nantais à Bordeaux, il découvre Nikki, son autre lui.", vignette: "personnages/nicolas.jpg",
  photos: [
    { src: "personnages/nicolas.jpg", alt: "Nicolas, cheveux longs ondulés, veste kaki, pull marine, sac à dos et jean", legende: "Nicolas, automne 1999" },
    { src: "personnages/nikki.jpg", alt: "Nikki, cheveux roux bouclés, top gris, mini-jupe et bottes noires", legende: "Nikki" }
  ],
  infos: [["Âge", "20 ans en 1999"], ["Alias", "Nikki"], ["Origine", "Nantes"], ["Vit à", "Bordeaux, dans son premier appartement"], ["Études", "IUT de Bordeaux (marketing), promotion 1999"], ["Véhicule", "Une Saab 9000 blanche (immatriculée en Loire-Atlantique), offerte pour le permis"]],
  bio: [
    { titre: "Arrivée à Bordeaux.", texte: "Automne 1999 : Nicolas quitte Nantes pour l’IUT de Bordeaux. Pour la première fois il vit seul, dans un immeuble des années 80 au-dessus d’une crêperie, pendant que le tramway est en chantier sous ses fenêtres." },
    { titre: "Nikki.", texte: "Il s’est déjà travesti en cachette : une garde-robe rangée dans un sac de randonnée, une perruque de magasin de farces. Nikki est le prénom qu’il se donne. Il ne cherche aucune transition médicale : il veut seulement savoir qui il est quand personne ne regarde." },
    { titre: "Étudiant le jour.", texte: "À l’IUT, Nicolas est juste Nicolas. Son chargé de TP de marketing, Patrick, est nantais comme lui ; son camarade Sofiane, du même âge, est dans la même promotion. Personne ne se doute de rien." },
    { titre: "Bordeaux-Lac.", texte: "La nuit, Nikki s’aventure jusqu’au grand parking du parc des expositions de Bordeaux-Lac, où les phares tournent autour de sa Saab. Regardée, désirée peut-être, elle se sent parfois réduite à une silhouette." },
    { titre: "Les trois temps.", texte: "L’expérimentation solitaire dans l’appartement, les premières sorties de nuit, puis une féminité plus naturelle et une vraie vie sociale." },
    { titre: "Emma.", texte: "Une étudiante britannique en Erasmus entre dans sa vie. Elle est la première à voir Nikki, et peut-être la première à voir Nicolas." }
  ],
  histoires: [], carrousel: [],
  autres: [
    { nom: "Patrick", role: "Chargé de TP de marketing", texte: "27 ans en 1999, nantais comme Nicolas. Une parenthèse avant son retour à la maintenance industrielle.", liens: "Enseigne à Nicolas à l’IUT." },
    { nom: "Sofiane", role: "Camarade de promotion", texte: "Du même âge que Nicolas, étudiant à l’IUT de Bordeaux.", liens: "Ami de Nicolas, sans rien savoir de Nikki." },
    { nom: "Emma", role: "Étudiante Erasmus", texte: "Jeune Britannique, ancienne lauréate d’un concours de transformistes.", liens: "Attirée par Nicolas." },
    { nom: "Petra", role: "L’amie d’Emma", photo: "personnages/petra.jpg", alt: "Portrait de Petra, tresses fines relevées, grandes créoles dorées, grand sourire", texte: "Britannique d’origine caribéenne, trans, très grande et très mince, amie proche d’Emma.", liens: "Guide Nikki dans ses premières sorties." },
    { nom: "Jenny Gawne", role: "La sœur d’Emma", photo: "personnages/jenny.jpg", alt: "Portrait de Jenny, cheveux bruns bouclés, grand sourire", texte: "Sœur cisgenre d’Emma, petite et malicieuse, brune aux boucles serrées.", liens: "" }
  ]
});
window.SITE.personnagesEn.nicolas = {
  photos: [{ alt: "Nicolas, long wavy hair, khaki jacket, navy sweater, backpack and jeans", legende: "Nicolas, autumn 1999" }, { alt: "Nikki, curly red hair, grey top, mini skirt and black boots", legende: "Nikki" }],
  accroche: "A student from Nantes in Bordeaux, discovering Nikki, his other self.", age: "20 years old (in 1999)",
  infos: [["Age", "20 in 1999"], ["Alias", "Nikki"], ["Origin", "Nantes"], ["Lives in", "Bordeaux, in his first flat"], ["Studies", "IUT de Bordeaux (marketing), class of 1999"], ["Vehicle", "A white Saab 9000 (registered in Loire-Atlantique), a gift for passing his driving test"]],
  bio: [
    { titre: "Arriving in Bordeaux.", texte: "Autumn 1999: Nicolas leaves Nantes for the IUT in Bordeaux. For the first time he lives alone, in an 80s building above a crêperie, with the tramway under construction below his windows." },
    { titre: "Nikki.", texte: "He has already crossdressed in secret: a wardrobe kept in a hiking bag, a wig from a joke shop. Nikki is the name he gives himself. He seeks no medical transition: he only wants to know who he is when nobody is looking." },
    { titre: "Student by day.", texte: "At the IUT, Nicolas is just Nicolas. His marketing lab instructor, Patrick, is from Nantes like him; his classmate Sofiane, the same age, is in the same year. Nobody suspects a thing." },
    { titre: "Bordeaux-Lac.", texte: "At night, Nikki ventures to the big car park of the Bordeaux-Lac exhibition centre, where headlights circle her Saab. Looked at, perhaps desired, she sometimes feels reduced to a silhouette." },
    { titre: "Three stages.", texte: "Solitary experimentation at home, the first nights out, then a more natural femininity and a real social life." },
    { titre: "Emma.", texte: "A British Erasmus student enters his life. She is the first to see Nikki, and perhaps the first to see Nicolas." }
  ],
  autres: [
    { role: "Marketing lab instructor", texte: "27 in 1999, from Nantes like Nicolas. A parenthesis before going back to industrial maintenance.", liens: "Teaches Nicolas at the IUT." },
    { role: "Classmate", texte: "The same age as Nicolas, a student at the IUT de Bordeaux.", liens: "Nicolas’s friend, unaware of Nikki." },
    { role: "Erasmus student", texte: "Young Briton, former winner of a transformist beauty contest.", liens: "Attracted to Nicolas." },
    { role: "Emma’s friend", texte: "British of Caribbean descent, trans, very tall and very slim, a close friend of Emma.", liens: "Guides Nikki on her first nights out." },
    { role: "Emma’s sister", texte: "Emma’s cisgender sister, petite and mischievous, a brunette with tight curls.", liens: "" }
  ]
};

// Emma, l'étudiante britannique de la BD de Nicolas (référence : casting général/Emma, version « rétro pop britannique »)
window.SITE.personnages.push({
  id: "emma", trans: true, nom: "Emma Gawne", age: "Étudiante Erasmus (1999)", accroche: "L’étudiante britannique en Erasmus qui rencontre Nicolas, puis Nikki.", vignette: "personnages/emma-visage.jpg",
  photos: [
    { src: "personnages/emma-en-pied.jpg", alt: "Emma en pied sur fond gris : cheveux blonds en chignon, lunettes de soleil sur la tête, haut Union Jack, mini-jupe en jean, ceinture cloutée et bottes noires à plateforme", legende: "Emma, en pied" },
    { src: "personnages/emma-visage.jpg", alt: "Portrait d’Emma, blonde aux yeux verts, lunettes de soleil sur la tête, grandes créoles, la main sous le menton, pendentif Union Jack", legende: "Emma" }
  ],
  infos: [["Origine", "Royaume-Uni"], ["Situation (1999)", "Étudiante Erasmus à Bordeaux, aux moyens modestes"], ["Parcours", "Femme trans, post-op (transition médicale achevée)"], ["Passé", "Ancienne lauréate d’un concours de beauté transformiste dans son pays"], ["Caractère", "Séduisante, extravertie, expérimentée"], ["Style", "Pop britannique : haut Union Jack, grandes créoles, lunettes de soleil dans les cheveux"], ["Entourage", "Petra, son amie ; Jenny, sa sœur"]],
  bio: [
    { titre: "Une Britannique à Bordeaux.", texte: "Étudiante Erasmus, Emma est une femme trans post-op : elle vit en femme depuis longtemps. Dans son pays, elle a remporté un concours de beauté transformiste. Loin de chez elle et avec peu de moyens, elle profite de son séjour pour se retrouver." },
    { titre: "Nikki.", texte: "Elle tombe sur les photos de Nikki sur Internet et engage la conversation. Elle croit d’abord parler à une autre femme trans." },
    { titre: "Nicolas.", texte: "Quand elle rencontre Nicolas, venu en garçon, elle est surprise, puis sous le charme. Elle devient le guide de Nikki : coiffure, maquillage, sorties à Bordeaux avec ses amies Petra et Jenny." }
  ],
  histoires: [], carrousel: [],
  autres: [
    { nom: "Nicolas", age: "20 ans (en 1999)", role: "Nicolas, alias Nikki", photo: "personnages/nicolas.jpg", alt: "Nicolas, cheveux longs ondulés, veste kaki, pull marine, sac à dos et jean", texte: "Étudiant nantais à l’IUT de Bordeaux. Elle l’aide à trouver sa féminité.", liens: "Elle est attirée par lui.", fiche: "nicolas" },
    { nom: "Petra", role: "Son amie", photo: "personnages/petra.jpg", alt: "Portrait de Petra, tresses fines relevées, grandes créoles dorées, grand sourire", texte: "Britannique d’origine caribéenne, trans, très grande et très mince, amie proche d’Emma.", liens: "Guide Nikki dans ses premières sorties." },
    { nom: "Jenny Gawne", role: "Sa sœur", photo: "personnages/jenny.jpg", alt: "Portrait de Jenny, cheveux bruns bouclés, grand sourire", texte: "Sœur cisgenre d’Emma, petite et malicieuse, brune aux boucles serrées, venue lui rendre visite à Bordeaux.", liens: "" }
  ]
});
window.SITE.personnagesEn.emma = {
  accroche: "The British Erasmus student who meets Nicolas, then Nikki.", age: "Erasmus student (1999)",
  photos: [{ alt: "Emma full length against a grey background: blonde hair in an updo, sunglasses on her head, Union Jack top, denim mini skirt, studded belt and black platform boots", legende: "Emma, full length" }, { alt: "Portrait of Emma, blonde with green eyes, sunglasses on her head, big hoop earrings, hand under her chin, Union Jack pendant", legende: "Emma" }],
  infos: [["Origin", "United Kingdom"], ["Situation (1999)", "Erasmus student in Bordeaux, on a modest budget"], ["Journey", "Trans woman, post-op (medical transition completed)"], ["Past", "Former winner of a transformist beauty contest in her home country"], ["Personality", "Seductive, outgoing, experienced"], ["Style", "British pop: Union Jack top, big hoops, sunglasses in her hair"], ["Circle", "Petra, her friend; Jenny, her sister"]],
  bio: [
    { titre: "A Briton in Bordeaux.", texte: "An Erasmus student, Emma is a post-op trans woman: she has lived as a woman for a long time. Back home, she won a transformist beauty contest. Far from home and on little money, she uses her stay to find herself." },
    { titre: "Nikki.", texte: "She comes across Nikki’s photos online and starts a conversation. At first she thinks she is talking to another trans woman." },
    { titre: "Nicolas.", texte: "When she meets Nicolas, who turns up as a boy, she is surprised, then charmed. She becomes Nikki’s guide: hair, makeup, nights out in Bordeaux with her friends Petra and Jenny." }
  ],
  autres: [
    { role: "Nicolas, a.k.a. Nikki", texte: "A student from Nantes at the IUT in Bordeaux. She helps him find his femininity.", liens: "She is drawn to him." },
    { role: "Her friend", texte: "British of Caribbean descent, trans, very tall and very slim, a close friend of Emma.", liens: "Guides Nikki on her first nights out." },
    { role: "Her sister", texte: "Emma’s cisgender sister, petite and mischievous, a brunette with tight curls, visiting her in Bordeaux.", liens: "" }
  ]
};
window.SITE.grille.push("emma");

// Dans les blocs « Autour de … », chaque nom qui a une fiche devient un lien
window.SITE.personnages.forEach(p => (p.autres || []).forEach(a => { const f = window.SITE.personnages.find(x => x.nom === a.nom || x.nom === a.nom + " Le Goff"); if (f) a.fiche = f.id; }));

// ===== Roman-photo « J'ai une proposition (2018) » : Clément (Océane), Sophie Mitchell ; Théo vieilli ; Adrien/Andréa en 2018 =====
(() => {
  const S = window.SITE, ID = "clement-j-ai-une-proposition";
  // Théo : 34 ans en 2026, photographe américain à Paris en 2018, puis restaurateur
  const th = S.personnages.find(x => x.id === "theo"), thEn = S.personnagesEn.theo;
  th.age = "34 ans";
  th.infos = [["Âge", "34 ans"], ["Prénom officiel", "Théodore ; « Teddy » pour les anglophones"], ["Origine", "Portland, Oregon"], ["Vit à", "Paris, depuis 2018"], ["Métier", "Responsable de salle dans un restaurant du 11e ; photographe à son arrivée à Paris"], ["Compagne (2018)", "Sophie Mitchell, maquilleuse"]];
  th.bio.push({ titre: "Photographe, 2018.", texte: "Il arrive à Paris en 2018 comme photographe, avec sa compagne Sophie Mitchell. Il ne parle pas un mot de français : Océane, la cousine d’Adrien, lui sert d’interprète pendant le shooting qu’il dirige aux studios MEGArama. Il s’installe ensuite à Paris et change de métier." });
  th.histoires = (th.histoires || []).concat(ID);
  thEn.age = "34 years old";
  thEn.infos = [["Age", "34"], ["Full name", "Theodore; “Teddy” to English speakers"], ["Origin", "Portland, Oregon"], ["Lives in", "Paris, since 2018"], ["Job", "Floor manager at a restaurant in the 11th arrondissement; a photographer when he first came to Paris"], ["Partner (2018)", "Sophie Mitchell, makeup artist"]];
  thEn.bio = (thEn.bio || []).concat({ titre: "Photographer, 2018.", texte: "He arrives in Paris in 2018 as a photographer, with his partner Sophie Mitchell. He doesn’t speak a word of French: Océane, Adrien’s cousin, interprets for him during the photo shoot he directs at the MEGArama studios. He then settles in Paris and changes careers." });
  const dy = S.personnages.find(x => x.id === "dylan"), dyAutre = (dy.autres || []).find(a => a.nom === "Théo");
  if (dyAutre) { dyAutre.age = "34 ans"; dyAutre.texte = dyAutre.texte.replace("installé à Paris depuis trois ans", "installé à Paris depuis 2018, d’abord comme photographe"); }

  // Adrien / Andréa : le shooting de 2018
  const an = S.personnages.find(x => x.id === "andrea"), anEn = S.personnagesEn.andrea;
  an.histoires.push(ID); an.bio.push({ titre: "2018 : le shooting.", texte: "Au mariage de sa sœur Manon, son cousin Clément lui glisse : « J’ai une proposition. » Une maquilleuse anglaise, un photographe américain, un studio de télé : Adrien dit oui, et découvre Andréa, en longs cheveux châtain ondulés et smoky eye, huit ans avant de s’y reconnaître seul chez lui." });
  anEn.bio = (anEn.bio || []).concat({ titre: "2018: the photo shoot.", texte: "At his sister Manon’s wedding, his cousin Clément whispers: “I have a proposal.” A British makeup artist, an American photographer, a TV studio: Adrien says yes, and meets Andréa, with long wavy chestnut hair and a smoky eye, eight years before recognising her alone at home." });

  // Nouvelles fiches
  const luciani = "Luciani";
  S.personnages.push({
    id: "clement", nom: "Clément", alias: "Océane", age: "27 ans",
    accroche: "Le cousin bilingue d’Adrien, et son alter ego Océane.",
    vignette: "personnages/clement.jpg",
    photos: [
      { src: "personnages/clement.jpg", alt: "Portrait de Clément, cheveux noirs bouclés, costume sombre et nœud papillon", legende: "Clément" },
      { src: "personnages/oceane.jpg", alt: "Portrait d’Océane, carré blond miel, smoky eye, boucles d’oreilles dorées, haut noir", legende: "Océane" }
    ],
    infos: [["Âge", "27 ans (19 ans en 2018)"], ["Nom", luciani], ["Prénom d’usage", "Océane"], ["Origine", "Famille de Lyon, mère anglaise"], ["Langues", "Français et anglais"], ["Métier (2018)", "Stagiaire dans un club transformiste de Paris, guide et interprète de Sophie et Théo"], ["Cheveux", "Noirs, bouclés (carré blond miel pour Océane)"], ["Silhouette", "Jeune homme mince"]],
    bio: [
      { titre: "Le cousin.", texte: "Cousin d’Adrien, né en 1999, avec une mère anglaise qui l’a fait grandir entre deux langues. Il adore la fête et ne laisse jamais son cousin s’ennuyer." },
      { titre: "Paris, 2018.", texte: "À 19 ans, il fait un stage dans un club transformiste parisien et sert de guide et d’interprète à la maquilleuse britannique Sophie Mitchell et à son compagnon, le photographe américain Théo." },
      { titre: "La proposition.", texte: "Sophie lui offre un makeover et un shooting. Il accepte, à une condition : qu’Adrien l’accompagne. Il devient Océane, carré blond miel, et traduit tout, même quand il pose." }
    ],
    histoires: [ID],
    carrousel: [], autres: []
  });
  S.personnages.push({
    id: "sophie-mitchell", nom: "Sophie Mitchell", age: "46 ans",
    accroche: "La maquilleuse britannique qui transforme les cousins.",
    vignette: "personnages/sophie-visage.jpg",
    photos: [
      { src: "personnages/sophie-debout.jpg", alt: "Sophie Mitchell debout sur fond gris, cheveux roux relevés, haut léopard, minijupe en cuir, résille et bottes à plateforme", legende: "Sophie Mitchell, en pied" },
      { src: "personnages/sophie-visage.jpg", alt: "Portrait de face de Sophie Mitchell, cheveux roux relevés, grand sourire, ras-de-cou noir", legende: "Sophie Mitchell" }
    ],
    infos: [["Âge", "46 ans (38 ans en 2018)"], ["Origine", "Royaume-Uni"], ["Métier", "Maquilleuse"], ["Cheveux", "Roux, relevés en chignon désordonné"], ["Signe distinctif", "Sa ceinture de maquilleuse, pinceaux et rouges à lèvres"], ["Compagnon (2018)", "Théo, photographe"]],
    bio: [
      { titre: "Un métier, une passion.", texte: "Maquilleuse britannique, à l’aise parmi les drag queens et les travestis, elle accueille chaque transformation avec le même enthousiasme." },
      { titre: "Paris, 2018.", texte: "Elle arrive à Paris avec son compagnon Théo, de douze ans son cadet. Clément, stagiaire dans un club, lui sert de guide et d’interprète ; elle lui propose un makeover et un shooting, et fait d’Adrien et de Clément Andréa et Océane." }
    ],
    histoires: [ID],
    carrousel: [], autres: []
  });
  S.personnagesEn.clement = {
    accroche: "Adrien’s bilingual cousin, and his alter ego Océane.", age: "27 years old",
    photos: [{ alt: "Portrait of Clément, curly black hair, dark suit and bow tie", legende: "Clément" }, { alt: "Portrait of Océane, honey-blond bob, smoky eye, gold earrings, black top", legende: "Océane" }],
    infos: [["Age", "27 (19 in 2018)"], ["Surname", luciani], ["Name used", "Océane"], ["Origin", "Family from Lyon, English mother"], ["Languages", "French and English"], ["Job (2018)", "Intern at a drag club in Paris, guide and interpreter for Sophie and Théo"], ["Hair", "Black, curly (honey-blond bob for Océane)"], ["Build", "Slim young man"]],
    bio: [
      { titre: "The cousin.", texte: "Adrien’s cousin, born in 1999, raised between two languages by an English mother. He loves a party and never lets his cousin get bored." },
      { titre: "Paris, 2018.", texte: "At 19, he interns at a drag club in Paris and acts as guide and interpreter for British makeup artist Sophie Mitchell and her partner, American photographer Théo." },
      { titre: "The proposal.", texte: "Sophie offers him a makeover and a photo shoot. He accepts on one condition: that Adrien comes along. He becomes Océane, with a honey-blond bob, and translates everything, even while posing." }
    ],
    autres: []
  };
  S.personnagesEn["sophie-mitchell"] = {
    accroche: "The British makeup artist who transforms the cousins.", age: "46 years old",
    photos: [
      { alt: "Sophie Mitchell standing against a grey background, red hair pinned up, leopard-print top, leather miniskirt, fishnets and platform boots", legende: "Sophie Mitchell, full length" },
      { alt: "Front-facing portrait of Sophie Mitchell, red hair pinned up, big smile, black choker", legende: "Sophie Mitchell" }
    ],
    infos: [["Age", "46 (38 in 2018)"], ["Origin", "United Kingdom"], ["Job", "Makeup artist"], ["Hair", "Red, in a messy updo"], ["Trademark", "Her makeup belt, with brushes and lipsticks"], ["Partner (2018)", "Théo, photographer"]],
    bio: [
      { titre: "A trade, a passion.", texte: "A British makeup artist, at ease among drag queens and cross-dressers, she welcomes every transformation with the same enthusiasm." },
      { titre: "Paris, 2018.", texte: "She comes to Paris with her partner Théo, twelve years her junior. Clément, an intern at a club, acts as her guide and interpreter; she offers him a makeover and a photo shoot, and turns Adrien and Clément into Andréa and Océane." }
    ],
    autres: []
  };
  // ----- Mise à jour du 2026-12-25 : fin de journée, amorce du « Retour à Lyon », nouvelles photos -----
  const ajoutPhoto = (id, src, alt, altEn, leg, legEn) => { const p = S.personnages.find(x => x.id === id), e = S.personnagesEn[id]; p.photos.push({ src, alt, legende: leg }); e.photos = e.photos || []; while (e.photos.length < p.photos.length - 1) e.photos.push({}); e.photos.push({ alt: altEn, legende: legEn }); };
  ajoutPhoto("andrea", "personnages/andrea-sans-perruque.jpg", "Andréa sans perruque, cheveux courts bruns ondulés, smoky eye, combinaison bordeaux, stupéfaite", "Andréa without her wig, short wavy brown hair, smoky eye, burgundy jumpsuit, stunned", "Andréa, sans perruque (2018)", "Andréa, wigless (2018)");
  ajoutPhoto("clement", "personnages/oceane-studio.jpg", "Océane, carré blond miel, smoky eye, T-shirt noir, en train de parler avec enthousiasme", "Océane, honey-blond bob, smoky eye, black T-shirt, talking enthusiastically", "Océane, dans la loge", "Océane, in the dressing room");
  ajoutPhoto("sophie-mitchell", "personnages/sophie-selfie.jpg", "Sophie Mitchell en plein selfie de groupe, cheveux roux en chignon, grand sourire", "Sophie Mitchell in a group selfie, red hair in an updo, big smile", "Sophie, au selfie de fin de journée", "Sophie, in the end-of-day selfie");
  ajoutPhoto("theo", "personnages/theo-selfie.jpg", "Théo en casquette marine, barbe de trois jours, éclatant de rire, au selfie de groupe", "Théo in a navy cap, stubble, laughing in the group selfie", "Théo, au selfie de fin de journée", "Théo, in the end-of-day selfie");
  const an2 = S.personnages.find(x => x.id === "andrea"), an2En = S.personnagesEn.andrea;
  an2.bio.push({ titre: "La suite : Le retour à Lyon.", texte: "La journée se termine en selfies de groupe. Mais Andréa n’est pas prête pour la suite : Océane s’est trouvée si bien qu’elle veut rentrer à Lyon comme ça, en train. À suivre sur nyxswap.fr." });
  an2En.bio = (an2En.bio || []).concat({ titre: "Next: The Return to Lyon.", texte: "The day ends with group selfies. But Andréa isn’t ready for what comes next: Océane looks so good that she wants to travel back to Lyon like this, by train. Coming up on nyxswap.fr." });
  const cl = S.personnages.find(x => x.id === "clement"), clEn = S.personnagesEn.clement;
  cl.infos.push(["Tenue d’Océane (2018)", "T-shirt noir, corset et jupe en cuir"]); clEn.infos.push(["Océane’s outfit (2018)", "Black T-shirt, corset and leather skirt"]);
  cl.bio.push({ titre: "Océane ne veut plus se démaquiller.", texte: "À la fin du shooting, Océane se trouve si bien qu’elle veut rentrer à Lyon comme ça, en train, avec Andréa. À suivre : Le retour à Lyon, sur nyxswap.fr." });
  clEn.bio.push({ titre: "Océane doesn’t want to take it off.", texte: "At the end of the shoot, Océane looks so good that she wants to travel back to Lyon like this, by train, with Andréa. Coming up: The Return to Lyon, on nyxswap.fr." });
  const so = S.personnages.find(x => x.id === "sophie-mitchell"), soEn = S.personnagesEn["sophie-mitchell"];
  so.infos.push(["Lieu du shooting (2018)", "Studios MEGArama Productions, Paris"]); soEn.infos.push(["Shoot location (2018)", "MEGArama Productions studios, Paris"]);
  so.bio[1].texte += " Le shooting a lieu aux studios MEGArama Productions, dans l’immeuble parisien de Laurence."; soEn.bio[1].texte += " The shoot takes place at the MEGArama Productions studios, in Laurence’s Paris building.";
  // Liens entre les fiches (bloc « Autour de … »)
  const autour = (chez, qui, role, roleEn, texte, texteEn, lien, lienEn) => {
    const p = S.personnages.find(x => x.id === chez), en = S.personnagesEn[chez], q = S.personnages.find(x => x.id === qui);
    p.autres = p.autres || []; en.autres = en.autres || [];
    while (en.autres.length < p.autres.length) en.autres.push({});
    p.autres.push({ nom: q.nom, age: q.age, role, photo: q.vignette, alt: q.photos[0].alt, texte, liens: lien, fiche: qui });
    en.autres.push({ role: roleEn, texte: texteEn, liens: lienEn });
  };
  autour("andrea", "clement", "Son cousin", "His cousin", "Bilingue, fêtard, c’est lui qui lance le « J’ai une proposition » du mariage de 2018.", "Bilingual and fond of a party, he is the one who says “I have a proposal” at the 2018 wedding.", "Cousin d’Adrien. Devient Océane.", "Adrien’s cousin. Becomes Océane.");
  autour("andrea", "sophie-mitchell", "La maquilleuse de 2018", "The 2018 makeup artist", "Elle maquille Adrien pour la première fois et fait naître Andréa.", "She makes Adrien up for the first time and brings Andréa to life.", "Compagne de Théo.", "Théo’s partner.");
  autour("clement", "andrea", "Son cousin", "His cousin", "Adrien accepte de l’accompagner au shooting. Il devient Andréa.", "Adrien agrees to go with him to the shoot. He becomes Andréa.", "Cousin de Clément.", "Clément’s cousin.");
  autour("clement", "sophie-mitchell", "La maquilleuse", "The makeup artist", "Elle lui propose un makeover et un shooting.", "She offers him a makeover and a photo shoot.", "Compagne de Théo.", "Théo’s partner.");
  autour("clement", "theo", "Le photographe", "The photographer", "Américain, il ne parle pas français : Clément lui sert d’interprète.", "American, he doesn’t speak French: Clément interprets for him.", "Compagnon de Sophie, frère de Dylan.", "Sophie’s partner, Dylan’s brother.");
  autour("sophie-mitchell", "clement", "Son guide et interprète", "Her guide and interpreter", "Stagiaire dans un club transformiste, il traduit tout et devient Océane.", "An intern at a drag club, he translates everything and becomes Océane.", "Cousin d’Adrien.", "Adrien’s cousin.");
  autour("sophie-mitchell", "andrea", "Son modèle", "Her model", "Elle fait d’Adrien Andréa, aux cheveux châtain ondulés.", "She turns Adrien into Andréa, with wavy chestnut hair.", "Cousin de Clément.", "Clément’s cousin.");
  autour("sophie-mitchell", "theo", "Son compagnon", "Her partner", "Photographe américain, il dirige le shooting.", "An American photographer, he directs the shoot.", "Douze ans de moins qu’elle.", "Twelve years younger than her.");
  autour("theo", "sophie-mitchell", "Sa compagne (2018)", "His partner (2018)", "Maquilleuse britannique, elle l’accompagne à Paris en 2018.", "A British makeup artist, she comes with him to Paris in 2018.", "Douze ans de plus que Théo.", "Twelve years older than Théo.");
  autour("theo", "clement", "Son interprète (2018)", "His interpreter (2018)", "Il traduit pour Théo pendant le shooting, sous les traits d’Océane.", "He interprets for Théo during the shoot, as Océane.", "Cousin d’Adrien.", "Adrien’s cousin.");
  S.grille.push("clement");
})();

// ===== Roman-photo « Sous les plumes (1974) » : Laurence (Laurent, Lady Extravaganza) et Bruno =====
(() => {
  const S = window.SITE, ID = "laurence-sous-les-plumes";
  const la = S.personnages.find(x => x.id === "laurence"), laEn = S.personnagesEn.laurence;
  const br = S.personnages.find(x => x.id === "bruno"), brEn = S.personnagesEn.bruno;
  la.histoires = (la.histoires || []).concat(ID); br.histoires = (br.histoires || []).concat(ID);
  la.bio.push({ titre: "Nantes, 1974.", texte: "Étudiant le jour, Laurent Planchais subit la fac et la ferme familiale. Plusieurs soirs par semaine, il devient Lady Extravaganza, la star du Perroquet Rose, un cabaret de transformistes. Bruno, le garçon du village qui le harcèle depuis toujours, finira par le découvrir." });
  laEn.bio = (laEn.bio || []).concat({ titre: "Nantes, 1974.", texte: "A student by day, Laurent Planchais endures university and the family farm. Several nights a week he becomes Lady Extravaganza, the star of the Perroquet Rose, a drag cabaret. Bruno, the boy from the village who has bullied him all his life, will end up finding out." });
  br.bio.push({ titre: "Nantes, 1974.", texte: "Originaire du même village que Laurent, il le harcèle depuis le jour de sa naissance, à la fac comme à la supérette. Un soir, devant le Perroquet Rose, il découvre ce que Laurent fait la nuit." });
  brEn.bio = (brEn.bio || []).concat({ titre: "Nantes, 1974.", texte: "From the same village as Laurent, he has bullied him since the day Laurent was born, at university and in the corner shop. One night, outside the Perroquet Rose, he finds out what Laurent does after dark." });
})();

// Laurence dans « J'ai une proposition (2018) » : propriétaire du studio de télé
(() => {
  const ID = "clement-j-ai-une-proposition";
  const la = window.SITE.personnages.find(x => x.id === "laurence"), laEn = window.SITE.personnagesEn.laurence;
  la.histoires = (la.histoires || []).concat(ID);
  la.bio.push({ titre: "2018 : le studio.", texte: "Propriétaire de l’immeuble des studios MEGArama et de plusieurs cabarets, elle vient exprès rencontrer Clément et Adrien, le jour de leur shooting. Elle vendra l’immeuble à Bruno en 2019." });
  laEn.bio = (laEn.bio || []).concat({ titre: "2018: the studio.", texte: "Owner of the building housing the MEGArama studios and of several cabarets, she comes specially to meet Clément and Adrien on the day of their photo shoot. She will sell the building to Bruno in 2019." });
})();

// ===== Camille et Lana : double vie de DJ, couple et drag DJ =====
(() => {
  const S = window.SITE;
  const ca = S.personnages.find(x => x.id === "camille"), caEn = S.personnagesEn.camille;
  const dy = S.personnages.find(x => x.id === "dylan"), dyEn = S.personnagesEn.dylan;
  ca.infos.push(["Orientation", "Bisexuelle"], ["La nuit", "DJ"]);
  caEn.infos = (caEn.infos || []).concat([["Orientation", "Bisexual"], ["At night", "DJ"]]);
  ca.bio.push({ titre: "Sage le jour, DJ la nuit.", texte: "Au bureau, Camille est la chargée de recrutement discrète : jean, baskets, sourire facile. La nuit, elle est DJ et fait danser des salles entières, maquillage extravagant, paillettes et plateformes vertigineuses. Personne au travail ne s’en doute." });
  ca.bio.push({ titre: "Lana.", texte: "Bisexuelle, elle tombe sous le charme de Lana. Ils sortent ensemble, et c’est elle qui fait de Lana une drag DJ, assortie à sa propre tenue de scène." });
  caEn.bio = (caEn.bio || []).concat(
    { titre: "Mild by day, DJ by night.", texte: "At the office Camille is the quiet recruitment officer: jeans, trainers, an easy smile. At night she is a DJ who gets whole rooms dancing, in extravagant makeup, glitter and dizzying platforms. Nobody at work suspects a thing." },
    { titre: "Lana.", texte: "Bisexual, she falls for Lana. They start dating, and she turns Lana into a drag DJ, dressed to match her own stage outfit." });
  dy.bio.push({ titre: "Camille.", texte: "Sa collègue Camille, chargée de recrutement, l’accueille le premier jour. Derrière le jean et les baskets, elle est DJ la nuit. Elle et Lana sortent ensemble, et Camille fait de Lana une drag DJ." });
  dyEn.bio = (dyEn.bio || []).concat({ titre: "Camille.", texte: "Her colleague Camille, a recruitment officer, welcomes her on the first day. Behind the jeans and trainers, she is a DJ at night. She and Lana start dating, and Camille turns Lana into a drag DJ." });
})();

// Camille en DJ : photos ajoutées à sa fiche
(() => {
  const S = window.SITE, ca = S.personnages.find(x => x.id === "camille"), caEn = S.personnagesEn.camille;
  ca.photos.push(
    { src: "personnages/camille-dj.jpg", alt: "Portrait de Camille en DJ, cheveux bouclés pailletés, maquillage extravagant, casque doré autour du cou, grandes créoles", legende: "Camille, DJ la nuit" },
    { src: "personnages/camille-dj-pied.jpg", alt: "Camille en pied en DJ, mini-robe à sequins argentés, résille et cuissardes à plateformes vertigineuses", legende: "Camille, DJ, en pied" });
  caEn.photos = (caEn.photos || []).concat(
    { alt: "Portrait of Camille as a DJ, curly glittery hair, extravagant makeup, gold headphones around her neck, big hoop earrings", legende: "Camille, DJ by night" },
    { alt: "Camille full length as a DJ, silver sequin mini-dress, fishnets and dizzying platform boots", legende: "Camille, DJ, full length" });
})();

// Lana en drag DJ : photos ajoutées à la fiche de Dylan
(() => {
  const S = window.SITE, dy = S.personnages.find(x => x.id === "dylan"), dyEn = S.personnagesEn.dylan;
  dy.photos.push(
    { src: "personnages/lana-dj.jpg", alt: "Portrait de Lana en drag DJ, longue perruque ondulée brune à reflets blonds, maquillage extravagant, casque doré autour du cou, créoles", legende: "Lana, drag DJ" },
    { src: "personnages/lana-dj-pied.jpg", alt: "Lana en pied en drag DJ, mini-robe à sequins noirs et dorés, corset, résille et cuissardes vernies", legende: "Lana, drag DJ, en pied" });
  dyEn.photos = (dyEn.photos || []).concat(
    { alt: "Portrait of Lana as a drag DJ, long wavy brown wig with blond highlights, extravagant makeup, gold headphones around her neck, hoop earrings", legende: "Lana, drag DJ" },
    { alt: "Lana full length as a drag DJ, black and gold sequin mini-dress, corset, fishnets and patent thigh-high boots", legende: "Lana, drag DJ, full length" });
})();

// Julie : pole dance et année de cheerleading aux États-Unis
(() => {
  const S = window.SITE, ju = S.personnages.find(x => x.id === "julie"), en = S.personnagesEn.julie;
  ju.bio.push({ titre: "Sportive.", texte: "Julie fait du pole dance, et elle a été cheerleader pendant un an aux États-Unis. Cela se voit à sa façon de se tenir : force, souplesse et aucune peur de la scène." });
  en.bio = (en.bio || []).concat({ titre: "Athletic.", texte: "Julie does pole dancing, and she was a cheerleader for a year in the United States. It shows in the way she carries herself: strength, flexibility and no fear of the stage." });
})();

// Le trio Camille, Julie et Chloé : sorties et festivals
(() => {
  const S = window.SITE;
  const fiche = id => [S.personnages.find(x => x.id === id), S.personnagesEn[id]];
  const ajout = (id, texte, texteEn) => { const [p, en] = fiche(id); p.bio.push({ titre: "Le trio.", texte }); en.bio = (en.bio || []).concat({ titre: "The trio.", texte: texteEn }); };
  ajout("camille", "Julie et Chloé viennent à ses sets en région parisienne : les trois sortent ensemble. Elles partent aussi souvent à Ibiza et en Serbie pour des festivals.", "Julie and Chloé come to her sets around Paris: the three of them go out together. They also often head off to Ibiza and Serbia for festivals.");
  ajout("julie", "Avec Camille et Chloé, elle sort quand Camille mixe en région parisienne, et elles partent souvent ensemble à Ibiza et en Serbie pour des festivals.", "With Camille and Chloé, she goes out whenever Camille is playing a set around Paris, and the three often travel together to Ibiza and Serbia for festivals.");
  ajout("chloe", "Elle sort avec Camille et Julie quand Camille mixe en région parisienne. Les trois amies partent souvent à Ibiza et en Serbie pour des festivals.", "She goes out with Camille and Julie whenever Camille is playing a set around Paris. The three friends often go to Ibiza and Serbia for festivals.");
})();

// Nouvelles planches : Julie (pole dance, cheerleader à 20 ans) et Chloé (gymnaste rose bonbon)
(() => {
  const S = window.SITE, ju = S.personnages.find(x => x.id === "julie"), jEn = S.personnagesEn.julie, ch = S.personnages.find(x => x.id === "chloe"), cEn = S.personnagesEn.chloe;
  const add = (p, en, liste) => { liste.forEach(([src, alt, leg, altEn, legEn]) => { p.photos.push({ src, alt, legende: leg }); en.photos = (en.photos || []).concat({ alt: altEn, legende: legEn }); }); };
  add(ju, jEn, [
    ["personnages/julie-techno.jpg", "Portrait de Julie au poteau de pole dance, cheveux ondulés, résille noire, collier chaîne", "Julie, pole dance (techno)", "Portrait of Julie at the pole, wavy hair, black fishnet, chain choker", "Julie, pole dance (techno)"],
    ["personnages/julie-techno-pied.jpg", "Julie en pied au poteau, haut-harnais noir, micro-short vinyle, résille et bottines à plateformes", "Julie, pole dance, en pied", "Julie full length at the pole, black harness top, vinyl micro-shorts, fishnet and platform ankle boots", "Julie, pole dance, full length"],
    ["personnages/julie-pole.jpg", "Portrait de Julie au poteau, queue de cheval, sourire", "Julie, au poteau", "Portrait of Julie at the pole, ponytail, smiling", "Julie, at the pole"],
    ["personnages/julie-pole-pied.jpg", "Julie en pied au poteau, brassière et short noirs, chaussures de pole dance transparentes", "Julie, entraînement au poteau", "Julie full length at the pole, black sports bra and shorts, clear pole-dance heels", "Julie, pole training"],
    ["personnages/julie-cheer.jpg", "Julie à 20 ans en cheerleader, clin d’œil, ruban vert et blanc dans les cheveux", "Julie à 20 ans, cheerleader", "Julie at 20 as a cheerleader, winking, green and white hair bow", "Julie at 20, cheerleader"],
    ["personnages/julie-cheer-pied.jpg", "Julie à 20 ans en pied en cheerleader, uniforme vert et blanc, pompons levés", "Julie à 20 ans, en pied", "Julie at 20 full length as a cheerleader, green and white uniform, pom-poms raised", "Julie at 20, full length"]
  ]);
  add(ch, cEn, [
    ["personnages/chloe-gym.jpg", "Portrait de Chloé en gymnaste, queue de cheval tressée, ruban rose, paillettes roses", "Chloé, gymnaste rose bonbon", "Portrait of Chloé as a gymnast, braided ponytail, pink bow, pink glitter", "Chloé, bubblegum-pink gymnast"],
    ["personnages/chloe-gym-pied.jpg", "Chloé en pied en gymnaste, justaucorps rose bonbon à strass, ruban de gymnastique rythmique", "Chloé, gymnaste, en pied", "Chloé full length as a gymnast, bubblegum-pink rhinestone leotard, rhythmic gymnastics ribbon", "Chloé, gymnast, full length"]
  ]);
})();

// Origines serbes : Christiane (ancienne mannequin, née Kristina) et Chloé
(() => {
  const S = window.SITE, get = id => [S.personnages.find(x => x.id === id), S.personnagesEn[id]];
  const [c, cEn] = get("christiane"), [h, hEn] = get("chloe");
  c.infos.push(["Origines", "Serbe, née Kristina Kovačević ; ancienne mannequin"]);
  cEn.infos = (cEn.infos || []).concat([["Background", "Serbian, born Kristina Kovačević; former model"]]);
  c.bio = (c.bio || []).concat({ titre: "Kristina.", texte: "Ancienne mannequin, d’origine serbe, elle défilait à Paris à la fin des années 1990. Sa grossesse, très jeune, a mis un terme à sa carrière. Son nom de naissance est Kristina Kovačević ; en France, tout le monde l’appelle Christiane." });
  cEn.bio = (cEn.bio || []).concat({ titre: "Kristina.", texte: "A former model of Serbian origin, she walked the runways in Paris in the late 1990s. Her pregnancy, very young, put an end to her career. Her birth name is Kristina Kovačević; in France, everyone calls her Christiane." });
  h.infos.push(["Origines", "Franco-serbe"]);
  hEn.infos = (hEn.infos || []).concat([["Background", "French-Serbian"]]);
  h.bio.push({ titre: "Franco-serbe.", texte: "Sa mère est serbe. Quand ses amies partent faire la fête en Serbie, c’est elle qui les guide et leur ouvre les portes." });
  hEn.bio = (hEn.bio || []).concat({ titre: "French-Serbian.", texte: "Her mother is Serbian. When her friends go partying in Serbia, she is the one who shows them around and opens doors." });
})();

// Chloé teufeuse berlinoise ; Julie, sa double vie
(() => {
  const S = window.SITE, get = id => [S.personnages.find(x => x.id === id), S.personnagesEn[id]];
  const [h, hEn] = get("chloe"), [j, jEn] = get("julie");
  h.photos.push({ src: "personnages/chloe-teuf.jpg", alt: "Portrait de Chloé en teufeuse, rire franc, brillants sur les pommettes", legende: "Chloé, teufeuse berlinoise" },
                { src: "personnages/chloe-teuf-pied.jpg", alt: "Chloé en pied en tenue de teufeuse berlinoise : résille, harnais, pantalon cargo et bottes à plateformes", legende: "Chloé, teufeuse, en pied" });
  hEn.photos = (hEn.photos || []).concat({ alt: "Portrait of Chloé as a raver, laughing, glitter on her cheekbones", legende: "Chloé, Berlin raver" },
                                        { alt: "Chloé full length in Berlin raver gear: fishnet, harness, cargo trousers and platform boots", legende: "Chloé, raver, full length" });
  j.bio.push({ titre: "Sa double vie.", texte: "Julie a aussi son jardin secret. Les soirées techno entre copines, elle y va en harnais, résille et plateformes. Andréa ne sait pas comment elle s’habille ces nuits-là." });
  jEn.bio = (jEn.bio || []).concat({ titre: "Her double life.", texte: "Julie has a secret garden of her own. For techno nights out with her girlfriends she goes in harness, fishnet and platforms. Andréa has no idea what she wears on those nights." });
})();

// Le trio Camille, Julie, Chloé : photos de sortie
(() => {
  const S = window.SITE;
  ["camille", "julie", "chloe"].forEach(id => {
    const p = S.personnages.find(x => x.id === id), en = S.personnagesEn[id];
    p.photos.push({ src: "personnages/trio-clubbing.jpg", alt: "Camille, Julie et Chloé enlacées dans un club techno, laser vert et DJ à l’arrière-plan", legende: "Camille, Julie et Chloé en club" },
                  { src: "personnages/trio-selfie-teuf.jpg", alt: "Selfie de Camille, Julie et Chloé en plein jour dans une free party, cheveux ébouriffés, maquillage qui a coulé", legende: "Au petit matin, après une nuit de fête" });
    en.photos = (en.photos || []).concat({ alt: "Camille, Julie and Chloé arm in arm in a techno club, green laser and a DJ behind them", legende: "Camille, Julie and Chloé at the club" },
                                         { alt: "Selfie of Camille, Julie and Chloé in broad daylight at a free party, messy hair, smudged makeup", legende: "The morning after a night of dancing" });
  });
})();

// Kristina jeune, mannequin de défilé (1998)
(() => {
  const S = window.SITE, c = S.personnages.find(x => x.id === "christiane"), en = S.personnagesEn.christiane;
  c.photos.push({ src: "personnages/kristina-defile.jpg", alt: "Portrait de Kristina à 20 ans en mannequin de défilé, chignon lisse, grands anneaux argentés", legende: "Kristina, mannequin, 1998" },
                { src: "personnages/kristina-defile-pied.jpg", alt: "Kristina à 20 ans sur un podium, longue robe noire en satin à fente", legende: "Kristina sur le podium, 1998" });
  en.photos = (en.photos || []).concat({ alt: "Portrait of Kristina at 20 as a runway model, sleek bun, large silver hoops", legende: "Kristina, model, 1998" },
                                      { alt: "Kristina at 20 on the runway, long black satin gown with a slit", legende: "Kristina on the runway, 1998" });
})();

// Kristina en robe de soirée (1998)
(() => {
  const S = window.SITE, c = S.personnages.find(x => x.id === "christiane"), en = S.personnagesEn.christiane;
  c.photos.push({ src: "personnages/kristina-soiree.jpg", alt: "Portrait de Kristina à 20 ans, chignon souple, longues boucles d’oreilles dorées, regard par-dessus l’épaule", legende: "Kristina en soirée, 1998" },
                { src: "personnages/kristina-soiree-pied.jpg", alt: "Kristina à 20 ans descendant un escalier de marbre, longue robe de soie vert émeraude dos nu", legende: "Kristina, robe de soirée, 1998" });
  en.photos = (en.photos || []).concat({ alt: "Portrait of Kristina at 20, loose bun, long gold earrings, looking over her shoulder", legende: "Kristina at a gala, 1998" },
                                      { alt: "Kristina at 20 coming down a marble staircase in a long open-back emerald silk gown", legende: "Kristina, evening gown, 1998" });
})();

// Kristina, book de studio (1998)
(() => {
  const S = window.SITE, c = S.personnages.find(x => x.id === "christiane"), en = S.personnagesEn.christiane;
  c.photos.push({ src: "personnages/kristina-book.jpg", alt: "Portrait de Kristina à 20 ans pour son book, cheveux blonds lâchés, grands anneaux argentés, taches de rousseur", legende: "Kristina, book, 1998" },
                { src: "personnages/kristina-book-pied.jpg", alt: "Kristina à 20 ans en pied pour son book, body noir et escarpins, fond gris", legende: "Kristina, book, en pied" });
  en.photos = (en.photos || []).concat({ alt: "Portrait of Kristina at 20 for her modelling book, loose blonde hair, large silver hoops, freckles", legende: "Kristina, modelling book, 1998" },
                                      { alt: "Kristina at 20 full length for her book, black bodysuit and heels, grey backdrop", legende: "Kristina, book, full length" });
})();

// Sophie Mitchell : tenues de travail
(() => {
  const S = window.SITE, p = S.personnages.find(x => x.id === "sophie-mitchell"), en = S.personnagesEn["sophie-mitchell"];
  p.photos.push({ src: "personnages/sophie-travail-pied.jpg", alt: "Sophie Mitchell en pied, chemisier bordeaux croisé en satin et pantalon noir, mains sur les hanches", legende: "Sophie Mitchell, tenue de travail" },
                { src: "personnages/sophie-maquilleuse.jpg", alt: "Sophie Mitchell sous quatre angles, ceinture de pinceaux de maquillage à la taille", legende: "Sophie, maquilleuse, ceinture de pinceaux" });
  en.photos = (en.photos || []).concat({ alt: "Sophie Mitchell full length, burgundy satin wrap blouse and black trousers, hands on hips", legende: "Sophie Mitchell, work outfit" },
                                      { alt: "Sophie Mitchell from four angles, makeup brush belt around her waist", legende: "Sophie, makeup artist, brush belt" });
})();

// ----- data/10_cartons.js -----
// Planches sans photo (cartons de texte, écran noir) : jamais proposées par « Au hasard ».
// À compléter quand on ajoute un roman-photo.
// Romans pensés pour le portrait (écran vertical) : pas de fusion « carton + photo » en planche paysage.
window.SITE.sansFusion = ["clement-j-ai-une-proposition", "laurence-sous-les-plumes"];
window.SITE.cartons = {
  "dylan-ne-travaille-pas": [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 30, 31, 33, 35],
  "lana-premier-jour-au-bureau": [1, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48],
  "elle-est-rentree-plus-tot-v3": [35, 36, 37, 38],
  "clement-j-ai-une-proposition": [1,2,4,6,8,10,12,14,16,17,19,21,23,25,27,29,31,33,35,37,39,41,47,49,50],
  "laurence-sous-les-plumes": [1,2,5,7,9,10,13,15,18,20,22,25,27,29,31,33,35,37,39,41,42,43],
  "lana-et-lucas-californique": [1, 2, 4, 6, 8, 11, 14, 17, 19, 21, 23, 25, 27, 29, 31, 33, 35, 37, 39, 41, 43]
};

// Dernière planche « page cliquable » : l'image est suivie des boutons Fanvue et MYM (pas d'écran de fin générique).
window.SITE.romans.forEach(r => { if (r.id === "dylan-ne-travaille-pas" || r.id === "lana-premier-jour-au-bureau") r.planches[r.planches.length - 1].liens = true; });

// ----- data/11_blog.js -----
// Blog : un billet = une date, un titre, des paragraphes (FR et EN) et une image déjà présente sur le site.
// Le billet le plus récent en premier.
window.SITE.blog = [
  { id: "selfies-de-lana", date: "2026-12-21", image: "personnages/lana-selfie-7.jpg",
    titre: "Les selfies de Lana quand elle sort", texte: ["La fiche de Dylan a désormais son album de sortie : la chambre avant de partir, l’entrée du Californique, le bar, la piste de danse et le vestiaire.", "Théo, Lucas et Chloé s’invitent sur les photos."],
    en: { titre: "Lana’s selfies on a night out", texte: ["Dylan’s profile now has a night-out album: the bedroom before leaving, the door of Le Californique, the bar, the dance floor and the cloakroom.", "Théo, Lucas and Chloé turn up in the pictures."] } },
  { id: "les-le-goff", date: "2026-12-21", image: "personnages/marcel-2.jpg",
    titre: "Les Le Goff, quatre générations", texte: ["De Marcel I, soldat de 1914 devenu Madeleine au cabaret, à Bruno, la famille se découvre fiche après fiche.", "Marcel II et Marcel III ont maintenant leur portrait."],
    en: { titre: "The Le Goffs, four generations", texte: ["From Marcel I, a 1914 soldier who became Madeleine on the cabaret stage, down to Bruno, the family unfolds profile by profile.", "Marcel II and Marcel III now have their portraits."] } },
  { id: "bienvenue", date: "2026-12-21", image: "personnages/laurence.jpg",
    titre: "Le blog est ouvert", texte: ["Vous trouverez ici les nouvelles de l’univers New TG Stories : les personnages, leurs liens et les coulisses des romans-photos.", "Toutes les images sont générées par intelligence artificielle et tous les personnages sont fictifs et adultes."],
    en: { titre: "The blog is open", texte: ["Here you will find news from the New TG Stories universe: the characters, their ties and what goes on behind the photo stories.", "All images are AI-generated and all characters are fictional adults."] } }
];

// ----- data/11_fusion.js -----
// Fusion « heure + photo » : chaque carton (page noire avec l'heure ou le titre) suivi d'une photo devient UNE seule planche paysage
// (carton à gauche, photo à droite ; fichier romans/<id>/paysage/NNN.jpg créé par fusionner-planches.js).
// Le visiteur tourne son téléphone : une seule image à lire au lieu de deux.
// Traduction anglaise de chaque légende (data/04b_romans_en.js), portée par la planche : altEn
window.SITE.romans.forEach(r => { const en = (window.SITE.en.romans[r.id] || {}).alts || []; r.planches.forEach((p, i) => { if (en[i]) p.altEn = en[i]; }); });
window.SITE.avantFusion = Object.fromEntries(window.SITE.romans.map(r => [r.id, r.planches.slice()]));
window.SITE.romans.forEach(r => {
  const cartons = window.SITE.cartons[r.id];
  if (!cartons || !cartons.length || (window.SITE.sansFusion || []).includes(r.id)) return;
  const n = r.planches.length, sortie = [], restants = [];
  for (let i = 1; i <= n; i++) {
    const p = r.planches[i - 1];
    if (cartons.includes(i) && i < n && !cartons.includes(i + 1)) {
      const photo = r.planches[i];
      sortie.push(Object.assign({ image: "romans/" + r.id + "/paysage/" + String(i).padStart(3, "0") + ".jpg", alt: p.alt + " " + photo.alt, altEn: (p.altEn || "") + " " + (photo.altEn || ""), paysage: true, heure: p.image, photo: photo.image },
        photo.liens ? { liens: true } : {}, photo.floutee ? { floutee: true } : {}));
      i++;
    } else {
      sortie.push(p);
      if (cartons.includes(i)) restants.push(sortie.length);
    }
  }
  r.planches = sortie;
  window.SITE.cartons[r.id] = restants;
});

// ----- data/12_bd.js -----
// BD dessinée « Nikki » (Nicolas à Bordeaux, 1999) : planches entières + cases à faire défiler.
// Pour insérer une planche (ex. la vie d'étudiant), ajouter un objet au bon endroit : les fichiers sont bd/nikki/planche-N.jpg et planche-N-case-K.jpg.
window.SITE.bd = {
  id: "nikki", fiche: "nicolas",
  titre: "Nikki, la BD", titreEn: "Nikki, the comic",
  desc: "Bordeaux, automne 1999 : Nicolas, 20 ans, vit seul pour la première fois. Une bande dessinée dessinée à la main, case par case, pour adultes.",
  descEn: "Bordeaux, autumn 1999: Nicolas, 20, lives alone for the first time. A hand-drawn comic for adults, panel by panel.",
  planches: [
    { titre: "Nantes–Bordeaux", titreEn: "Nantes to Bordeaux", cases: [
      ["Nantes, septembre 1999. À vingt ans, je pars faire mon IUT à Bordeaux. — « Appelle-nous en arrivant ! » — « Promis ! »", "Nantes, September 1999. At twenty, I'm leaving for my technical institute in Bordeaux. — “Call us when you arrive!” — “Promise!”"],
      ["Quatre heures de route. Pour la première fois, je ne dois rien à personne.", "Four hours on the road. For the first time, I owe nothing to anyone."],
      ["Bordeaux. Les étudiants, les bus, la Porte d’Aquitaine… Ça y est.", "Bordeaux. Students, buses, the Porte d’Aquitaine… This is it."],
      ["Cours de l’Argonne : un chantier de tramway, une crêperie, et mon premier chez-moi.", "Cours de l’Argonne: a tramway building site, a crêperie, and my first home."]
    ] },
    { titre: "Premier chez-moi", titreEn: "My first place", cases: [
      ["Pour la première fois, je vais vivre seul. — « C’est ici… »", "For the first time, I'm going to live alone. — “This is it…”"],
      ["Premier étage, côté cour.", "First floor, courtyard side."],
      ["Vingt mètres carrés. Une baie vitrée, un lit, une kitchenette.", "Twenty square metres. A bay window, a bed, a kitchenette."],
      ["Et dans mon sac, ce que personne ne sait. — « Enfin chez moi ! »", "And in my bag, what nobody knows. — “Home at last!”"]
    ] },
    { titre: "L’autre visage du miroir", titreEn: "The other face in the mirror", cases: [
      ["Mon sac de randonnée cachait tout ça. Chez mes parents, impossible.", "My hiking bag hid all of this. At my parents’, impossible."],
      ["Ici, personne ne frappera à ma porte.", "Here, nobody will knock on my door."],
      ["Voilà Nikki. — « Bon… ça va venir. »", "Meet Nikki. — “Well… it will come.”"],
      ["Pas crédible. Mais c’est moi.", "Not convincing. But it's me."]
    ] },
    { titre: "Le tour du pâté de maisons", titreEn: "Around the block", cases: [
      ["Il est minuit. Je n’ai jamais osé sortir comme ça.", "It's midnight. I've never dared to go out like this."],
      ["Si je croise un voisin, je meurs.", "If I meet a neighbour, I'll die."],
      ["Juste le tour du pâté de maisons. Pas plus.", "Just once around the block. No more."],
      ["Personne ne m’a regardée. Je recommence demain.", "Nobody looked at me. Tomorrow, again."]
    ] },
    { titre: "La rentrée à l’IUT", titreEn: "Back to school at the IUT", cases: [
      ["Lundi, 8 h. Première rentrée, et première fois que je me prépare seul.", "Monday, 8 a.m. First day back, and the first time I get ready on my own."],
      ["Au moins, on n’est pas les seuls à ne rien comprendre. — « Donc, le positionnement du mix… enfin… vous voyez le principe. » — « Il sait de quoi il parle, lui ? »", "At least we're not the only ones who understand nothing. — “So, the positioning of the mix… well… you get the idea.” — “Does he know what he's talking about?”"],
      ["Je suis là, bien sage. Mais ma tête est déjà à Bordeaux-Lac, ce soir.", "Here I am, behaving. But my mind is already at Bordeaux-Lac tonight."],
      ["Je rentre. Pour eux, la journée est finie. Pour moi, elle ne fait que commencer. — « À demain, Nico ! »", "I head home. For them, the day is over. For me, it's only beginning. — “See you tomorrow, Nico!”"]
    ] },
    { titre: "Dans la lumière des phares", titreEn: "In the glow of the headlights", cases: [
      ["Bordeaux-Lac, une heure du matin. Je n’avais fait qu’en entendre parler.", "Bordeaux-Lac, one in the morning. I had only heard about it."],
      ["Je me gare un peu à l’écart. Je regarde, c’est tout.", "I park a little apart. I only watch."],
      ["Les phares tournent autour de moi. Regardée. Désirée, peut-être.", "Headlights circle around me. Looked at. Desired, perhaps."],
      ["Ils ne voient qu’une silhouette. J’ai l’impression de n’être plus que ça.", "They only see a silhouette. I feel I'm nothing more than that."]
    ] }
  ]
};

// ----- data/13_bientot.js -----
// Annonces « Bientôt sur Fanvue et MYM » : affichées sur l'accueil, dans llms.txt et dans api/index.json.
// Modifier ici (fr / en), une ligne par annonce. Mettre items: [] pour masquer le bloc.
window.SITE.bientot = {
  titre: "Bientôt sur Fanvue et MYM", titreEn: "Coming soon on Fanvue and MYM",
  items: [
    { fr: "La suite de la BD Nikki : Emma, Petra et Jenny entrent dans la vie de Nicolas.", en: "The next chapters of the Nikki comic: Emma, Petra and Jenny enter Nicolas’s life." },
    { fr: "De nouveaux romans-photos, en avant-première.", en: "New photo stories, as a first look." },
    { fr: "Des versions étendues et des coulisses de fabrication.", en: "Extended versions and behind-the-scenes." }
  ]
};

// ----- data/14_fins.js -----
// Cartes noires de fin de roman (créées par creer-cartes-fin.js) :
//   1. liens (Fanvue, MYM, page du roman, YouTube, Instagram)  2. personnages du roman  3. page noire au logo nyxswap
// `fin: true` : dernière carte, le lecteur n'ajoute pas l'écran de fin générique.
(() => {
  const fins = [
    { id: "elle-est-rentree-plus-tot-v3", debut: 36, fiches: ["andrea", "julie", "malik"] },
    { id: "la-fiole-interdite-v2", debut: 28, fiches: ["elias"] },
    { id: "makeover-patrick", debut: 13, fiches: ["patrick"] },
    { id: "dylan-ne-travaille-pas", debut: 36, fiches: ["dylan"] },
    { id: "lana-une-nuit-en-club", debut: 14, fiches: ["dylan", "theo", "lucas", "chloe"] },
    { id: "lana-et-lucas-californique", debut: 46, fiches: ["dylan", "theo", "lucas", "chloe"] },
    { id: "lana-premier-jour-au-bureau", debut: 49, fiches: ["dylan", "camille", "vidal"] }
  ];
  fins.forEach(({ id, debut, fiches }) => {
    const r = window.SITE.romans.find(x => x.id === id); if (!r) return;
    const dern = r.planches[r.planches.length - 1]; if (dern.liens === true) delete dern.liens;   // l'ancienne dernière page cliquable cède la place à la carte de liens
    const img = k => "romans/" + id + "/" + String(debut + k).padStart(3, "0") + ".jpg";
    r.planches.push(
      { image: img(0), alt: "Carte noire : plus d’histoires, de vidéos et de coulisses.", altEn: "Black card: more stories, videos and behind the scenes.", liens: "etendu" },
      { image: img(1), alt: "Carte noire : les personnages de ce roman.", altEn: "Black card: the characters of this novel.", fiches },
      { image: img(2), alt: "Carte noire avec le logo Nyxswap.", altEn: "Black card with the Nyxswap logo.", fin: true }
    );
    const n = r.planches.length, c = window.SITE.cartons[id] = window.SITE.cartons[id] || [];   // cartes de texte : jamais proposées par « Au hasard »
    [n - 2, n - 1, n].forEach(i => { if (!c.includes(i)) c.push(i); });
  });
})();

// Romans dont les cartes de fin font partie de la séquence d'origine (images déjà numérotées) :
// on pose seulement les marques du lecteur sur les planches voulues (n° de planche, à partir de 1).
//   liens: "etendu" = boutons Fanvue, MYM, page du roman, YouTube, Instagram ; fiches = un bouton par fiche personnage ; fin: true = pas d'écran de fin générique.
(() => {
  const marques = [
    { id: "clement-j-ai-une-proposition", planches: { 49: { liens: "etendu", bas: true }, 50: { fiches: ["clement", "andrea", "sophie-mitchell", "theo", "laurence"], bas: true, fin: true } } },
    { id: "laurence-sous-les-plumes", planches: { 42: { fiches: ["laurence", "bruno"], bas: true }, 43: { liens: "etendu", bas: true, fin: true } } }
  ];
  marques.forEach(({ id, planches }) => {
    const r = window.SITE.romans.find(x => x.id === id); if (!r) return;
    Object.keys(planches).forEach(n => Object.assign(r.planches[n - 1], planches[n]));
  });
})();
