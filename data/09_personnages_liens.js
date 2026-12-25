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
  bio("camille", "En vacances à Pattaya, elle rencontre sur la plage un homme calme, sans perruque ni maquillage : Gabriel. C’est au cabaret qu’elle découvre la reine de scène. Leur histoire d’amour commence là.", "On holiday in Pattaya, she met a quiet man on the beach, with no wig and no make-up: Gabriel. Only at the cabaret did she discover the stage queen. Their love story began there.");
  bio("gabriel", "Engagé pour un show à Pattaya, il rencontre Camille sur la plage, hors drag. Elle tombe amoureuse de l’homme avant de découvrir l’artiste.", "Booked for a show in Pattaya, he met Camille on the beach, out of drag. She fell for the man before discovering the artist.");
  bio("theo", "Il accompagne Gabriel à Pattaya. Pendant que son ami et Camille tombent amoureux, il remarque Ploy dans les coulisses du cabaret et découvre qu’aimer est autre chose que soutenir son frère.", "He went to Pattaya with Gabriel. While his friend and Camille were falling in love, he noticed Ploy backstage at the cabaret and found that loving someone is not the same as supporting his brother.");
  const r = (role, texte, liens) => ({ role, texte, liens });
  autour("camille", "gabriel", "Gabriel", r("Son histoire d’amour", "Rencontré sur la plage à Pattaya, hors drag.", "Elle découvre ensuite la reine de scène."), r("Her love story", "Met on the beach in Pattaya, out of drag.", "She discovered the stage queen later."));
  autour("gabriel", "camille", "Camille", r("Son histoire d’amour", "Rencontrée sur la plage à Pattaya.", "Elle a aimé l’homme avant de connaître l’artiste."), r("His love story", "Met on the beach in Pattaya.", "She loved the man before knowing the artist."));
  autour("camille", "theo", "Théo", r("À Pattaya aussi", "Il était là pendant ces vacances.", "Frère de Dylan."), r("Also in Pattaya", "He was there on that holiday.", "Dylan’s brother."));
  autour("theo", "camille", "Camille", r("Rencontrée à Pattaya", "Collègue de son frère Dylan.", "A rencontré Gabriel pendant ces vacances."), r("Met in Pattaya", "His brother Dylan’s colleague.", "Met Gabriel on that holiday."));
  autour("theo", "gabriel", "Gabriel", r("À Pattaya aussi", "Présent lors des mêmes vacances.", "A rencontré Camille là-bas."), r("Also in Pattaya", "There on the same holiday.", "Met Camille there."));
  autour("gabriel", "theo", "Théo", r("À Pattaya aussi", "Présent lors des mêmes vacances.", "Frère de Dylan."), r("Also in Pattaya", "There on the same holiday.", "Dylan’s brother."));
})();

// Ploy (Ploynaphat) Wattana, rencontrée par Théo au cabaret de Pattaya
window.SITE.personnages.push({
  id: "ploy", nom: "Ploy Wattana", age: "27 ans", accroche: "Costumière le jour, danseuse les soirs de spectacle.", vignette: "personnages/ploy.jpg",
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
  id: "nicolas", nom: "Nicolas", age: "20 ans (en 1999)", accroche: "Étudiant nantais à Bordeaux, il découvre Nikki, son autre lui.", vignette: "personnages/nicolas.jpg",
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
    { nom: "Petra", role: "L’amie d’Emma", texte: "Britannique, trans, amie proche d’Emma.", liens: "Guide Nikki dans ses premières sorties." },
    { nom: "Jenny", role: "La sœur d’Emma", texte: "Sœur cisgenre d’Emma.", liens: "" }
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
    { role: "Emma’s friend", texte: "British, trans, a close friend of Emma.", liens: "Guides Nikki on her first nights out." },
    { role: "Emma’s sister", texte: "Emma’s cisgender sister.", liens: "" }
  ]
};

// Dans les blocs « Autour de … », chaque nom qui a une fiche devient un lien
window.SITE.personnages.forEach(p => (p.autres || []).forEach(a => { const f = window.SITE.personnages.find(x => x.nom === a.nom || x.nom === a.nom + " Le Goff"); if (f) a.fiche = f.id; }));
