// Crée les trois cartes noires de fin d'un roman-photo (720x1280, comme « Sous les plumes ») :
//   1. liens (Fanvue, MYM, page du roman, YouTube, Instagram : boutons ajoutés par le lecteur, liens: "etendu")
//   2. personnages du roman (un bouton par fiche : fiches: [...])
//   3. page noire avec le logo nyxswap
// Utilisation : node creer-cartes-fin.js <id-du-roman> <premier-numero>   (ex. node creer-cartes-fin.js elle-est-rentree-plus-tot-v3 36)
// Écrit romans/<id>/NNN.jpg, NNN+1, NNN+2, les déclare « traitées » dans filigrane.json et logo.json (la mention IA est déjà dans le pied de chaque carte).
// Ensuite : déclarer les planches dans data/14_fins.js, lancer marquer-ia.js puis creer-pages.js.
const fs = require("fs"), path = require("path"), { spawnSync } = require("child_process");
const [id, debut] = [process.argv[2], parseInt(process.argv[3], 10)];
if (!id || !debut) { console.error("Usage : node creer-cartes-fin.js <id-du-roman> <premier-numero>"); process.exit(1); }
const dossier = path.join(__dirname, "romans", id), tmp = process.env.TEMP || __dirname;
const FONT = n => "C\\:/Windows/Fonts/" + n;
const texte = (nom, t) => { const f = path.join(tmp, "carte_" + nom + ".txt"); fs.writeFileSync(f, t, "utf8"); return f.replace(/\\/g, "/").replace(/:/g, "\\:"); };
const dt = (nom, t, police, taille, couleur, y) => `drawtext=fontfile='${FONT(police)}':textfile='${texte(nom, t)}':fontcolor=${couleur}:fontsize=${taille}:line_spacing=10:x=(w-text_w)/2:y=${y}`;
const pied = [dt("pied1", "Généré par IA · AI-generated", "arial.ttf", 24, "0x8a8a8a", 1182), dt("pied2", "Règlement (UE) 2024/1689 sur l’IA · EU AI Act", "arial.ttf", 18, "0x707070", 1218)];
// Chaque ligne est dessinée séparément pour être centrée.
const lignes = (nom, texteMulti, police, taille, couleur, y0, pas) => texteMulti.split("\n").map((l, i) => dt(nom + i, l, police, taille, couleur, y0 + i * pas));
const cartes = [
  { fr: "Plus d’histoires, de vidéos\net de coulisses :", en: "More stories, videos\nand behind the scenes:", yFr: 470, yEn: 620 },
  { fr: "Les personnages\nde ce roman", en: "The characters of this novel", yFr: 470, yEn: 640 }
];
const sortie = k => path.join(dossier, String(debut + k).padStart(3, "0") + ".jpg");
const ff = a => { const r = spawnSync("ffmpeg", ["-y", "-v", "error", ...a], { encoding: "utf8" }); if (r.status) { console.error(r.stderr); process.exit(1); } };
cartes.forEach((c, k) => ff(["-f", "lavfi", "-i", "color=c=black:s=720x1280", "-vf", [...lignes("fr" + k, c.fr, "arialbd.ttf", 46, "white", c.yFr, 62), ...lignes("en" + k, c.en, "ariali.ttf", 30, "0xb8b8b8", c.yEn, 42), ...pied].join(","), "-frames:v", "1", "-q:v", "2", sortie(k)]));
// carte 3 : logo nyxswap (version sans fond) au centre d'un noir pur
ff(["-f", "lavfi", "-i", "color=c=black:s=720x1280", "-i", path.join(__dirname, "..", "social", "nyxswap-logo-vertical.png"), "-filter_complex", `[1:v]scale=460:-1[l];[0:v][l]overlay=(W-w)/2:(H-h)/2-30,${pied.join(",")}`, "-frames:v", "1", "-q:v", "2", sortie(2)]);
// Déclarées traitées : mention IA déjà incrustée, pas de filigrane ni de logo supplémentaire
for (const f of ["filigrane.json", "logo.json"]) {
  const p = path.join(__dirname, f), l = JSON.parse(fs.readFileSync(p, "utf8"));
  [0, 1, 2].forEach(k => { const n = "romans/" + id + "/" + path.basename(sortie(k)); if (!l.includes(n)) l.push(n); });
  fs.writeFileSync(p, JSON.stringify(l, null, 2) + "\n");
}
console.log("3 cartes créées : " + [0, 1, 2].map(k => path.basename(sortie(k))).join(", "));
