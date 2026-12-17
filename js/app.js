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

// Romans-photos : lecteur plein écran à défilement vertical
const gr = $("#romans .grid");
if (!S.romans.length) gr.replaceWith(el("p", { className: "empty" }, "Les romans-photos arrivent bientôt."));
const reader = $("#reader"), strip = $("#reader .strip");
function ouvrir(r) {
  $("#reader h3").textContent = r.titre;
  strip.innerHTML = r.planches.map(p => `<figure><img loading="lazy" src="${esc(p.image)}" alt="${esc(p.legende)}">${p.legende ? `<figcaption>${esc(p.legende)}</figcaption>` : ""}</figure>`).join("");
  reader.classList.add("open"); reader.scrollTop = 0; document.body.style.overflow = "hidden";
}
function fermer() { reader.classList.remove("open"); document.body.style.overflow = ""; }
$("#fermer").onclick = fermer;
addEventListener("keydown", e => { if (e.key === "Escape") fermer(); });
S.romans.forEach(r => {
  const card = el("article", { className: "card" });
  const m = el("button", { className: "media portrait", type: "button", title: "Lire" },
    `<img loading="lazy" alt="${esc(r.titre)}" src="${esc(r.couverture)}"><span class="play">📖</span>`);
  m.onclick = () => ouvrir(r);
  card.append(m, el("div", { className: "body" }, `<h3>${esc(r.titre)}</h3><p>${esc(r.description)}</p>`));
  gr.append(card);
});
