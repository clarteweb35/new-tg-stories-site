// Génère tout ce qui doit exister « en dur » dans le HTML pour le référencement (Google, Bing, robots d'IA).
// Nécessite Node. Usage : node creer-pages.js   (à relancer après toute modification de js/data.js)
//
// Il produit :
//   - le contenu de l'accueil (titre, accroche, cartes films et romans-photos, JSON-LD) entre les repères <!--GEN:...-->
//   - une vraie page par histoire : histoires/<id>/index.html (texte, légendes, liens, données structurées)
//   - robots.txt, sitemap.xml et llms.txt
const fs = require("fs"), path = require("path");
const partageHtml = require("./partage-html.js");
// Le contenu s'écrit dans data/*.js (un fichier par domaine, ordre alphabétique) ; js/data.js en est la concaténation, générée ici (le navigateur charge un seul fichier).
const dossierData = path.join(__dirname, "data");
if (fs.existsSync(dossierData)) {
  const parts = fs.readdirSync(dossierData).filter(f => /\.js$/.test(f)).sort();
  fs.writeFileSync(path.join(__dirname, "js", "data.js"), "// FICHIER GÉNÉRÉ par creer-pages.js à partir de data/*.js : ne pas modifier ici, modifier les fichiers de data/.\n" + parts.map(f => "\n// ----- data/" + f + " -----\n" + fs.readFileSync(path.join(dossierData, f), "utf8")).join(""));
}
global.window = {}; require("./js/data.js");
const S = window.SITE, base = S.urlSite, fanvue = S.fanvue;
// ---------- Univers non répertorié : seul ce qui est publié sort sur le site public ----------
// FULL = toutes les données (page Univers, voir creer-univers.js). S devient la version PUBLIQUE : fiches des seuls personnages d'une histoire publiée
// (roman-photo ou BD), sans « proches » ni arbre des relations. js/data.js est réécrit avec cette version publique.
const FULL = JSON.parse(JSON.stringify(S));
const publies = new Set(S.fichesPubliees || []);
S.romans.forEach(r => S.personnages.forEach(p => { if ((p.histoires || []).includes(r.id) || (p.carrousel || []).some(c => c.roman === r.id)) publies.add(p.id); }));
if (S.bd && S.bd.fiche) publies.add(S.bd.fiche);
// Photos publiques d'une fiche : 3 images tirées des histoires publiées du personnage (images du carrousel d'abord, sinon planches espacées de son histoire)
const photosHistoire = (p, en) => {
  const out = [], vu = new Set(), titre = r => en ? (((S.en || {}).romans || {})[r.id] || {}).titre || r.titre : r.titre;
  const ajoute = (r, pl) => { if (out.length < 3 && pl && !vu.has(pl.image)) { vu.add(pl.image); out.push({ src: pl.image, alt: (en && pl.altEn) || pl.alt || p.nom, legende: titre(r) }); } };
  (p.carrousel || []).forEach(k => { const r = S.romans.find(x => x.id === k.roman); if (r) ajoute(r, r.planches.find(x => x.image === k.image) || { image: k.image, alt: p.nom + " — " + r.titre }); });
  if (out.length < 3) (p.histoires || []).map(id => S.romans.find(x => x.id === id)).filter(Boolean).forEach(r => { const n = r.planches.length; [0, Math.floor(n / 3), Math.floor(2 * n / 3)].forEach(i => ajoute(r, r.planches[i])); });
  return out;
};
const masques = S.personnages.filter(p => !publies.has(p.id)).map(p => p.id);
S.personnages = S.personnages.filter(p => publies.has(p.id)).map(p => { const q = Object.assign({}, p); delete q.autres; const fp = (FULL.fichesPubliques || {})[p.id]; if (fp) { Object.assign(q, fp.fr); if (fp.vignette) q.vignette = fp.vignette; if (fp.fr.photos) return q; }
  const ph = photosHistoire(p); if (ph.length) { q.photos = ph; q.vignette = ph[0].src; } else q.photos = (p.photos || []).slice(0, 3); return q; });
Object.keys(S.personnagesEn || {}).forEach(id => { if (!publies.has(id)) delete S.personnagesEn[id]; else if ((FULL.fichesPubliques || {})[id]) { const fe = FULL.fichesPubliques[id].en; delete S.personnagesEn[id].autres; Object.assign(S.personnagesEn[id], fe); if (!fe.photos) { const ph = photosHistoire(FULL.personnages.find(x => x.id === id), true); if (ph.length) S.personnagesEn[id].photos = ph; } }
  else { delete S.personnagesEn[id].autres; { const pp = FULL.personnages.find(x => x.id === id), ph = photosHistoire(pp, true); S.personnagesEn[id].photos = ph.length ? ph : (S.personnagesEn[id].photos || []).slice(0, 3); } } });
S.grille = (S.grille || []).filter(id => publies.has(id));
S.blog = (S.blog || []).filter(b => !(S.blogMasques || []).includes(b.id));
["arbre", "blogMasques", "fichesPubliques", "universDossier", "fichesPubliees", "histoiresAVenir"].forEach(k => delete S[k]);
fs.writeFileSync(path.join(__dirname, "js", "data.js"), "// FICHIER GÉNÉRÉ par creer-pages.js à partir de data/*.js (version PUBLIQUE : sans arbre des relations ni fiches non publiées) : ne pas modifier ici, modifier les fichiers de data/.\nwindow.SITE = " + JSON.stringify(S) + ";\n");
// Fiches non publiées : retirées du site public (pages générées, versions anglaises et miroirs markdown compris)
masques.forEach(id => ["personnage", "en/personnage"].forEach(d => fs.rmSync(path.join(__dirname, d, id), { recursive: true, force: true })));

