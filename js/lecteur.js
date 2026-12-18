// Lecteur de roman-photo : diaporama plein écran qui défile de côté
// Clavier : flèches, espace, Échap · Tactile : balayage · Souris : molette
window.Lecteur = (() => {
  const { $, esc } = window.Outils;
  const reader = $("#reader"), track = $("#reader .track"), num = $("#slideNum");
  const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let cur = null, idx = 0, timer = null, wheelOk = true, declencheur = null;

  const largeur = () => track.clientWidth || 1;
  const fond = () => document.querySelectorAll("header, main, footer");

  function precharger() {
    const n = cur.planches.length;
    [idx - 1, idx + 1].forEach(j => { new Image().src = cur.planches[(j + n) % n].image; });
  }
  function majCompteur() {
    num.textContent = cur ? (idx + 1) + " sur " + cur.planches.length : "";
    if (cur) precharger();
  }
  function aller(d) {
    if (!cur) return;
    const n = cur.planches.length, suivant = (idx + d + n) % n, saut = Math.abs(suivant - idx) > 1;
    idx = suivant; majCompteur();
    track.scrollTo({ left: idx * largeur(), behavior: saut || reduit ? "auto" : "smooth" });
  }
  function lecture(on) {
    clearInterval(timer); timer = null;
    const b = $("#auto"); b.textContent = on ? "⏸ Pause" : "▶ Lecture auto"; b.setAttribute("aria-pressed", String(on));
    if (on) timer = setInterval(() => aller(1), 4000);
  }
  function ouvrir(roman, bouton) {
    cur = roman; idx = 0; declencheur = bouton || null;
    $("#lecteur-titre").textContent = roman.titre;
    const n = roman.planches.length;
    track.innerHTML = roman.planches.map((p, i) =>
      `<figure role="group" aria-roledescription="diapositive" aria-label="${i + 1} sur ${n}"><img ${i > 1 ? 'loading="lazy" ' : ""}src="${esc(p.image)}" alt="${esc(p.alt || p.legende)}">${p.legende ? `<figcaption>${esc(p.legende)}</figcaption>` : ""}</figure>`).join("");
    fond().forEach(e => { e.inert = true; });
    reader.classList.add("open"); document.body.style.overflow = "hidden";
    track.scrollTo({ left: 0, behavior: "auto" }); majCompteur(); lecture(false);
    $("#fermer").focus();
  }
  function fermer() {
    lecture(false); reader.classList.remove("open"); document.body.style.overflow = "";
    fond().forEach(e => { e.inert = false; });
    cur = null; if (declencheur) declencheur.focus();
  }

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
    if (e.key === "Escape") fermer();
    else if (e.key === "ArrowRight") { lecture(false); aller(1); }
    else if (e.key === "ArrowLeft") { lecture(false); aller(-1); }
  });
  addEventListener("resize", () => { if (cur) track.scrollTo({ left: idx * largeur(), behavior: "auto" }); });

  return { ouvrir };
})();
