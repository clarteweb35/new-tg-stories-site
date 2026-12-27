// Cartes noires de fin de roman (créées par creer-cartes-fin.js) :
//   1. liens (Fanvue, MYM, page du roman, YouTube, Instagram)  2. personnages du roman  3. page noire au logo nyxswap
// `fin: true` : dernière carte, le lecteur n'ajoute pas l'écran de fin générique.
(() => {
  const fins = [
    { id: "elle-est-rentree-plus-tot-v3", debut: 36, fiches: ["andrea", "julie", "malik"] }
  ];
  fins.forEach(({ id, debut, fiches }) => {
    const r = window.SITE.romans.find(x => x.id === id); if (!r) return;
    const img = k => "romans/" + id + "/" + String(debut + k).padStart(3, "0") + ".jpg";
    r.planches.push(
      { image: img(0), alt: "Carte noire : plus d’histoires, de vidéos et de coulisses.", altEn: "Black card: more stories, videos and behind the scenes.", liens: "etendu" },
      { image: img(1), alt: "Carte noire : les personnages de ce roman.", altEn: "Black card: the characters of this novel.", fiches },
      { image: img(2), alt: "Carte noire avec le logo Nyxswap.", altEn: "Black card with the Nyxswap logo.", fin: true }
    );
  });
})();

// Romans dont les cartes de fin font partie de la séquence d'origine (images déjà numérotées) :
// on pose seulement les marques du lecteur sur les planches voulues (n° de planche, à partir de 1).
//   liens: "etendu" = boutons Fanvue, MYM, page du roman, YouTube, Instagram ; fiches = un bouton par fiche personnage ; fin: true = pas d'écran de fin générique.
(() => {
  const marques = [
    { id: "clement-j-ai-une-proposition", planches: { 49: { liens: "etendu" }, 50: { fiches: ["clement", "andrea", "sophie-mitchell", "theo", "laurence"], fin: true } } },
    { id: "laurence-sous-les-plumes", planches: { 41: { fiches: ["laurence", "bruno"] }, 42: { liens: "etendu", fin: true } } }
  ];
  marques.forEach(({ id, planches }) => {
    const r = window.SITE.romans.find(x => x.id === id); if (!r) return;
    Object.keys(planches).forEach(n => Object.assign(r.planches[n - 1], planches[n]));
  });
})();