const e = s => String(s ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const json = o => JSON.stringify(o).replace(/</g, "\\u003c");
// Toute page HTML reçoit js/menu.js (menu à trois traits) si elle ne l'a pas déjà.
const avecMenu = (f, t) => {
  if (!/\.html$/.test(f) || t.includes("js/menu.js") || !t.includes("</body>")) return t;
  const prefixe = "../".repeat(f.split("/").length - 1);
  return t.replace("</body>", `<script src="${prefixe}js/menu.js"></script>\n</body>`);
};
const ecrire = (f, t) => fs.writeFileSync(path.join(__dirname, f), avecMenu(f.replace(/\\/g, "/"), t));
const aujourdhui = new Date().toISOString().slice(0, 10);
const NOM = S.titre, DESC_SITE = "Films et romans-photos de fiction réalisés par IA. Personnages fictifs et adultes.";
const romans = S.romans.filter(r => r.id);
const legendes = r => r.planches.map(p => p.legende || p.alt).filter(Boolean);

// ---------- 1. Accueil : remplace les blocs <!--GEN:nom-->...<!--/GEN--> de index.html ----------
const cartesFilms = liste => liste.map((f, i) => {
  if (f.fichier) return `<article class="card"><div class="media video${f.vertical ? " vertical" : ""}"><video controls preload="none" playsinline poster="${e(f.poster)}"><source src="${e(f.fichier)}" type="video/mp4"></video><span class="ia-tag">Vidéo générée par IA</span></div><div class="body"><h3>${e(f.titre)}</h3><p>${e(f.description)}</p>${f.youtube ? `<p><a class="cta ghost" href="${e(f.youtube)}" target="_blank" rel="noopener noreferrer">Voir sur YouTube ↗</a></p>` : ""}</div></article>`;
  const id = encodeURIComponent(f.id);
  return `<article class="card"><a class="media${f.vertical ? " vertical" : ""}" href="https://www.youtube.com/watch?v=${id}" data-yt="${id}" title="Lire la vidéo"><img ${i === 0 ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} alt="${e(f.titre)}" src="https://img.youtube.com/vi/${id}/hqdefault.jpg"><span class="ia-tag">Vidéo générée par IA</span><span class="play">▶</span></a><div class="body"><h3>${e(f.titre)}</h3><p>${e(f.description)}</p></div></article>`;
}).join("\n");
const filmsHtml = cartesFilms(S.films.filter(f => !f.bandeAnnonce)), bandesHtml = cartesFilms(S.films.filter(f => f.bandeAnnonce));

const cartesRomans = romans.map(r =>
  `<article class="card"><a class="media portrait" href="histoires/${e(r.id)}/" data-id="${e(r.id)}" title="Lire l’histoire"><img loading="lazy" alt="Couverture de « ${e(r.titre)} »" src="${e(r.couverture)}"><span class="badge">${r.planches.length} planches</span><span class="ia-tag">Généré par IA</span><span class="play">📖 Lire l’histoire</span></a><div class="body"><h3><a href="histoires/${e(r.id)}/">${e(r.titre)}</a></h3><p>${e(r.description)}</p></div></article>`
);
const romansHtml = cartesRomans.join("\n");
const NB_APERCU = 3; // l'accueil n'en montre que quelques-uns, le reste est sur romans.html et films.html
const romansApercu = cartesRomans.slice(-NB_APERCU).reverse().join("\n");
const filmsApercu = cartesFilms(S.films.slice(0, NB_APERCU));

const nbPlanches = romans.reduce((n, r) => n + r.planches.length, 0);
const statsHtml = `<ul class="stats" aria-label="Le site en chiffres"><li><b data-n="${romans.length}">${romans.length}</b><span>romans-photos</span></li><li><b data-n="${nbPlanches}">${nbPlanches}</b><span>planches</span></li><li><b data-n="${S.films.length}">${S.films.length}</b><span>films</span></li><li><b>100 %</b><span>fiction</span></li></ul>\n<p class="notice-ia">🤖 Toutes les images et vidéos de ce site sont générées par intelligence artificielle, sous la direction artistique et la mise en scène de l’éditeur du site. Les personnages sont fictifs.</p>`;
const une = romans.find(r => r.id === S.alaune) || romans[0];
const uneHtml = une ? `\n<h2>À la une</h2>\n<article class="featured"><a class="media" href="histoires/${e(une.id)}/" data-id="${e(une.id)}" title="Lire l’histoire"><img loading="eager" alt="Couverture de « ${e(une.titre)} »" src="${e(une.couverture)}"><span class="badge">À la une</span><span class="ia-tag">Généré par IA</span></a><div class="body"><p class="kicker">Roman-photo · ${une.planches.length} planches</p><h3>${e(une.titre)}</h3><p>${e(une.description)}</p><p class="actions"><a class="cta big" href="histoires/${e(une.id)}/" data-id="${e(une.id)}">Lire l’histoire</a> <a class="cta big ghost" data-fanvue target="_blank" rel="noopener noreferrer">Plus de contenus sur Fanvue</a> <a class="cta big ghost" data-mym target="_blank" rel="noopener noreferrer">MYM</a></p></div></article>\n` : "";
const accueilJsonLd = `<script type="application/ld+json">${json({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": base + "#org", name: NOM, url: base, description: DESC_SITE, sameAs: [S.youtube, S.instagram, fanvue, S.mym].filter(Boolean) },
    { "@type": "WebSite", "@id": base + "#site", url: base, name: NOM, description: DESC_SITE, inLanguage: "fr-FR", publisher: { "@id": base + "#org" } },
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
remplacer("films", "\n" + filmsApercu + "\n");
remplacer("romans", "\n" + romansApercu + "\n");
remplacer("voirromans", `<p class="voir"><a class="cta big" href="romans.html">Voir tous les romans-photos (${romans.length}) →</a></p>`);
remplacer("voirfilms", `<p class="voir"><a class="cta big" href="films.html">Voir tous les films et bandes-annonces (${S.films.length}) →</a></p>`);
const bdHtml = S.bd && S.bd.planches.length ? `
<article class="featured featured-bd"><a class="media" href="bd.html" title="Lire la BD"><img loading="lazy" decoding="async" width="1024" height="1536" alt="${e(S.bd.titre)} : planche 1, ${e(S.bd.planches[0].titre)}" src="bd/${e(S.bd.id)}/planche-1.jpg"><span class="badge">${S.bd.planches.length} planches</span><span class="ia-tag">Généré par IA</span></a><div class="body"><p class="kicker">Bande dessinée · 1999</p><h3>${e(S.bd.titre)}</h3><p>${e(S.bd.desc)}</p><ul class="bd-mini" aria-label="Aperçu des planches">${S.bd.planches.map((p, i) => `<li><a href="bd.html" tabindex="-1" aria-hidden="true"><img loading="lazy" decoding="async" width="498" height="750" alt="" src="bd/${e(S.bd.id)}/planche-${i + 1}-case-1.jpg"></a></li>`).join("")}</ul><p class="actions"><a class="cta big" href="bd.html">Lire la BD</a> <a class="cta big ghost" href="personnage/${e(S.bd.fiche)}/">Découvrir Nicolas et Nikki</a></p></div></article>
` : "";
remplacer("bd", bdHtml);
const bientotHtml = S.bientot && S.bientot.items.length ? `<h2>${e(S.bientot.titre)}</h2>
<ul class="bientot">${S.bientot.items.map(x => `<li>${e(x.fr)}</li>`).join("")}</ul>
<p class="actions"><a class="cta big" data-fanvue target="_blank" rel="noopener noreferrer">Fanvue</a> <a class="cta big" data-mym target="_blank" rel="noopener noreferrer">MYM</a></p>` : "";
remplacer("bientot", bientotHtml);
remplacer("jsonld", accueilJsonLd);
ecrire("index.html", index);

// Pages dédiées (romans.html, films.html) : même gabarit que l'accueil, avec un en-tête simple et la liste complète.
// opt : { titre, h1, intro, desc, url, fr, en, main, ld }  (fr, en = adresses absolues de la page dans chaque langue ; lang = "fr" | "en")
const pageListe = (modele, o) => {
  const rel = u => u.replace(base, "");
  let h = modele;
  const entre = (re, v) => { if (!re.test(h)) throw new Error("gabarit : " + re); h = h.replace(re, () => v); };
  entre(/<title>[^<]*<\/title>/, "<title>" + e(o.titre) + "</title>");
  entre(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + e(o.desc) + '">');
  entre(/<meta property="og:title" content="[^"]*/, '<meta property="og:title" content="' + e(o.titre));
  entre(/<meta property="og:description" content="[^"]*/, '<meta property="og:description" content="' + e(o.desc));
  entre(/<meta property="og:url" content="[^"]*/, '<meta property="og:url" content="' + o.url);
  entre(/<link rel="canonical"[^>]*>(<link rel="alternate" hreflang[^>]*>)*/, '<link rel="canonical" href="' + o.url + '"><link rel="alternate" hreflang="fr" href="' + o.fr + '"><link rel="alternate" hreflang="en" href="' + o.en + '"><link rel="alternate" hreflang="x-default" href="' + o.fr + '">');
  const pre = o.lang === "en" ? "../" : "";
  entre(/<span class="langs">[\s\S]*?<\/span>/, o.lang === "en"
    ? '<span class="langs"><a href="' + pre + rel(o.fr) + '" hreflang="fr" lang="fr">FR</a><a href="#" aria-current="true">EN</a></span>'
    : '<span class="langs"><a href="#" aria-current="true">FR</a><a href="' + rel(o.en) + '" hreflang="en" lang="en">EN</a></span>');
  entre(/<div class="hero">[\s\S]*?<main>/, '<div class="hero hero-page"><h1>' + e(o.h1) + '</h1><p>' + o.intro + '</p></div>\n<main>');
  entre(/<main>[\s\S]*?<\/main>/, "<main>\n" + o.main + "\n</main>");
  entre(/<!--GEN:jsonld-->[\s\S]*?<!--\/GEN-->/, o.ld ? '<script type="application/ld+json">' + json(o.ld) + "</script>" : "");
  return h;
};
const listeLd = (nom, url, lang, items) => ({ "@context": "https://schema.org", "@type": "CollectionPage", name: nom, url, inLanguage: lang, isPartOf: { "@id": base + "#site" }, mainEntity: { "@type": "ItemList", itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, url: x.url, name: x.nom })) } });
const pagesListe = [];
{
  const romansPage = pageListe(index, { lang: "fr", titre: "Romans-photos — " + NOM, h1: "Romans-photos", intro: "Toutes les histoires se lisent en entier, planche après planche. Personnages fictifs et adultes, images générées par IA.",
    desc: "Les " + romans.length + " romans-photos de fiction réalisés par IA, à lire en entier : transformations, relookings, nuits en ville. Personnages fictifs et adultes.",
    url: base + "romans.html", fr: base + "romans.html", en: base + "en/romans.html",
    main: '<section id="romans"><p class="apercu">Plus de contenus sur <a data-fanvue target="_blank" rel="noopener noreferrer">Fanvue</a> et <a data-mym target="_blank" rel="noopener noreferrer">MYM</a>.</p><div class="grid">\n' + romansHtml + '\n</div></section>',
    ld: listeLd("Romans-photos", base + "romans.html", "fr-FR", romans.map(r => ({ url: base + "histoires/" + r.id + "/", nom: r.titre }))) });
  ecrire("romans.html", romansPage);
  const filmsPage = pageListe(index, { lang: "fr", titre: "Films et bandes-annonces — " + NOM, h1: "Films et bandes-annonces", intro: "Des fictions réalisées par IA, à regarder ici : la vidéo ne se charge qu'au clic. Personnages fictifs et adultes.",
    desc: "Les films, clips et bandes-annonces de fiction réalisés par IA de New TG Stories. Personnages fictifs et adultes.",
    url: base + "films.html", fr: base + "films.html", en: base + "en/films.html",
    main: '<section id="films"><h2>Films et clips</h2><div class="grid">\n' + filmsHtml + '\n</div></section>\n<section id="bandes-annonces"><h2>Bandes-annonces</h2><div class="grid">\n' + bandesHtml + '\n</div></section>',
    ld: listeLd("Films et bandes-annonces", base + "films.html", "fr-FR", S.films.map(f => ({ url: "https://www.youtube.com/watch?v=" + f.id, nom: f.titre }))) });
  ecrire("films.html", filmsPage);
  pagesListe.push({ loc: base + "romans.html", prio: "0.9" }, { loc: base + "films.html", prio: "0.8" });
}

// ---------- 2. Une vraie page par histoire ----------
const entete = (prefixe) => { const r = prefixe || "./"; return `<header><a class="logo" href="${r}">${e(NOM)}</a><a class="nav" href="${r}romans.html">Romans</a><a class="nav" href="${r}bd.html">BD</a><a class="nav" href="${r}films.html">Films</a><a class="nav" href="${r}personnages.html">Personnages</a><a class="nav" href="${r}blog.html">Blog</a><a class="cta" href="${e(fanvue)}" target="_blank" rel="noopener noreferrer">Fanvue</a>${S.mym ? `<a class="cta" href="${e(S.mym)}" target="_blank" rel="noopener noreferrer">MYM</a>` : ""}</header>`; };
const pied = (prefixe) => `<footer>© ${e(NOM)} · Œuvres de fiction, personnages fictifs et adultes. · <a href="${prefixe}personnages.html">Personnages</a> · <a href="${prefixe}blog.html">Blog</a> · <a href="${prefixe}betisier.html">Bêtisier</a> · <a href="${prefixe}a-propos.html">À propos</a> · <a href="${e(fanvue)}" target="_blank" rel="noopener noreferrer">Fanvue</a>${S.mym ? ` · <a href="${e(S.mym)}" target="_blank" rel="noopener noreferrer">MYM</a>` : ""} · <a href="${prefixe}mentions-legales.html">Mentions légales</a></footer>`;

let n = 0;
for (const r of romans) {
  const url = base + "histoires/" + r.id + "/", image = base + r.couverture, titre = r.titre + " — " + NOM;
  const lignes = legendes(r);
  const autres = romans.filter(x => x.id !== r.id).map(x => `<li><a href="../${e(x.id)}/">${e(x.titre)}</a></li>`).join("");
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork", "@id": url + "#oeuvre", url, name: r.titre, description: r.description, isAccessibleForFree: true,
        image: { "@type": "ImageObject", url: image, contentUrl: image, caption: "Couverture de « " + r.titre + " »", creditText: "Généré par IA · AI-generated · Règlement (UE) 2024/1689", creator: { "@type": "Organization", "@id": base + "#org" } },
        genre: "Roman-photo", inLanguage: "fr-FR", isPartOf: { "@type": "WebSite", name: NOM, url: base },
        publisher: { "@type": "Organization", name: NOM, url: base }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: base },
          { "@type": "ListItem", position: 2, name: "Romans-photos", item: base + "romans.html" },
          { "@type": "ListItem", position: 3, name: r.titre, item: url }
        ]
      }
    ]
  };
  const actionsHtml = `<p class="actions"><a class="cta big" href="../../#${e(r.id)}">Lire en diaporama</a> <a class="cta big" href="${e(fanvue)}" target="_blank" rel="noopener noreferrer">Plus de contenus sur Fanvue</a>${S.mym ? ` <a class="cta big" href="${e(S.mym)}" target="_blank" rel="noopener noreferrer">MYM</a>` : ""}</p>`;
  const liste = (ls, d) => `<ol start="${d}">${ls.map(l => `<li>${e(l)}</li>`).join("")}</ol>`;
  const blocImages = lignes.length ? `<h2>L’histoire en images</h2>\n${liste(lignes.slice(0, 3), 1)}${lignes.length > 3 ? `<details class="voir-plus"><summary>Voir plus</summary>${liste(lignes.slice(3), 4)}</details>` : ""}\n${actionsHtml}` : actionsHtml;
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
<nav class="fil" aria-label="Fil d’Ariane"><a href="../../">Accueil</a> › <a href="../../romans.html">Romans-photos</a> › ${e(r.titre)}</nav>
<h1>${e(r.titre)}</h1>
<p>${e(r.description)}</p>
${partageHtml(base + "histoires/" + r.id + "/", r.titre, false)}
<p class="notice-ia">🤖 Images générées par intelligence artificielle, sous la direction artistique et la mise en scène de l’éditeur du site. Personnages fictifs et adultes.</p>
<p><img class="couv" width="480" alt="Couverture de « ${e(r.titre)} » (image générée par IA)" src="../../${e(r.couverture)}"></p>
<p class="actions"><a class="cta big" href="../../#${e(r.id)}">Lire en diaporama</a> <a class="cta big" href="${e(fanvue)}" target="_blank" rel="noopener noreferrer">Plus de contenus sur Fanvue</a>${S.mym ? ` <a class="cta big" href="${e(S.mym)}" target="_blank" rel="noopener noreferrer">MYM</a>` : ""}</p>
${blocImages}
<h2>À propos de cette histoire</h2>
<p>« ${e(r.titre)} » est un roman-photo de fiction réalisé par intelligence artificielle. Les personnages sont fictifs et adultes. Toutes les planches se lisent en entier. Plus de contenus sur <a href="${e(fanvue)}" target="_blank" rel="noopener noreferrer">Fanvue</a>.</p>
${partageHtml(base + "histoires/" + r.id + "/", r.titre, false)}
${actionsHtml}
${autres ? `<h2>Autres histoires</h2>\n<ul>${autres}</ul>` : ""}
</main>
${pied("../../")}
<script src="../../js/partage.js"></script>
</body></html>
`;
  const dossier = path.join(__dirname, "histoires", r.id);
  fs.mkdirSync(dossier, { recursive: true });
  ecrire(path.join("histoires", r.id, "index.html"), html);
  n++;
}

