// Planches sans photo (cartons de texte, écran noir) : jamais proposées par « Au hasard ».
// À compléter quand on ajoute un roman-photo.
// Romans pensés pour le portrait (écran vertical) : pas de fusion « carton + photo » en planche paysage.
window.SITE.sansFusion = ["clement-j-ai-une-proposition", "laurence-sous-les-plumes", "patrick-nadine-1991"];
window.SITE.cartons = {
  "dylan-ne-travaille-pas": [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 30, 31, 33, 35],
  "lana-premier-jour-au-bureau": [1, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48],
  "elle-est-rentree-plus-tot-v3": [35, 36, 37, 38],
  "clement-j-ai-une-proposition": [1,2,4,6,8,10,12,14,16,17,19,21,23,25,27,29,31,33,35,37,39,41,47,49,50],
  "laurence-sous-les-plumes": [1,2,5,7,9,10,13,15,18,20,22,25,27,29,31,33,35,37,39,41,42,43],
  "patrick-nadine-1991": [1, 2, 3, 4, 5, 8, 11, 13, 14, 18, 20, 22, 25, 28],
  "lana-et-lucas-californique": [1, 2, 4, 6, 8, 11, 14, 17, 19, 21, 23, 25, 27, 29, 31, 33, 35, 37, 39, 41, 43]
};

// Dernière planche « page cliquable » : l'image est suivie des boutons Fanvue et MYM (pas d'écran de fin générique).
window.SITE.romans.forEach(r => { if (r.id === "dylan-ne-travaille-pas" || r.id === "lana-premier-jour-au-bureau") r.planches[r.planches.length - 1].liens = true; });
