// Versions PUBLIQUES des fiches (suite de data/15_univers.js) : seulement ce que montrent les histoires publiées.
// Rien sur les relations entre personnages non montrées, ni sur les histoires non publiées. Les fiches complètes restent sur la page Univers.
// Champs facultatifs : accroche, age, infos, bio, photos (sinon 3 images de l'histoire, voir creer-pages.js).
(function () {
  const F = window.SITE.fichesPubliques;
  const b = (titre, texte) => ({ titre, texte });
  F.andrea = {
    fr: { infos: [["Âge", "28 ans"], ["Prénom d’usage", "Andréa"], ["Origine", "Lyon"], ["Vit à", "Paris, dans un grand appartement d’un quartier populaire"], ["Santé", "Maladie de Crohn, diagnostiquée en 2020"], ["Métier", "Informaticien, en télétravail"], ["Situation", "En couple avec Julie"], ["Cheveux", "Bruns, courts sur les côtés, plus longs et ondulés sur le dessus (perruque blonde mi-longue pour Andréa)"], ["Style d’Andréa", "Chemisier écru, jupe bleu ardoise, ballerines noires, boucles d’oreilles en boules argentées, bracelet fin"]],
      bio: [
        b("Origines.", "Lyon, entre un père cheminot et une mère couturière : c’est elle qui lui a appris à reconnaître un tissu au toucher."),
        b("Parcours et installation.", "Monté à Paris après des études d’informatique, il vit avec sa compagne Julie dans un grand appartement d’un quartier populaire. Sa chambre lui sert aussi de petit studio pour se filmer."),
        b("Le Crohn.", "En 2020, après des mois de douleurs que personne ne prenait au sérieux, on lui diagnostique la maladie de Crohn : une maladie inflammatoire chronique de l’intestin, qui évolue par poussées imprévisibles. En poussée, le bureau et les transports sont hors de portée ; le télétravail est devenu naturel. De l’extérieur, rien ne se voit : « Tu n’as pas l’air malade » est la phrase qu’il entend le plus. L’AFA Crohn RCH France informe et soutient les malades et leurs proches."),
        b("Ce qu’il fait.", "Informaticien : il développe et dépanne des sites et des applications, depuis chez lui. Cela lui laisse parfois des après-midi entiers de silence, la maison vide."),
        b("Double facette.", "Adrien, c’est le look décontracté : T-shirt, jogging, casquette, une fine barbichette. Andréa, c’est le visage rasé, la perruque blonde, le maquillage et des tenues plus féminines et soignées. Il se filme pour se voir de l’extérieur, avant de se montrer un jour à d’autres."),
        b("Petits travers.", "Plie ses vêtements au carré, range toujours la même casquette au même endroit et recommence chaque prise tant que le cadrage n’est pas parfait."),
        b("L’après-midi où Julie rentre.", "Julie rentre plus tôt que prévu, avec son collègue Malik. La découverte est gênante, puis la conversation s’ouvre avec curiosité et bienveillance."),
        b("2018 : le shooting.", "Au mariage de sa sœur Manon, son cousin Clément lui glisse : « J’ai une proposition. » Une maquilleuse anglaise, un photographe américain, un studio de télé : Adrien dit oui, et découvre Andréa, avec de longs cheveux châtain ondulés et un smoky eye."),
        b("La suite : Le retour à Lyon.", "La journée se termine en selfies de groupe. Mais Andréa n’est pas prête pour la suite : Océane s’est trouvée si bien qu’elle veut rentrer à Lyon comme ça, en train. À suivre sur nyxswap.fr.")] },
    en: { infos: [["Age", "28"], ["Everyday name", "Andréa"], ["Origin", "Lyon"], ["Lives in", "Paris, in a large flat in a working-class neighbourhood"], ["Health", "Crohn’s disease, diagnosed in 2020"], ["Job", "Software developer, working from home"], ["Relationship", "With Julie"], ["Hair", "Brown, short at the sides, longer and wavy on top (shoulder-length blonde wig for Andréa)"], ["Andréa’s style", "Ecru blouse, slate-blue skirt, black ballet flats, silver ball earrings, thin bracelet"]],
      bio: [
        b("Origins.", "Lyon, between a railway-worker father and a seamstress mother: she taught him to recognise a fabric by touch."),
        b("Career and home.", "He moved to Paris after studying computer science and lives with his partner Julie in a large flat in a working-class neighbourhood. His bedroom doubles as a small studio for filming himself."),
        b("Crohn’s.", "In 2020, after months of pain nobody took seriously, he was diagnosed with Crohn’s disease, a chronic inflammatory bowel disease that comes in unpredictable flare-ups. During a flare, the office and public transport are out of reach; working from home became natural. From the outside nothing shows: “You don’t look sick” is the sentence he hears most. AFA Crohn RCH France informs and supports patients and their families."),
        b("What he does.", "A software developer: he builds and repairs websites and apps, from home. It sometimes leaves him whole afternoons of silence, the house empty."),
        b("Two sides.", "Adrien is the casual look: T-shirt, joggers, cap, a thin goatee. Andréa is the shaved face, the blonde wig, the make-up and more feminine, polished outfits. He films himself to see himself from the outside, before one day showing himself to others."),
        b("Little quirks.", "He folds his clothes square, always puts the same cap back in the same place, and redoes every take until the framing is perfect."),
        b("The afternoon Julie comes home.", "Julie comes home earlier than planned, with her colleague Malik. The discovery is awkward, then the conversation opens up with curiosity and kindness."),
        b("2018: the shoot.", "At his sister Manon’s wedding, his cousin Clément whispers: “I have a proposal.” An English make-up artist, an American photographer, a TV studio: Adrien says yes, and discovers Andréa, with long wavy chestnut hair and a smoky eye."),
        b("What comes next: Back to Lyon.", "The day ends with group selfies. But Andréa isn’t ready for what follows: Océane looks so good she wants to go home to Lyon like this, by train. To be continued on nyxswap.fr.")] }
  };
  F.patrick = {
    fr: { infos: [["Âge", "65 ans"], ["Origine", "Nantes"], ["Vit à", "Un appartement traversant lumineux, au bout d’un couloir orné d’un tableau de plage"], ["Métier", "Artisan touche-à-tout (rénovation légère, agencement), régisseur ponctuel"], ["Famille", "Marié, père d’adolescents"], ["Cheveux", "Bouclés, un peu clairsemés ; barbe de trois jours"], ["Style", "T-shirt gris délavé le jour ; robe bordeaux ajustée, collants opaques, bottes hautes en cuir et bijoux dorés le soir"], ["Goûts", "Playlists rock et synth-pop des années 80, brocantes du dimanche"]],
      bio: [
        b("Origines.", "Nantes, avec une enfance partagée entre les chantiers navals de Saint-Nazaire et les étés sur la côte atlantique. Il travaille d’abord sur les chantiers navals nantais, jusqu’à leur fermeture."),
        b("Saint-Nazaire, 1991.", "À 30 ans, il reprend des études (BTS de maintenance industrielle) et emménage dans un studio de Saint-Nazaire. Le jour de son arrivée, il croise sa voisine Nadine, coiffeuse, sur le palier."),
        b("Parcours et installation.", "Technicien de maintenance dans l’industrie, il se reconvertit ensuite dans la rénovation légère et l’agencement. Il vit aujourd’hui dans un appartement traversant lumineux, au bout d’un couloir où trône un tableau de plage qui lui rappelle ses repères."),
        b("Ce qu’il fait.", "Artisan touche-à-tout et régisseur ponctuel pour des tournages, des expositions ou des réceptions privées. En semaine, il gère des devis, des petits chantiers et des dépannages sans chichis."),
        b("Double facette.", "Au quotidien, T-shirt gris délavé, barbe de trois jours, cheveux bouclés un peu clairsemés et pragmatisme calme. Le soir ou le week-end, il assume un registre beaucoup plus affirmé : robe bordeaux ajustée, collants opaques, bottes hautes en cuir, bijoux dorés et rouge à lèvres, pour des soirées privées, des cabarets ou des shootings."),
        b("Routine et QG.", "Café serré tôt le matin, brocantes du dimanche, apéros tardifs chez des amis et longues playlists rock ou synth-pop des années 80."),
        b("Petits travers.", "Garde des vis et des chutes de câble « au cas où » dans trois boîtes différentes, hésite toujours avant de jeter un pot de peinture entamé et passe un temps fou à régler la hauteur de ses cadres.")] },
    en: { infos: [["Age", "65"], ["Origin", "Nantes"], ["Lives in", "A bright through-flat at the end of a hallway decorated with a beach painting"], ["Job", "Jack-of-all-trades craftsman (light renovation, fitting out), occasional stage manager"], ["Family", "Married, father of teenagers"], ["Hair", "Curly, slightly thinning; three-day beard"], ["Style", "Washed-out grey T-shirt by day; fitted burgundy dress, opaque tights, tall leather boots and gold jewellery at night"], ["Tastes", "80s rock and synth-pop playlists, Sunday flea markets"]],
      bio: [
        b("Origins.", "Nantes, with a childhood split between the Saint-Nazaire shipyards and summers on the Atlantic coast. He first works at the Nantes shipyards, until they close."),
        b("Saint-Nazaire, 1991.", "At 30, he goes back to school (industrial maintenance diploma) and moves into a studio in Saint-Nazaire. On the day he arrives, he runs into his neighbour Nadine, a hairdresser, on the landing."),
        b("Career and home.", "An industrial maintenance technician, he later retrained in light renovation and fitting out. He now lives in a bright through-flat at the end of a hallway where a beach painting reminds him of his bearings."),
        b("What he does.", "A jack-of-all-trades craftsman and occasional stage manager for shoots, exhibitions or private receptions. During the week he handles quotes, small jobs and no-fuss repairs."),
        b("Two sides.", "Day to day: washed-out grey T-shirt, three-day beard, curly, slightly thinning hair and calm pragmatism. At night or at weekends he embraces a far bolder look: fitted burgundy dress, opaque tights, tall leather boots, gold jewellery and lipstick, for private parties, cabarets or photo shoots."),
        b("Routine and HQ.", "Strong coffee early in the morning, Sunday flea markets, late drinks at friends’ places and long 80s rock or synth-pop playlists."),
        b("Little quirks.", "Keeps screws and offcuts of cable “just in case” in three different boxes, always hesitates before throwing out a half-used paint tin, and spends ages adjusting the height of his picture frames.")] }
  };
  F.dylan = {
    fr: { infos: [["Âge", "26 ans"], ["Nom d’usage", "Dylan JONES (ou Lana)"], ["Origine", "Portland, Oregon"], ["Vit à", "Paris, dans un petit studio à Belleville"], ["Métier", "Monteur vidéo, designer de génériques"], ["Famille", "Père technicien son, mère professeure d’arts plastiques, frère Théo"], ["Cheveux", "Mi-longs, bruns, souvent en bataille (perruque blond platine le soir)"], ["Yeux", "Marron-noisette"], ["Signes distinctifs", "En soirée : maquillage assumé, créoles, rouge sombre, faux ongles noirs"]],
      bio: [
        b("Origines.", "Portland, Oregon. Dylan a grandi entre les librairies indépendantes et les pluies de la côte Pacifique, avec un père technicien son et une mère professeure d’arts plastiques."),
        b("Arrivée à Paris.", "Installé depuis peu, avec le soutien de son frère Théo qui vit à Paris, il habite un petit studio à Belleville."),
        b("Ce qu’il fait.", "Monteur vidéo et designer de génériques, à Paris. Il a quitté les États-Unis parce qu’il voulait changer de vie. Les jours de repos, il fait de la retouche photo, du sound design expérimental et du repérage dans l’Est parisien."),
        b("Double facette.", "En journée, il vit en T-shirt gris délavé, cheveux en bataille, café froid sur le bureau et cernes de fin de montage. Le soir ou le week-end, il bascule vers une esthétique beaucoup plus travaillée : maquillage assumé, perruque blond platine, créoles et rouge sombre, pour des soirées clubbing, des performances ou des shootings entre amis à Pigalle et République. Il lui arrive aussi parfois de se vendre."),
        b("Routine et QG.", "Grasse matinée quand il n’a pas de rush, balades le long des quais, disquaires du 11e, dîners tardifs au comptoir et sessions de montage nocturnes quand Paris se calme."),
        b("Une nuit en club.", "Lors de sa première sortie en public en Lana, son frère Théo la retrouve au bar et lui présente Lucas."),
        b("Premier jour au bureau.", "Lana se rend au bureau pour la première fois : M. Vidal l’accueille et la présente à Camille, avec qui elle déjeune.")] },
    en: { infos: [["Age", "26"], ["Name", "Dylan JONES (or Lana)"], ["Origin", "Portland, Oregon"], ["Lives in", "Paris, in a small studio in Belleville"], ["Job", "Video editor, title-sequence designer"], ["Family", "Father a sound technician, mother an art teacher, brother Théo"], ["Hair", "Mid-length, brown, often tousled (platinum-blond wig at night)"], ["Eyes", "Hazel-brown"], ["Distinguishing features", "On nights out: bold make-up, hoops, dark red lips, black false nails"]],
      bio: [
        b("Origins.", "Portland, Oregon. Dylan grew up among independent bookshops and the rains of the Pacific coast, with a sound-technician father and an art-teacher mother."),
        b("Arriving in Paris.", "Recently settled, backed by his brother Théo who lives in Paris, he has a small studio in Belleville."),
        b("What he does.", "A video editor and title-sequence designer in Paris. He left the United States because he wanted to change his life. On days off he does photo retouching, experimental sound design and location scouting in eastern Paris."),
        b("Two sides.", "By day he lives in a washed-out grey T-shirt, tousled hair, cold coffee on the desk and end-of-edit dark circles. At night or at weekends he shifts to a much more polished look: bold make-up, platinum wig, hoops and dark red, for club nights, performances or shoots with friends around Pigalle and République. He sometimes also sells himself."),
        b("Routine and HQ.", "Lie-ins when there is no rush, walks along the quays, record shops in the 11th, late dinners at the counter and night-time editing sessions when Paris quietens down."),
        b("A night at the club.", "On her first public outing as Lana, her brother Théo finds her at the bar and introduces her to Lucas."),
        b("First day at the office.", "Lana goes to the office for the first time: Mr Vidal welcomes her and introduces her to Camille, with whom she has lunch.")] }
  };
  F.laurence = {
    fr: { infos: [["Âge", "72 ans"], ["Métier", "Propriétaire de studios et de plusieurs cabarets, ancienne scénariste et productrice"]],
      bio: [
        b("Les débuts.", "Étudiante en lettres à Nantes au début des années 1970, elle monte sur scène au Perroquet Rose sous le nom de Lady Extravaganza."),
        b("La réussite.", "Montée à Paris, elle devient scénariste puis productrice de séries, et construit sa fortune par elle-même."),
        b("Nantes, 1974.", "Étudiant le jour, Laurent Planchais subit la fac et la ferme familiale. Plusieurs soirs par semaine, il devient Lady Extravaganza, la star du Perroquet Rose, un cabaret de transformistes. Bruno, le garçon du village qui le harcèle depuis toujours, finira par le découvrir."),
        b("2018 : le studio.", "Propriétaire de l’immeuble des studios MEGArama et de plusieurs cabarets, elle vient exprès saluer Clément et Adrien le jour de leur shooting.")] },
    en: { infos: [["Age", "72"], ["Job", "Owner of studios and several cabarets, former screenwriter and producer"]],
      bio: [
        b("Beginnings.", "A literature student in Nantes in the early 1970s, she went on stage at Le Perroquet Rose as Lady Extravaganza."),
        b("Success.", "In Paris she became a screenwriter, then a producer of TV series, and built her fortune on her own."),
        b("Nantes, 1974.", "A student by day, Laurent Planchais endures university and the family farm. Several nights a week he becomes Lady Extravaganza, the star of Le Perroquet Rose, a drag cabaret. Bruno, the boy from the village who has always bullied him, will eventually find out."),
        b("2018: the studio.", "Owner of the MEGArama studios building and of several cabarets, she comes specially to greet Clément and Adrien on the day of their shoot.")] }
  };
  F.julie = {
    fr: { infos: [["Âge", "29 ans"], ["Vit à", "Paris"], ["Métier", "Chargée de projet marketing"], ["Situation", "En couple avec Andréa"]],
      bio: [
        b("La découverte.", "Un après-midi, elle rentre plus tôt que prévu avec son collègue Malik et découvre Andréa. Après la surprise, elle demande son prénom et s’assoit pour parler."),
        b("Sportive.", "Julie fait du pole dance, et elle a été cheerleader pendant un an aux États-Unis. Cela se voit à sa façon de se tenir : force, souplesse et aucune peur de la scène."),
        b("Sa double vie.", "Julie a aussi son jardin secret. Les soirées techno entre copines, elle y va en harnais, résille et plateformes. Andréa ne sait pas comment elle s’habille ces nuits-là.")] },
    en: { infos: [["Age", "29"], ["Lives in", "Paris"], ["Job", "Marketing project manager"], ["Relationship", "With Andréa"]],
      bio: [
        b("The discovery.", "One afternoon she comes home earlier than planned with her colleague Malik and discovers Andréa. After the surprise, she asks for her name and sits down to talk."),
        b("Athletic.", "Julie does pole dance, and was a cheerleader for a year in the United States. It shows in how she carries herself: strength, flexibility and no fear of the stage."),
        b("Her double life.", "Julie has a secret garden of her own. At techno nights out with friends she wears a harness, fishnets and platforms. Andréa doesn’t know how she dresses on those nights.")] }
  };
  F.malik = {
    fr: { infos: [["Âge", "32 ans"], ["Origine", "Marseille"], ["Métier", "Directeur artistique, collègue de Julie"], ["Passions", "Musique et photographie"]],
      bio: [b("La rencontre.", "Il accompagne Julie le jour où elle découvre Andréa, et prend la situation avec bienveillance : il referme la porte, puis fait signe de garder le secret."), b("Ses passions.", "Marseillais, il aime la musique et la photographie.")] },
    en: { infos: [["Age", "32"], ["Origin", "Marseille"], ["Job", "Art director, Julie’s colleague"], ["Interests", "Music and photography"]],
      bio: [b("The encounter.", "He accompanies Julie the day she discovers Andréa, and takes the situation kindly: he closes the door, then signals to keep it a secret."), b("His interests.", "From Marseille, he loves music and photography.")] }
  };
  F.chloe = {
    fr: { nom: "Chloé", accroche: "Secrétaire de direction, franco-serbe.", infos: [["Âge", "36 ans"], ["Métier", "Secrétaire de direction"], ["Origines", "Franco-serbe"]],
      bio: [b("Au travail.", "Secrétaire du dirigeant d’une entreprise parisienne."), b("Au club.", "Un soir, elle rencontre Théo et finit la nuit à rire avec lui, Dylan et Lucas."), b("Franco-serbe.", "Sa mère est serbe. Quand ses amies partent faire la fête en Serbie, c’est elle qui les guide et leur ouvre les portes.")] },
    en: { accroche: "An executive secretary, French-Serbian.", infos: [["Age", "36"], ["Job", "Executive secretary"], ["Origins", "French-Serbian"]],
      bio: [b("At work.", "Secretary to the head of a Paris company."), b("At the club.", "One night she meets Théo and ends the evening laughing with him, Dylan and Lucas."), b("French-Serbian.", "Her mother is Serbian. When her friends go partying in Serbia, she is the one who guides them and opens doors.")] }
  };
  F.theo = {
    fr: { infos: [["Âge", "34 ans"], ["Prénom officiel", "Théodore ; « Teddy » pour les anglophones"], ["Origine", "Portland, Oregon"], ["Vit à", "Paris, depuis 2018"], ["Métier", "Responsable de salle dans un restaurant du 11e ; photographe à son arrivée à Paris"], ["Compagne (2018)", "Sophie Mitchell, maquilleuse"]],
      bio: [
        b("Le grand frère.", "Il a aidé Dylan à s’installer à Paris et le soutient sans réserve : le soir du Californique, il la reconnaît au bar et la serre dans ses bras."),
        b("L’entremetteur.", "C’est lui qui présente Lucas à Lana, sans prévenir ni l’un ni l’autre."),
        b("Photographe, 2018.", "Il arrive à Paris en 2018 comme photographe, avec sa compagne Sophie Mitchell. Il ne parle pas un mot de français : Océane, la cousine d’Adrien, lui sert d’interprète pendant le shooting qu’il dirige aux studios MEGArama. Il s’installe ensuite à Paris et change de métier.")] },
    en: { infos: [["Age", "34"], ["Official first name", "Théodore; “Teddy” for English speakers"], ["Origin", "Portland, Oregon"], ["Lives in", "Paris, since 2018"], ["Job", "Floor manager in a restaurant in the 11th; a photographer when he first arrived in Paris"], ["Partner (2018)", "Sophie Mitchell, make-up artist"]],
      bio: [
        b("The big brother.", "He helped Dylan settle in Paris and supports him without reservation: the night at the Californique, he recognises her at the bar and hugs her."),
        b("The matchmaker.", "He is the one who introduces Lucas to Lana, without warning either of them."),
        b("Photographer, 2018.", "He arrives in Paris in 2018 as a photographer, with his partner Sophie Mitchell. He doesn’t speak a word of French: Océane, Adrien’s cousin, interprets for him during the shoot he directs at the MEGArama studios. He then settles in Paris and changes careers.")] }
  };
  F.lucas = {
    fr: { infos: [["Âge", "32 ans"], ["Origine", "Marseille"], ["Métier", "Architecte d’intérieur indépendant"]],
      bio: [b("La rencontre.", "Ami de Théo, il fait la connaissance de Lana un soir dans un club. Théo les présente ; ils trinquent, dansent côte à côte, puis le slow.")] },
    en: { infos: [["Age", "32"], ["Origin", "Marseille"], ["Job", "Freelance interior architect"]],
      bio: [b("The meeting.", "A friend of Théo’s, he meets Lana one night at a club. Théo introduces them; they toast, dance side by side, then slow-dance.")] }
  };
  F.camille = {
    fr: { infos: [["Âge", "32 ans"], ["Vit à", "Paris"], ["Travail", "Chargée de recrutement (RH)"]],
      bio: [b("Le premier jour.", "Sourire facile, elle apporte un café à Lana puis l’invite à déjeuner. La peur recule."), b("Au bureau.", "Chargée de recrutement discrète : jean, baskets, sourire facile.")] },
    en: { infos: [["Age", "32"], ["Lives in", "Paris"], ["Job", "Recruitment officer (HR)"]],
      bio: [b("The first day.", "With an easy smile, she brings Lana a coffee and then invites her to lunch. The fear recedes."), b("At the office.", "A quiet recruitment officer: jeans, trainers, easy smile.")] }
  };
  F.vidal = {
    fr: { age: "55 ans", infos: [["Âge", "55 ans"], ["Origine", "Nantes"], ["Métier", "Manager"]], bio: [b("Nantes.", "Il vient de Nantes."), b("Christophe, 1991.", "Ancien apprenti des chantiers navals de Nantes, de dix ans le cadet de Patrick, il reprend lui aussi des études à Saint-Nazaire. Ils sont assis côte à côte en classe."), b("L’accueil.", "Il accueille Lana simplement, par son prénom, et la présente à Camille.")] },
    en: { age: "55 years old", infos: [["Age", "55"], ["Origin", "Nantes"], ["Job", "Manager"]], bio: [b("Nantes.", "He comes from Nantes."), b("Christophe, 1991.", "A former apprentice at the Nantes shipyards, ten years Patrick’s junior, he also goes back to school in Saint-Nazaire. They sit side by side in class."), b("The welcome.", "He welcomes Lana simply, by her first name, and introduces her to Camille.")] }
  };
  F.nicolas = {
    fr: { infos: [["Âge", "20 ans en 1999"], ["Alias", "Nikki"], ["Origine", "Nantes"], ["Vit à", "Bordeaux, dans son premier appartement"], ["Études", "IUT de Bordeaux (marketing), promotion 1999"], ["Véhicule", "Une Saab 9000 blanche (immatriculée en Loire-Atlantique), offerte pour le permis"]],
      bio: [
        b("Arrivée à Bordeaux.", "Automne 1999 : Nicolas quitte Nantes pour l’IUT de Bordeaux. Pour la première fois il vit seul, dans un immeuble des années 80 au-dessus d’une crêperie, pendant que le tramway est en chantier sous ses fenêtres."),
        b("Nikki.", "Il s’est déjà travesti en cachette : une garde-robe rangée dans un sac de randonnée, une perruque de magasin de farces. Nikki est le prénom qu’il se donne. Il ne cherche aucune transition médicale : il veut seulement savoir qui il est quand personne ne regarde."),
        b("Étudiant le jour.", "À l’IUT, Nicolas est juste Nicolas. Personne ne se doute de rien."),
        b("Bordeaux-Lac.", "La nuit, Nikki s’aventure jusqu’au grand parking du parc des expositions de Bordeaux-Lac, où les phares tournent autour de sa Saab. Regardée, désirée peut-être, elle se sent parfois réduite à une silhouette.")] },
    en: { infos: [["Age", "20 in 1999"], ["Alias", "Nikki"], ["Origin", "Nantes"], ["Lives in", "Bordeaux, in his first flat"], ["Studies", "Bordeaux technical institute (marketing), class of 1999"], ["Vehicle", "A white Saab 9000 (registered in Loire-Atlantique), a gift for passing his licence"]],
      bio: [
        b("Arriving in Bordeaux.", "Autumn 1999: Nicolas leaves Nantes for the technical institute in Bordeaux. For the first time he lives alone, in an 80s building above a crêperie, while a tramway is built under his windows."),
        b("Nikki.", "He has already cross-dressed in secret: a wardrobe kept in a hiking bag, a joke-shop wig. Nikki is the name he gives himself. He seeks no medical transition: he only wants to know who he is when nobody is looking."),
        b("A student by day.", "At the institute, Nicolas is just Nicolas. Nobody suspects anything."),
        b("Bordeaux-Lac.", "At night, Nikki ventures to the big car park of the Bordeaux-Lac exhibition centre, where headlights circle her Saab. Looked at, perhaps desired, she sometimes feels reduced to a silhouette.")] }
  };
  F["sophie-mitchell"] = {
    fr: { infos: [["Âge", "46 ans (38 ans en 2018)"], ["Origine", "Royaume-Uni"], ["Métier", "Maquilleuse"], ["Cheveux", "Roux, relevés en chignon désordonné"], ["Signe distinctif", "Sa ceinture de maquilleuse, pinceaux et rouges à lèvres"], ["Compagnon (2018)", "Théo, photographe"], ["Lieu du shooting (2018)", "Studios MEGArama Productions, Paris"]],
      bio: [b("Un métier, une passion.", "Maquilleuse britannique, à l’aise parmi les drag queens et les travestis, elle accueille chaque transformation avec le même enthousiasme."), b("Paris, 2018.", "Elle arrive à Paris avec son compagnon Théo, de douze ans son cadet. Clément, stagiaire dans un club, lui sert de guide et d’interprète ; elle lui propose un makeover et un shooting, et fait d’Adrien et de Clément Andréa et Océane. Le shooting a lieu aux studios MEGArama Productions, à Paris.")] },
    en: { infos: [["Age", "46 (38 in 2018)"], ["Origin", "United Kingdom"], ["Job", "Make-up artist"], ["Hair", "Red, in a messy bun"], ["Distinguishing feature", "Her make-up belt, brushes and lipsticks"], ["Partner (2018)", "Théo, photographer"], ["Shoot location (2018)", "MEGArama Productions studios, Paris"]],
      bio: [b("A job, a passion.", "A British make-up artist, at ease among drag queens and cross-dressers, she greets every transformation with the same enthusiasm."), b("Paris, 2018.", "She arrives in Paris with her partner Théo, twelve years her junior. Clément, an intern at a club, serves as her guide and interpreter; she offers him a makeover and a shoot, and turns Adrien and Clément into Andréa and Océane. The shoot takes place at the MEGArama Productions studios in Paris.")] }
  };
  F.nadine = {
    fr: { infos: [["Âge", "34 ans en 1991"], ["Métier", "Coiffeuse"], ["Vit à", "Saint-Nazaire (en 1991)"], ["Voisin", "Patrick, juste en face sur le palier"]],
      bio: [b("La voisine.", "Coiffeuse, elle habite en face de Patrick, sur le même palier. Bienveillante et malicieuse, elle ramasse le foulard tombé de son carton sans lui faire honte.")] },
    en: { infos: [["Age", "34 in 1991"], ["Job", "Hairdresser"], ["Lives in", "Saint-Nazaire (in 1991)"], ["Neighbour", "Patrick, right across the landing"]],
      bio: [b("The neighbour.", "A hairdresser, she lives across from Patrick on the same landing. Kind and mischievous, she picks up the scarf that fell out of his box without making him feel ashamed.")] }
  };
})();
