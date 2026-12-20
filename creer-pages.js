// Génère tout ce qui doit exister « en dur » dans le HTML pour le référencement (Google, Bing, robots d'IA).
// Nécessite Node. Usage : node creer-pages.js   (à relancer après toute modification de js/data.js)
//
// Il produit :
//   - le contenu de l'accueil (titre, accroche, cartes films et romans-photos, JSON-LD) entre les repères <!--GEN:...-->
//   - une vraie page par histoire : histoires/<id>/index.html (texte, légendes, liens, données structurées)
//   - robots.txt, sitemap.xml et llms.txt
const fs = require("fs"), path = require("path");
global.window = {}; require("./js/data.js");
const S = window.SITE, base = S.urlSite, fanvue = S.fanvue;
const e = s => String(s ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const json = o => JSON.stringify(o).replace(/</g, "\\u003c");
const ecrire = (f, t) => fs.writeFileSync(path.join(__dirname, f), t);
const aujourdhui = new Date().toISOString().slice(0, 10);
const NOM = S.titre, DESC_SITE = "Films et romans-photos de fiction réalisés par IA. Personnages fictifs et adultes.";
const romans = S.romans.filter(r => r.id);
const legendes = r => r.planches.map(p => p.legende || p.alt).filter(Boolean);

// ---------- 1. Accueil : remplace les blocs <!--GEN:nom-->...<!--/GEN--> de index.html ----------
const filmsHtml = S.films.map((f, i) => {
  const id = encodeURIComponent(f.id);
  return `<article class="card"><a class="media${f.vertical ? " vertical" : ""}" href="https://www.youtube.com/watch?v=${id}" data-yt="${id}" title="Lire la vidéo"><img ${i === 0 ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} alt="${e(f.titre)}" src="https://img.youtube.com/vi/${id}/hqdefault.jpg"><span class="ia-tag">Vidéo générée par IA</span><span class="play">▶</span></a><div class="body"><h3>${e(f.titre)}</h3><p>${e(f.description)}</p></div></article>`;
}).join("\n");

const romansHtml = romans.map(r =>
  `<article class="card"><a class="media portrait" href="histoires/${e(r.id)}/" data-id="${e(r.id)}" title="Lire l’histoire"><img loading="lazy" alt="Couverture de « ${e(r.titre)} »" src="${e(r.couverture)}"><span class="badge">${r.planches.length} planches</span><span class="ia-tag">Généré par IA</span><span class="play">📖 Lire l’histoire</span></a><div class="body"><h3><a href="histoires/${e(r.id)}/">${e(r.titre)}</a></h3><p>${e(r.description)}</p></div></article>`
).join("\n");

const nbPlanches = romans.reduce((n, r) => n + r.planches.length, 0);
const statsHtml = `<ul class="stats" aria-label="Le site en chiffres"><li><b data-n="${romans.length}">${romans.length}</b><span>romans-photos</span></li><li><b data-n="${nbPlanches}">${nbPlanches}</b><span>planches</span></li><li><b data-n="${S.films.length}">${S.films.length}</b><span>films</span></li><li><b>100 %</b><span>fiction</span></li></ul>\n<p class="notice-ia">🤖 Toutes les images et vidéos de ce site sont générées par intelligence artificielle, sous la direction artistique et la mise en scène de l’éditeur du site. Les personnages sont fictifs.</p>`;
const une = romans.find(r => r.id === S.alaune) || romans[0];
const uneHtml = une ? `\n<h2>À la une</h2>\n<article class="featured"><a class="media" href="histoires/${e(une.id)}/" data-id="${e(une.id)}" title="Lire l’histoire"><img loading="eager" alt="Couverture de « ${e(une.titre)} »" src="${e(une.couverture)}"><span class="badge">À la une</span><span class="ia-tag">Généré par IA</span></a><div class="body"><p class="kicker">Roman-photo · ${une.planches.length} planches</p><h3>${e(une.titre)}</h3><p>${e(une.description)}</p><p class="actions"><a class="cta big" href="histoires/${e(une.id)}/" data-id="${e(une.id)}">Lire l’histoire</a> <a class="cta big ghost" data-fanvue target="_blank" rel="noopener noreferrer">Plus de contenus sur Fanvue</a> <a class="cta big ghost" data-mym target="_blank" rel="noopener noreferrer">MYM</a></p></div></article>\n` : "";
const accueilJsonLd = `<script type="application/ld+json">${json({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": base + "#site", url: base, name: NOM, description: DESC_SITE, inLanguage: "fr-FR" },
    {
      "@type": "CollectionPage", "@id": base + "#page", url: base, name: NOM + " — films et romans-photos de fiction réalisés par IA",
      description: DESC_SITE, inLanguage: "fr-FR", isPartOf: { "@id": base + "#site" },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: romans.map((r, i) => ({ "@type": "ListItem", position: i + 1, url: base + "histoires/" + r.id + "/", name: r.titre }))
      }
    }
  ]
})}</script>`;

let index = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const remplacer = (nom, contenu) => {
  const re = new RegExp(`<!--GEN:${nom}-->[\\s\\S]*?<!--/GEN-->`);
  if (!re.test(index)) throw new Error("Repère <!--GEN:" + nom + "--> introuvable dans index.html");
  index = index.replace(re, () => `<!--GEN:${nom}-->${contenu}<!--/GEN-->`);
};
remplacer("titre", e(NOM));
remplacer("accroche", e(S.accroche));
remplacer("stats", statsHtml);
remplacer("alaune", uneHtml);
remplacer("films", "\n" + filmsHtml + "\n");
remplacer("romans", "\n" + romansHtml + "\n");
remplacer("jsonld", accueilJsonLd);
ecrire("index.html", index);

// ---------- 2. Une vraie page par histoire ----------
const entete = (prefixe) => `<header><a class="logo" href="${prefixe}">${e(NOM)}</a><a class="nav" href="${prefixe}#romans">Romans-photos</a><a class="nav" href="${prefixe}a-propos.html">À propos</a><a class="cta" href="${e(fanvue)}" target="_blank" rel="noopener noreferrer">Fanvue</a>${S.mym ? `<a class="cta" href="${e(S.mym)}" target="_blank" rel="noopener noreferrer">MYM</a>` : ""}</header>`;
const pied = (prefixe) => `<footer>© ${e(NOM)} · Œuvres de fiction, personnages fictifs et adultes. · <a href="${prefixe}a-propos.html">À propos</a> · <a href="${e(fanvue)}" target="_blank" rel="noopener noreferrer">Fanvue</a>${S.mym ? ` · <a href="${e(S.mym)}" target="_blank" rel="noopener noreferrer">MYM</a>` : ""} · <a href="${prefixe}mentions-legales.html">Mentions légales</a></footer>`;

let n = 0;
for (const r of romans) {
  const url = base + "histoires/" + r.id + "/", image = base + r.couverture, titre = r.titre + " — " + NOM;
  const lignes = legendes(r);
  const autres = romans.filter(x => x.id !== r.id).map(x => `<li><a href="../${e(x.id)}/">${e(x.titre)}</a></li>`).join("");
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork", "@id": url + "#oeuvre", url, name: r.titre, description: r.description, image,
        genre: "Roman-photo", inLanguage: "fr-FR", isPartOf: { "@type": "WebSite", name: NOM, url: base },
        publisher: { "@type": "Organization", name: NOM, url: base }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: base },
          { "@type": "ListItem", position: 2, name: "Romans-photos", item: base + "#romans" },
          { "@type": "ListItem", position: 3, name: r.titre, item: url }
        ]
      }
    ]
  };
  const html = `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${e(titre)}</title>
<meta name="description" content="${e(r.description)}">
<meta name="rating" content="adult">
<link rel="canonical" href="${e(url)}">
<meta property="og:site_name" content="${e(NOM)}"><meta property="og:type" content="article"><meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${e(r.titre)}"><meta property="og:description" content="${e(r.description)}">
<meta property="og:url" content="${e(url)}"><meta property="og:image" content="${e(image)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${e(r.titre)}"><meta name="twitter:description" content="${e(r.description)}"><meta name="twitter:image" content="${e(image)}">
<script type="application/ld+json">${json(ld)}</script>
<link rel="stylesheet" href="../../css/style.css"></head>
<body>
${entete("../../")}
<main class="legal histoire">
<nav class="fil" aria-label="Fil d’Ariane"><a href="../../">Accueil</a> › <a href="../../#romans">Romans-photos</a> › ${e(r.titre)}</nav>
<h1>${e(r.titre)}</h1>
<p>${e(r.description)}</p>
<p class="notice-ia">🤖 Images générées par intelligence artificielle, sous la direction artistique et la mise en scène de l’éditeur du site. Personnages fictifs et adultes.</p>
<p><img class="couv" width="480" alt="Couverture de « ${e(r.titre)} » (image générée par IA)" src="../../${e(r.couverture)}"></p>
${lignes.length ? `<h2>L’histoire en images</h2>\n<ol>${lignes.map(l => `<li>${e(l)}</li>`).join("")}</ol>` : ""}
<p class="actions"><a class="cta big" href="../../#${e(r.id)}">Lire en diaporama</a> <a class="cta big" href="${e(fanvue)}" target="_blank" rel="noopener noreferrer">Plus de contenus sur Fanvue</a>${S.mym ? ` <a class="cta big" href="${e(S.mym)}" target="_blank" rel="noopener noreferrer">MYM</a>` : ""}</p>
<h2>À propos de cette histoire</h2>
<p>« ${e(r.titre)} » est un roman-photo de fiction réalisé par intelligence artificielle. Les personnages sont fictifs et adultes. Toutes les planches se lisent en entier ; seules les scènes de baiser ou d’intimité sont floutées. Plus de contenus sur <a href="${e(fanvue)}" target="_blank" rel="noopener noreferrer">Fanvue</a>.</p>
${autres ? `<h2>Autres histoires</h2>\n<ul>${autres}</ul>` : ""}
</main>
${pied("../../")}
</body></html>
`;
  const dossier = path.join(__dirname, "histoires", r.id);
  fs.mkdirSync(dossier, { recursive: true });
  ecrire(path.join("histoires", r.id, "index.html"), html);
  n++;
}

