// Contrôle avant publication. Usage : node verifier.js   (code de sortie 1 s'il y a une erreur ; appelé par le hook pre-push)
//   1. pages à jour : relance creer-pages.js et vérifie que data.js, l'accueil, les histoires et en/ ne changent pas
//   2. liens et images internes de toutes les pages HTML : la cible existe
//   3. images du contenu (couvertures, planches, BD, vignettes) : présentes et filigranées (filigrane.json)
//   4. méta : title, description (≤ 170), canonical, hreflang cohérents, pas de titre en double
const fs = require("fs"), path = require("path"), cp = require("child_process"), crypto = require("crypto");
const R = __dirname, erreurs = [], avis = [];
const err = m => erreurs.push(m), av = m => avis.push(m);
const lister = (d, ok) => fs.readdirSync(path.join(R, d), { withFileTypes: true }).flatMap(x => {
  const rel = d ? d + "/" + x.name : x.name;
  if (x.name === ".git" || x.name === "node_modules") return [];
  return x.isDirectory() ? lister(rel, ok) : (ok(rel) ? [rel] : []);
});
const html = lister("", f => f.endsWith(".html"));

// 1. pages à jour
const empreinte = () => crypto.createHash("sha1").update([...lister("", f => /^(js\/data\.js|index\.html|histoires\/.*\.html|en\/.*\.html)$/.test(f))].sort().map(f => f + fs.readFileSync(path.join(R, f))).join("")).digest("hex");
const avant = empreinte();
try { cp.execFileSync("node", ["creer-pages.js"], { cwd: R, stdio: "pipe" }); } catch (x) { err("creer-pages.js échoue : " + String(x.stderr || x.message).split("\n")[0]); }
if (empreinte() !== avant) err("Les pages n'étaient pas à jour : creer-pages.js vient de les régénérer. Vérifier, ajouter et valider (git add -A ; git commit), puis repousser.");

// 2. liens et images internes
for (const f of html) {
  const t = fs.readFileSync(path.join(R, f), "utf8");
  for (const m of t.matchAll(/(?:src|href)="([^"]+)"/g)) {
    let u = m[1].split("#")[0].split("?")[0];
    if (!u || /^(https?:|mailto:|data:|tel:|javascript:)/.test(u)) continue;
    let p = u.startsWith("/") ? path.join(R, u) : path.join(R, path.dirname(f), u);
    if (u.endsWith("/")) p = path.join(p, "index.html");
    if (!fs.existsSync(p)) err(`${f} : cible introuvable « ${m[1]} »`);
  }
}

// 3. images du contenu et filigrane
global.window = {}; require("./js/data.js");
const S = window.SITE, fil = new Set(JSON.parse(fs.readFileSync(path.join(R, "filigrane.json"), "utf8")));
const logo = new Set(fs.existsSync(path.join(R, "logo.json")) ? JSON.parse(fs.readFileSync(path.join(R, "logo.json"), "utf8")) : []);
const images = new Set();
S.romans.forEach(r => { images.add(r.couverture); (r.planches || []).forEach(p => { images.add(p.image); if (p.photo) images.add(p.photo); }); });
(S.personnages || []).forEach(p => { if (p.vignette) images.add(p.vignette); });
if (S.bd) S.bd.planches.forEach((p, i) => { images.add(`bd/${S.bd.id}/planche-${i + 1}.jpg`); });
for (const i of images) {
  if (!i || /^https?:/.test(i)) continue;
  if (!fs.existsSync(path.join(R, i))) err(`image absente : ${i}`);
  else if (!fil.has(i)) av(`image sans filigrane enregistré (filigrane.json) : ${i}`);
  else if (/^(romans|bd)\//.test(i) && !logo.has(i)) av(`image sans logo nyxswap.fr (logo.json, lancer node ajouter-logo.js) : ${i}`);
}
for (const f of fil) if (!fs.existsSync(path.join(R, f))) av(`filigrane.json cite un fichier absent : ${f}`);

// 4. méta
const titres = {};
for (const f of html) {
  const t = fs.readFileSync(path.join(R, f), "utf8");
  const titre = (/<title>([^<]*)<\/title>/.exec(t) || [])[1], desc = (/<meta name="description" content="([^"]*)"/.exec(t) || [])[1];
  if (!titre) err(`${f} : pas de <title>`); else (titres[titre] = titres[titre] || []).push(f);
  if (!desc) av(`${f} : pas de meta description`); else if (desc.length > 170) err(`${f} : description trop longue (${desc.length})`);
  if (!/<link rel="canonical"/.test(t)) av(`${f} : pas de canonical`);
  if (/hreflang="en"/.test(t) && !/hreflang="fr"/.test(t)) err(`${f} : hreflang en sans fr`);
}
for (const [t, fs_] of Object.entries(titres)) if (fs_.length > 1) err(`titre en double « ${t} » : ${fs_.join(", ")}`);
const lourds = lister("", f => /\.(jpg|png)$/.test(f) && fs.statSync(path.join(R, f)).size > 1.5e6);
if (lourds.length) av(`${lourds.length} image(s) > 1,5 Mo (ex. ${lourds[0]})`);
if (fs.existsSync(path.join(R, "Originaux_site"))) err("Originaux_site ne doit jamais être dans le site");

avis.forEach(m => console.log("avis   :", m));
erreurs.forEach(m => console.log("ERREUR :", m));
console.log(`${html.length} pages, ${images.size} images de contenu : ${erreurs.length} erreur(s), ${avis.length} avis.`);
process.exit(erreurs.length ? 1 : 0);
