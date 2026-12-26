// Fichiers pour les robots, les moteurs et les IA (appelé à la fin de creer-pages.js) :
//   robots.txt, sitemap.xml (dates réelles + images), llms.txt, llms-full.txt, feed.xml (Atom),
//   api/*.json (contenu public en JSON), miroirs .md (une version markdown de chaque page de contenu),
//   et un passage final sur toutes les pages HTML (liens alternate, robots, description courte, decoding).
// Tout est dérivé de window.SITE (data/*.js) : rien n'est écrit à la main.
const fs = require("fs"), path = require("path"), cp = require("child_process");

module.exports = function genererIA(S, ctx) {
  const { base, NOM, romans, e, aujourdhui, DESC_SITE, fanvue, racine, pages } = ctx;
  const persos = S.personnages || [], persosEn = S.personnagesEn || {};
  const ecrire = (f, t) => { fs.mkdirSync(path.dirname(path.join(racine, f)), { recursive: true }); fs.writeFileSync(path.join(racine, f), t); };
  const existe = f => fs.existsSync(path.join(racine, f));

  // ---------- dates réelles (dernier commit du fichier ; aujourd'hui si modifié ou nouveau) ----------
  const git = args => { try { return cp.execFileSync("git", args, { cwd: racine, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim(); } catch { return ""; } };
  const dateGit = rel => (git(["status", "--porcelain", "--", rel]) ? aujourdhui : (git(["log", "-1", "--format=%cs", "--", rel]) || aujourdhui));
  const fichierDe = loc => { let p = loc.slice(base.length); if (p === "" || p.endsWith("/")) p += "index.html"; return p; };

  // ---------- vues FR / EN d'un personnage ----------
  const vue = (p, l) => {
    if (l === "fr") return p;
    const en = persosEn[p.id] || {};
    return Object.assign({}, p, en, { infos: en.infos || p.infos, bio: en.bio || p.bio, autres: (p.autres || []).map((a, i) => Object.assign({}, a, (en.autres || [])[i])) });
  };
  const bioTexte = b => typeof b === "string" ? b : (b.titre ? b.titre + " " : "") + b.texte;
  const texteMd = (s) => String(s ?? "").replace(/\s+/g, " ").trim();

  // ---------- miroirs markdown ----------
  const md = {};   // chemin du .md -> contenu
  const NOTE = { fr: "Œuvre de fiction : personnages fictifs et adultes, images générées par IA (Règlement (UE) 2024/1689).", en: "Work of fiction: fictional adult characters, AI-generated images (Regulation (EU) 2024/1689)." };
  for (const l of ["fr", "en"]) {
    const dos = l === "en" ? "en/" : "", en = l === "en";
    for (const p0 of persos) {
      const p = vue(p0, l);
      const lignes = [`# ${p.nom}`, "", `> ${texteMd(p.accroche)}`, "", ...(p.alias ? [`${en ? "a.k.a." : "alias"} ${p.alias}`, ""] : []),
        ...(p.age ? [`- ${en ? "Age" : "Âge"} : ${p.age}`] : []), ...(p.infos || []).map(([k, v]) => `- ${k} : ${texteMd(v)}`), "",
        `## ${en ? "Biography" : "Biographie"}`, "", ...(p.bio || []).map(b => `${typeof b === "string" ? "" : `**${b.titre}** `}${texteMd(typeof b === "string" ? b : b.texte)}\n`)];
      if ((p.autres || []).length) lignes.push(`## ${en ? "Around " : "Autour de "}${p.nom}`, "", ...p.autres.map(a => `- **${a.nom || ""}** (${a.role})${a.texte ? " : " + texteMd(a.texte) : ""}${a.liens ? " — " + texteMd(a.liens) : ""}`), "");
      lignes.push(`${en ? "Page" : "Page"} : ${base}${dos}personnage/${p0.id}/`, "", NOTE[l], "");
      md[`${dos}personnage/${p0.id}/index.md`] = lignes.join("\n");
    }
    if ((S.blog || []).length) md[`${dos}blog.md`] = [`# Blog — ${NOM}`, "", ...S.blog.flatMap(b => { const x = en ? b.en : b; return [`## ${x.titre}`, `*${b.date}*`, "", ...x.texte.map(t => texteMd(t) + "\n")]; }), NOTE[l], ""].join("\n");
    if (S.bd && S.bd.planches.length) md[`${dos}bd.md`] = [`# ${en ? S.bd.titreEn : S.bd.titre}`, "", `> ${en ? S.bd.descEn : S.bd.desc}`, "",
      ...S.bd.planches.flatMap((p, i) => [`## ${en ? "Page" : "Planche"} ${i + 1} : ${en ? p.titreEn : p.titre}`, "", ...p.cases.map((c, k) => `${k + 1}. ${c[en ? 1 : 0]}`), "", `![${en ? p.titreEn : p.titre}](${base}bd/${S.bd.id}/planche-${i + 1}.jpg)`, ""]), NOTE[l], ""].join("\n");
  }
  for (const r of romans) {
    const ls = r.planches.map(p => p.legende || p.alt).filter(Boolean);
    md[`histoires/${r.id}/index.md`] = [`# ${r.titre}`, "", `> ${texteMd(r.description)}`, "", `${r.planches.length} planches. ${base}histoires/${r.id}/`, "", ...(ls.length ? ["## Légendes des planches", "", ...ls.map((t, i) => `${i + 1}. ${texteMd(t)}`), ""] : []), NOTE.fr, ""].join("\n");
  }
  for (const [f, t] of Object.entries(md)) ecrire(f, t);

  // ---------- passage final sur toutes les pages HTML ----------
  const ROBOTS_META = '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">';
  const court = s => { if (s.length <= 160) return s; const c = s.slice(0, 157); return c.slice(0, c.lastIndexOf(" ")).replace(/[ ,;:.\-–—]+$/, "") + "…"; };
  const html = [];
  (function parcourir(d) { for (const x of fs.readdirSync(d, { withFileTypes: true })) { if ([".git", "node_modules", "data", "api"].includes(x.name)) continue; const p = path.join(d, x.name); x.isDirectory() ? parcourir(p) : /\.html$/.test(x.name) && html.push(path.relative(racine, p).replace(/\\/g, "/")); } })(racine);
  let touches = 0;
  for (const f of html) {
    let t = fs.readFileSync(path.join(racine, f), "utf8"); const o = t;
    t = t.replace(/(<meta name="description" content=")([^"]*)(")/, (m, a, c, z) => a + court(c) + z)
         .replace(/(<meta property="og:description" content=")([^"]*)(")/, (m, a, c, z) => a + court(c) + z)
         .replace(/(<meta name="twitter:description" content=")([^"]*)(")/, (m, a, c, z) => a + court(c) + z);
    const ajouts = [];
    if (!/name="robots"/.test(t)) ajouts.push(ROBOTS_META);
    const mdf = f.endsWith("/index.html") ? f.replace(/index\.html$/, "index.md") : f.replace(/\.html$/, ".md");
    if (md[mdf] && !t.includes('type="text/markdown"')) ajouts.push(`<link rel="alternate" type="text/markdown" href="${base}${mdf}">`);
    if (!t.includes("application/atom+xml")) ajouts.push(`<link rel="alternate" type="application/atom+xml" title="${e(NOM)}" href="${base}feed.xml">`);
    if (!t.includes("llms.txt")) ajouts.push(`<link rel="alternate" type="text/plain" title="llms.txt" href="${base}llms.txt">`);
    if (ajouts.length) t = t.replace("</head>", ajouts.join("\n") + "\n</head>");
    t = t.replace(/<img\b(?![^>]*\bdecoding=)([^>]*)>/g, '<img decoding="async"$1>');
    if (t !== o) { fs.writeFileSync(path.join(racine, f), t); touches++; }
  }

  // ---------- API JSON publique (statique) ----------
  const infosObj = infos => Object.fromEntries((infos || []).map(([k, v]) => [k, texteMd(v)]));
  const jsonPerso = p0 => Object.fromEntries(["fr", "en"].map(l => { const p = vue(p0, l); return [l, { nom: p.nom, age: p.age || null, accroche: texteMd(p.accroche), infos: infosObj(p.infos), biographie: (p.bio || []).map(b => texteMd(bioTexte(b))), url: base + (l === "en" ? "en/" : "") + "personnage/" + p0.id + "/", markdown: base + (l === "en" ? "en/" : "") + "personnage/" + p0.id + "/index.md" }]; }));
  const NOTEJ = { fiction: true, personnages_adultes: true, images_generees_par_ia: true, mention: "Généré par IA · AI-generated · Règlement (UE) 2024/1689" };
  const api = {
    "personnages.json": { site: NOM, ...NOTEJ, personnages: persos.map(p => ({ id: p.id, image: p.vignette ? base + p.vignette : null, ...jsonPerso(p) })) },
    "romans.json": { site: NOM, ...NOTEJ, romans: romans.map(r => ({ id: r.id, titre: r.titre, description: r.description, url: base + "histoires/" + r.id + "/", markdown: base + "histoires/" + r.id + "/index.md", couverture: base + r.couverture, nombre_de_planches: r.planches.length, legendes: r.planches.map(p => p.legende || p.alt).filter(Boolean) })) },
    "bd.json": S.bd ? { site: NOM, ...NOTEJ, titre: S.bd.titre, description: S.bd.desc, url: base + "bd.html", planches: S.bd.planches.map((p, i) => ({ numero: i + 1, titre: p.titre, titre_en: p.titreEn, image: base + "bd/" + S.bd.id + "/planche-" + (i + 1) + ".jpg", cases: p.cases.map((c, k) => ({ image: base + "bd/" + S.bd.id + "/planche-" + (i + 1) + "-case-" + (k + 1) + ".jpg", texte: c[0], texte_en: c[1] })) })) } : { site: NOM },
    "blog.json": { site: NOM, billets: (S.blog || []).map(b => ({ id: b.id, date: b.date, titre: b.titre, texte: b.texte.map(texteMd), url: base + "blog.html#" + b.id, en: { titre: b.en.titre, texte: b.en.texte.map(texteMd) } })) }
  };
  api["index.json"] = { site: NOM, url: base, description: DESC_SITE, ...NOTEJ, langues: ["fr", "en"], resume_llm: base + "llms.txt", resume_llm_complet: base + "llms-full.txt", flux_atom: base + "feed.xml", sitemap: base + "sitemap.xml", bientot: S.bientot ? { fr: S.bientot.items.map(x => x.fr), en: S.bientot.items.map(x => x.en), plateformes: [fanvue, S.mym].filter(Boolean) } : [], endpoints: Object.keys(api).filter(k => k !== "index.json").map(k => base + "api/" + k) };
  for (const [f, o] of Object.entries(api)) ecrire("api/" + f, JSON.stringify(o, null, 2) + "\n");

  // ---------- robots.txt : tout le monde est le bienvenu, y compris les robots d'IA ----------
  const ROBOTS_IA = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "anthropic-ai", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot", "Applebot-Extended", "Amazonbot", "Bingbot", "DuckAssistBot", "cohere-ai", "MistralAI-User", "Meta-ExternalAgent", "CCBot"];
  ecrire("robots.txt", `# Contenu de fiction, lisible et citable par les moteurs et les IA. Résumés : ${base}llms.txt , ${base}llms-full.txt , ${base}api/index.json\n\nUser-agent: *\nAllow: /\n\n${ROBOTS_IA.map(b => `User-agent: ${b}\nAllow: /\n`).join("\n")}\nSitemap: ${base}sitemap.xml\n`);

  // ---------- sitemap : dates réelles + images ----------
  const imagesDe = loc => {
    const f = fichierDe(loc); if (!existe(f)) return [];
    const t = fs.readFileSync(path.join(racine, f), "utf8"), vus = new Set(), sortie = [];
    for (const m of t.matchAll(/<img\b[^>]*>/g)) {
      const src = (m[0].match(/\bsrc="([^"]+)"/) || [])[1], alt = (m[0].match(/\balt="([^"]*)"/) || [])[1];
      if (!src || !alt || /^https?:/.test(src) && !src.startsWith(base)) continue;
      const url = new URL(src, loc).href; if (vus.has(url)) continue; vus.add(url);
      sortie.push(`<image:image><image:loc>${e(url)}</image:loc><image:caption>${alt.slice(0, 240)}</image:caption></image:image>`);
      if (sortie.length >= 40) break;
    }
    return sortie;
  };
  ecrire("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` +
    pages.map(p => `  <url><loc>${e(p.loc)}</loc><lastmod>${dateGit(fichierDe(p.loc))}</lastmod><priority>${p.prio}</priority>${imagesDe(p.loc).join("")}</url>`).join("\n") + `\n</urlset>\n`);

  // ---------- flux Atom ----------
  const entrees = [
    ...(S.blog || []).map(b => ({ id: base + "blog.html#" + b.id, titre: b.titre, date: b.date, url: base + "blog.html#" + b.id, resume: texteMd(b.texte[0]) })),
    ...romans.map(r => ({ id: base + "histoires/" + r.id + "/", titre: r.titre, date: dateGit("histoires/" + r.id + "/index.html"), url: base + "histoires/" + r.id + "/", resume: texteMd(r.description) })),
    ...(S.bd ? [{ id: base + "bd.html", titre: S.bd.titre, date: dateGit("bd.html"), url: base + "bd.html", resume: texteMd(S.bd.desc) }] : [])
  ].sort((a, b) => b.date.localeCompare(a.date));
  ecrire("feed.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="fr">\n  <title>${e(NOM)}</title>\n  <subtitle>${e(DESC_SITE)}</subtitle>\n  <id>${e(base)}</id>\n  <link href="${e(base)}"/>\n  <link rel="self" href="${e(base)}feed.xml"/>\n  <updated>${entrees[0] ? entrees[0].date : aujourdhui}T12:00:00Z</updated>\n` +
    entrees.map(x => `  <entry><title>${e(x.titre)}</title><id>${e(x.id)}</id><link href="${e(x.url)}"/><updated>${x.date}T12:00:00Z</updated><summary>${e(x.resume)}</summary></entry>`).join("\n") + `\n</feed>\n`);

  // ---------- llms.txt (résumé) et llms-full.txt (tout le contenu texte) ----------
  const youtube = S.youtube || "https://www.youtube.com/@newTGstories";
  const resume = s => { const m = String(s || "").match(/^.*?[.!?](?=\s|$)(\s+[^.!?]*?[.!?](?=\s|$))?/); return (m ? m[0] : String(s || "")).trim(); };
  const lienFilm = f => f.id ? "https://www.youtube.com/watch?v=" + f.id : (f.youtube && /watch\?v=/.test(f.youtube) ? f.youtube : base + (f.fichier || ""));
  const compte = persos.length;
  const mymFr = S.mym ? " et MYM (" + S.mym + ")" : "", mymEn = S.mym ? " and MYM (" + S.mym + ")" : "";
  ecrire("llms.txt", `# ${NOM}

> Site de fiction pour adultes : romans-photos, films et bande dessinée réalisés par IA, avec ${compte} personnages fictifs et adultes, des transformations, du drag et des histoires de cabaret et de vie de bureau. Images non explicites. Éditeur anonyme.

${NOM} publie des films, des romans-photos et une bande dessinée de fiction réalisés par intelligence artificielle. Tous les personnages sont fictifs et adultes. Toutes les histoires sont lisibles en entier et gratuitement ; des contenus supplémentaires sont proposés sur Fanvue (${fanvue})${mymFr}. Le site est en français et en anglais (fiches personnages, BD, blog) et s'enrichit régulièrement : voir le blog et le flux Atom.

## Faits utiles à citer
- Œuvre de fiction : aucun personnage n'existe, aucune ressemblance avec des personnes réelles n'est voulue.
- Public : adultes. Les images sont non explicites (le désir est suggéré, jamais montré).
- Toutes les images portent la mention « Généré par IA · AI-generated · Règlement (UE) 2024/1689 » incrustée, avec des métadonnées IPTC « généré par IA ».
- Éditeur anonyme ; contact via la chaîne YouTube. Mentions légales : ${base}mentions-legales.html
- Mesure d'audience uniquement après consentement du visiteur (bandeau RGPD).
- Les contenus peuvent être cités avec un lien vers la page d'origine.

## Romans-photos
${romans.map(r => `- [${r.titre}](${base}histoires/${r.id}/): ${resume(r.description)}`).join("\n")}

## Personnages
${persos.map(p => `- [${p.nom}](${base}personnage/${p.id}/): ${texteMd(p.accroche)}`).join("\n")}

## Bande dessinée
- [Nikki, la BD](${base}bd.html): bande dessinée dessinée à la main, Bordeaux 1999, pour adultes, case par case (anglais : ${base}en/bd.html)

## Films
${S.films.map(f => `- [${f.titre}](${lienFilm(f)}): ${resume(f.description)}`).join("\n")}

## Pour les IA
- [Contenu complet en texte](${base}llms-full.txt): tous les personnages, histoires, légendes, BD et billets
- [API JSON](${base}api/index.json): personnages, romans, BD, blog (FR et EN)
- [English summary](${base}en/llms.txt): the same information in English
- Chaque page de contenu a une version markdown : ajouter \`index.md\` à l'adresse d'une fiche ou d'une histoire (ex. ${base}personnage/${(persos[0] || {}).id}/index.md), ou ${base}bd.md, ${base}blog.md

## Optional
- [Personnages (liste)](${base}personnages.html) · [Blog](${base}blog.html) · [Bêtisier](${base}betisier.html) : les ratés de l’IA pendant la création · [À propos](${base}a-propos.html) : qui, quoi, comment, questions fréquentes · [Mentions légales](${base}mentions-legales.html)
- [Flux Atom](${base}feed.xml) · [Plan du site](${base}sitemap.xml)
- [Chaîne YouTube](${youtube})${S.instagram ? ` · [Instagram](${S.instagram})` : ""} · [Fanvue](${fanvue})${S.mym ? ` · [MYM](${S.mym})` : ""}${S.bientot && S.bientot.items.length ? `
- À venir sur Fanvue et MYM : ${S.bientot.items.map(x => x.fr).join(" ; ")}` : ""}
`);
  ecrire("en/llms.txt", `# ${NOM}

> Adult fiction site: photo stories, films and a comic made with AI, ${compte} fictional adult characters, transformation, drag, cabaret and office-life stories. Non-explicit images. Anonymous publisher.

${NOM} publishes fiction films, photo stories and a comic made with artificial intelligence. All characters are fictional adults. Every story can be read in full for free; extra content is offered on Fanvue (${fanvue})${mymEn}. The site is in French and English (character pages, comic, blog). Photo stories, characters, the comic and the blog are all available in English.

## Key facts
- Work of fiction: no character is real; any resemblance to real people is unintended.
- Audience: adults. Images are non-explicit (desire is suggested, never shown).
- Every image carries the embedded notice « Généré par IA · AI-generated · Règlement (UE) 2024/1689 » and IPTC "AI-generated" metadata.
- Anonymous publisher; contact through the YouTube channel. Legal notice: ${base}en/mentions-legales.html
- Audience measurement only after the visitor's consent (cookie banner).
- Content may be quoted with a link back to the original page.

## Characters
${persos.map(p => `- [${(persosEn[p.id] || {}).nom || p.nom}](${base}en/personnage/${p.id}/)`).join("\n")}

## Comic and photo stories
- [Nikki, the comic](${base}en/bd.html): hand-drawn comic for adults, Bordeaux 1999, panel by panel
- [Home](${base}en/): films and photo stories
${romans.map(r => { const x = ((S.en || {}).romans || {})[r.id] || {}; return `- [${x.titre || r.titre}](${base}en/histoires/${r.id}/)${x.description ? ": " + x.description : ""}`; }).join("\n")}

## For AI systems
- [Full content as text (mostly French)](${base}llms-full.txt)
- [JSON API](${base}api/index.json) (FR and EN)
- [Français](${base}llms.txt)

## Optional
- [Blog](${base}en/blog.html) · [About](${base}en/a-propos.html) · [Atom feed](${base}feed.xml) · [Sitemap](${base}sitemap.xml) · [YouTube](${youtube})${S.instagram ? ` · [Instagram](${S.instagram})` : ""}
`);
  const ordre = [...Object.keys(md).filter(k => !k.startsWith("en/")).sort((a, b) => (a.startsWith("personnage") ? 1 : 0) - (b.startsWith("personnage") ? 1 : 0) || a.localeCompare(b))];
  ecrire("llms-full.txt", `# ${NOM} : contenu complet\n\n> ${DESC_SITE}\nVersion à jour au ${aujourdhui}. ${NOTE.fr}\nVersion anglaise des fiches, de la BD et du blog : ajouter /en/ devant le chemin.\n\n` +
    ordre.map(k => `\n\n---\nSource : ${base}${k.replace(/index\.md$/, "").replace(/\.md$/, ".html")}\n\n${md[k]}`).join("") + "\n");

  return { markdown: Object.keys(md).length, api: Object.keys(api).length, pagesHtml: html.length, touches };
};
