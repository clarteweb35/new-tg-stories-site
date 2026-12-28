// Ajoute le bandeau RGPD (js/rgpd.js) à toutes les pages HTML et ouvre la CSP à Google Tag Manager. Idempotent.
// Appelé en fin de creer-pages.js ; utilisable seul : node ajouter-rgpd.js
const fs = require("fs"), path = require("path");
module.exports = (racine = __dirname) => {
  global.window = global.window || {}; require(path.join(racine, "js", "data.js")); const S = window.SITE;
  const GTM_SCRIPT = "https://www.googletagmanager.com", GTM_CO = "https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com";
  // Dossier de la page Univers non répertoriée (absent des données publiques : lu dans data/15_univers.js)
  const univers = ((fs.readFileSync(path.join(racine, "data", "15_univers.js"), "utf8").match(/universDossier\s*=\s*"([^"]+)"/) || [])[1]) || "";
  let n = 0;
  const parcourir = d => fs.readdirSync(d, { withFileTypes: true }).forEach(x => {
    const p = path.join(d, x.name);
    if (x.isDirectory()) { if (!/^(node_modules|\.git|\.githooks)$/.test(x.name)) parcourir(p); return; }
    if (!/\.html$/.test(x.name)) return;
    let t = fs.readFileSync(p, "utf8"), o = t;
    const prefixe = "../".repeat(path.relative(racine, p).split(path.sep).length - 1);
    t = t.replace(/(<meta http-equiv="Content-Security-Policy" content=")([^"]*)(")/, (m, a, csp, z) => {
      const d = {}; csp.split(";").map(s => s.trim()).filter(Boolean).forEach(s => { const [k, ...v] = s.split(/\s+/); d[k] = v; });
      const ajoute = (k, vals) => { d[k] = d[k] || (k === "script-src" ? ["'self'"] : []); vals.forEach(v => { if (!d[k].includes(v)) d[k].push(v); }); };
      ajoute("script-src", [GTM_SCRIPT]); ajoute("connect-src", GTM_CO.split(" ")); ajoute("img-src", GTM_CO.split(" "));
      return a + Object.entries(d).map(([k, v]) => [k, ...v].join(" ")).join("; ") + z;
    });
    if (S.instagram && !t.includes(S.instagram) && t.includes("</footer>")) t = t.replace(/(<\/footer>)/, ` · <a href="${S.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a>$1`);
    if (!t.includes("data-cookies") && t.includes("</footer>")) { const en = /<html lang="en"/.test(t); t = t.replace("</footer>", ` · <a href="#" data-cookies>${en ? "Cookie settings" : "Gérer les cookies"}</a></footer>`); }
    // « © New TG Stories » du pied de page : lien discret (classe pied-nom, sans apparence de lien) vers la page Univers non répertoriée
    t = t.replace(/(<footer>©\s*)<a class="pied-nom" href="[^"]*">New TG Stories<\/a>/, "$1New TG Stories");
    if (univers) t = t.replace(/(<footer>©\s*)(New TG Stories)/, (m, a, nom) => a + '<a class="pied-nom" href="' + prefixe + univers + '/">' + nom + "</a>");
    if (!t.includes("js/rgpd.js") && t.includes("</body>")) t = t.replace("</body>", `<script src="${prefixe}js/rgpd.js"></script>\n</body>`);
    if (t !== o) { fs.writeFileSync(p, t); n++; }
  });
  parcourir(racine);
  return n;
};
if (require.main === module) console.log(module.exports() + " pages mises à jour (bandeau RGPD).");
