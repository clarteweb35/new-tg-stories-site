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
