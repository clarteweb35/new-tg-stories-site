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

// Romans-photos : lecteur plein écran, défilement vertical ou diaporama
const gr = $("#romans .grid");
if (!S.romans.length) gr.replaceWith(el("p", { className: "empty" }, "Les romans-photos arrivent bientôt."));
const reader = $("#reader"), strip = $("#reader .strip"), slide = $("#reader .slide");
const slideImg = $("#slideImg"), slideCap = $("#slideCap"), slideNum = $("#slideNum");
let cur = null, idx = 0, mode = "scroll", timer = null;

function montrerPlanche() {
  const p = cur.planches[idx];
  slideImg.src = p.image; slideImg.alt = p.legende || "";
  slideCap.textContent = p.legende || ""; slideNum.textContent = (idx + 1) + " / " + cur.planches.length;
  const nx = cur.planches[idx + 1]; if (nx) new Image().src = nx.image;
}
function aller(d) {
  if (!cur) return;
  idx = (idx + d + cur.planches.length) % cur.planches.length; montrerPlanche();
}
function lecture(on) {
  clearInterval(timer); timer = null;
  $("#auto").textContent = on ? "⏸ Pause" : "▶ Lecture auto";
  if (on) timer = setInterval(() => aller(1), 4000);
}
function regler(m) {
  mode = m; lecture(false);
  reader.classList.toggle("diapo", m === "slide");
  $("#mode").textContent = m === "slide" ? "↕ Défilement" : "▤ Diaporama";
  if (m === "slide") montrerPlanche(); else reader.scrollTop = 0;
}
function ouvrir(r) {
  cur = r; idx = 0;
  $("#reader h3").textContent = r.titre;
  strip.innerHTML = r.planches.map(p => `<figure><img loading="lazy" src="${esc(p.image)}" alt="${esc(p.legende)}">${p.legende ? `<figcaption>${esc(p.legende)}</figcaption>` : ""}</figure>`).join("");
  reader.classList.add("open"); document.body.style.overflow = "hidden"; regler("scroll");
}
function fermer() { lecture(false); reader.classList.remove("open"); document.body.style.overflow = ""; cur = null; }
$("#fermer").onclick = fermer;
$("#mode").onclick = () => regler(mode === "scroll" ? "slide" : "scroll");
$("#auto").onclick = () => lecture(!timer);
$("#prev").onclick = () => { lecture(false); aller(-1); };
$("#next").onclick = () => { lecture(false); aller(1); };
addEventListener("keydown", e => {
  if (!cur) return;
  if (e.key === "Escape") fermer();
  else if (mode === "slide" && (e.key === "ArrowRight" || e.key === " ")) { e.preventDefault(); lecture(false); aller(1); }
  else if (mode === "slide" && e.key === "ArrowLeft") { lecture(false); aller(-1); }
});
let x0 = null;
slide.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
slide.addEventListener("touchend", e => {
  if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
  if (Math.abs(dx) > 50) { lecture(false); aller(dx < 0 ? 1 : -1); }
});
S.romans.forEach(r => {
  const card = el("article", { className: "card" });
  const m = el("button", { className: "media portrait", type: "button", title: "Lire" },
    `<img loading="lazy" alt="${esc(r.titre)}" src="${esc(r.couverture)}"><span class="play">📖</span>`);
  m.onclick = () => ouvrir(r);
  card.append(m, el("div", { className: "body" }, `<h3>${esc(r.titre)}</h3><p>${esc(r.description)}</p>`));
  gr.append(card);
});
