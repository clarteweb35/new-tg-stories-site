// Langue des pages dynamiques (accueil et lecteur) : français par défaut, anglais si <html lang="en">.
// Une seule source : data/04b_romans_en.js pour les textes des histoires, et la table ci-dessous pour l'interface.
(() => {
  const en = document.documentElement.lang === "en";
  window.LANG_EN = en;
  const D = {
    "Les films arrivent bientôt.": "Films are coming soon.", "Lire la vidéo": "Watch the video", "Vidéo générée par IA": "AI-generated video",
    "Les romans-photos arrivent bientôt.": "Photo stories are coming soon.", "Couverture de « {0} »": "Cover of “{0}”", "{0} planches": "{0} pages",
    "Généré par IA": "AI-generated", "📖 Lire l’histoire": "📖 Read the story", "Lire l’histoire": "Read the story", "Roman-photo · {0} planches": "Photo story · {0} pages",
    "Au hasard": "At random", "Lire l’histoire à partir de cette photo": "Read the story from this photo", "🎲 Une autre photo": "🎲 Another photo",
    "Image générée par IA. ": "AI-generated image. ", "Photo {0} sur {1}": "Photo {0} of {1}", "La suite": "Next", "Titre": "Title", "Partager l’histoire": "Share the story", "Copier le lien": "Copy link", "Partager…": "Share…", "Lire l’histoire ›": "Read the story ›", "{0} sur {1}": "{0} of {1}",
    "⏸ Pause": "⏸ Pause", "▶ Lecture auto": "▶ Autoplay", "Image générée par IA": "AI-generated image",
    "Tournez le téléphone pour lire en grand": "Rotate your phone to read full size",
    "Zoom et enregistrement": "Zoom and save", "Agrandir la photo": "Zoom in", "Réduire la photo": "Zoom out", "Enregistrer la photo": "Save the photo",
    "Lien de l’histoire copié.": "Story link copied.", "Lien de la planche {0} copié.": "Page {0} link copied."
  };
  window.tr = (fr, ...v) => (en && D[fr] || fr).replace(/\{(\d)\}/g, (m, k) => v[k]);
  const S = window.SITE;
  if (en && S && S.en) {
    // La page anglaise vit dans en/ : les chemins d'images (relatifs à la racine) remontent d'un cran.
    const P = s => (!s || /^(https?:|\/|\.\.\/)/.test(s)) ? s : "../" + s;
    S.accroche = S.en.accroche;
    S.romans.forEach(r => { r.couverture = P(r.couverture); r.planches.forEach(p => { p.image = P(p.image); if (p.photo) p.photo = P(p.photo); }); });
    (S.personnages || []).forEach(p => { if (p.vignette) p.vignette = P(p.vignette); });
    if (S.bientot) S.bientot.titre = S.bientot.titreEn;
    S.films.forEach((f, k) => Object.assign(f, (S.en.films || [])[k] || {}));
    S.romans.forEach(r => {
      const x = (S.en.romans || {})[r.id];
      if (x) { r.titre = x.titre; r.description = x.description; }
      r.planches.forEach(p => { if (p.altEn) p.alt = p.altEn; });
    });
  }
})();
