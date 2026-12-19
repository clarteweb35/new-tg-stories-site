// Page d'accueil : titre, films YouTube et couvertures des romans-photos
const { $, el, esc } = window.Outils, S = window.SITE;

document.title = S.titre;
$("#titre").textContent = S.titre; $("#accroche").textContent = S.accroche;

// Films : la vidéo YouTube ne se charge qu'au clic (mode sans cookies)
const gf = $("#films .grid");
if (!S.films.length) gf.replaceWith(el("p", { className: "empty" }, "Les films arrivent bientôt."));
S.films.forEach((f, i) => {
  const card = el("article", { className: "card" });
  const cls = f.vertical ? "media vertical" : "media";
  // La première vignette est visible tout de suite : on la charge en priorité
  const charge = i === 0 ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
  const m = el("button", { className: cls, type: "button", title: "Lire la vidéo" },
    `<img ${charge} alt="${esc(f.titre)}" src="https://img.youtube.com/vi/${encodeURIComponent(f.id)}/hqdefault.jpg"><span class="play">▶</span>`);
  m.onclick = () => m.replaceWith(el("div", { className: cls },
    `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(f.id)}?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="${esc(f.titre)}"></iframe>`));
  card.append(m, el("div", { className: "body" }, `<h3>${esc(f.titre)}</h3><p>${esc(f.description)}</p>`));
  gf.append(card);
});

// Romans-photos : une couverture qui ouvre le lecteur
const gr = $("#romans .grid"), boutons = {};
if (!S.romans.length) gr.replaceWith(el("p", { className: "empty" }, "Les romans-photos arrivent bientôt."));
S.romans.forEach(r => {
  const card = el("article", { className: "card" });
  const m = el("button", { className: "media portrait", type: "button", title: "Lire" },
    `<img loading="lazy" alt="${esc(r.titre)}" src="${esc(r.couverture)}"><span class="play">📖</span>`);
  boutons[r.id] = m;
  m.onclick = () => window.Lecteur.ouvrir(r, m);
  card.append(m, el("div", { className: "body" }, `<h3>${esc(r.titre)}</h3><p>${esc(r.description)}</p>`));
  gr.append(card);
});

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
