// Page d'accueil : les cartes (films, romans-photos) sont déjà dans le HTML, générées par « node creer-pages.js »
// pour que les moteurs de recherche et les robots d'IA les lisent sans JavaScript.
// Ce script ne fait que les activer. Si une carte manque (data.js modifié sans relancer le générateur), il la crée.
const { $, el, esc } = window.Outils, S = window.SITE;

if ($("#titre")) $("#titre").textContent = S.titre;
if ($("#accroche")) $("#accroche").textContent = S.accroche;

// Films : la vidéo YouTube ne se charge qu'au clic (mode sans cookies)
const gf = $("#films .grid");
if (gf && !S.films.length) gf.replaceWith(el("p", { className: "empty" }, tr("Les films arrivent bientôt.")));
S.films.filter(f => !f.fichier).forEach(f => {
  const id = encodeURIComponent(f.id), cls = f.vertical ? "media vertical" : "media";
  let m = document.querySelector(`[data-yt="${id}"]`);
  if (!m && !(gf && gf.hasAttribute("data-apercu")) && gf) {
    const card = el("article", { className: "card" });
    m = el("a", { className: cls, href: "https://www.youtube.com/watch?v=" + id, title: tr("Lire la vidéo") },
      `<img loading="lazy" alt="${esc(f.titre)}" src="https://img.youtube.com/vi/${id}/hqdefault.jpg"><span class="ia-tag">${tr("Vidéo générée par IA")}</span><span class="play">▶</span>`);
    m.dataset.yt = id;
    card.append(m, el("div", { className: "body" }, `<h3>${esc(f.titre)}</h3><p>${esc(f.description)}</p>`));
    gf.append(card);
  }
  if (!m) return;
  m.addEventListener("click", ev => {
    ev.preventDefault();
    m.replaceWith(el("div", { className: cls },
      `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="${esc(f.titre)}"></iframe>`));
  });
});

// Romans-photos : une couverture qui ouvre le lecteur
const gr = $("#romans .grid"), boutons = {};
if (gr && !S.romans.length) gr.replaceWith(el("p", { className: "empty" }, tr("Les romans-photos arrivent bientôt.")));
gr && S.romans.forEach(r => {
  let m = gr.querySelector(`[data-id="${r.id}"]`);
  if (!m && gr.hasAttribute("data-apercu")) return;
  if (!m) {
    const card = el("article", { className: "card" });
    m = el("a", { className: "media portrait", href: "histoires/" + r.id + "/", title: tr("Lire l’histoire") },
      `<img loading="lazy" alt="${esc(tr("Couverture de « {0} »", r.titre))}" src="${esc(r.couverture)}"><span class="badge">${tr("{0} planches", r.planches.length)}</span><span class="ia-tag">${tr("Généré par IA")}</span><span class="play">${tr("📖 Lire l’histoire")}</span>`);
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

// Tirage au sort en évitant le résultat précédent. Seul le dernier choix est gardé, dans le navigateur (ni cookie ni envoi).
function tirer(liste, cle, id) {
  let avant = null;
  try { avant = localStorage.getItem(cle); } catch {}
  const choix = liste.filter(x => id(x) !== avant);
  const pris = (choix.length ? choix : liste)[Math.floor(Math.random() * (choix.length || liste.length))];
  try { localStorage.setItem(cle, id(pris)); } catch {}
  return pris;
}

// « À la une » : un roman-photo différent à chaque visite (sans JavaScript, celui de data.js reste affiché)
const une = document.querySelector("#alaune .featured");
if (une && S.romans.length > 1) {
  const r = tirer(S.romans, "alaune", x => x.id), lien = "histoires/" + r.id + "/";
  const img = une.querySelector(".media img");
  img.src = r.couverture; img.alt = tr("Couverture de « {0} »", r.titre);
  une.querySelectorAll("[data-id]").forEach(a => {
    const neuf = a.cloneNode(true); // retire le clic de l'ancien roman
    neuf.href = lien; neuf.dataset.id = r.id;
    neuf.addEventListener("click", ev => { ev.preventDefault(); window.Lecteur.ouvrir(r, neuf); });
    a.replaceWith(neuf);
  });
  une.querySelector(".kicker").textContent = tr("Roman-photo · {0} planches", r.planches.length);
  une.querySelector("h3").textContent = r.titre;
  une.querySelector(".body p:not(.kicker):not(.actions)").textContent = r.description;
}

// « Au hasard » : une photo nette d'un des albums ; un clic ouvre l'histoire à cette photo
const photos = S.romans.flatMap(r => r.planches.map((p, i) => ({ r, p, i })))
  .filter(({ r, p, i }) => !p.floutee && !p.liens && !(S.cartons[r.id] || []).includes(i + 1));
const hasard = $("#hasard");
if (hasard && photos.length) {
  hasard.hidden = false;
  hasard.innerHTML = `<h2>${tr("Au hasard")}</h2><figure class="hasard"><a class="media" title="${tr("Lire l’histoire à partir de cette photo")}"><img alt=""><span class="ia-tag">${tr("Généré par IA")}</span></a><figcaption><strong></strong><span></span></figcaption><button type="button" class="hasard-autre">${tr("🎲 Une autre photo")}</button></figure>`;
  const a = hasard.querySelector("a"), img = a.querySelector("img");
  let photo;
  const montrer = () => {
    photo = tirer(photos, "hasard", x => x.p.photo || x.p.image);
    img.src = photo.p.photo || photo.p.image; img.alt = tr("Image générée par IA. ") + (photo.p.alt || photo.p.legende || "");
    a.href = "#" + photo.r.id + "/" + (photo.i + 1);
    hasard.querySelector("strong").textContent = photo.r.titre;
    hasard.querySelector("figcaption span").textContent = tr("Photo {0} sur {1}", photo.i + 1, photo.r.planches.length);
  };
  a.addEventListener("click", ev => { ev.preventDefault(); window.Lecteur.ouvrir(photo.r, a, photo.i); });
  hasard.querySelector("button").addEventListener("click", montrer);
  montrer();
}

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
  if (r) window.Lecteur.ouvrir(r, boutons[r.id], m[2] ? +m[2] - 1 : undefined);
}
addEventListener("hashchange", depuisAdresse);
depuisAdresse();

// Tous les liens « Fanvue » pointent vers l'adresse définie dans data.js
document.querySelectorAll("[data-fanvue]").forEach(a => { a.href = S.fanvue; });
document.querySelectorAll("[data-mym]").forEach(a => { if (S.mym) a.href = S.mym; else a.hidden = true; });
