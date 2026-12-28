// Version anglaise du site (appelée par creer-pages.js). Léger : pas de second jeu de données.
// Les textes anglais sont dans data/*.js (S.en, altEn, titreEn…) ; ici seulement le gabarit.
//   en/index.html, en/histoires/<id>/index.html (une page par histoire), en/a-propos.html, en/mentions-legales.html
// Les pages dynamiques (accueil, lecteur) passent par js/i18n.js, déclenché par <html lang="en">.
const fs = require("fs"), path = require("path");
const partageHtml = require("./partage-html.js");
module.exports = (S, ctx) => {
  const { base, NOM, romans, e, json, ecrire, fanvue, indexFr, pageListe, listeLd } = ctx;
  const R = "../"; // l'accueil anglais est dans en/
  const EN = S.en || {}, ENR = EN.romans || {};
  const rEn = r => Object.assign({}, r, ENR[r.id] || {});
  const planchesEn = r => r.planches.map((p, i) => (ENR[r.id] && ENR[r.id].alts && ENR[r.id].alts[i]) || p.altEn || p.alt).filter(Boolean);
  const mymLien = S.mym ? ` <a class="cta big ghost" data-mym target="_blank" rel="noopener noreferrer">MYM</a>` : "";
  const lienExt = (u, t) => `<a href="${e(u)}" target="_blank" rel="noopener noreferrer">${t}</a>`;
  const pages = [];
  const reel = s => s.replace(/<a([^>]*?) data-fanvue/g, (m, a) => `<a${a} href="${e(fanvue)}"`).replace(/<a([^>]*?) data-mym/g, (m, a) => S.mym ? `<a${a} href="${e(S.mym)}"` : m);

  // ----- en-tête et pied de page communs -----
  const entete = (pre, frUrl) => `<header><a class="logo" href="${pre}">${e(NOM)}</a><a class="nav" href="${pre}romans.html">Stories</a><a class="nav" href="${pre}bd.html">BD</a><a class="nav" href="${pre}films.html">Films</a><a class="nav" href="${pre}personnages.html">Characters</a><a class="nav" href="${pre}blog.html">Blog</a><span class="langs"><a href="${e(frUrl)}" hreflang="fr" lang="fr">FR</a><a href="#" aria-current="true">EN</a></span><a class="cta" data-fanvue target="_blank" rel="noopener noreferrer">Fanvue</a><a class="cta" data-mym target="_blank" rel="noopener noreferrer">MYM</a></header>`;
  const pied = pre => `<footer>© ${e(NOM)} · Works of fiction: AI-generated images and videos, fictional adult characters. · ${lienExt(S.youtube, "YouTube channel")} · <a data-fanvue target="_blank" rel="noopener noreferrer">Fanvue</a> · <a data-mym target="_blank" rel="noopener noreferrer">MYM</a> · <a href="${pre}romans.html">Photo stories</a> · <a href="${pre}films.html">Films</a> · <a href="${pre}personnages.html">Characters</a> · <a href="${pre}bd.html">BD</a> · <a href="${pre}blog.html">Blog</a> · <a href="${pre}betisier.html">Bloopers</a> · <a href="${pre}a-propos.html">About</a> · <a href="${pre}mentions-legales.html">Legal notice</a></footer>`;
  const tete = ({ titre, desc, url, frUrl, image, ld, pre, type }) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' https://img.youtube.com https://i.ytimg.com; frame-src https://www.youtube-nocookie.com; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${e(titre)}</title>
<meta name="description" content="${e(desc)}">
<meta name="rating" content="adult">
<link rel="canonical" href="${e(url)}">
<link rel="alternate" hreflang="fr" href="${e(frUrl)}"><link rel="alternate" hreflang="en" href="${e(url)}"><link rel="alternate" hreflang="x-default" href="${e(frUrl)}">
<meta property="og:site_name" content="${e(NOM)}"><meta property="og:type" content="${type || "website"}"><meta property="og:locale" content="en_GB">
<meta property="og:title" content="${e(titre)}"><meta property="og:description" content="${e(desc)}"><meta property="og:url" content="${e(url)}"><meta property="og:image" content="${e(image)}">
<meta name="twitter:card" content="summary_large_image">
${ld ? `<script type="application/ld+json">${json(ld)}</script>\n` : ""}<link rel="stylesheet" href="${pre}css/style.css">`;

  // ----- 1. Accueil anglais : le gabarit français, dont les blocs générés sont refaits en anglais -----
  const P = s => R + s;
  const filmEn = (f, i) => Object.assign({}, f, (EN.films || [])[S.films.indexOf(f)] || {});
  const cartesFilms = liste => liste.map((f0, i) => {
    const f = filmEn(f0), id = encodeURIComponent(f.id);
    if (f.fichier) return `<article class="card"><div class="media video${f.vertical ? " vertical" : ""}"><video controls preload="none" playsinline poster="../${e(f.poster)}"><source src="../${e(f.fichier)}" type="video/mp4"></video><span class="ia-tag">AI-generated video</span></div><div class="body"><h3>${e(f.titre)}</h3><p>${e(f.description)}</p>${f.youtube ? `<p><a class="cta ghost" href="${e(f.youtube)}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></p>` : ""}</div></article>`;
    return `<article class="card"><a class="media${f.vertical ? " vertical" : ""}" href="https://www.youtube.com/watch?v=${id}" data-yt="${id}" title="Watch the video"><img ${i === 0 ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async" alt="${e(f.titre)}" src="https://img.youtube.com/vi/${id}/hqdefault.jpg"><span class="ia-tag">AI-generated video</span><span class="play">▶</span></a><div class="body"><h3>${e(f.titre)}</h3><p>${e(f.description)}</p></div></article>`;
  }).join("\n");
  const romansEn = romans.map(rEn);
  const carte = r => `<article class="card"><a class="media portrait" href="histoires/${e(r.id)}/" data-id="${e(r.id)}" title="Read the story"><img loading="lazy" decoding="async" alt="Cover of “${e(r.titre)}”" src="${P(e(r.couverture))}"><span class="badge">${r.planches.length} pages</span><span class="ia-tag">AI-generated</span><span class="play">📖 Read the story</span></a><div class="body"><h3><a href="histoires/${e(r.id)}/">${e(r.titre)}</a></h3><p>${e(r.description)}</p></div></article>`;
  const nbPlanches = romans.reduce((n, r) => n + r.planches.length, 0);
  const une = romansEn.find(r => r.id === S.alaune) || romansEn[0];
  const bd = S.bd, bdEn = (S.bdEn || EN.bd || {});
  const bdHtml = bd && bd.planches.length ? `
<article class="featured featured-bd"><a class="media" href="bd.html" title="Read the comic"><img loading="lazy" decoding="async" width="1024" height="1536" alt="Nikki, the comic: page 1" src="${P("bd/" + e(bd.id) + "/planche-1.jpg")}"><span class="badge">${bd.planches.length} pages</span><span class="ia-tag">AI-generated</span></a><div class="body"><p class="kicker">Comic · 1999</p><h3>${e(bdEn.titre || "Nikki, the comic")}</h3><p>${e(bdEn.desc || "Bordeaux, autumn 1999: Nicolas, 20, lives alone for the first time. A hand-drawn comic for adults, panel by panel.")}</p><ul class="bd-mini" aria-label="Preview of the pages">${bd.planches.map((p, i) => `<li><a href="bd.html" tabindex="-1" aria-hidden="true"><img loading="lazy" decoding="async" width="498" height="750" alt="" src="${P("bd/" + e(bd.id) + "/planche-" + (i + 1) + "-case-1.jpg")}"></a></li>`).join("")}</ul><p class="actions"><a class="cta big" href="bd.html">Read the comic</a> <a class="cta big ghost" href="personnage/${e(bd.fiche)}/">Meet Nicolas and Nikki</a></p></div></article>
` : "";
  const bi = S.bientot;
  const bientot = bi && bi.items.length ? `<h2>${e(bi.titreEn || bi.titre)}</h2>\n<ul class="bientot">${bi.items.map(x => `<li>${e(x.en || x.fr)}</li>`).join("")}</ul>\n<p class="actions"><a class="cta big" data-fanvue target="_blank" rel="noopener noreferrer">Fanvue</a> <a class="cta big" data-mym target="_blank" rel="noopener noreferrer">MYM</a></p>` : "";
  const DESC = EN.accroche || "Fictional films, photo stories and comics made with AI. Fictional adult characters.";
  const urlIdx = base + "en/";
  const ldIdx = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebSite", "@id": urlIdx + "#site", url: urlIdx, name: NOM, description: DESC, inLanguage: "en", publisher: { "@id": base + "#org" } },
    { "@type": "CollectionPage", "@id": urlIdx + "#page", url: urlIdx, name: NOM + " — AI-made fictional films, photo stories and comics", description: DESC, inLanguage: "en", isPartOf: { "@id": urlIdx + "#site" },
      mainEntity: { "@type": "ItemList", itemListElement: romansEn.map((r, i) => ({ "@type": "ListItem", position: i + 1, url: urlIdx + "histoires/" + r.id + "/", name: r.titre })) } }
  ] };
  let h = indexFr;
  const gen = (nom, contenu) => { const re = new RegExp(`<!--GEN:${nom}-->[\\s\\S]*?<!--/GEN-->`); if (!re.test(h)) throw new Error("repère " + nom); h = h.replace(re, () => `<!--GEN:${nom}-->${contenu}<!--/GEN-->`); };
  // chemins vers la racine : le gabarit est dans en/
  h = h.replace(/(src|href)="(css|js|romans|bd|personnages|videos|social|favicon)/g, '$1="' + R + "$2");
  h = h.replace(/<html lang="fr">/, '<html lang="en">').replace('content="fr_FR"', 'content="en_GB"')
    .replace(/<title>[^<]*<\/title>/, "<title>New TG Stories — AI-made fictional films, photo stories and comics</title>")
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${e(DESC)}">`)
    .replace(/(<meta property="og:title" content=")[^"]*/, "$1New TG Stories").replace(/(<meta property="og:description" content=")[^"]*/, "$1" + e(DESC))
    .replace(/(<meta property="og:url" content=")[^"]*/, "$1" + urlIdx).replace(/(og:image" content="https:\/\/www\.nyxswap\.fr\/)/, "$1")
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${urlIdx}"><link rel="alternate" hreflang="fr" href="${base}"><link rel="alternate" hreflang="en" href="${urlIdx}"><link rel="alternate" hreflang="x-default" href="${base}">`)
    .replace(/<header>[\s\S]*?<\/header>/, entete("./", "../"))
    .replace(/<footer>[\s\S]*?<\/footer>/, pied("./"));
  if (!/i18n\.js/.test(h)) h = h.replace(/(<script src="[^"]*js\/data\.js"><\/script>)/, '$1<script src="' + R + 'js/i18n.js"></script>');
  gen("jsonld", `<script type="application/ld+json">${json(ldIdx)}</script>`);
  gen("titre", e(NOM));
  gen("accroche", e(DESC));
  gen("stats", `<ul class="stats" aria-label="The site in numbers"><li><b data-n="${romans.length}">${romans.length}</b><span>photo stories</span></li><li><b data-n="${nbPlanches}">${nbPlanches}</b><span>pages</span></li><li><b data-n="${S.films.length}">${S.films.length}</b><span>films</span></li><li><b>100%</b><span>fiction</span></li></ul>\n<p class="notice-ia">🤖 All images and videos on this site are generated by artificial intelligence, under the art direction and staging of the site’s editor. The characters are fictional.</p>`);
  gen("alaune", une ? `\n<h2>Featured</h2>\n<article class="featured"><a class="media" href="histoires/${e(une.id)}/" data-id="${e(une.id)}" title="Read the story"><img loading="eager" decoding="async" alt="Cover of “${e(une.titre)}”" src="${P(e(une.couverture))}"><span class="badge">Featured</span><span class="ia-tag">AI-generated</span></a><div class="body"><p class="kicker">Photo story · ${une.planches.length} pages</p><h3>${e(une.titre)}</h3><p>${e(une.description)}</p><p class="actions"><a class="cta big" href="histoires/${e(une.id)}/" data-id="${e(une.id)}">Read the story</a> <a class="cta big ghost" data-fanvue target="_blank" rel="noopener noreferrer">More on Fanvue</a>${mymLien}</p></div></article>\n` : "");
  gen("films", "\n" + cartesFilms(S.films.slice(0, 3)) + "\n");
  gen("voirromans", `<p class="voir"><a class="cta big" href="romans.html">See all photo stories (${romans.length}) →</a></p>`);
  gen("voirfilms", `<p class="voir"><a class="cta big" href="films.html">See all films and trailers (${S.films.length}) →</a></p>`);
  gen("bd", bdHtml);
  gen("romans", "\n" + romansEn.slice(-3).reverse().map(carte).join("\n") + "\n");
  gen("bientot", bientot);
  const MOTS = [
    ['Films &amp; romans-photos IA', 'AI films &amp; photo stories'], ['Lire &amp; regarder ▾', 'Read &amp; watch ▾'],
    ['<li><a href="romans.html">Romans-photos</a></li>', '<li><a href="romans.html">Photo stories</a></li>'], ['<li><a href="bd.html">BD</a></li>', '<li><a href="bd.html">Comic</a></li>'],
    ['<li><a href="films.html#bandes-annonces">Bandes-annonces</a></li>', '<li><a href="films.html#bandes-annonces">Trailers</a></li>'], ['<li><a href="films.html">Films &amp; clips</a></li>', '<li><a href="films.html">Films &amp; clips</a></li>'],
    ['<h2>Films et bandes-annonces</h2>', '<h2>Films and trailers</h2>'],
    ['<h2>Films et clips</h2>', '<h2>Films and clips</h2>'], ['<h2>Bandes-annonces</h2>', '<h2>Trailers</h2>'], ['<h2>BD</h2>', '<h2>Comic</h2>'], ['<h2>Romans-photos</h2>', '<h2>Photo stories</h2>'],
    ['Toutes les histoires se lisent en entier. Plus de contenus sur ', 'Every story can be read in full. More content on '], ['</a> et <a data-mym', '</a> and <a data-mym'],
    ['Plus de contenus sur Fanvue', 'More on Fanvue'],
    ['Quitter le plein écran', 'Exit full screen'], ['✕ Quitter', '✕ Exit'], ['↗ Partager', '↗ Share'], ['▶ Lecture auto', '▶ Autoplay'], ['⛶ Plein écran', '⛶ Full screen'], ['Fermer ✕', 'Close ✕'],
    ['Partager cette histoire', 'Share this story'], ['Lien de l’histoire', 'Story link'], ['>Partager…<', '>Share…<'], ['Copier le lien de cette planche', 'Copy this page’s link'], ['Copier le lien', 'Copy link'], ['>Fermer<', '>Close<'],
    ['Planche précédente', 'Previous page'], ['Planche suivante', 'Next page'], ['Planches du roman-photo', 'Photo story pages'], ['Images générées par IA', 'AI-generated images']
  ];
  for (const [a, b] of MOTS) h = h.split(a).join(b);
  fs.mkdirSync(path.join(ctx.racine, "en"), { recursive: true });
  ecrire("en/index.html", h);
  pages.push({ loc: urlIdx, prio: "0.9" });
  const urlR = base + "en/romans.html", urlF = base + "en/films.html";
  const filmsDe = f => S.films.filter(f2 => !!f2.bandeAnnonce === f);
  ecrire("en/romans.html", pageListe(h, { lang: "en", titre: "Photo stories — " + NOM, h1: "Photo stories", intro: "Every story can be read in full, page after page. Fictional adult characters, AI-generated images.",
    desc: "The " + romans.length + " AI-made fictional photo stories, to read in full: transformations, makeovers, nights out. Fictional adult characters.",
    url: urlR, fr: base + "romans.html", en: urlR,
    main: '<section id="romans"><p class="apercu">More content on <a data-fanvue target="_blank" rel="noopener noreferrer">Fanvue</a> and <a data-mym target="_blank" rel="noopener noreferrer">MYM</a>.</p><div class="grid">\n' + romansEn.map(carte).join("\n") + '\n</div></section>',
    ld: listeLd("Photo stories", urlR, "en", romansEn.map(r => ({ url: base + "en/histoires/" + r.id + "/", nom: r.titre }))) }));
  ecrire("en/films.html", pageListe(h, { lang: "en", titre: "Films and trailers — " + NOM, h1: "Films and trailers", intro: "Fiction made with AI, to watch here: the video only loads on click. Fictional adult characters.",
    desc: "The AI-made fictional films, clips and trailers of New TG Stories. Fictional adult characters.",
    url: urlF, fr: base + "films.html", en: urlF,
    main: '<section id="films"><h2>Films and clips</h2><div class="grid">\n' + cartesFilms(filmsDe(false)) + '\n</div></section>\n<section id="bandes-annonces"><h2>Trailers</h2><div class="grid">\n' + cartesFilms(filmsDe(true)) + '\n</div></section>',
    ld: listeLd("Films and trailers", urlF, "en", S.films.map(f => ({ url: "https://www.youtube.com/watch?v=" + f.id, nom: filmEn(f).titre }))) }));
  pages.push({ loc: urlR, prio: "0.7" }, { loc: urlF, prio: "0.6" });

  // ----- 2. Une page par histoire -----
  for (const r0 of romans) {
    const r = rEn(r0), url = base + "en/histoires/" + r.id + "/", frUrl = base + "histoires/" + r.id + "/", image = base + r.couverture;
    const lignes = planchesEn(r0);
    const autres = romansEn.filter(x => x.id !== r.id).map(x => `<li><a href="../${e(x.id)}/">${e(x.titre)}</a></li>`).join("");
    const ld = { "@context": "https://schema.org", "@graph": [
      { "@type": "CreativeWork", "@id": url + "#work", url, name: r.titre, description: r.description, isAccessibleForFree: true,
        image: { "@type": "ImageObject", url: image, contentUrl: image, caption: "Cover of “" + r.titre + "”", creditText: "Généré par IA · AI-generated · Règlement (UE) 2024/1689", creator: { "@type": "Organization", "@id": base + "#org" } },
        genre: "Photo story", inLanguage: "en", translationOfWork: { "@id": frUrl + "#oeuvre" }, isPartOf: { "@type": "WebSite", name: NOM, url: base }, publisher: { "@type": "Organization", name: NOM, url: base } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: urlIdx }, { "@type": "ListItem", position: 2, name: "Photo stories", item: urlIdx + "romans.html" }, { "@type": "ListItem", position: 3, name: r.titre, item: url } ] }
    ] };
    const actionsHtml = `<p class="actions"><a class="cta big" href="../../#${e(r.id)}">Read as a slideshow</a> <a class="cta big" href="${e(fanvue)}" target="_blank" rel="noopener noreferrer">More on Fanvue</a>${S.mym ? ` <a class="cta big" href="${e(S.mym)}" target="_blank" rel="noopener noreferrer">MYM</a>` : ""}</p>`;
    const liste = (ls, d) => `<ol start="${d}">${ls.map(l => `<li>${e(l)}</li>`).join("")}</ol>`;
    const blocImages = lignes.length ? `<h2>The story in pictures</h2>\n${liste(lignes.slice(0, 3), 1)}${lignes.length > 3 ? `<details class="voir-plus"><summary>See more</summary>${liste(lignes.slice(3), 4)}</details>` : ""}\n${actionsHtml}` : actionsHtml;
    const html = tete({ titre: r.titre + " — " + NOM, desc: r.description, url, frUrl, image, ld, pre: "../../../", type: "article" }) + `</head>
<body>
${reel(entete("../../", "../../../histoires/" + r.id + "/"))}
<main class="legal histoire">
<nav class="fil" aria-label="Breadcrumb"><a href="../../">Home</a> › <a href="../../romans.html">Photo stories</a> › ${e(r.titre)}</nav>
<h1>${e(r.titre)}</h1>
<p>${e(r.description)}</p>
${partageHtml(url, r.titre, true)}
<p class="notice-ia">🤖 Images generated by artificial intelligence, under the art direction and staging of the site’s editor. Fictional adult characters.</p>
<p><img class="couv" width="480" alt="Cover of “${e(r.titre)}” (AI-generated image)" src="../../../${e(r.couverture)}"></p>
${actionsHtml}
${blocImages}
<h2>About this story</h2>
<p>“${e(r.titre)}” is a fictional photo story made with artificial intelligence. The characters are fictional adults. Every page can be read in full. More content on ${lienExt(fanvue, "Fanvue")}.</p>
${actionsHtml}
${autres ? `<h2>Other stories</h2>\n<ul>${autres}</ul>` : ""}
${partageHtml(url, r.titre, true)}
</main>
${reel(pied("../../"))}
<script src="../../../js/partage.js"></script>
</body></html>
`;
    fs.mkdirSync(path.join(ctx.racine, "en", "histoires", r.id), { recursive: true });
    ecrire(path.join("en", "histoires", r.id, "index.html"), html);
    pages.push({ loc: url, prio: "0.7" });
  }

  // ----- 3. À propos et mentions légales (écrits à la main, deux pages statiques à maintenir avec leurs versions françaises) -----
  const stat = (nom, titre, desc, corps) => {
    const url = base + "en/" + nom, frUrl = base + nom;
    ecrire("en/" + nom, tete({ titre, desc, url, frUrl, image: base + "romans/elle-est-rentree-plus-tot-v3/couverture.jpg", pre: "../" }) + `</head>
<body>
${reel(entete("./", "../" + nom))}
<main class="legal">
${corps}
</main>
${reel(pied("./"))}
<script src="../js/menu.js"></script>
</body></html>
`);
    pages.push({ loc: url, prio: nom === "a-propos.html" ? "0.5" : "0.2" });
  };
  const FV = lienExt(fanvue, "fanvue.com/nyxswap.fr"), MY = lienExt(S.mym, "mym.fans/Nyxswap"), YT = lienExt(S.youtube, "@newTGstories");
  stat("a-propos.html", "About — New TG Stories, AI-made fictional films and photo stories", "Who is behind New TG Stories, how the AI-made films and photo stories are produced, and where to find more content.", `<h1>About New TG Stories</h1>
<p><strong>New TG Stories</strong> publishes fictional films, photo stories and comics made with artificial intelligence. The stories are about transformations and makeovers: a character discovers themselves, puts on make-up, changes outfit and sees themselves differently. All characters are fictional adults.</p>
<h2>Frequently asked questions</h2>
<details open><summary>What is New TG Stories?</summary><p>Fictional films, photo stories and a comic made with AI, centred on the transformations and makeovers of fictional adult characters.</p></details>
<details><summary>Are the images real? How are they labelled?</summary><p>No: every image and video on the site is generated by artificial intelligence and labelled as such: an “AI-generated” tag on every cover and image, a notice on every page, and IPTC “trainedAlgorithmicMedia” metadata embedded in the image files.</p></details>
<details><summary>Do the characters really exist?</summary><p>No. All characters are fictional adults and all images are AI-generated. Any resemblance to a real person would be coincidental.</p></details>
<details><summary>How are the stories made?</summary><p>Images and videos are created with generative AI tools. Each story is written by hand and then cut into pages; the script, art direction, staging and the choice of every image are entirely the work of the site’s editor, the AI being only a production tool. Care is taken to keep the same face, outfit and setting from one image to the next.</p></details>
<details><summary>Where can I find more content?</summary><p>On Fanvue: ${FV}, and on MYM: ${MY}.</p></details>
<details><summary>How can I contact the editor?</summary><p>The editor remains anonymous. Contact is through the YouTube channel ${YT}. See also the <a href="mentions-legales.html">legal notice</a>.</p></details>
<h2>The stories</h2>
<p>Find all the photo stories and films on the <a href="./">home page</a>.</p>`);
  stat("mentions-legales.html", "Legal notice — New TG Stories", "Legal notice of New TG Stories: anonymous editor, host, nature of the content, intellectual property and personal data.", `<h1>Legal notice</h1>
<h2>Site editor</h2>
<p>“New TG Stories” is a personal website. It presents its works and links to its editor’s page on the Fanvue platform, where additional content is offered by subscription; that content is governed by the platform’s terms. Its editor is an individual who has chosen to remain anonymous, in accordance with article 6, III-2 of French law no. 2004-575 of 21 June 2004 on trust in the digital economy. Their identity is disclosed to the host, which may pass it to the judicial authorities on request.</p>
<p>All images and videos published on this site are generated by artificial intelligence; they are labelled as such (visible tags and metadata embedded in the files). The script, art direction and staging of each work are by the site’s editor. The characters are fictional adults.</p>
<p>Contact: through the YouTube channel ${YT}.</p>
<h2>Host</h2>
<p>GitHub, Inc. (GitHub Pages)<br>88 Colin P. Kelly Jr Street, San Francisco, CA 94107, United States<br>${lienExt("https://pages.github.com", "pages.github.com")}</p>
<h2>Nature of the content</h2>
<p>This site presents works of fiction (films, photo stories and a comic). The characters are fictional adults. Any resemblance to existing people would be coincidental. Some images, videos or sounds are generated or assisted by artificial intelligence; this is stated where the work is concerned.</p>
<h2>Intellectual property</h2>
<p>All content on the site (texts, images, videos, music, trademarks) is protected by copyright. Any reproduction or distribution without prior written permission is prohibited. Trademarks and names mentioned belong to their respective owners.</p>
<h2>YouTube videos</h2>
<p>Videos are hosted by YouTube and embedded in “no-cookie” mode: the player only loads on click. By playing a video you are subject to YouTube’s (Google’s) terms and privacy policy.</p>
<h2>Personal data</h2>
<p>This site collects no personal data and uses no accounts, forms, or tracking cookies without your consent. Audience measurement (Google Tag Manager / Google Analytics) only loads after you consent through the banner shown on your first visit; you may refuse it, or change your mind at any time: <a href=\"#\" data-cookies>cookie settings</a>. Your choice is kept for 6 months in your browser. If you write to us, your e-mail address is used only to reply. You may exercise your rights of access, rectification and erasure by writing through the contact above, and lodge a complaint with the CNIL (cnil.fr).</p>
<h2>Liability</h2>
<p>The editor strives to provide accurate information but cannot guarantee the absence of errors. They are not responsible for the content of third-party sites linked from this one.</p>
<p class="maj">Last updated: 17 December 2026</p>`);
  return pages;
};
