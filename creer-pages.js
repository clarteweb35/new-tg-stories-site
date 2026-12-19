// Facultatif (nécessite Node) : crée les pages d'aperçu histoires/<id>/index.html pour les réseaux sociaux.
// Usage : node creer-pages.js   (à relancer après avoir ajouté un roman-photo dans js/data.js)
// Chaque page porte le titre, la description et l'image que les réseaux affichent, puis renvoie vers le lecteur.
const fs = require("fs"), path = require("path");
global.window = {}; require("./js/data.js");
const S = window.SITE, base = S.urlSite;
const e = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
let n = 0;
for (const r of S.romans) {
  if (!r.id) continue;
  const url = base + "histoires/" + r.id + "/", image = base + r.couverture, titre = r.titre + " — New TG Stories";
  const html = `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${e(titre)}</title>
<meta name="description" content="${e(r.description)}">
<link rel="canonical" href="${e(url)}">
<meta property="og:site_name" content="New TG Stories"><meta property="og:type" content="article"><meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${e(r.titre)}"><meta property="og:description" content="${e(r.description)}">
<meta property="og:url" content="${e(url)}"><meta property="og:image" content="${e(image)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${e(r.titre)}"><meta name="twitter:description" content="${e(r.description)}"><meta name="twitter:image" content="${e(image)}">
<meta http-equiv="refresh" content="0;url=../../#${e(r.id)}">
<link rel="stylesheet" href="../../css/style.css"></head>
<body><main class="legal"><h1>${e(r.titre)}</h1><p>${e(r.description)}</p><p><a href="../../#${e(r.id)}">Lire le roman-photo</a></p></main></body></html>
`;
  const dossier = path.join(__dirname, "histoires", r.id);
  fs.mkdirSync(dossier, { recursive: true });
  fs.writeFileSync(path.join(dossier, "index.html"), html);
  n++;
}
console.log(n + " pages créées dans histoires/");
