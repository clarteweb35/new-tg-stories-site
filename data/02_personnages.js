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
      id: "patrick", nom: "Patrick Serpault", age: "65 ans",
      accroche: "Artisan le jour, bordeaux le week-end.",
      vignette: "personnages/patrick-veste.jpg",
      photos: [
        { src: "personnages/patrick-naturel.jpg", alt: "Portrait de Patrick, cheveux gris ondulés, T-shirt gris, couloir lumineux", legende: "Patrick" },
        { src: "personnages/patrick-boucles.jpg", alt: "Patrick, cheveux bouclés, maquillé, T-shirt gris", legende: "Les boucles" },
        { src: "personnages/patrick-veste.jpg", alt: "Patrick en veste noire sur chemise noire, couloir lumineux", legende: "En veste noire" }
      ],
      infos: [
        ["Âge", "65 ans"], ["Origine", "Nantes"],
        ["Vit à", "Un appartement traversant lumineux, au bout d’un couloir orné d’un tableau de plage"],
        ["Métier", "Artisan touche-à-tout (rénovation légère, agencement), régisseur ponctuel"],
        ["Famille", "Marié à Christiane depuis vingt ans ; des adolescents, et une belle-fille, Chloé"],
        ["Cheveux", "Bouclés, un peu clairsemés ; barbe de trois jours"],
        ["Style", "T-shirt gris délavé le jour ; robe bordeaux ajustée, collants opaques, bottes hautes en cuir et bijoux dorés le soir"],
        ["Goûts", "Playlists rock et synth-pop des années 80, brocantes du dimanche"]
      ],
      bio: [
        { titre: "Origines.", texte: "Nantes, avec une enfance partagée entre les chantiers navals de Saint-Nazaire et les étés sur la côte atlantique. Il travaille d’abord sur les chantiers navals nantais, jusqu’à leur fermeture." },
        { titre: "Parcours et installation.", texte: "À 30 ans, après la fin des chantiers, il reprend des études et passe un BTS de maintenance industrielle à Saint-Nazaire. Technicien de maintenance dans l’industrie, il se reconvertit ensuite dans la rénovation légère et l’agencement. Il vit aujourd’hui dans un appartement traversant lumineux, au bout d’un couloir où trône un tableau de plage qui lui rappelle ses repères." },
        { titre: "Ce qu’il fait.", texte: "Artisan touche-à-tout et régisseur ponctuel pour des tournages, des expositions ou des réceptions privées. En semaine, il gère des devis, des petits chantiers et des dépannages sans chichis." },
        { titre: "Double facette.", texte: "Au quotidien, T-shirt gris délavé, barbe de trois jours, cheveux bouclés un peu clairsemés et pragmatisme calme. Le soir ou le week-end, il assume un registre beaucoup plus affirmé : robe bordeaux ajustée, collants opaques, bottes hautes en cuir, bijoux dorés et rouge à lèvres, pour des soirées privées, des cabarets ou des shootings où il retrouve un autre rapport à l’espace et au regard." },
        { titre: "Routine et QG.", texte: "Café serré tôt le matin, brocantes du dimanche, apéros tardifs chez des amis et longues playlists rock ou synth-pop des années 80." },
        { titre: "Petits travers.", texte: "Garde des vis et des chutes de câble « au cas où » dans trois boîtes différentes, hésite toujours avant de jeter un pot de peinture entamé et passe un temps fou à régler la hauteur de ses cadres." },
        { titre: "Vie de famille.", texte: "Marié depuis vingt ans avec Christiane, rencontrée à Saint-Nazaire au début des années 1990, quand il reprenait des études. Ils ont des adolescents, et Chloé, la fille aînée de Christiane, est sa belle-fille." },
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
          texte: "Mariée à Patrick depuis vingt ans, rencontrée à Saint-Nazaire au début des années 1990, quand il reprenait des études. Dans la confidence depuis des années, elle respecte totalement son jardin secret.",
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
        { nom: "Chloé", age: "36 ans", role: "La rencontre de Théo", photo: "personnages/chloe.jpg", alt: "Chloé, longue chevelure blonde ondulée, robe rouge cerise",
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
      "age": "36 ans",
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
          "36 ans"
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
      "nom": "Christophe Vidal",
      "age": "65 ans",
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
          "65 ans"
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
