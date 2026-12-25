// Incruste le logo « nyxswap.fr » (croissants dorés + adresse) en filigrane, en bas à droite, dans les images du lecteur (romans/ et bd/).
// But : une photo enregistrée par un visiteur porte toujours la signature du site.
// Utilisation : node ajouter-logo.js   (traite les images pas encore listées dans logo.json ; ne jamais en traiter une deux fois)
// Ordre du pipeline : ajouter-filigrane.js → creer-pages.js → fusionner-planches.js → ajouter-logo.js → marquer-ia.js → creer-pages.js
// (la fusion se fait AVANT le logo : une planche paysage reçoit son propre logo, ses photos source aussi).
// logo.json liste aussi les cartes noires (déclarées « traitées, sans logo »).
// Nécessite ffmpeg (sur le PATH) et la police Arial gras de Windows. Ne modifie que les copies du site.
const fs = require("fs"), path = require("path"), cp = require("child_process");
const liste = path.join(__dirname, "logo.json");
const faits = new Set(fs.existsSync(liste) ? JSON.parse(fs.readFileSync(liste, "utf8")) : []);
const marque = path.join(__dirname, "..", "social", "nyxswap-logo-mark.png");
const tmpTxt = path.join(__dirname, "wm_logo_tmp.txt");
if (!fs.existsSync(marque)) { console.error("Logo introuvable : " + marque); process.exit(1); }
fs.writeFileSync(tmpTxt, "nyxswap.fr", "utf8");
const toutes = [];
for (const dossier of ["romans", "bd"]) (function parcourir(d) {
  if (!fs.existsSync(d)) return;
  for (const x of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, x.name);
    if (x.isDirectory()) parcourir(p); else if (/\.jpe?g$/i.test(x.name)) toutes.push(path.relative(__dirname, p).replace(/\\/g, "/"));
  }
})(path.join(__dirname, dossier));
// Les cartes noires de texte (heure, date, légende, mention IA en pied) ne portent PAS le logo : il chevaucherait leur pied de page.
// Détection : bords haut, gauche et droit entièrement noirs (une photo n'en a presque jamais).
function estCarte(src) {
  const px = cp.execFileSync("ffmpeg", ["-loglevel", "error", "-i", src, "-vf", "scale=32:32:flags=area,format=gray", "-f", "rawvideo", "-"], { maxBuffer: 1 << 20 });
  for (let i = 0; i < 32; i++) for (const [x, y] of [[i, 0], [0, i], [31, i]]) if (px[y * 32 + x] > 8) return false;
  return true;
}
let n = 0, cartes = 0;
for (const f of toutes) {
  if (faits.has(f)) continue;
  if (estCarte(path.join(__dirname, f))) { faits.add(f); cartes++; continue; }
  const src = path.join(__dirname, f), out = src + ".tmp.jpg";
  const w = parseInt(cp.execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width", "-of", "csv=p=0", src]).toString(), 10);
  const t = Math.max(16, Math.round(w * 0.03));                 // même module que la mention IA
  const hm = Math.round(t * 1.5), marge = Math.round(t * 0.7);
  const fc = `[1:v]crop=ih*0.62:ih*0.62:ih*0.19:ih*0.19,scale=-1:${hm}[m];` +
    `[0:v]drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':textfile=wm_logo_tmp.txt:fontsize=${t}:fontcolor=0xE6BF7F@0.9:box=1:boxcolor=black@0.32:boxborderw=${Math.round(t * 0.28)}:shadowcolor=black@0.8:shadowx=1:shadowy=1:x=w-text_w-${marge}:y=h-${Math.round(t * 3.7)}[v];` +
    `[v][m]overlay=x=W-${marge}-${Math.round(t * 5.6)}-w-${Math.round(t * 0.35)}:y=H-${Math.round(t * 3.7)}-(h-${t})/2-${Math.round(t * 0.1)}`;
  try {
    cp.execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", src, "-i", marque, "-filter_complex", fc, "-q:v", "2", out], { cwd: __dirname });
    fs.renameSync(out, src); faits.add(f); n++;
  } catch (err) { console.error("ÉCHEC : " + f); if (fs.existsSync(out)) fs.unlinkSync(out); }
}
fs.unlinkSync(tmpTxt);
fs.writeFileSync(liste, JSON.stringify([...faits].sort(), null, 2) + "\n");
console.log(n + " image(s) marquée(s) du logo nyxswap.fr, " + cartes + " carte(s) noire(s) laissée(s) sans logo. Relancer : node marquer-ia.js");
