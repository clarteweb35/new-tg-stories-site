// Bandeau de l'accueil : les 4 photos du haut changent régulièrement (fondu), tirées des couvertures et des portraits.
(() => {
  const bande = document.querySelector(".hero-strip");
  const S = window.SITE;
  if (!bande || !S) return;
  const imgs = [...bande.querySelectorAll("img")];
  const pool = [...new Set([...(S.romans || []).map(r => r.couverture), ...(S.personnages || []).map(p => p.vignette)].filter(Boolean))];
  if (imgs.length < 2 || pool.length <= imgs.length) return;
  const rel = s => new URL(s, document.baseURI).href;
  const affichees = () => new Set(imgs.map(i => i.src));
  const tirer = () => { const vues = affichees(), libres = pool.filter(p => !vues.has(rel(p))); return libres[Math.floor(Math.random() * libres.length)]; };
  const changer = img => {
    const src = tirer(); if (!src) return;
    const pre = new Image();
    pre.onload = () => { img.classList.add("sortie"); setTimeout(() => { img.src = src; img.classList.remove("sortie"); }, 450); };
    pre.src = src;
  };
  // au chargement, un tirage différent à chaque visite
  imgs.forEach(i => { const s = tirer(); if (s) i.src = s; });
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let k = 0;
  setInterval(() => { if (!document.hidden) { changer(imgs[k % imgs.length]); k++; } }, 2600);
})();
