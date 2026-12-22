// BD : toucher une case ou une planche l'ouvre en grand ; boutons − / +, molette et double-clic pour zoomer, glisser pour se déplacer.
(() => {
  const en = document.documentElement.lang === "en";
  const T = en
    ? { fermer: "Close", prec: "Previous", suiv: "Next", plus: "Zoom in", moins: "Zoom out", grand: "Enlarge", vue: "Comic viewer" }
    : { fermer: "Fermer", prec: "Précédent", suiv: "Suivant", plus: "Zoomer", moins: "Dézoomer", grand: "Agrandir", vue: "Visionneuse BD" };
  const images = [...document.querySelectorAll(".bd-cases img, .bd-planches img")];
  if (!images.length) return;
  const boite = document.createElement("dialog");
  boite.className = "bd-vue";
  boite.setAttribute("aria-label", T.vue);
  boite.innerHTML = `<div class="bd-barre"><button type="button" class="b-moins" aria-label="${T.moins}">−</button><span class="b-niv">100 %</span><button type="button" class="b-plus" aria-label="${T.plus}">+</button><button type="button" class="b-prec" aria-label="${T.prec}">‹</button><button type="button" class="b-suiv" aria-label="${T.suiv}">›</button><button type="button" class="b-fermer" aria-label="${T.fermer}">✕</button></div><div class="bd-zone"><img alt=""></div>`;
  document.body.append(boite);
  const zone = boite.querySelector(".bd-zone"), img = zone.querySelector("img"), niv = boite.querySelector(".b-niv");
  let i = 0, z = 1;
  const zoom = v => {
    const avant = z; z = Math.min(4, Math.max(1, v));
    const cx = (zone.scrollLeft + zone.clientWidth / 2) / (img.clientWidth || 1), cy = (zone.scrollTop + zone.clientHeight / 2) / (img.clientHeight || 1);
    img.style.maxWidth = img.style.maxHeight = z === 1 ? "" : "none";
    img.style.width = z === 1 ? "" : (z * 100) + "%";
    niv.textContent = Math.round(z * 100) + " %";
    if (z !== avant) { zone.scrollLeft = cx * img.clientWidth - zone.clientWidth / 2; zone.scrollTop = cy * img.clientHeight - zone.clientHeight / 2; }
  };
  const montrer = n => { i = (n + images.length) % images.length; img.src = images[i].src; img.alt = images[i].alt; zoom(1); zone.scrollTo(0, 0); };
  images.forEach((e, n) => {
    e.classList.add("agrandir"); e.tabIndex = 0; e.setAttribute("role", "button"); e.title = T.grand;
    const ouvrir = () => { montrer(n); boite.showModal(); };
    e.addEventListener("click", ouvrir);
    e.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); ouvrir(); } });
  });
  boite.querySelector(".b-plus").onclick = () => zoom(z + 0.5);
  boite.querySelector(".b-moins").onclick = () => zoom(z - 0.5);
  boite.querySelector(".b-prec").onclick = () => montrer(i - 1);
  boite.querySelector(".b-suiv").onclick = () => montrer(i + 1);
  boite.querySelector(".b-fermer").onclick = () => boite.close();
  img.addEventListener("dblclick", () => zoom(z > 1 ? 1 : 2));
  zone.addEventListener("wheel", ev => { if (ev.ctrlKey) { ev.preventDefault(); zoom(z + (ev.deltaY < 0 ? 0.25 : -0.25)); } }, { passive: false });
  let g = null;
  zone.addEventListener("pointerdown", ev => { if (z > 1 && ev.pointerType === "mouse") { g = [ev.clientX + zone.scrollLeft, ev.clientY + zone.scrollTop]; zone.setPointerCapture(ev.pointerId); } });
  zone.addEventListener("pointermove", ev => { if (g) { zone.scrollLeft = g[0] - ev.clientX; zone.scrollTop = g[1] - ev.clientY; } });
  zone.addEventListener("pointerup", () => { g = null; });
  boite.addEventListener("keydown", ev => {
    if (ev.key === "ArrowLeft" && z === 1) montrer(i - 1);
    if (ev.key === "ArrowRight" && z === 1) montrer(i + 1);
    if (ev.key === "+" || ev.key === "=") zoom(z + 0.5);
    if (ev.key === "-") zoom(z - 0.5);
  });
})();
