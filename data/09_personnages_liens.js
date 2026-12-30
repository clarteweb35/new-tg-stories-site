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
    { nom: "Patrick", role: "Chargé de TP de marketing", texte: "38 ans en 1999, nantais comme Nicolas. Une parenthèse avant son retour à la maintenance industrielle.", liens: "Enseigne à Nicolas à l’IUT." },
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
  c.bio = (c.bio || []).concat({ titre: "Kristina.", texte: "Ancienne mannequin, d’origine serbe, elle défilait à Paris vers 1990. Sa grossesse, à 18 ans, a mis un terme à sa carrière. Son nom de naissance est Kristina Kovačević ; en France, tout le monde l’appelle Christiane." });
  cEn.bio = (cEn.bio || []).concat({ titre: "Kristina.", texte: "A former model of Serbian origin, she walked the runways in Paris around 1990. Her pregnancy, at 18, put an end to her career. Her birth name is Kristina Kovačević; in France, everyone calls her Christiane." });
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

// Kristina jeune, mannequin de défilé (vers 1990)
(() => {
  const S = window.SITE, c = S.personnages.find(x => x.id === "christiane"), en = S.personnagesEn.christiane;
  c.photos.push({ src: "personnages/kristina-defile.jpg", alt: "Portrait de Kristina à 20 ans en mannequin de défilé, chignon lisse, grands anneaux argentés", legende: "Kristina, mannequin, vers 1990" },
                { src: "personnages/kristina-defile-pied.jpg", alt: "Kristina à 20 ans sur un podium, longue robe noire en satin à fente", legende: "Kristina sur le podium, vers 1990" });
  en.photos = (en.photos || []).concat({ alt: "Portrait of Kristina at 20 as a runway model, sleek bun, large silver hoops", legende: "Kristina, model, c. 1990" },
                                      { alt: "Kristina at 20 on the runway, long black satin gown with a slit", legende: "Kristina on the runway, c. 1990" });
})();

// Kristina en robe de soirée (vers 1990)
(() => {
  const S = window.SITE, c = S.personnages.find(x => x.id === "christiane"), en = S.personnagesEn.christiane;
  c.photos.push({ src: "personnages/kristina-soiree.jpg", alt: "Portrait de Kristina à 20 ans, chignon souple, longues boucles d’oreilles dorées, regard par-dessus l’épaule", legende: "Kristina en soirée, vers 1990" },
                { src: "personnages/kristina-soiree-pied.jpg", alt: "Kristina à 20 ans descendant un escalier de marbre, longue robe de soie vert émeraude dos nu", legende: "Kristina, robe de soirée, vers 1990" });
  en.photos = (en.photos || []).concat({ alt: "Portrait of Kristina at 20, loose bun, long gold earrings, looking over her shoulder", legende: "Kristina at a gala, c. 1990" },
                                      { alt: "Kristina at 20 coming down a marble staircase in a long open-back emerald silk gown", legende: "Kristina, evening gown, c. 1990" });
})();