// ---------- 2b. Personnages : grille + une fiche par personnage, en français (/) et en anglais (/en/) ----------
const persos = S.personnages || [], persosEn = S.personnagesEn || {};
if (persos.length) {
  const TXT = {
    fr: {
      html: "fr", loc: "fr_FR", ld: "fr-FR", tag: "IA", dossier: "",
      title: "Les personnages — " + NOM, h1: "Les personnages",
      desc: "Les personnages fictifs et adultes des romans-photos de New TG Stories, avec leurs proches. Une fiche par personnage : bio, âge, infos.",
      intro: "Touchez un personnage pour découvrir sa fiche : bio, âge, infos, et les proches qui l’entourent. Personnages fictifs et adultes, photos générées par IA.",
      fiche: "La fiche", car: "Dans les histoires", carAide: "Photos en solo. Faites défiler, puis touchez une image pour lire l’histoire.", lireH: "Lire l’histoire →", prec: "Précédent", suiv: "Suivant", doc: "Pièce d’identité (fictive)", autour: n => "Autour de " + n, lire: "À lire", suffixeHistoire: "", tous: "← Tous les personnages",
      notice: "🤖 Toutes les photos sont générées par intelligence artificielle. Les personnages sont fictifs et adultes.",
      alias: a => "alias " + a, fil: ["Accueil", "Personnages"], nav: ["Romans", "Personnages", "À propos"],
      pied: "Œuvres de fiction, personnages fictifs et adultes.", legal: "Mentions légales", fiche1: n => n + " — fiche personnage"
    },
    en: {
      html: "en", loc: "en_GB", ld: "en", tag: "AI", dossier: "en/",
      title: "Characters — " + NOM, h1: "The characters",
      desc: "The fictional adult characters of New TG Stories’ photo stories, with the people around them. One profile each: bio, age, details.",
      intro: "Tap a character to read their profile: bio, age, details, and the people around them. Fictional adult characters, AI-generated photos.",
      fiche: "Profile", car: "In the stories", carAide: "Solo photos. Swipe, then tap a picture to read the story (in French).", lireH: "Read the story (in French) →", prec: "Previous", suiv: "Next", doc: "ID card (fictional)", autour: n => "Around " + n, lire: "Read", suffixeHistoire: " (in French)", tous: "← All characters",
      notice: "🤖 All photos are generated by artificial intelligence. The characters are fictional adults.",
      alias: a => "a.k.a. " + a, fil: ["Home", "Characters"], nav: ["Stories", "Characters", "About"],
      pied: "Works of fiction, fictional adult characters.", legal: "Legal notice", fiche1: n => n + " — character profile"
    }
  };
  const urlGrille = l => base + TXT[l].dossier + "personnages.html";
  const urlFiche = (l, id) => base + TXT[l].dossier + "personnage/" + id + "/";
  const vue = (p, l) => {
    if (l === "fr") return p;
    const en = persosEn[p.id] || {};
    return Object.assign({}, p, en, {
      photos: p.photos.map((f, i) => Object.assign({}, f, (en.photos || [])[i])),
      autres: (p.autres || []).map((a, i) => Object.assign({}, a, { age: a.age ? a.age.replace(/ ans$/, " years old") : a.age }, (en.autres || [])[i])),
      infos: en.infos || p.infos, bio: en.bio || p.bio,
      documents: (p.documents || []).map((x, i) => Object.assign({}, x, (en.documents || [])[i]))
    });
  };
  // pre = préfixe vers la racine du site ; grilleRel = lien vers la grille de la même langue ; autre = adresse de la page dans l'autre langue
  const tete = (l, titre, desc, url, image, ld, pre, type, autre, grilleRel) => {
    const T = TXT[l], fr = l === "fr" ? url : autre, en = l === "en" ? url : autre, ext = l === "en";
    const langues = `<span class="langs"><a href="${e(l === "fr" ? "#" : autre.rel)}"${l === "fr" ? ' aria-current="true"' : ' hreflang="fr" lang="fr"'}>FR</a><a href="${e(l === "en" ? "#" : autre.rel)}"${l === "en" ? ' aria-current="true"' : ' hreflang="en" lang="en"'}>EN</a></span>`;
    return `<!DOCTYPE html>
<html lang="${T.html}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${e(titre)}</title>
<meta name="description" content="${e(desc)}">
<meta name="rating" content="adult">
<link rel="canonical" href="${e(url)}">
<link rel="alternate" hreflang="fr" href="${e(l === "fr" ? url : autre.abs)}"><link rel="alternate" hreflang="en" href="${e(l === "en" ? url : autre.abs)}"><link rel="alternate" hreflang="x-default" href="${e(l === "fr" ? url : autre.abs)}">
<meta property="og:site_name" content="${e(NOM)}"><meta property="og:type" content="${type}"><meta property="og:locale" content="${T.loc}">
<meta property="og:title" content="${e(titre)}"><meta property="og:description" content="${e(desc)}">
<meta property="og:url" content="${e(url)}"><meta property="og:image" content="${e(image)}">
<script type="application/ld+json">${json(ld)}</script>
<link rel="stylesheet" href="${pre}css/style.css"></head>
<body>
<header><a class="logo" href="${pre || "./"}">${e(NOM)}</a><a class="nav" href="${pre || "./"}romans.html"${ext ? ' hreflang="fr" lang="fr"' : ""}>${T.nav[0]}</a><a class="nav" href="${grilleRel.replace("personnages.html", "bd.html")}">BD</a><a class="nav" href="${pre || "./"}films.html"${ext ? ' hreflang="fr" lang="fr"' : ""}>Films</a><a class="nav" href="${grilleRel}">${T.nav[1]}</a><a class="nav" href="${grilleRel.replace("personnages.html", "blog.html")}">Blog</a>${langues}<a class="cta" href="${e(fanvue)}" target="_blank" rel="noopener noreferrer">Fanvue</a>${S.mym ? `<a class="cta" href="${e(S.mym)}" target="_blank" rel="noopener noreferrer">MYM</a>` : ""}</header>`;
  };
  const pied = (l, pre, grilleRel) => { const T = TXT[l]; return `<footer>© ${e(NOM)} · ${T.pied} · <a href="${grilleRel}">${T.nav[1]}</a> · <a href="${grilleRel.replace("personnages.html", "bd.html")}">BD</a> · <a href="${grilleRel.replace("personnages.html", "betisier.html")}">${l === "en" ? "Bloopers" : "Bêtisier"}</a> · <a href="${pre}a-propos.html"${l === "en" ? ' hreflang="fr" lang="fr"' : ""}>${T.nav[2]}${l === "en" ? " (FR)" : ""}</a> · <a href="${e(fanvue)}" target="_blank" rel="noopener noreferrer">Fanvue</a>${S.mym ? ` · <a href="${e(S.mym)}" target="_blank" rel="noopener noreferrer">MYM</a>` : ""} · <a href="${pre}mentions-legales.html"${l === "en" ? ' hreflang="fr" lang="fr"' : ""}>${T.legal}${l === "en" ? " (FR)" : ""}</a></footer>`; };

  // Bêtisier : les ratés de l’IA, en français et en anglais
  if ((S.betisier || []).length) for (const l of ["fr", "en"]) {
    const T = TXT[l], en = l === "en", pre = en ? "../" : "";
    const url = base + T.dossier + "betisier.html", autre = { abs: base + (en ? "" : "en/") + "betisier.html", rel: en ? "../betisier.html" : "en/betisier.html" };
    const titre = (en ? "Bloopers: when the AI gets it wrong" : "Le bêtisier : les ratés de l’IA");
    const desc = en ? "The funniest mistakes made by the AI while creating our photo stories." : "Les ratés les plus drôles de l’IA pendant la création de nos romans-photos.";
    const ld = { "@context": "https://schema.org", "@type": "CollectionPage", url, name: titre, inLanguage: T.ld, isPartOf: { "@type": "WebSite", name: NOM, url: base } };
    const html = tete(l, titre + " — " + NOM, desc, url, base + S.betisier[0].image, ld, pre, "website", autre, "personnages.html") + `
<main class="persos-page">
<h1>${e(titre)}</h1>
<p class="intro">${e(desc)}</p>
<ul class="betisier">
${S.betisier.map(b => { const t = en ? b.en : b; return `<li><figure><img loading="lazy" width="720" height="960" alt="${e(t.titre)}" src="${pre}${e(b.image)}"><span class="ia-tag">${T.tag}</span></figure><h2>${e(t.titre)}</h2><p><strong>${en ? "Asked:" : "Demandé :"}</strong> ${e(t.demande)}</p><p><strong>${en ? "Delivered:" : "Obtenu :"}</strong> ${e(t.resultat)}</p></li>`; }).join("\n")}
</ul>
<p class="notice-ia">${T.notice}</p>
</main>
${pied(l, pre, "personnages.html")}
</body></html>
`;
    ecrire((en ? "en/" : "") + "betisier.html", html);
  }

  // Maillage interne : dans la bio et la fiche d'un personnage, la première mention d'un autre
  // personnage renvoie vers sa fiche. Les noms les plus longs passent d'abord (« Marcel III » avant « Marcel »).
  const NOMS = {
    "Adrien": "andrea", "Andréa": "andrea", "Andrea": "andrea", "Patrick": "patrick", "Dylan": "dylan", "Lana": "dylan",
    "Laurence": "laurence", "Noé": "noe", "Jade": "noe", "Sofiane": "sofiane", "Gabriel": "gabriel",
    "Marcel III": "marcel-3", "Marcel II": "marcel-2", "Marcel I": "marcel", "Marcel": "marcel", "Madeleine": "marcel",
    "Bruno": "bruno", "Julie": "julie", "Malik": "malik", "Christiane": "christiane", "Chloé": "chloe", "Théo": "theo",
    "Lucas": "lucas", "Jeanne": "jeanne", "Camille": "camille", "M. Vidal": "vidal", "Mr Vidal": "vidal", "Élias": "elias", "Élia": "elias"
  };
  const reNoms = new RegExp("(?<![\\p{L}-])(" + Object.keys(NOMS).sort((a, b) => b.length - a.length).map(x => x.replace(/\./g, "\\.")).join("|") + ")(?![\\p{L}-])", "gu");
  const mailler = (texte, moi, vus, vers = "../") => e(texte).replace(reNoms, nom => {
    const id = NOMS[nom];
    if (id === moi || vus.has(id) || !persos.some(p => p.id === id)) return nom;
    vus.add(id);
    return `<a href="${vers}${id}/">${nom}</a>`;
  });

  for (const l of ["fr", "en"]) {
    const T = TXT[l], autreL = l === "fr" ? "en" : "fr";
    const dossier = l === "en" ? path.join(__dirname, "en") : __dirname;
    fs.mkdirSync(path.join(dossier, "personnage"), { recursive: true });
    const vs = persos.map(p => vue(p, l));
    const preG = l === "en" ? "../" : "", preF = l === "en" ? "../../../" : "../../";

    // Grille
    const ldG = { "@context": "https://schema.org", "@type": "CollectionPage", url: urlGrille(l), name: T.h1 + " — " + NOM, inLanguage: T.ld, isPartOf: { "@type": "WebSite", name: NOM, url: base } };
    const autreG = { abs: urlGrille(autreL), rel: l === "fr" ? "en/personnages.html" : "../personnages.html" };
    const grille = tete(l, T.title, T.desc, urlGrille(l), base + persos[0].vignette, ldG, preG, "website", autreG, "personnages.html") + `
<main class="persos-page">
<h1>${T.h1}</h1>
<p class="intro">${T.intro}</p>
<ul class="perso-grille">
${vs.filter(p => !S.grille || S.grille.includes(p.id)).map(p => `<li><a class="perso-mini" href="personnage/${e(p.id)}/"><span class="vignette">${p.vignette ? `<img loading="lazy" width="360" height="480" alt="${e(p.photos[0].alt)}" src="${preG}${e(p.vignette)}"><span class="ia-tag">${T.tag}</span>` : `<span class="sans-photo" aria-hidden="true">${e(p.nom[0])}</span>`}</span><span class="nom">${e(p.nom)}${p.alias ? ` <small>${e(T.alias(p.alias))}</small>` : ""}</span><span class="acc">${e(p.accroche)}</span></a></li>`).join("\n")}
</ul>
<p class="notice-ia">${T.notice}</p>
</main>
${pied(l, preG, "personnages.html")}
</body></html>
`;
    ecrire((l === "en" ? "en/" : "") + "personnages.html", grille);

    // Blog
    if ((S.blog || []).length) {
      const en = l === "en", urlBlog = base + (en ? "en/" : "") + "blog.html";
      const titre = (en ? "Blog: news and behind the scenes — " : "Blog — ") + NOM, desc = en ? "News from the New TG Stories universe: characters, family ties and behind the photo stories." : "Les nouvelles de l’univers New TG Stories : personnages, liens et coulisses des romans-photos.";
      const jour = d => new Date(d + "T12:00:00Z").toLocaleDateString(en ? "en-GB" : "fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
      const ldB = { "@context": "https://schema.org", "@type": "Blog", url: urlBlog, name: titre, inLanguage: T.ld, blogPost: S.blog.map(b => ({ "@type": "BlogPosting", headline: (en ? b.en : b).titre, datePublished: b.date, url: urlBlog + "#" + b.id, image: base + b.image })) };
      const autreB = { abs: base + (en ? "" : "en/") + "blog.html", rel: en ? "../blog.html" : "en/blog.html" };
      const page = tete(l, titre, desc, urlBlog, base + S.blog[0].image, ldB, preG, "website", autreB, "personnages.html") + `
<main class="blog-page">
<h1>Blog</h1>
<p class="intro">${e(desc)}</p>
${S.blog.map(b => { const x = en ? b.en : b, vus = new Set(); return `<article id="${e(b.id)}"><figure><img loading="lazy" width="270" height="360" alt="${e(x.titre)}" src="${preG}${e(b.image)}"><span class="ia-tag">${T.tag}</span></figure><div><h2>${e(x.titre)}</h2><p class="date"><time datetime="${e(b.date)}">${e(jour(b.date))}</time></p>${x.texte.map(p => `<p>${mailler(p, "", vus, "personnage/")}</p>`).join("")}</div></article>`; }).join("\n")}
<p class="notice-ia">${T.notice}</p>
</main>
${pied(l, preG, "personnages.html")}
</body></html>
`;
      ecrire((en ? "en/" : "") + "blog.html", page);
    }

    // BD : cases à faire défiler + planches agrandissables
    if (S.bd && S.bd.planches.length) {
      const B = S.bd, en = l === "en", urlBd = base + (en ? "en/" : "") + "bd.html";
      const titre = (en ? B.titreEn : B.titre) + " — " + NOM, desc = en ? B.descEn : B.desc;
      const nom = p => (en ? p.titreEn : p.titre);
      const toutes = B.planches.flatMap((p, i) => p.cases.map((c, k) => ({ p, i, k, t: c[en ? 1 : 0] })));
      const ldBd = { "@context": "https://schema.org", "@type": "ComicStory", url: urlBd, name: en ? B.titreEn : B.titre, inLanguage: T.ld, description: desc, genre: "Comic", isAccessibleForFree: true, creator: { "@type": "Organization", "@id": base + "#org" }, isPartOf: { "@type": "WebSite", name: NOM, url: base }, image: B.planches.map((p, i) => base + "bd/" + B.id + "/planche-" + (i + 1) + ".jpg") };
      const autreBd = { abs: base + (en ? "" : "en/") + "bd.html", rel: en ? "../bd.html" : "en/bd.html" };
      const L = en
        ? { h2a: "Panel by panel", aide: "Swipe or use the arrows: each panel is readable on its own. Tap a panel to enlarge it.", h2b: "The full pages", aideB: "Tap a page to read it full size and zoom in.", fiche: "Meet Nicolas and Nikki", planche: "Page", case_: "panel", prec: "Previous", suiv: "Next", intro2: "A work of fiction, partly inspired by real life. Adult characters." }
        : { h2a: "Case par case", aide: "Faites défiler ou utilisez les flèches : chaque case se lit seule. Touchez une case pour l’agrandir.", h2b: "Les planches en entier", aideB: "Touchez une planche pour la lire en grand et zoomer.", fiche: "Découvrir Nicolas et Nikki", planche: "Planche", case_: "case", prec: "Précédent", suiv: "Suivant", intro2: "Œuvre de fiction, inspirée en partie de la vie. Personnages adultes." };
      const page = tete(l, titre, desc, urlBd, base + "bd/" + B.id + "/planche-1.jpg", ldBd, preG, "website", autreBd, "personnages.html") + `
<main class="bd-page">
<h1>${e(en ? B.titreEn : B.titre)}</h1>
<p class="intro">${e(desc)} ${e(L.intro2)}</p>
<p class="actions"><a class="cta" href="personnage/${e(B.fiche)}/">${e(L.fiche)}</a></p>
<h2>${L.h2a}</h2>
<p class="car-aide">${L.aide}</p>
<div class="carrousel bd-cases" data-prec="${e(L.prec)}" data-suiv="${e(L.suiv)}"><ul class="car-piste">${toutes.map(x => `<li><figure><img loading="lazy" width="498" height="750" alt="${e(nom(x.p) + " — " + L.planche.toLowerCase() + " " + (x.i + 1) + ", " + L.case_ + " " + (x.k + 1) + " : " + x.t)}" src="${preG}bd/${e(B.id)}/planche-${x.i + 1}-case-${x.k + 1}.jpg"><span class="ia-tag">${T.tag}</span><figcaption class="car-leg"><b>${L.planche} ${x.i + 1} · ${e(nom(x.p))}</b>${e(L.case_)} ${x.k + 1}/4</figcaption></figure></li>`).join("")}</ul></div>
<h2>${L.h2b}</h2>
<p class="car-aide">${L.aideB}</p>
<ol class="bd-planches">
${B.planches.map((p, i) => `<li><figure><img loading="lazy" width="1024" height="1536" alt="${e(L.planche + " " + (i + 1) + " : " + nom(p) + " — " + p.cases.map(c => c[en ? 1 : 0]).join(" "))}" src="${preG}bd/${e(B.id)}/planche-${i + 1}.jpg"><span class="ia-tag">${T.tag}</span><figcaption>${L.planche} ${i + 1} · ${e(nom(p))}</figcaption></figure></li>`).join("\n")}
</ol>
<p class="notice-ia">${T.notice}</p>
</main>
${pied(l, preG, "personnages.html")}
<script src="${preG}js/carrousel.js"></script><script src="${preG}js/bd.js"></script>
</body></html>
`;
      ecrire((en ? "en/" : "") + "bd.html", page);
    }

    // Fiches
    for (const p of vs) {
      const url = urlFiche(l, p.id), b0 = p.bio[0], desc = p.accroche + " " + (typeof b0 === "string" ? b0 : b0.texte);
      const titre = p.nom + (p.alias ? " (" + T.alias(p.alias) + ")" : "") + " — " + (l === "fr" ? "personnage" : "character") + " — " + NOM;
      const ld = { "@context": "https://schema.org", "@graph": [
        { "@type": "WebPage", url, name: T.fiche1(p.nom), inLanguage: T.ld, description: desc, image: base + (p.vignette || persos[0].vignette), isPartOf: { "@type": "WebSite", name: NOM, url: base },
          mainEntity: { "@type": "Person", name: p.nom, ...(p.alias ? { alternateName: p.alias } : {}), description: p.accroche + (l === "fr" ? " Personnage fictif et adulte." : " Fictional adult character."), url, ...(p.vignette ? { image: base + p.vignette } : {}) } },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: T.fil[0], item: base },
          { "@type": "ListItem", position: 2, name: T.fil[1], item: urlGrille(l) },
          { "@type": "ListItem", position: 3, name: p.nom, item: url } ] }
      ] };
      const autreF = { abs: urlFiche(autreL, p.id), rel: l === "fr" ? "../../en/personnage/" + p.id + "/" : "../../../personnage/" + p.id + "/" };
      const histoires = (p.histoires || []).map(id => romans.find(r => r.id === id)).filter(Boolean);
      const html = tete(l, titre, desc, url, base + (p.vignette || persos[0].vignette), ld, preF, "profile", autreF, "../../personnages.html") + `
<main class="perso-page">
<nav class="fil" aria-label="${l === "fr" ? "Fil d’Ariane" : "Breadcrumb"}"><a href="${preF}">${T.fil[0]}</a> › <a href="../../personnages.html">${T.fil[1]}</a> › ${e(p.nom)}</nav>
<h1>${e(p.nom)}</h1>
${p.alias ? `<p class="alias">${e(T.alias(p.alias))}</p>` : ""}
<p class="acc">${e(p.accroche)}</p>
<div class="perso-haut">
${p.photos.length ? `<div class="perso-photos">
${p.photos.map(f => `<figure${p.trans ? ' class="trans"' : ""}>${p.trans ? `<span class="drapeau-trans" role="img" aria-label="${l === "fr" ? "Drapeau trans" : "Trans pride flag"}"></span>` : ""}<img loading="lazy" width="360" height="480" alt="${e(f.alt)}" src="${preF}${e(f.src)}"><span class="ia-tag">${T.tag}</span><figcaption>${e(f.legende)}</figcaption></figure>`).join("\n")}
</div>` : ""}
<div class="perso-bio">
${(vus => p.bio.map(t => typeof t === "string" ? `<p>${mailler(t, p.id, vus)}</p>` : `<p><strong>${e(t.titre)}</strong> ${mailler(t.texte, p.id, vus)}</p>`).join("\n"))(new Set())}
</div>
</div>
${(p.carrousel || []).length ? `<h2>${T.car}</h2>
<p class="car-aide">${T.carAide}</p>
<div class="carrousel" data-prec="${e(T.prec)}" data-suiv="${e(T.suiv)}"><ul class="car-piste">${p.carrousel.map(c => { const r = romans.find(x => x.id === c.roman); return r ? `<li><a href="${preF}histoires/${e(r.id)}/"${l === "en" ? ' hreflang="fr" lang="fr"' : ""}><img loading="lazy" width="270" height="360" alt="${e(p.nom + " — " + r.titre)}" src="${preF}${e(c.image)}"><span class="ia-tag">${T.tag}</span><span class="car-leg"><b>${e(r.titre)}</b><i>${T.lireH}</i></span></a></li>` : ""; }).join("")}</ul></div>` : ""}
${[p.galerie, p.galerie2].filter(Boolean).map(g => `<h2>${e(l === "fr" ? g.titre : g.titreEn)}</h2>
<div class="carrousel selfies" data-prec="${e(T.prec)}" data-suiv="${e(T.suiv)}"><ul class="car-piste">${g.photos.map(f => `<li><figure><img loading="lazy" width="270" height="360" alt="${e(f[l])}" src="${preF}${e(f.src)}"><span class="ia-tag">${T.tag}</span><figcaption class="car-leg">${e(f[l])}</figcaption></figure></li>`).join("")}</ul></div>`).join("")}
<h2>${T.fiche}</h2>
<dl class="fiche">${(vus => p.infos.map(([k, v]) => `<dt>${e(k)}</dt><dd>${mailler(v, p.id, vus)}</dd>`).join(""))(new Set())}</dl>
${(p.documents || []).length ? `<h2>${T.doc}</h2>
${p.documents.map(x => `<figure class="doc"><img loading="lazy" width="900" height="568" alt="${e(x.alt)}" src="${preF}${e(x.src)}"><span class="ia-tag">${T.tag}</span><figcaption>${e(x.legende)}</figcaption></figure>`).join("")}` : ""}
${(p.autres || []).length ? `<h2>${e(T.autour(p.nom))}</h2>
<ul class="autres">${p.autres.map(x => `<li class="autre"><span class="avatar">${x.photo ? `<img width="72" height="96" loading="lazy" alt="${e(x.alt)}" src="${preF}${e(x.photo)}"><span class="ia-tag">${T.tag}</span>` : `<span class="sans-photo" aria-hidden="true">${e(x.nom[0])}</span>`}</span><span class="txt"><b>${x.fiche ? `<a href="../${e(x.fiche)}/">${e(x.nom)}</a>` : e(x.nom)}${x.age ? ` <small>${e(x.age)}</small>` : ""}</b><em>${e(x.role)}</em><span>${e(x.texte)}</span><span class="liens">${e(x.liens)}</span></span></li>`).join("")}</ul>` : ""}
${histoires.length ? `<h2>${T.lire}</h2>
<ul>${histoires.map(r => `<li><a href="${preF}histoires/${e(r.id)}/"${l === "en" ? ' hreflang="fr" lang="fr"' : ""}>${e(r.titre)}</a>${T.suffixeHistoire}</li>`).join("")}</ul>` : ""}
<p class="notice-ia">${T.notice}</p>
${S.bd && S.bd.fiche === p.id ? `<p class="actions"><a class="cta big" href="../../bd.html">${l === "en" ? "Read the comic" : "Lire la BD"}</a></p>` : ""}
<p class="actions"><a class="cta big" href="../../personnages.html">${T.tous}</a></p>
</main>
${pied(l, preF, "../../personnages.html")}
<script src="${preF}js/carrousel.js"></script>
<script src="${preF}js/data.js"></script><script src="${preF}js/fiche.js"></script>
</body></html>
`;
      fs.mkdirSync(path.join(dossier, "personnage", p.id), { recursive: true });
      ecrire((l === "en" ? "en/" : "") + path.join("personnage", p.id, "index.html"), html);
    }
  }
}

