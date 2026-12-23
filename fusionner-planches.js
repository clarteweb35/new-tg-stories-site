// Crée les planches paysage « heure + photo » déclarées dans data/11_fusion.js (carton à gauche, photo à droite).
// Usage : node fusionner-planches.js   (ne recrée pas un fichier déjà présent ; nécessite ffmpeg)
// Les deux images d'origine portent déjà le filigrane IA : la planche fusionnée est inscrite dans filigrane.json
// (jamais deux fois), puis lancer : node marquer-ia.js  puis  node creer-pages.js
const fs = require("fs"), path = require("path"), cp = require("child_process");
global.window = {}; require("./js/data.js");
const liste = path.join(__dirname, "filigrane.json");
const faits = new Set(fs.existsSync(liste) ? JSON.parse(fs.readFileSync(liste, "utf8")) : []);
let n = 0;
for (const r of window.SITE.romans) for (const p of r.planches) {
  if (!p.paysage) continue;
  const out = path.join(__dirname, p.image);
  if (fs.existsSync(out)) { faits.add(p.image); continue; }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  cp.execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", path.join(__dirname, p.heure), "-i", path.join(__dirname, p.photo),
    "-filter_complex", "[0:v]scale=-2:1152[a];[1:v]scale=-2:1152[b];[a][b]hstack=2", "-q:v", "3", out]);
  faits.add(p.image); n++;
}
fs.writeFileSync(liste, JSON.stringify([...faits].sort(), null, 2) + "\n");
console.log(n + " planche(s) paysage créée(s). Relancer : node marquer-ia.js");
