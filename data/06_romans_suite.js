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