// ---------- 2b bis. Page Univers non répertoriée (hors sitemap, llms, API) ----------
const universDossier = require("./creer-univers.js")(FULL, { base, NOM, e, publies, racine: __dirname });

// ---------- 2c. Version anglaise (voir creer-en.js) ----------
const pagesEn = require("./creer-en.js")(S, { pageListe, listeLd, base, NOM, romans, e, json, ecrire, fanvue, indexFr: index, racine: __dirname });

// ---------- 3. Fichiers pour les robots et les IA (voir generer-ia.js) ----------
const pages = [
  { loc: base, prio: "1.0" },
  ...romans.map(r => ({ loc: base + "histoires/" + r.id + "/", prio: "0.8" })),
  { loc: base + "personnages.html", prio: "0.6" },
  ...(S.personnages || []).map(p => ({ loc: base + "personnage/" + p.id + "/", prio: "0.5" })),
  { loc: base + "en/personnages.html", prio: "0.5" },
  ...(S.personnages || []).map(p => ({ loc: base + "en/personnage/" + p.id + "/", prio: "0.4" })),
  { loc: base + "bd.html", prio: "0.7" },
  { loc: base + "en/bd.html", prio: "0.5" },
  { loc: base + "blog.html", prio: "0.6" },
  { loc: base + "en/blog.html", prio: "0.5" },
  { loc: base + "betisier.html", prio: "0.5" },
  { loc: base + "en/betisier.html", prio: "0.4" },
  { loc: base + "a-propos.html", prio: "0.6" },
  { loc: base + "mentions-legales.html", prio: "0.2" },
  ...pagesListe,
  ...pagesEn
];
if (universDossier) console.log("Page Univers non répertoriée : " + base + universDossier + "/ (" + masques.length + " fiches masquées du site public)");
const resultatIA = require("./generer-ia.js")(S, { base, NOM, romans, e, aujourdhui, DESC_SITE, fanvue, racine: __dirname, pages });

const pagesRgpd = require("./ajouter-rgpd.js")(__dirname); // bandeau de consentement + CSP, sur toutes les pages

console.log(`${n} pages d'histoire, accueil mis à jour, robots.txt, sitemap.xml, llms.txt, llms-full.txt, feed.xml, ${resultatIA.api} fichiers API et ${resultatIA.markdown} miroirs markdown créés.`);
