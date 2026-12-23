// Menu à trois traits : sur toutes les pages, les liens de l'en-tête passent dans un panneau animé.
// Sans JavaScript, l'en-tête reste le menu classique.
(() => {
  const h = document.querySelector("header");
  if (!h || h.classList.contains("menu-js")) return;
  const logo = h.querySelector(".logo");
  const reste = [...h.children].filter(x => x !== logo);
  if (!reste.length) return;
  const en = document.documentElement.lang === "en";
  const panneau = document.createElement("nav");
  panneau.className = "menu-panneau"; panneau.id = "menu-panneau";
  panneau.setAttribute("aria-label", en ? "Main menu" : "Menu principal");
  reste.forEach((x, i) => { x.style.setProperty("--i", i); panneau.append(x); });
  const bouton = document.createElement("button");
  bouton.type = "button"; bouton.className = "menu-bouton";
  bouton.setAttribute("aria-controls", "menu-panneau"); bouton.setAttribute("aria-expanded", "false");
  bouton.setAttribute("aria-label", en ? "Open the menu" : "Ouvrir le menu");
  bouton.innerHTML = "<span></span><span></span><span></span>";
  h.classList.add("menu-js"); h.append(bouton, panneau);
  const basculer = ouvrir => {
    h.classList.toggle("menu-ouvert", ouvrir);
    bouton.setAttribute("aria-expanded", String(ouvrir));
    bouton.setAttribute("aria-label", en ? (ouvrir ? "Close the menu" : "Open the menu") : (ouvrir ? "Fermer le menu" : "Ouvrir le menu"));
  };
  bouton.addEventListener("click", () => basculer(!h.classList.contains("menu-ouvert")));
  panneau.addEventListener("click", e => { if (e.target.closest("a")) basculer(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && h.classList.contains("menu-ouvert")) { basculer(false); bouton.focus(); } });
  document.addEventListener("click", e => { if (h.classList.contains("menu-ouvert") && !h.contains(e.target)) basculer(false); });
})();
