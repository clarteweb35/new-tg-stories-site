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

// M. Vidal vient de Nantes ; apprenti aux chantiers navals, il a connu Patrick, son aîné de dix ans
(() => {
  const trouver = id => window.SITE.personnages.find(x => x.id === id), en = window.SITE.personnagesEn;
  const vidal = trouver("vidal"), patrick = trouver("patrick");
  vidal.infos.splice(1, 0, ["Origine", "Nantes"]);
  en.vidal.infos.splice(1, 0, ["Origin", "Nantes"]);
  vidal.bio.unshift({ titre: "Nantes.", texte: "Il vient de Nantes. Jeune apprenti aux chantiers navals, il a connu Patrick, son aîné de dix ans." });
  en.vidal.bio.unshift({ titre: "Nantes.", texte: "He comes from Nantes. As a young apprentice at the shipyards, he got to know Patrick, ten years his senior." });
  patrick.bio[0].texte += " Il a connu M. Vidal, de dix ans son cadet, aux chantiers navals.";
  en.patrick.bio[0].texte += " He knew Mr Vidal, ten years his junior, at the shipyards.";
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
