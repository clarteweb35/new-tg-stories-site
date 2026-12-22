// Ajoute à chaque image .jpg du dossier romans/ et personnages/ une métadonnée XMP « généré par IA » (norme IPTC : trainedAlgorithmicMedia),
// lisible par les moteurs de recherche, les réseaux sociaux et les outils de détection.
// Usage : node marquer-ia.js   (sans danger : on peut le relancer, à refaire après tout ajout d'image)
const fs = require("fs"), path = require("path");
const XMP = '<?xpacket begin="\uFEFF" id="W5M0MpCehiHzreSzNTczkc9d"?><x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description rdf:about="" xmlns:Iptc4xmpExt="http://iptc.org/std/Iptc4xmpExt/2008-02-18/" xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/" xmlns:dc="http://purl.org/dc/elements/1.1/" Iptc4xmpExt:DigitalSourceType="http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia" photoshop:Credit="New TG Stories - image générée par intelligence artificielle"><dc:description><rdf:Alt><rdf:li xml:lang="x-default">Image générée par intelligence artificielle. Personnage fictif et adulte.</rdf:li></rdf:Alt></dc:description></rdf:Description></rdf:RDF></x:xmpmeta><?xpacket end="w"?>';
const ENTETE = Buffer.from("http://ns.adobe.com/xap/1.0/\0", "latin1");
const segment = () => { const corps = Buffer.concat([ENTETE, Buffer.from(XMP, "utf8")]), s = Buffer.alloc(4); s.writeUInt16BE(0xFFE1, 0); s.writeUInt16BE(corps.length + 2, 2); return Buffer.concat([s, corps]); };
function marquer(buf) {
  if (buf[0] !== 0xFF || buf[1] !== 0xD8) return null;
  let pos = 2, sortie = [buf.subarray(0, 2)], inseree = false;
  const ins = () => { if (!inseree) { sortie.push(segment()); inseree = true; } };
  while (pos < buf.length && buf[pos] === 0xFF) {
    const m = buf[pos + 1];
    if (m === 0xDA || m === 0xD9) break;                       // début des données image
    const len = buf.readUInt16BE(pos + 2), seg = buf.subarray(pos, pos + 2 + len);
    if (m === 0xE1 && seg.subarray(4, 4 + ENTETE.length).equals(ENTETE)) { pos += 2 + len; continue; } // ancien XMP : retiré
    if (m !== 0xE0) ins();                                     // on laisse JFIF (APP0) en premier
    sortie.push(seg); pos += 2 + len;
  }
  ins(); sortie.push(buf.subarray(pos));
  return Buffer.concat(sortie);
}
let n = 0;
function parcourir(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) parcourir(p);
    else if (/\.jpe?g$/i.test(f.name)) { const r = marquer(fs.readFileSync(p)); if (r) { fs.writeFileSync(p, r); n++; } }
  }
}
["romans", "personnages", "betisier", "bd"].forEach(d => { if (fs.existsSync(path.join(__dirname, d))) parcourir(path.join(__dirname, d)); });
console.log(n + " images marquées « généré par IA » (XMP / IPTC).");
