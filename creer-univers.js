// Page « Univers » non répertoriée : arbre des relations, toutes les fiches et toutes les histoires (publiées ou à venir).
// Appelée par creer-pages.js avec les données COMPLÈTES (FULL) ; le site public n'en contient rien (voir creer-pages.js).
const fs = require("fs"), path = require("path");
module.exports = (FULL, { base, NOM, e, publies, racine }) => {
  const dir = FULL.universDossier; if (!dir) return null;
  fs.mkdirSync(path.join(racine, dir), { recursive: true });
  // Données de l'arbre, chargées seulement par cette page (js/fiche.js lit window.SITE.arbre)
  fs.writeFileSync(path.join(racine, dir, "univers-data.js"), "// FICHIER GÉNÉRÉ par creer-pages.js (page Univers non répertoriée)\nwindow.SITE = " + JSON.stringify({ arbre: FULL.arbre }) + ";\n");
  const nomDe = id => (FULL.personnages.find(p => p.id === id) || {}).nom || id;
  const pre = "../";
  const histoiresPubliees = FULL.romans.map(r => `<li><a href="${pre}histoires/${e(r.id)}/">${e(r.titre)}</a> <span class="statut ok">publiée</span> · ${(FULL.personnages.filter(p => (p.histoires || []).includes(r.id) || (p.carrousel || []).some(c => c.roman === r.id)).map(p => e(p.nom))).join(", ")}</li>`).join("\n");
  const bd = FULL.bd ? `<li><a href="${pre}bd.html">${e(FULL.bd.titre)}</a> <span class="statut ok">publiée</span> · ${e(nomDe(FULL.bd.fiche))}</li>` : "";
  const aVenir = (FULL.histoiresAVenir || []).map(h => `<li><strong>${e(h.titre)}</strong> <span class="statut">à venir</span>${h.personnages ? " · " + h.personnages.map(i => e(nomDe(i))).join(", ") : ""}${h.resume ? `<br>${e(h.resume)}` : ""}</li>`).join("\n");
  const fiche = p => {
    const fig = f => `<figure><img loading="lazy" width="360" height="480" alt="${e(f.alt)}" src="${pre}${e(f.src)}"><figcaption>${e(f.legende)}</figcaption></figure>`;
    const photos = (p.photos || []).map(fig).join("")
      + (p.documents || []).map(fig).join("")
      + [p.galerie, p.galerie2].filter(Boolean).map(g => g.photos.map(f => `<figure><img loading="lazy" width="270" height="360" alt="${e(f.fr)}" src="${pre}${e(f.src)}"><figcaption>${e(f.fr)}</figcaption></figure>`).join("")).join("")
      + (p.carrousel || []).map(c => `<figure><img loading="lazy" width="270" height="360" alt="${e(p.nom)}" src="${pre}${e(c.image)}"><figcaption>${e(c.roman)}</figcaption></figure>`).join("");
    const hist = (p.histoires || []).map(id => { const r = FULL.romans.find(x => x.id === id); return r ? `<a href="${pre}histoires/${e(r.id)}/">${e(r.titre)}</a>` : ""; }).filter(Boolean);
    const histHtml = hist.length ? `<p><strong>Histoires publiées :</strong> ${hist.join(" · ")}</p>` : "";
    const bio = (p.bio || []).map(t => typeof t === "string" ? `<p>${e(t)}</p>` : `<p><strong>${e(t.titre)}</strong> ${e(t.texte)}</p>`).join("\n");
    const infos = (p.infos || []).length ? `<dl class="fiche">${p.infos.map(([k, v]) => `<dt>${e(k)}</dt><dd>${e(v)}</dd>`).join("")}</dl>` : "";
    const autres = (p.autres || []).length ? `<h4>Proches</h4><ul>${p.autres.map(x => `<li><strong>${e(x.nom || x.role || "")}</strong>${x.role && x.nom ? " (" + e(x.role) + ")" : ""} : ${e(x.texte || "")}${x.liens ? " <em>" + e(x.liens) + "</em>" : ""}</li>`).join("")}</ul>` : "";
    return `<details id="fiche-${e(p.id)}"><summary><strong>${e(p.nom)}</strong>${p.alias ? " · " + e(p.alias) : ""} <span class="statut${publies.has(p.id) ? " ok" : ""}">${publies.has(p.id) ? "fiche publique" : "fiche non publiée"}</span></summary>
${publies.has(p.id) ? `<p><a href="${pre}personnage/${e(p.id)}/">→ Voir la fiche publiée</a> · <a href="${pre}en/personnage/${e(p.id)}/">EN</a></p>` : ""}
<p class="acc">${e(p.accroche || "")}</p>
<div class="perso-photos">${photos}</div>
${histHtml}
${bio}
${infos}
${autres}
</details>`;
  };
  const html = `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'">
<meta name="robots" content="noindex,nofollow,noarchive,nosnippet">
<meta name="referrer" content="no-referrer">
<title>Univers (non répertorié) — ${e(NOM)}</title>
<meta name="description" content="Page de travail non répertoriée : relations entre les personnages et histoires.">
<link rel="canonical" href="${e(base + dir + "/")}">
<link rel="stylesheet" href="${pre}css/style.css"></head>
<body class="univers">
<header><a class="logo" href="${pre}">${e(NOM)}</a></header>
<main class="legal">
<h1>Univers de ${e(NOM)}</h1>
<p class="notice-ia">Page non répertoriée : accessible seulement par le nom du site en pied de page, absente du sitemap, de llms.txt et de l’API, interdite aux moteurs de recherche. Ne pas partager l’adresse.</p>
<h2>Histoires</h2>
<ul class="histoires-univers">
${histoiresPubliees}
${bd}
${aVenir}
</ul>
${(FULL.histoiresAVenir || []).length ? "" : "<p class=\"maj\">Aucune histoire à venir saisie : à ajouter dans data/15_univers.js (histoiresAVenir).</p>"}
<h2>Arbre des relations</h2>
<div class="arbre" data-perso="" data-ancre="1"></div>
<h2>Personnages (${FULL.personnages.length})</h2>
${FULL.personnages.map(fiche).join("\n")}
</main>
<script src="univers-data.js"></script><script src="${pre}js/fiche.js"></script>
</body></html>
`;
  fs.writeFileSync(path.join(racine, dir, "index.html"), html);
  return dir;
};
