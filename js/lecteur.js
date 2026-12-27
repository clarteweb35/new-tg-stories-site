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
  const lienPlanche = () => base() + "#" + cur.id + "/" + Math.max(idx, 1);
  const texte = () => cur.titre + " — New TG Stories";
  const planche = () => cur.planches[idx - 1];   // idx 0 = page de titre ; planche numéro idx = cur.planches[idx - 1]
  // Bloc « Partager l'histoire », visible sur la page de titre et sur la page de fin (la barre du haut est masquée en plein écran)
  function blocPartage() {
    const u = encodeURIComponent(lienHistoire()), t = encodeURIComponent(texte());
    const a = (c, h, n) => `<a class="${c}" href="${h}" target="_blank" rel="noopener noreferrer">${n}</a>`;
    return `<div class="partage-bloc"><h4>${tr("Partager l’histoire")}</h4><div class="partage-actions"><button type="button" data-partage="copier">${tr("Copier le lien")}</button>${navigator.share ? `<button type="button" data-partage="natif">${tr("Partager…")}</button>` : ""}</div><div class="reseaux">${a("", "https://wa.me/?text=" + t + "%20" + u, "WhatsApp")}${a("", "https://t.me/share/url?url=" + u + "&text=" + t, "Telegram")}${a("", "https://www.facebook.com/sharer/sharer.php?u=" + u, "Facebook")}${a("", "https://twitter.com/intent/tweet?url=" + u + "&text=" + t, "X")}<a href="mailto:?subject=${t}&body=${u}">E-mail</a></div><p class="partage-etat" aria-live="polite"></p></div>`;
  }
  // Page de titre : avant la première planche
  function pageTitre(roman) {
    const en = window.LANG_EN;
    return `<figure class="fin titre" role="group" aria-roledescription="${en ? "slide" : "diapositive"}" aria-label="${esc(roman.titre)}"><div class="fin-carte"><h3>${esc(roman.titre)}</h3>${roman.description ? `<p>${esc(roman.description)}</p>` : ""}${blocPartage()}<button type="button" class="cta big" data-partage="lire">${tr("Lire l’histoire ›")}</button><p class="fin-ia">${en ? "Fictional adult characters · AI-generated images" : "Personnages fictifs et adultes · Images générées par IA"}</p></div></figure>`;
  }

  function precharger() {
    const n = cur.planches.length;
    [idx - 2, idx].forEach(j => { if (j >= 0 && j < n) new Image().src = cur.planches[j].image; });
  }
  // Pas d'écran de fin générique quand la dernière planche porte déjà les liens (liens) ou est une carte finale (fin)
  const sansEcranFin = p => !!(p && (p.liens || p.fin));
  // Écran de fin : renvoi vers Fanvue, MYM et YouTube (un bouton n'apparaît que si son adresse est renseignée dans data.js)
  function ecranFin() {
    const S = window.SITE;
    const liens = [["Fanvue", S.fanvue], ["MYM", S.mym], ["YouTube", S.youtube]].filter(([, u]) => u);
    if (window.LANG_EN) return `<figure class="fin" role="group" aria-roledescription="slide" aria-label="The ending is elsewhere"><div class="fin-carte"><h3>The ending is elsewhere</h3><p>Find the rest of the story here:</p>${S.youtube ? `<p class="fin-yt">Videos are also on <a href="${esc(S.youtube)}" target="_blank" rel="noopener noreferrer">YouTube</a>.</p>` : ""}${blocPartage()}<div class="fin-liens">${liens.map(([nom, u]) => `<a class="cta big" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${nom}</a>`).join("")}</div><button id="relire" class="fin-relire" type="button">↺ Read again from the start</button><p class="fin-ia">Fictional adult characters · AI-generated images</p></div></figure>`;
    return `<figure class="fin" role="group" aria-roledescription="diapositive" aria-label="La fin est ailleurs"><div class="fin-carte"><h3>La fin est ailleurs</h3><p class="fin-en" lang="en">The ending is elsewhere</p><p>Retrouvez la suite de l’histoire ici :<br><span lang="en">Find the rest of the story here:</span></p><p class="fin-yt">Des vidéos sont aussi sur <a href="${esc(S.youtube)}" target="_blank" rel="noopener noreferrer">YouTube</a>.<br><span lang="en">Videos are also on <a href="${esc(S.youtube)}" target="_blank" rel="noopener noreferrer">YouTube</a>.</span></p>${blocPartage()}<div class="fin-liens">${liens.map(([nom, u]) => `<a class="cta big" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${nom}</a>`).join("")}</div><button id="relire" class="fin-relire" type="button">↺ Relire depuis le début · Read again</button><p class="fin-ia">Personnages fictifs et adultes · Images générées par IA<br><span lang="en">Fictional adult characters · AI-generated images</span></p></div></figure>`;
  }
  // Dernière planche cliquable : boutons Fanvue et MYM sous l'image
  function pageLiens(p) {
    const S = window.SITE;
    const liens = [["Fanvue", S.fanvue], ["MYM", S.mym]].filter(([, u]) => u);
    // Mode « etendu » (liens: "etendu") : en plus de Fanvue et MYM, page du roman, YouTube et Instagram
    if (p && p.liens === "etendu") {
      const extra = [[window.LANG_EN ? "Novel page" : "Page du roman", lienHistoire()], ["YouTube", S.youtube], ["Instagram", S.instagram]].filter(([, u]) => u);
      return blocPartage() + `<div class="plan-liens">${liens.map(([nom, u]) => `<a class="cta big" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${nom}</a>`).join("")}</div><div class="plan-liens plan-liens2">${extra.map(([nom, u]) => `<a class="cta" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${nom}</a>`).join("")}</div>`;
    }
    if (window.LANG_EN) return blocPartage() + `<div class="plan-liens">${liens.map(([nom, u]) => `<a class="cta big" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${nom}</a>`).join("")}</div>${S.youtube ? `<p class="plan-yt">Videos are also on <a href="${esc(S.youtube)}" target="_blank" rel="noopener noreferrer">YouTube</a>.</p>` : ""}`;
    const yt = S.youtube ? `<p class="plan-yt">Des vidéos sont aussi sur <a href="${esc(S.youtube)}" target="_blank" rel="noopener noreferrer">YouTube</a>.<br><span lang="en">Videos are also on <a href="${esc(S.youtube)}" target="_blank" rel="noopener noreferrer">YouTube</a>.</span></p>` : "";
    return blocPartage() + `<div class="plan-liens">${liens.map(([nom, u]) => `<a class="cta big" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${nom}</a>`).join("")}</div>${yt}`;
  }
  // Page « Les personnages de ce roman » : une planche portant `fiches: [id, …]` affiche un bouton par fiche personnage
  function pageFiches(p) {
    const tous = (window.SITE && window.SITE.personnages) || [];
    const dossier = (window.LANG_EN ? "en/" : "") + "personnage/";
    const boutons = p.fiches.map(id => tous.find(x => x.id === id)).filter(Boolean)
      .map(x => `<a class="cta" href="${esc(base() + dossier + x.id + "/")}">${esc(x.nom)}${x.alias ? " · " + esc(x.alias) : ""}</a>`);
    return boutons.length ? `<div class="plan-liens plan-liens2">${boutons.join("")}</div>` : "";
  }
  // Planches paysage (heure + photo) : on tente de verrouiller l'écran en paysage (Android, plein écran) et on invite à tourner le téléphone (iPhone)
  const conseil = document.createElement("div");
  conseil.className = "pivot"; conseil.hidden = true; conseil.setAttribute("role", "status");
  conseil.innerHTML = '<span aria-hidden="true">⟳</span> ' + tr("Tournez le téléphone pour lire en grand");
  reader.append(conseil);
  let conseilTimer = null;
  function orientation() {
    const paysage = !!(cur && planche() && planche().paysage), so = screen.orientation;
    try { if (so && so.lock) { const r = paysage ? so.lock("landscape") : (so.unlock(), null); if (r && r.catch) r.catch(() => {}); } } catch (e) { /* non pris en charge */ }
    const tourner = paysage && matchMedia("(orientation: portrait)").matches && matchMedia("(pointer: coarse)").matches;
    clearTimeout(conseilTimer); conseil.hidden = !tourner;
    if (tourner) conseilTimer = setTimeout(() => { conseil.hidden = true; }, 4500);
  }
  matchMedia("(orientation: portrait)").addEventListener("change", () => { if (cur) { orientation(); recaler(); } });
  function majCompteur() {
    if (typeof zoomRaz === "function") zoomRaz();
    num.textContent = cur ? (idx === 0 ? tr("Titre") : idx > cur.planches.length ? tr("La suite") : tr("{0} sur {1}", idx, cur.planches.length)) : "";
    if (cur) { orientation(); precharger(); if (cur.id) history.replaceState(null, "", "#" + cur.id + (idx === 0 ? "" : "/" + Math.min(idx, cur.planches.length))); }
  }
  function aller(d) {
    if (!cur) return;
    const total = 1 + cur.planches.length + (sansEcranFin(cur.planches[cur.planches.length - 1]) ? 0 : 1), suivant = Math.min(Math.max(idx + d, 0), total - 1), saut = Math.abs(suivant - idx) > 1;
    idx = suivant; majCompteur();
    track.scrollTo({ left: idx * largeur(), behavior: saut || reduit ? "auto" : "smooth" });
  }
  function lecture(on) {
    clearInterval(timer); timer = null;
    const b = $("#auto"); b.textContent = on ? tr("⏸ Pause") : tr("▶ Lecture auto"); b.setAttribute("aria-pressed", String(on));
    if (on) timer = setInterval(() => { aller(1); if (idx > cur.planches.length) lecture(false); }, 4000);
  }
  function ouvrir(roman, bouton, planche) {
    cur = roman; declencheur = bouton || null;
    const n = roman.planches.length;
    idx = planche === undefined ? 0 : Math.min(Math.max(planche | 0, 0), n - 1) + 1;   // sans numéro : page de titre
    $("#lecteur-titre").textContent = roman.titre;
    track.innerHTML = pageTitre(roman) + roman.planches.map((p, i) =>
      `<figure${(p.liens || p.fiches || p.paysage) ? ` class="${[(p.liens || p.fiches) && "a-liens", p.bas && "a-bas", p.paysage && "paysage"].filter(Boolean).join(" ")}"` : ""} role="group" aria-roledescription="diapositive" aria-label="${tr("{0} sur {1}", i + 1, n)}"><img ${Math.abs(i + 1 - idx) > 1 ? 'loading="lazy" ' : ""}src="${esc(p.image)}" alt="${esc(tr("Image générée par IA. "))}${esc(p.alt || p.legende)}"><span class="ia-tag-lecteur">${tr("Image générée par IA")}</span>${p.legende ? `<figcaption>${esc(p.legende)}</figcaption>` : ""}${p.bas ? '<div class="plan-bas' + (p.fiches ? ' plan-centre' : "") + '">' : ""}${p.liens ? pageLiens(p) : ""}${p.fiches ? pageFiches(p) : ""}${p.bas ? "</div>" : ""}</figure>`).join("") + (sansEcranFin(roman.planches[n - 1]) ? "" : ecranFin());
    if ($("#relire")) $("#relire").onclick = () => { lecture(false); aller(1 - idx); };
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
  $("#partage-planche").onclick = () => copier(lienPlanche(), tr("Lien de la planche {0} copié.", Math.max(idx, 1)));
  $("#partage-natif").onclick = () =>
    navigator.share({ title: cur.titre, text: texte(), url: lienHistoire() }).catch(() => {});

  // Boutons « Partager l'histoire » des pages de titre et de fin
  track.addEventListener("click", async e => {
    const b = e.target.closest("[data-partage]"); if (!b || !cur) return;
    const k = b.dataset.partage;
    if (k === "lire") aller(1);
    else if (k === "natif") navigator.share({ title: cur.titre, text: texte(), url: lienHistoire() }).catch(() => {});
    else if (k === "copier") {
      const v = lienHistoire();
      try { await navigator.clipboard.writeText(v); } catch { champ.value = v; champ.select(); document.execCommand("copy"); }
      const et = b.closest(".partage-bloc").querySelector(".partage-etat"); if (et) et.textContent = tr("Lien de l’histoire copié.");
    }
  });

  // ----- Zoom et enregistrement de la photo affichée -----
  // Pincer à deux doigts, double-tape (ou double-clic), boutons ＋ −, Ctrl + molette, touches + − 0. Glisser pour se déplacer quand on a zoomé.
  const ZMAX = 5;
  let z = 1, tx = 0, ty = 0, pincement = null, glisse = null, dernierTape = 0;
  const outils = document.createElement("div");
  outils.className = "outils-image"; outils.setAttribute("role", "group"); outils.setAttribute("aria-label", tr("Zoom et enregistrement"));
  outils.innerHTML = `<button type="button" id="z-plus" aria-label="${esc(tr("Agrandir la photo"))}">＋</button><button type="button" id="z-moins" aria-label="${esc(tr("Réduire la photo"))}">−</button><button type="button" id="z-save" aria-label="${esc(tr("Enregistrer la photo"))}">⬇</button>`;
  reader.append(outils);
  const figureCourante = () => (cur ? track.children[idx] : null);
  const imageCourante = () => { const f = figureCourante(); return f && f.querySelector("img"); };
  function appliquerZoom() {
    const img = imageCourante(), fig = figureCourante();
    if (!img || !fig) return;
    const mx = Math.max(0, (img.offsetWidth * z - fig.clientWidth) / 2), my = Math.max(0, (img.offsetHeight * z - fig.clientHeight) / 2);
    tx = Math.min(mx, Math.max(-mx, tx)); ty = Math.min(my, Math.max(-my, ty));
    img.style.transform = z > 1 ? `translate(${tx}px,${ty}px) scale(${z})` : "";
    reader.classList.toggle("zoome", z > 1);
    $("#z-moins").disabled = z <= 1; $("#z-plus").disabled = z >= ZMAX;
  }
  function zoomerA(nz, cx, cy) {                       // cx, cy : point fixe, mesuré depuis le centre de la planche
    nz = Math.min(ZMAX, Math.max(1, nz));
    if (nz === 1) { tx = 0; ty = 0; } else { tx = cx - (cx - tx) * nz / z; ty = cy - (cy - ty) * nz / z; }
    z = nz; appliquerZoom();
  }
  function zoomRaz() {
    if (z === 1 && !tx && !ty) return;
    const img = imageCourante(); if (img) img.style.transform = "";
    z = 1; tx = 0; ty = 0; pincement = glisse = null; reader.classList.remove("zoome");
    $("#z-moins").disabled = true; $("#z-plus").disabled = false;
  }
  const depuisCentre = (x, y) => { const r = figureCourante().getBoundingClientRect(); return [x - (r.left + r.width / 2), y - (r.top + r.height / 2)]; };
  $("#z-plus").onclick = () => { lecture(false); zoomerA(z * 1.6, 0, 0); };
  $("#z-moins").onclick = () => { lecture(false); zoomerA(z / 1.6, 0, 0); };
  $("#z-moins").disabled = true;
  async function enregistrer() {
    const img = imageCourante(); if (!img) return;
    const nom = "nyxswap-" + (cur.id || "photo") + "-" + String(idx).padStart(2, "0") + ".jpg";
    try {
      const blob = await (await fetch(img.src)).blob(), fichier = new File([blob], nom, { type: blob.type || "image/jpeg" });
      if (matchMedia("(pointer: coarse)").matches && navigator.canShare && navigator.canShare({ files: [fichier] })) { await navigator.share({ files: [fichier] }); return; }   // téléphone : feuille « Enregistrer l’image »
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nom; document.body.append(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    } catch (e) { if (e && e.name === "AbortError") return; const a = document.createElement("a"); a.href = img.src; a.download = nom; a.target = "_blank"; a.rel = "noopener"; document.body.append(a); a.click(); a.remove(); }
  }
  $("#z-save").onclick = () => { lecture(false); enregistrer(); };

  // Doigts : pincement (2 doigts), déplacement (1 doigt, zoomé), double-tape
  const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  track.addEventListener("touchstart", e => {
    if (!cur) return;
    if (e.touches.length === 2) {
      e.preventDefault(); lecture(false); glisse = null;
      const [cx, cy] = depuisCentre((e.touches[0].clientX + e.touches[1].clientX) / 2, (e.touches[0].clientY + e.touches[1].clientY) / 2);
      pincement = { d: dist(e.touches), z0: z, cx, cy };
      track.style.overflowX = "hidden";
    } else if (e.touches.length === 1) {
      const t = e.touches[0], maintenant = Date.now();
      if (maintenant - dernierTape < 300 && e.target.closest("img") && !e.target.closest("a,button")) {
        e.preventDefault(); const [cx, cy] = depuisCentre(t.clientX, t.clientY);
        zoomerA(z > 1 ? 1 : 2.5, cx, cy); dernierTape = 0; return;
      }
      dernierTape = maintenant;
      if (z > 1) { e.preventDefault(); glisse = { x: t.clientX, y: t.clientY, tx, ty }; }
    }
  }, { passive: false });
  track.addEventListener("touchmove", e => {
    if (pincement && e.touches.length === 2) {
      e.preventDefault(); zoomerA(pincement.z0 * dist(e.touches) / pincement.d, pincement.cx, pincement.cy);
    } else if (glisse && e.touches.length === 1 && z > 1) {
      e.preventDefault(); const t = e.touches[0]; tx = glisse.tx + t.clientX - glisse.x; ty = glisse.ty + t.clientY - glisse.y; appliquerZoom();
    } else if (z === 1 && e.touches.length === 1) dernierTape = 0;   // un balayage n'est pas un double-tape
  }, { passive: false });
  const finDoigts = e => {
    if (e.touches.length < 2) pincement = null;
    if (e.touches.length === 0) { glisse = null; track.style.overflowX = z > 1 ? "hidden" : ""; if (z <= 1) zoomerA(1, 0, 0); }
    else if (e.touches.length === 1 && z > 1) { const t = e.touches[0]; glisse = { x: t.clientX, y: t.clientY, tx, ty }; }
  };
  track.addEventListener("touchend", finDoigts); track.addEventListener("touchcancel", finDoigts);
  // Souris : double-clic, glisser-déposer quand zoomé, Ctrl + molette (ou pincement du pavé tactile)
  track.addEventListener("dblclick", e => {
    if (!e.target.closest("img")) return;
    const [cx, cy] = depuisCentre(e.clientX, e.clientY); zoomerA(z > 1 ? 1 : 2.5, cx, cy);
  });
  track.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || z <= 1 || e.button !== 0 || !e.target.closest("img")) return;
    glisse = { x: e.clientX, y: e.clientY, tx, ty, souris: true }; track.setPointerCapture(e.pointerId); e.preventDefault();
  });
  track.addEventListener("pointermove", e => {
    if (!glisse || !glisse.souris) return;
    tx = glisse.tx + e.clientX - glisse.x; ty = glisse.ty + e.clientY - glisse.y; appliquerZoom();
  });
  const finSouris = () => { if (glisse && glisse.souris) glisse = null; };
  track.addEventListener("pointerup", finSouris); track.addEventListener("pointercancel", finSouris);
  track.addEventListener("wheel", e => {
    if (!cur) return;
    if (e.ctrlKey) { e.preventDefault(); const [cx, cy] = depuisCentre(e.clientX, e.clientY); zoomerA(z * Math.exp(-e.deltaY * 0.01), cx, cy); }
    else if (z > 1) { e.preventDefault(); tx -= e.deltaX; ty -= e.deltaY; appliquerZoom(); }
  }, { passive: false, capture: true });
  addEventListener("keydown", e => {
    if (!cur || !panneau.hidden) return;
    if (e.key === "+" || e.key === "=") zoomerA(z * 1.4, 0, 0);
    else if (e.key === "-" || e.key === "_") zoomerA(z / 1.4, 0, 0);
    else if (e.key === "0") zoomerA(1, 0, 0);
  });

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
