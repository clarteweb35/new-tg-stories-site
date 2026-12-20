// Carrousel des fiches personnages : boutons précédent/suivant sur une piste qui défile (swipe, flèches du clavier).
document.querySelectorAll(".carrousel").forEach(c => {
  const piste = c.querySelector(".car-piste");
  const bouton = (cls, txt, label, sens) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "car-btn " + cls; b.textContent = txt; b.setAttribute("aria-label", label);
    b.addEventListener("click", () => piste.scrollBy({ left: sens * Math.max(piste.clientWidth * 0.8, 180), behavior: "smooth" }));
    c.appendChild(b);
  };
  bouton("car-prec", "‹", c.dataset.prec, -1);
  bouton("car-suiv", "›", c.dataset.suiv, 1);
});