// ---------- 3. Fichiers pour les robots ----------
ecrire("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${base}sitemap.xml\n`);

const pages = [
  { loc: base, prio: "1.0" },
  ...romans.map(r => ({ loc: base + "histoires/" + r.id + "/", prio: "0.8" })),
  { loc: base + "a-propos.html", prio: "0.6" },
  { loc: base + "mentions-legales.html", prio: "0.2" }
];
ecrire("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  pages.map(p => `  <url><loc>${e(p.loc)}</loc><lastmod>${aujourdhui}</lastmod><priority>${p.prio}</priority></url>`).join("\n") + `\n</urlset>\n`);

ecrire("llms.txt", `# ${NOM}

> ${DESC_SITE} Toutes les histoires sont lisibles en entier ; seules les scènes de baiser ou d'intimité sont floutées. Plus de contenus sur Fanvue (${fanvue})${S.mym ? " et sur MYM (" + S.mym + ")" : ""}.

${NOM} publie des films et des romans-photos de fiction réalisés par intelligence artificielle. Tous les personnages sont fictifs et adultes. Le site publie chaque histoire en entier (seules les scènes de baiser ou d'intimité sont floutées) ; des contenus supplémentaires sont sur Fanvue. Éditeur anonyme, contact via la chaîne YouTube.

## Pages
- [Accueil](${base}): films et romans-photos
- [À propos](${base}a-propos.html): qui, quoi, comment, questions fréquentes
- [Mentions légales](${base}mentions-legales.html)

## Romans-photos
${romans.map(r => `- [${r.titre}](${base}histoires/${r.id}/): ${r.description}`).join("\n")}

## Films
${S.films.map(f => `- [${f.titre}](https://www.youtube.com/watch?v=${f.id}): ${f.description}`).join("\n")}

## Liens
- [Chaîne YouTube](https://www.youtube.com/@newTGstories)
- [Plus de contenus sur Fanvue](${fanvue})${S.mym ? `
- [Plus de contenus sur MYM](${S.mym})` : ""}
`);

console.log(`${n} pages d'histoire, accueil mis à jour, robots.txt, sitemap.xml et llms.txt créés.`);
