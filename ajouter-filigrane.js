// Ajoute le filigrane « Généré par IA · AI-generated · Règlement (UE) 2024/1689 » dans les images (romans/ et personnages/).
// RÈGLE : toute image mise en ligne doit porter ce filigrane. À lancer après avoir ajouté des images, puis lancer marquer-ia.js.
// Utilisation : node ajouter-filigrane.js           (traite toutes les images pas encore listées dans filigrane.json)
// Les images déjà traitées sont listées dans filigrane.json : ne jamais filigraner deux fois la même image.
// Nécessite ffmpeg (sur le PATH) et la police Arial de Windows. Ne modifie que les copies du site, jamais Originaux_site/.
const fs = require("fs"), path = require("path"), cp = require("child_process");
const TEXTE = "Généré par IA · AI-generated · Règlement (UE) 2024/1689";
const liste = path.join(__dirname, "filigrane.json");
const faits = new Set(fs.existsSync(liste) ? JSON.parse(fs.readFileSync(liste, "utf8")) : []);
const tmpTxt = path.join(__dirname, "wm_tmp.txt");
fs.writeFileSync(tmpTxt, TEXTE, "utf8");
const toutes = [];
(function parcourir(d) {
  for (const x of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, x.name);
    if (x.isDirectory()) parcourir(p); else if (/\.jpe?g$/i.test(x.name)) toutes.push(path.relative(__dirname, p).replace(/\\/g, "/"));
  }
})(path.join(__dirname, "romans"));
(function parcourir(d) {
  if (!fs.existsSync(d)) return;
  for (const x of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, x.name);
    if (x.isDirectory()) parcourir(p); else if (/\.jpe?g$/i.test(x.name)) toutes.push(path.relative(__dirname, p).replace(/\\/g, "/"));
  }
})(path.join(__dirname, "bd"));
(function parcourir(d) { if (fs.existsSync(d)) for (const x of fs.readdirSync(d)) if (/\.jpe?g$/i.test(x)) toutes.push("personnages/" + x); })(path.join(__dirname, "personnages"));
(function parcourir(d) { if (fs.existsSync(d)) for (const x of fs.readdirSync(d)) if (/\.jpe?g$/i.test(x)) toutes.push("betisier/" + x); })(path.join(__dirname, "betisier"));
let n = 0;
for (const f of toutes) {
  if (faits.has(f)) continue;
  const src = path.join(__dirname, f), out = src + ".tmp.jpg";
  const w = parseInt(cp.execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width", "-of", "csv=p=0", src]).toString(), 10);
  const taille = Math.max(14, Math.round(w * 0.03));
  const vf = `drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':textfile=wm_tmp.txt:fontsize=${taille}:fontcolor=white@0.85:shadowcolor=black@0.8:shadowx=1:shadowy=1:x=(w-text_w)/2:y=h-${Math.round(taille * 1.6)}`;
  try {
    cp.execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", src, "-vf", vf, "-q:v", "2", out], { cwd: __dirname });
    fs.renameSync(out, src); faits.add(f); n++;
  } catch (err) { console.error("ÉCHEC : " + f); if (fs.existsSync(out)) fs.unlinkSync(out); }
}
fs.unlinkSync(tmpTxt);
fs.writeFileSync(liste, JSON.stringify([...faits].sort(), null, 2) + "\n");
console.log(n + " image(s) filigranée(s). Relancer : node marquer-ia.js");
