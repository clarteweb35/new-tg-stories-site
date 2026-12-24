// Bandeau de consentement (RGPD / CNIL) : Google Tag Manager ne se charge qu'après un « Accepter » explicite.
// Refuser est aussi simple qu'accepter ; le choix est gardé 6 mois dans le navigateur (localStorage, aucun cookie posé par le site).
(() => {
  const GTM = "GTM-MSM7QWBW", CLE = "consentement-mesure", DUREE = 182 * 864e5;
  const en = document.documentElement.lang === "en";
  const T = en
    ? { titre: "Audience measurement", txt: "With your consent, this site uses Google Tag Manager / Google Analytics to measure audience anonymously. Nothing is loaded before you choose.", oui: "Accept", non: "Refuse", plus: "Privacy", lien: "mentions-legales.html", gerer: "Cookie settings" }
    : { titre: "Mesure d'audience", txt: "Avec votre accord, ce site utilise Google Tag Manager / Google Analytics pour mesurer son audience. Rien n'est chargé avant votre choix.", oui: "Accepter", non: "Refuser", plus: "En savoir plus", lien: "mentions-legales.html", gerer: "Gérer les cookies" };
  const lien = (document.querySelector('script[src$="js/rgpd.js"]').getAttribute("src").replace("js/rgpd.js", "")) + T.lien;
  const lire = () => { try { const v = JSON.parse(localStorage.getItem(CLE)); return v && Date.now() - v.t < DUREE ? v.ok : null; } catch (_) { return null; } };
  const ecrire = ok => { try { localStorage.setItem(CLE, JSON.stringify({ ok, t: Date.now() })); } catch (_) {} };
  const charger = () => {
    if (window.__gtm) return; window.__gtm = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const s = document.createElement("script"); s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM; document.head.append(s);
  };
  const coupe = () => { // retire les cookies de mesure Google si le choix passe à « refusé »
    const hotes = [location.hostname, "." + location.hostname, "." + location.hostname.split(".").slice(-2).join(".")];
    document.cookie.split(";").map(c => c.split("=")[0].trim()).filter(n => /^(_ga|_gid|_gat)/.test(n))
      .forEach(n => hotes.forEach(h => { document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=" + h; }));
  };
  const bandeau = () => {
    document.getElementById("rgpd")?.remove();
    const b = document.createElement("div");
    b.id = "rgpd"; b.setAttribute("role", "dialog"); b.setAttribute("aria-label", T.titre);
    b.innerHTML = '<p><strong></strong> <span></span> <a></a></p><div><button type="button" data-v="0"></button><button type="button" data-v="1"></button></div>';
    b.querySelector("strong").textContent = T.titre; b.querySelector("span").textContent = T.txt;
    const a = b.querySelector("a"); a.href = lien; a.textContent = T.plus;
    const [n, o] = b.querySelectorAll("button"); n.textContent = T.non; o.textContent = T.oui;
    b.addEventListener("click", e => {
      const v = e.target.closest("button")?.dataset.v; if (v === undefined) return;
      ecrire(v === "1"); b.remove(); if (v === "1") charger(); else coupe();
    });
    document.body.append(b); o.focus({ preventScroll: true });
  };
  window.gererCookies = bandeau;
  document.addEventListener("click", e => { if (e.target.closest("[data-cookies]")) { e.preventDefault(); bandeau(); } });
  const c = lire();
  if (c === true) charger(); else if (c === null) bandeau();
})();
