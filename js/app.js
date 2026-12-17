const S = window.SITE, $ = s => document.querySelector(s);
const el = (t, a = {}, h = "") => Object.assign(document.createElement(t), a, h ? { innerHTML: h } : {});
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

document.title = S.titre;
$("#titre").textContent = S.titre; $("#accroche").textContent = S.accroche;

// Films : la vidéo YouTube ne se charge qu'au clic (mode sans cookies)
const gf = $("#films .grid");
if (!S.films.length) gf.replaceWith(el("p", { className: "empty" }, "Les films arrivent bientôt."));
S.films.forEach(f => {
  const card = el("article", { className: "card" });
  const cls = f.vertical ? "media vertical" : "media";
  const m = el("button", { className: cls, type: "button", title: "Lire la vidéo" },
    `<img loading="lazy" alt="${esc(f.titre)}" src="https://img.youtube.com/vi/${encodeURIComponent(f.id)}/hqdefault.jpg"><span class="play">▶</span>`);
  m.onclick = () => m.replaceWith(el("div", { className: cls },
    `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(f.id)}?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="${esc(f.titre)}"></iframe>`));
  card.append(m, el("div", { className: "body" }, `<h3>${esc(f.titre)}</h3><p>${esc(f.description)}</p>`));
  gf.append(card);
});

// Romans-photos : diaporama qui défile de côté (balayage, flèches, lecture auto)
const gr = $("#romans .grid");
if (!S.romans.length) gr.replaceWith(el("p", { className: "empty" }, "Les romans-photos arrivent bientôt."));
const reader = $("#reader"), track = $("#reader .track"), num = $("#slideNum");
let cur = null, idx = 0, timer = null, wheelOk = true;

function largeur() { return track.clientWidth || 1; }
function majCompteur() { num.textContent = cur ? (idx + 1) + " / " + cur.planches.length : ""; }
function aller(d) {
  if (!cur) return;
  const n = cur.planches.length, suivant = (idx + d + n) % n, saut = Math.abs(suivant - idx) > 1;
  idx = suivant; majCompteur();
  track.scrollTo({ left: idx * largeur(), behavior: saut ? "auto" : "smooth" });
}
function lecture(on) {
  clearInterval(timer); timer = null;
  $("#auto").textContent = on ? "⏸ Pause" : "▶ Lecture auto";
  if (on) timer = setInterval(() => aller(1), 4000);
}
function ouvrir(r) {
  cur = r; idx = 0;
  $("#reader h3").textContent = r.titre;
  track.innerHTML = r.planches.map((p, i) => `<figure><img ${i > 1 ? 'loading="lazy" ' : ""}src="${esc(p.image)}" alt="${esc(p.legende)}">${p.legende ? `<figcaption>${esc(p.legende)}</figcaption>` : ""}</figure>`).join("");
  reader.classList.add("open"); document.body.style.overflow = "hidden";
  track.scrollTo({ left: 0, behavior: "auto" }); majCompteur(); lecture(false);
}
function fermer() { lecture(false); reader.classList.remove("open"); document.body.style.overflow = ""; cur = null; }
$("#fermer").onclick = fermer;
$("#auto").onclick = () => lecture(!timer);
$("#prev").onclick = () => { lecture(false); aller(-1); };
$("#next").onclick = () => { lecture(false); aller(1); };
track.addEventListener("scroll", () => { if (!cur) return; const i = Math.round(track.scrollLeft / largeur()); if (i !== idx) { idx = i; majCompteur(); } }, { passive: true });
track.addEventListener("pointerdown", () => lecture(false));
track.addEventListener("wheel", e => {
  if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
  e.preventDefault(); if (!wheelOk) return; wheelOk = false; setTimeout(() => wheelOk = true, 450);
  lecture(false); aller(e.deltaY > 0 ? 1 : -1);
}, { passive: false });
addEventListener("keydown", e => {
  if (!cur) return;
  if (e.key === "Escape") fermer();
  else if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); lecture(false); aller(1); }
  else if (e.key === "ArrowLeft") { lecture(false); aller(-1); }
});
addEventListener("resize", () => { if (cur) track.scrollTo({ left: idx * largeur(), behavior: "auto" }); });
S.romans.forEach(r => {
  const card = el("article", { className: "card" });
  const m = el("button", { className: "media portrait", type: "button", title: "Lire" },
    `<img loading="lazy" alt="${esc(r.titre)}" src="${esc(r.couverture)}"><span class="play">📖</span>`);
  m.onclick = () => ouvrir(r);
  card.append(m, el("div", { className: "body" }, `<h3>${esc(r.titre)}</h3><p>${esc(r.description)}</p>`));
  gr.append(card);
});
