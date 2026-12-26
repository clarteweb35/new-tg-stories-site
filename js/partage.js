// Pages d'histoire : active « Copier le lien » et le partage natif du téléphone (les autres liens marchent sans JavaScript).
(() => {
  const tr = document.documentElement.lang === "en" ? { ok: "Story link copied." } : { ok: "Lien de l’histoire copié." };
  document.querySelectorAll(".partage-histoire").forEach(bloc => {
    const url = bloc.dataset.url, titre = bloc.dataset.titre, etat = bloc.querySelector(".partage-etat");
    const copier = bloc.querySelector('[data-partage="copier"]'), natif = bloc.querySelector('[data-partage="natif"]');
    if (navigator.clipboard) copier.hidden = false;
    if (navigator.share) natif.hidden = false;
    copier.onclick = async () => { try { await navigator.clipboard.writeText(url); etat.textContent = tr.ok; } catch (_) { etat.textContent = url; } };
    natif.onclick = () => navigator.share({ title: titre, text: titre + " — New TG Stories", url }).catch(() => {});
  });
})();
