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
    { id: "lana-premier-jour-au-bureau", debut: 49, fiches: ["dylan", "camille", "vidal"] },
    { id: "patrick-nadine-1991", debut: 22, fiches: ["patrick", "nadine", "vidal"] }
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
    { id: "laurence-sous-les-plumes", planches: { 42: { fiches: ["laurence", "bruno"], bas: true }, 43: { liens: "etendu", bas: true, fin: true } } },
    { id: "patrick-nadine-1991", planches: { 22: { liens: "etendu", bas: true }, 23: { fiches: ["patrick", "nadine", "vidal"], bas: true }, 24: { fin: true } } }
  ];
  marques.forEach(({ id, planches }) => {
    const r = window.SITE.romans.find(x => x.id === id); if (!r) return;
    Object.keys(planches).forEach(n => Object.assign(r.planches[n - 1], planches[n]));
  });
})();
