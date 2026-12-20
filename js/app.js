// Page d'accueil : les cartes (films, romans-photos) sont déjà dans le HTML, générées par « node creer-pages.js »
// pour que les moteurs de recherche et les robots d'IA les lisent sans JavaScript.
// Ce script ne fait que les activer. Si une carte manque (data.js modifié sans relancer le générateur), il la crée.
const { $, el, esc } = window.Outils, S = window.SITE;

$("#titre").textContent = S.titre; $("#accroche").textContent = S.accroche;

// Films : la vidéo YouTube ne se charge qu'au clic (mode sans cookies)
const gf = $("#films .grid");
if (!S.films.length) gf.replaceWith(el("p", { className: "empty" }, "Les films arrivent bientôt."));
S.films.forEach(f => {
  const id = encodeURIComponent(f.id), cls = f.vertical ? "media vertical" : "media";
  let m = gf.querySelector(`[data-yt="${id}"]`);
  if (!m) {
    const card = el("article", { className: "card" });
    m = el("a", { className: cls, href: "https://www.youtube.com/watch?v=" + id, title: "Lire la vidéo" },
      `<img loading="lazy" alt="${esc(f.titre)}" src="https://img.youtube.com/vi/${id}/hqdefault.jpg"><span class="ia-tag">Vidéo générée par IA</span><span class="play">▶</span>`);
    m.dataset.yt = id;
    card.append(m, el("div", { className: "body" }, `<h3>${esc(f.titre)}</h3><p>${esc(f.description)}</p>`));
    gf.append(card);
  }
  m.addEventListener("click", ev => {
    ev.preventDefault();
    m.replaceWith(el("div", { className: cls },
      `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="${esc(f.titre)}"></iframe>`));
  });
});

// Romans-photos : une couverture qui ouvre le lecteur
const gr = $("#romans .grid"), boutons = {};
if (!S.romans.length) gr.replaceWith(el("p", { className: "empty" }, "Les romans-photos arrivent bientôt."));
S.romans.forEach(r => {
  let m = gr.querySelector(`[data-id="${r.id}"]`);
  if (!m) {
    const card = el("article", { className: "card" });
    m = el("a", { className: "media portrait", href: "histoires/" + r.id + "/", title: "Lire l’histoire" },
      `<img loading="lazy" alt="Couverture de « ${esc(r.titre)} »" src="${esc(r.couverture)}"><span class="badge">${r.planches.length} planches</span><span class="ia-tag">Généré par IA</span><span class="play">📖 Lire l’histoire</span>`);
    m.dataset.id = r.id;
    card.append(m, el("div", { className: "body" }, `<h3><a href="histoires/${esc(r.id)}/">${esc(r.titre)}</a></h3><p>${esc(r.description)}</p>`));
    gr.append(card);
  }
  boutons[r.id] = m;
  m.addEventListener("click", ev => { ev.preventDefault(); window.Lecteur.ouvrir(r, m); });
});

// « À la une » : mêmes liens, ouvrent aussi le lecteur
document.querySelectorAll("#alaune [data-id]").forEach(a => {
  const r = S.romans.find(x => x.id === a.dataset.id);
  if (r) a.addEventListener("click", ev => { ev.preventDefault(); window.Lecteur.ouvrir(r, a); });
});

// Compteurs : petite animation de 0 à la valeur (le HTML contient déjà la valeur finale)
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".stats b[data-n]").forEach(b => {
    const fin = +b.dataset.n, t0 = performance.now(), duree = 900;
    const pas = t => { const k = Math.min((t - t0) / duree, 1); b.textContent = Math.round(fin * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(pas); };
    b.textContent = "0"; requestAnimationFrame(pas);
  });
}

// Adresse d'un roman-photo : #identifiant ou #identifiant/numéro (ex. #makeover-patrick/5)
function depuisAdresse() {
  const m = /^#([a-z0-9-]+)(?:\/(\d+))?$/.exec(location.hash);
  const r = m && S.romans.find(x => x.id === m[1]);
  if (r) window.Lecteur.ouvrir(r, boutons[r.id], (+m[2] || 1) - 1);
}
addEventListener("hashchange", depuisAdresse);
depuisAdresse();

// Tous les liens « Fanvue » pointent vers l'adresse définie dans data.js
document.querySelectorAll("[data-fanvue]").forEach(a => { a.href = S.fanvue; });
document.querySelectorAll("[data-mym]").forEach(a => { if (S.mym) a.href = S.mym; else a.hidden = true; });
