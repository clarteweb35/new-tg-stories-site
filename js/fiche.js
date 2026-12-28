// Fiche personnage : photos en grand, et arbre des relations (les liens ne s'animent que sur la personne cliquée).
(() => {
  const racine = new URL("../", document.currentScript.src).href;
  const en = document.documentElement.lang === "en";
  const T = en
    ? { fermer: "Close", prec: "Previous photo", suiv: "Next photo", grand: "Enlarge the photo", vue: "Photo viewer", fiche: "See the profile →", choisir: "Tap a person to see their relationships.", arbre: "Relationship tree" }
    : { fermer: "Fermer", prec: "Photo précédente", suiv: "Photo suivante", grand: "Agrandir la photo", vue: "Photo en grand", fiche: "Voir la fiche →", choisir: "Cliquez sur une personne pour voir ses relations.", arbre: "Arbre des relations" };

  // ----- Photos en grand -----
  const images = [...document.querySelectorAll(".perso-photos img, .autres .avatar img, .doc img, .selfies img")];
  if (images.length) {
    const boite = document.createElement("dialog");
    boite.className = "grand";
    boite.setAttribute("aria-label", T.vue);
    boite.innerHTML = `<button type="button" class="g-fermer" aria-label="${T.fermer}">✕</button><button type="button" class="g-prec" aria-label="${T.prec}">‹</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="g-suiv" aria-label="${T.suiv}">›</button>`;
    document.body.append(boite);
    const img = boite.querySelector("img"), legende = boite.querySelector("figcaption");
    let i = 0;
    const montrer = n => {
      i = (n + images.length) % images.length;
      img.src = images[i].src; img.alt = images[i].alt;
      const f = images[i].closest("figure");
      legende.textContent = (f && f.querySelector("figcaption") ? f.querySelector("figcaption").textContent : images[i].alt);
    };
    images.forEach((e, n) => {
      e.classList.add("agrandir"); e.tabIndex = 0; e.setAttribute("role", "button"); e.title = T.grand;
      const ouvrir = () => { montrer(n); boite.showModal(); };
      e.addEventListener("click", ouvrir);
      e.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); ouvrir(); } });
    });
    boite.querySelector(".g-fermer").onclick = () => boite.close();
    boite.querySelector(".g-prec").onclick = () => montrer(i - 1);
    boite.querySelector(".g-suiv").onclick = () => montrer(i + 1);
    boite.addEventListener("click", ev => { if (ev.target === boite) boite.close(); });
    boite.addEventListener("keydown", ev => { if (ev.key === "ArrowLeft") montrer(i - 1); if (ev.key === "ArrowRight") montrer(i + 1); });
  }

  // ----- Arbre des relations -----
  const zone = document.querySelector(".arbre"), A = window.SITE && window.SITE.arbre;
  if (!zone || !A) return;
  const ici = zone.dataset.perso, parId = Object.fromEntries(A.personnes.map(p => [p.id, p]));
  const NS = "http://www.w3.org/2000/svg";
  const s = (tag, attrs = {}) => { const e = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
  const svg = s("svg", { viewBox: "0 0 1000 945", role: "group", "aria-label": T.arbre });

  const traits = A.liens.map(l => {
    const a = parId[l.a], b = parId[l.b], pli = l.pli || 0;
    const t = s("path", { class: "lien", d: `M${a.x} ${a.y} Q${(a.x + b.x) / 2} ${(a.y + b.y) / 2 + pli} ${b.x} ${b.y}` });
    svg.append(t);
    return { l, t };
  });

  // Étiquettes : la nature du lien, écrite sur le trait de la personne choisie (ajoutées après les pastilles pour rester lisibles).
  const etiquettes = s("g", { class: "etiquettes" });
  const etiqueter = liens => {
    etiquettes.textContent = "";
    liens.forEach(({ l }) => {
      const a = parId[l.a], b = parId[l.b], texte = en ? l.cen : l.cfr;
      if (!texte) return;
      const u = l.a === choisi ? 0.52 : 0.48, v = 1 - u, cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2 + (l.pli || 0);
      const t = s("text", { class: "etiquette", x: v * v * a.x + 2 * v * u * cx + u * u * b.x, y: v * v * a.y + 2 * v * u * cy + u * u * b.y });
      t.textContent = texte;
      etiquettes.append(t);
    });
  };

  const R = 40;
  const noeuds = A.personnes.map(p => {
    const g = s("g", { class: "noeud" + (p.id === ici ? " ici" : ""), transform: `translate(${p.x} ${p.y})`, tabindex: "0", role: "button", "aria-pressed": "false", "aria-label": p.nom });
    const rond = s("clipPath", { id: "rond-" + p.id });
    rond.append(s("circle", { r: R }));
    g.append(rond, s("circle", { class: "fond", r: R }));
    if (p.photo) {
      const [x, y, c] = p.cadre;
      const vue = s("svg", { x: -R, y: -R, width: 2 * R, height: 2 * R, viewBox: `${x} ${y} ${c} ${c}` });
      vue.append(s("image", { href: racine + p.photo, width: 100, height: 200, preserveAspectRatio: "xMinYMin meet" }));
      const decoupe = s("g", { "clip-path": `url(#rond-${p.id})` });
      decoupe.append(vue); g.append(decoupe);
    } else {
      const t = s("text", { class: "initiale", y: 12 }); t.textContent = p.nom[0]; g.append(t);
    }
    const nom = s("text", { class: "nom-noeud", y: R + 20 }); nom.textContent = p.nom;
    g.append(s("circle", { class: "bord", r: R }), nom);
    svg.append(g);
    return { p, g };
  });

  svg.append(etiquettes);
  const cadre = document.createElement("div"); cadre.className = "arbre-cadre"; cadre.append(svg);
  const detail = document.createElement("div"); detail.className = "arbre-detail"; detail.setAttribute("aria-live", "polite");
  // Maillage interne : dans les phrases de relation, les noms renvoient vers les fiches.
  const NOMS = { Lana: "dylan", Adrien: "andrea", Jade: "noe", Madeleine: "marcel", Marcel: "marcel", "Mr Vidal": "vidal" };
  A.personnes.forEach(p => { if (p.fiche) NOMS[p.nom] = p.fiche; });
  const reNoms = new RegExp("(?<![\\p{L}-])(" + Object.keys(NOMS).sort((a, b) => b.length - a.length).map(x => x.replace(/\./g, "\\.")).join("|") + ")(?![\\p{L}-])", "u");
  const lien = (fiche, texte) => { const a = document.createElement("a"); a.href = zone.dataset.ancre ? "#fiche-" + fiche : (zone.dataset.base || "../") + fiche + "/"; a.textContent = texte; return a; };
  // Pas de lien vers la personne cliquée (bouton « Voir la fiche ») ni vers la fiche déjà ouverte.
  const mailler = (texte, id) => texte.split(reNoms).map((bout, i) => i % 2 && NOMS[bout] !== id && NOMS[bout] !== ici ? lien(NOMS[bout], bout) : bout);
  let choisi = null;
  const choisir = id => {
    choisi = id === choisi ? null : id;
    const liens = traits.filter(x => x.l.a === choisi || x.l.b === choisi);
    const proches = new Set([choisi, ...liens.flatMap(x => [x.l.a, x.l.b])]);
    svg.classList.toggle("actif", !!choisi);
    traits.forEach(x => x.t.classList.toggle("anime", liens.includes(x)));
    noeuds.forEach(({ p, g }) => {
      g.classList.toggle("proche", !!choisi && proches.has(p.id));
      g.classList.toggle("choisi", p.id === choisi);
      g.setAttribute("aria-pressed", String(p.id === choisi));
    });
    etiqueter(choisi ? liens : []);
    detail.textContent = "";
    if (!choisi) { detail.textContent = T.choisir; return; }
    const p = parId[choisi], titre = document.createElement("h3"), liste = document.createElement("ul");
    titre.textContent = p.nom;
    liens.forEach(x => { const li = document.createElement("li"); li.append(...mailler(en ? x.l.en : x.l.fr, p.fiche)); liste.append(li); });
    detail.append(titre);
    if (p.fiche && p.fiche !== ici) { const a = lien(p.fiche, T.fiche); a.className = "arbre-fiche"; detail.append(a); }
    detail.append(liste);
  };
  noeuds.forEach(({ p, g }) => {
    g.addEventListener("click", () => choisir(p.id));
    g.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); choisir(p.id); } });
  });
  detail.textContent = T.choisir;
  zone.append(cadre, detail);
  zone.hidden = false;
  const moi = parId[ici];
  if (moi) cadre.scrollLeft = moi.x / 1000 * cadre.scrollWidth - cadre.clientWidth / 2; // sur mobile : centre sur le personnage
  // Page Univers (non répertoriée) : un lien vers une fiche ouvre la fiche ciblée
  if (zone.dataset.ancre) {
    const ouvrir = () => { const d = document.getElementById(location.hash.slice(1)); if (d && d.tagName === "DETAILS") { d.open = true; d.scrollIntoView(); } };
    addEventListener("hashchange", ouvrir); ouvrir();
  }
})();
