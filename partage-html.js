// Bloc « Partager l'histoire » des pages d'histoire (FR et EN) : liens statiques + boutons « Copier » et « Partager… » activés par js/partage.js.
const e = s => String(s ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
module.exports = (url, titre, en) => {
  const u = encodeURIComponent(url), t = encodeURIComponent(titre + " — New TG Stories");
  const a = (h, n) => `<a href="${e(h)}" target="_blank" rel="noopener noreferrer">${n}</a>`;
  return `<div class="partage-histoire" data-url="${e(url)}" data-titre="${e(titre)}"><h2>${en ? "Share the story" : "Partager l’histoire"}</h2>
<p class="partage-actions"><button type="button" data-partage="copier" hidden>${en ? "Copy link" : "Copier le lien"}</button><button type="button" data-partage="natif" hidden>${en ? "Share…" : "Partager…"}</button>${a("https://wa.me/?text=" + t + "%20" + u, "WhatsApp")}${a("https://t.me/share/url?url=" + u + "&text=" + t, "Telegram")}${a("https://www.facebook.com/sharer/sharer.php?u=" + u, "Facebook")}${a("https://twitter.com/intent/tweet?url=" + u + "&text=" + t, "X")}<a href="mailto:?subject=${t}&amp;body=${u}">E-mail</a></p>
<p class="partage-etat" aria-live="polite"></p></div>`;
};