// Kristina, book de studio (vers 1990)
(() => {
  const S = window.SITE, c = S.personnages.find(x => x.id === "christiane"), en = S.personnagesEn.christiane;
  c.photos.push({ src: "personnages/kristina-book.jpg", alt: "Portrait de Kristina à 20 ans pour son book, cheveux blonds lâchés, grands anneaux argentés, taches de rousseur", legende: "Kristina, book, vers 1990" },
                { src: "personnages/kristina-book-pied.jpg", alt: "Kristina à 20 ans en pied pour son book, body noir et escarpins, fond gris", legende: "Kristina, book, en pied" });
  en.photos = (en.photos || []).concat({ alt: "Portrait of Kristina at 20 for her modelling book, loose blonde hair, large silver hoops, freckles", legende: "Kristina, modelling book, c. 1990" },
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

// Christiane : mère célibataire à Saint-Nazaire, elle rencontre Patrick puis l’épouse
(() => {
  const S = window.SITE, c = S.personnages.find(x => x.id === "christiane"), en = S.personnagesEn.christiane;
  c.bio.push({ titre: "Patrick.", texte: "Mère célibataire à Saint-Nazaire au début des années 1990, elle est cliente et amie d’une coiffeuse du quartier. C’est là qu’elle rencontre Patrick. Ils sortent ensemble, puis se marient." });
  en.bio = (en.bio || []).concat({ titre: "Patrick.", texte: "A single mother in Saint-Nazaire in the early 1990s, she is a client and friend of a local hairdresser. That is where she meets Patrick. They start going out, and later marry." });
})();

// ===== Roman-photo « Nadine, la voisine (1991) » : Nadine (nouvelle fiche), Patrick et Christophe Vidal en 1991 =====
(() => {
  const S = window.SITE, ID = "patrick-nadine-1991";
  const pa = S.personnages.find(x => x.id === "patrick"), paEn = S.personnagesEn.patrick;
  const vi = S.personnages.find(x => x.id === "vidal"), viEn = S.personnagesEn.vidal;
  S.personnages.push({
    id: "nadine", nom: "Nadine", age: "34 ans en 1991", accroche: "La coiffeuse du palier d’en face.",
    vignette: "personnages/nadine.jpg",
    photos: [
      { src: "personnages/nadine.jpg", alt: "Portrait de Nadine, cheveux auburn permanentés, créoles dorées, sourire chaleureux", legende: "Nadine" },
      { src: "personnages/nadine-pied.jpg", alt: "Nadine en pied, blouse noire de coiffeuse, peigne et ciseaux dans la poche", legende: "En blouse de coiffeuse" }
    ],
    infos: [["Âge", "34 ans en 1991"], ["Métier", "Coiffeuse"], ["Vit à", "Saint-Nazaire (en 1991)"], ["Voisin", "Patrick, juste en face sur le palier"]],
    bio: [
      { titre: "La voisine.", texte: "Coiffeuse, elle habite en face de Patrick, sur le même palier. Bienveillante et malicieuse, elle ramasse le foulard tombé de son carton sans lui faire honte." },
      { titre: "Chez elle.", texte: "Un studio chaleureux aux murs roses fleuris, avec une coiffeuse à miroir, des têtes à perruques et un coin café." }
    ],
    histoires: [ID], carrousel: [], autres: []
  });
  S.personnagesEn.nadine = {
    accroche: "The hairdresser across the landing.", age: "34 in 1991",
    photos: [
      { alt: "Portrait of Nadine, permed auburn hair, gold hoop earrings, warm smile", legende: "Nadine" },
      { alt: "Nadine full length, black hairdresser’s smock, comb and scissors in the pocket", legende: "In her hairdresser’s smock" }
    ],
    infos: [["Age", "34 in 1991"], ["Job", "Hairdresser"], ["Lives in", "Saint-Nazaire (in 1991)"], ["Neighbour", "Patrick, right across the landing"]],
    bio: [
      { titre: "The neighbour.", texte: "A hairdresser, she lives across from Patrick on the same landing. Kind and mischievous, she picks up the scarf that fell out of his box without making him feel ashamed." },
      { titre: "At home.", texte: "A cosy studio with flowery pink wallpaper, a dressing table with a lit mirror, wig heads and a coffee corner." }
    ],
    autres: []
  };
  S.grille.push("nadine");
  pa.histoires = (pa.histoires || []).concat(ID); vi.histoires = (vi.histoires || []).concat(ID);
  pa.photos.push({ src: "personnages/patrick-1991.jpg", alt: "Patrick à 30 ans au volant de sa Renault 5, veste en jean, cheveux bouclés", legende: "Patrick en 1991" });
  paEn.photos = (paEn.photos || []).concat({ alt: "Patrick at 30 at the wheel of his Renault 5, denim jacket, curly hair", legende: "Patrick in 1991" });
  pa.bio.push({ titre: "Saint-Nazaire, 1991.", texte: "À 30 ans, il reprend des études (BTS de maintenance industrielle) et emménage dans un studio de Saint-Nazaire. Le jour de son arrivée, il croise sa voisine Nadine, coiffeuse, sur le palier." });
  paEn.bio = (paEn.bio || []).concat({ titre: "Saint-Nazaire, 1991.", texte: "At 30, he goes back to school (industrial maintenance diploma) and moves into a studio in Saint-Nazaire. On the day he arrives, he runs into his neighbour Nadine, a hairdresser, on the landing." });
  vi.photos.push({ src: "personnages/vidal-1991.jpg", alt: "Christophe Vidal à 20 ans, cheveux bruns courts, tee-shirt beige, en classe", legende: "Christophe, en 1991" });
  viEn.photos = (viEn.photos || []).concat({ alt: "Christophe Vidal at 20, short dark hair, beige T-shirt, in class", legende: "Christophe, in 1991" });
  vi.bio.push({ titre: "Christophe, 1991.", texte: "Ancien apprenti des chantiers navals de Nantes, de dix ans le cadet de Patrick, il reprend lui aussi des études à Saint-Nazaire. Ils sont assis côte à côte en classe." });
  viEn.bio = (viEn.bio || []).concat({ titre: "Christophe, 1991.", texte: "A former apprentice at the Nantes shipyards, ten years Patrick’s junior, he also goes back to school in Saint-Nazaire. They sit side by side in class." });
})();
