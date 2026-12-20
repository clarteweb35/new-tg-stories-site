// Carrousel des fiches personnages : une image à la fois, flèches, points, balayage tactile et flèches du clavier.
document.querySelectorAll(".carrousel").forEach(c => {
  const piste = c.querySelector(".car-piste"), n = piste.children.length;
  if (n < 2) return;
  const aller = i => piste.scrollTo({ left: ((i % n) + n) % n * piste.clientWidth, behavior: "smooth" });
  const courant = () => Math.round(piste.scrollLeft / piste.clientWidth);
  const bouton = (cls, txt, label, sens) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "car-btn " + cls; b.textContent = txt; b.setAttribute("aria-label", label);
    b.addEventListener("click", () => aller(courant() + sens));
    c.appendChild(b);
  };
  bouton("car-prec", "‹", c.dataset.prec, -1);
  bouton("car-suiv", "›", c.dataset.suiv, 1);
  const points = document.createElement("div");
  points.className = "car-points";
  for (let i = 0; i < n; i++) {
    const p = document.createElement("button");
    p.type = "button"; p.setAttribute("aria-label", (i + 1) + " / " + n);
    p.addEventListener("click", () => aller(i));
    points.appendChild(p);
  }
  c.appendChild(points);
  const maj = () => [...points.children].forEach((p, i) => p.setAttribute("aria-current", i === courant()));
  piste.addEventListener("scroll", maj, { passive: true });
  c.tabIndex = 0;
  c.addEventListener("keydown", e => { if (e.key === "ArrowLeft") { aller(courant() - 1); e.preventDefault(); } if (e.key === "ArrowRight") { aller(courant() + 1); e.preventDefault(); } });
  maj();
});
