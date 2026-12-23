// Lecteur de roman-photo : diaporama plein écran qui défile de côté
// Clavier : flèches, espace, Échap · Tactile : balayage · Souris : molette
// Adresse : #identifiant/numéro de planche (ex. #makeover-patrick/5), mise à jour pendant la lecture.
// Partage : lien de l'histoire (page d'aperçu pour les réseaux) ou lien direct vers la planche.
window.Lecteur = (() => {
  const { $, esc } = window.Outils;
  const reader = $("#reader"), track = $("#reader .track"), num = $("#slideNum");
  const panneau = $("#partage"), champ = $("#partage-lien"), etat = $("#partage-etat"), bPartager = $("#partager");
  const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let cur = null, idx = 0, timer = null, wheelOk = true, declencheur = null;

  // ----- Plein écran immersif : l'image occupe tout l'écran, seul un bouton « Quitter » reste visible -----
  // Mode CSS (classe « immersif ») valable partout, y compris sur iPhone ; l'API plein écran du navigateur s'y ajoute quand elle existe.
  const plein = $("#plein"), sortirPlein = $("#sortir-plein");
  const demanderPlein = reader.requestFullscreen || reader.webkitRequestFullscreen;
  const quitterPlein = document.exitFullscreen || document.webkitExitFullscreen;
  const enPlein = () => document.fullscreenElement || document.webkitFullscreenElement;
  const immersif = () => reader.classList.contains("immersif");
  const recaler = () => { if (cur) track.scrollTo({ left: idx * largeur(), behavior: "auto" }); };
  const ignorer = r => { if (r && r.catch) r.catch(() => {}); };
  function entrerPlein() {
    reader.classList.add("immersif"); fermerPartage(false);
    plein.setAttribute("aria-pressed", "true");
    if (demanderPlein) ignorer(demanderPlein.call(reader));
    sortirPlein.focus(); recaler();
  }
  function quitterImmersif(rendreFocus = true) {
    reader.classList.remove("immersif"); plein.setAttribute("aria-pressed", "false");
    if (enPlein()) ignorer(quitterPlein.call(document));
    if (rendreFocus) plein.focus();
    recaler();
  }
  const basculerPlein = () => (immersif() ? quitterImmersif() : entrerPlein());
  // Le navigateur a quitté le plein écran (Échap, geste de retour) : on quitte aussi le mode immersif
  function majPlein() {
    if (!enPlein() && immersif() && cur) { fermer(); return; }
    recaler();
  }
  plein.onclick = basculerPlein; sortirPlein.onclick = () => fermer();
  document.addEventListener("fullscreenchange", majPlein);
  document.addEventListener("webkitfullscreenchange", majPlein);

  const largeur = () => track.clientWidth || 1;
  const fond = () => document.querySelectorAll("header, main, footer");
  const base = () => window.SITE.urlSite || new URL(".", location.href).href;
  const lienHistoire = () => base() + (window.LANG_EN ? "en/" : "") + "histoires/" + cur.id + "/";
  const lienPlanche = () => base() + "#" + cur.id + "/" + (idx + 1);
  const texte = () => cur.titre + " — New TG Stories";

  function precharger() {
    const n = cur.planches.length;
    [idx - 1, idx + 1].forEach(j => { if (j >= 0 && j < n) new Image().src = cur.planches[j].image; });
  }
  // Écran de fin : renvoi vers Fanvue, MYM et YouTube (un bouton n'apparaît que si son adresse est renseignée dans data.js)
  function ecranFin() {
    const S = window.SITE;
    const liens = [["Fanvue", S.fanvue], ["MYM", S.mym], ["YouTube", S.youtube]].filter(([, u]) => u);
    if (window.LANG_EN) return `<figure class="fin" role="group" aria-roledescription="slide" aria-label="The ending is elsewhere"><div class="fin-carte"><h3>The ending is elsewhere</h3><p>Find the rest of the story here:</p>${S.youtube ? `<p class="fin-yt">Videos are also on <a href="${esc(S.youtube)}" target="_blank" rel="noopener noreferrer">YouTube</a>.</p>` : ""}<div class="fin-liens">${liens.map(([nom, u]) => `<a class="cta big" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${nom}</a>`).join("")}</div><button id="relire" class="fin-relire" type="button">↺ Read again from the start</button><p class="fin-ia">Fictional adult characters · AI-generated images</p></div></figure>`;
    return `<figure class="fin" role="group" aria-roledescription="diapositive" aria-label="La fin est ailleurs"><div class="fin-carte"><h3>La fin est ailleurs</h3><p class="fin-en" lang="en">The ending is elsewhere</p><p>Retrouvez la suite de l’histoire ici :<br><span lang="en">Find the rest of the story here:</span></p><p class="fin-yt">Des vidéos sont aussi sur <a href="${esc(S.youtube)}" target="_blank" rel="noopener noreferrer">YouTube</a>.<br><span lang="en">Videos are also on <a href="${esc(S.youtube)}" target="_blank" rel="noopener noreferrer">YouTube</a>.</span></p><div class="fin-liens">${liens.map(([nom, u]) => `<a class="cta big" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${nom}</a>`).join("")}</div><button id="relire" class="fin-relire" type="button">↺ Relire depuis le début · Read again</button><p class="fin-ia">Personnages fictifs et adultes · Images générées par IA<br><span lang="en">Fictional adult characters · AI-generated images</span></p></div></figure>`;
  }
  // Dernière planche cliquable : boutons Fanvue et MYM sous l'image
  function pageLiens() {
    const S = window.SITE;
    const liens = [["Fanvue", S.fanvue], ["MYM", S.mym]].filter(([, u]) => u);
    if (window.LANG_EN) return `<div class="plan-liens">${liens.map(([nom, u]) => `<a class="cta big" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${nom}</a>`).join("")}</div>${S.youtube ? `<p class="plan-yt">Videos are also on <a href="${esc(S.youtube)}" target="_blank" rel="noopener noreferrer">YouTube</a>.</p>` : ""}`;
    const yt = S.youtube ? `<p class="plan-yt">Des vidéos sont aussi sur <a href="${esc(S.youtube)}" target="_blank" rel="noopener noreferrer">YouTube</a>.<br><span lang="en">Videos are also on <a href="${esc(S.youtube)}" target="_blank" rel="noopener noreferrer">YouTube</a>.</span></p>` : "";
    return `<div class="plan-liens">${liens.map(([nom, u]) => `<a class="cta big" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${nom}</a>`).join("")}</div>${yt}`;
  }
  // Planches paysage (heure + photo) : on tente de verrouiller l'écran en paysage (Android, plein écran) et on invite à tourner le téléphone (iPhone)
  const conseil = document.createElement("div");
  conseil.className = "pivot"; conseil.hidden = true; conseil.setAttribute("role", "status");
  conseil.innerHTML = '<span aria-hidden="true">⟳</span> ' + tr("Tournez le téléphone pour lire en grand");
  reader.append(conseil);
  let conseilTimer = null;
  function orientation() {
    const paysage = !!(cur && cur.planches[idx] && cur.planches[idx].paysage), so = screen.orientation;
    try { if (so && so.lock) { const r = paysage ? so.lock("landscape") : (so.unlock(), null); if (r && r.catch) r.catch(() => {}); } } catch (e) { /* non pris en charge */ }
    const tourner = paysage && matchMedia("(orientation: portrait)").matches && matchMedia("(pointer: coarse)").matches;
    clearTimeout(conseilTimer); conseil.hidden = !tourner;
    if (tourner) conseilTimer = setTimeout(() => { conseil.hidden = true; }, 4500);
  }
  matchMedia("(orientation: portrait)").addEventListener("change", () => { if (cur) { orientation(); recaler(); } });
  function majCompteur() {
    num.textContent = cur ? (idx >= cur.planches.length ? tr("La suite") : tr("{0} sur {1}", idx + 1, cur.planches.length)) : "";
    if (cur) { orientation(); precharger(); if (cur.id) history.replaceState(null, "", "#" + cur.id + "/" + (idx + 1)); }
  }
  function aller(d) {
    if (!cur) return;
    const total = cur.planches.length + (cur.planches[cur.planches.length - 1].liens ? 0 : 1), suivant = Math.min(Math.max(idx + d, 0), total - 1), saut = Math.abs(suivant - idx) > 1;
    idx = suivant; majCompteur();
    track.scrollTo({ left: idx * largeur(), behavior: saut || reduit ? "auto" : "smooth" });
  }
  function lecture(on) {
    clearInterval(timer); timer = null;
    const b = $("#auto"); b.textContent = on ? tr("⏸ Pause") : tr("▶ Lecture auto"); b.setAttribute("aria-pressed", String(on));
    if (on) timer = setInterval(() => { aller(1); if (idx >= cur.planches.length) lecture(false); }, 4000);
  }
  function ouvrir(roman, bouton, planche = 0) {
    cur = roman; declencheur = bouton || null;
    const n = roman.planches.length;
    idx = Math.min(Math.max(planche | 0, 0), n - 1);
    $("#lecteur-titre").textContent = roman.titre;
    track.innerHTML = roman.planches.map((p, i) =>
      `<figure${(p.liens || p.paysage) ? ` class="${[p.liens && "a-liens", p.paysage && "paysage"].filter(Boolean).join(" ")}"` : ""} role="group" aria-roledescription="diapositive" aria-label="${tr("{0} sur {1}", i + 1, n)}"><img ${Math.abs(i - idx) > 1 ? 'loading="lazy" ' : ""}src="${esc(p.image)}" alt="${esc(tr("Image générée par IA. "))}${esc(p.alt || p.legende)}"><span class="ia-tag-lecteur">${tr("Image générée par IA")}</span>${p.legende ? `<figcaption>${esc(p.legende)}</figcaption>` : ""}${p.liens ? pageLiens() : ""}</figure>`).join("") + (roman.planches[n - 1].liens ? "" : ecranFin());
    if ($("#relire")) $("#relire").onclick = () => { lecture(false); aller(-cur.planches.length); };
    fond().forEach(e => { e.inert = true; });
    reader.classList.add("open"); document.body.style.overflow = "hidden";
    track.scrollTo({ left: idx * largeur(), behavior: "auto" }); majCompteur(); lecture(false);
    fermerPartage(false);
    entrerPlein();   // le lecteur s'ouvre directement en plein écran : seulement ✕ et ‹ ›
  }
  function fermer() {
    lecture(false); clearTimeout(conseilTimer); conseil.hidden = true;
    try { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch (e) { /* non pris en charge */ } fermerPartage(false);
    if (immersif()) quitterImmersif(false);
    reader.classList.remove("open"); document.body.style.overflow = "";
    fond().forEach(e => { e.inert = false; });
    cur = null; history.replaceState(null, "", location.pathname + location.search);
    if (declencheur) declencheur.focus();
  }

  // ----- Partage : aucun script ni bouton tiers, seulement des liens et le presse-papiers -----
  function ouvrirPartage() {
    if (!cur) return;
    lecture(false);
    const u = encodeURIComponent(lienHistoire()), t = encodeURIComponent(texte());
    champ.value = lienHistoire(); etat.textContent = "";
    $("#partage-natif").hidden = !navigator.share;
    const liens = {
      wa: "https://wa.me/?text=" + t + "%20" + u,
      tg: "https://t.me/share/url?url=" + u + "&text=" + t,
      fb: "https://www.facebook.com/sharer/sharer.php?u=" + u,
      x: "https://twitter.com/intent/tweet?url=" + u + "&text=" + t,
      mail: "mailto:?subject=" + t + "&body=" + u
    };
    Object.entries(liens).forEach(([k, v]) => { $("#partage-" + k).href = v; });
    panneau.hidden = false; bPartager.setAttribute("aria-expanded", "true");
    $("#partage-copier").focus();
  }
  function fermerPartage(rendreFocus = true) {
    if (panneau.hidden) return;
    panneau.hidden = true; bPartager.setAttribute("aria-expanded", "false");
    if (rendreFocus) bPartager.focus();
  }
  async function copier(valeur, message) {
    champ.value = valeur;
    try { await navigator.clipboard.writeText(valeur); }
    catch { champ.select(); document.execCommand("copy"); }
    etat.textContent = message;
  }

  bPartager.onclick = () => (panneau.hidden ? ouvrirPartage() : fermerPartage());
  $("#partage-fermer").onclick = () => fermerPartage();
  $("#partage-copier").onclick = () => copier(lienHistoire(), tr("Lien de l’histoire copié."));
  $("#partage-planche").onclick = () => copier(lienPlanche(), tr("Lien de la planche {0} copié.", idx + 1));
  $("#partage-natif").onclick = () =>
    navigator.share({ title: cur.titre, text: texte(), url: lienHistoire() }).catch(() => {});

  $("#fermer").onclick = fermer;
  $("#auto").onclick = () => lecture(!timer);
  $("#prev").onclick = () => { lecture(false); aller(-1); };
  $("#next").onclick = () => { lecture(false); aller(1); };
  track.addEventListener("scroll", () => {
    if (!cur) return;
    const i = Math.round(track.scrollLeft / largeur());
    if (i !== idx) { idx = i; majCompteur(); }
  }, { passive: true });
  track.addEventListener("pointerdown", () => lecture(false));
  track.addEventListener("wheel", e => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    e.preventDefault(); if (!wheelOk) return;
    wheelOk = false; setTimeout(() => { wheelOk = true; }, 450);
    lecture(false); aller(e.deltaY > 0 ? 1 : -1);
  }, { passive: false });
  addEventListener("keydown", e => {
    if (!cur) return;
    if (e.key === "Escape") { panneau.hidden ? fermer() : fermerPartage(); }
    else if (!panneau.hidden) return;
    else if (e.key === "f" || e.key === "F") basculerPlein();
    else if (e.key === "ArrowRight") { lecture(false); aller(1); }
    else if (e.key === "ArrowLeft") { lecture(false); aller(-1); }
  });
  addEventListener("resize", () => { if (cur) track.scrollTo({ left: idx * largeur(), behavior: "auto" }); });

  return { ouvrir };
})();
