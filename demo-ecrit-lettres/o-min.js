// Démo « J'écris » : o minuscule, forme et ordre pris dans la vidéo lettres/O/o minuscule.mp4.
// Un seul trait : le vire-vent tourne et trace le rond, du point gris (en haut) vers la gauche, tout le tour.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des minuscules).
(function () {
  var T1 = [[620, 679], [583, 672], [545, 671], [507, 676], [470, 685], [435, 701], [403, 721], [374, 745], [349, 774], [328, 806], [310, 840], [297, 875], [288, 912], [283, 950], [280, 988], [279, 1026], [282, 1064], [288, 1102], [299, 1138], [314, 1173], [334, 1206], [359, 1234], [389, 1258], [422, 1277], [458, 1289], [495, 1294], [533, 1292], [570, 1283], [604, 1266], [635, 1243], [663, 1217], [688, 1188], [710, 1157], [728, 1124], [744, 1089], [756, 1053], [765, 1016], [770, 979], [771, 941], [770, 903], [764, 865], [754, 828], [738, 793], [717, 762], [690, 735], [659, 713]];
  DEMO_LETTRE('o', {
    nom: 'o minuscule',
    video: true, epaisseur: 49,
    origine: [9.739, 233.304], echelle: 0.081246,
    cadre: [14.43, 251.17, 76.0, 124.0],
    symboles: {
      virevent: { src: 'demo-ecrit-img/o-min-virevent.png', x: 38.9, y: 297.19, w: 26.85, h: 31.32, pivot: [0.5, 0.5] },
      point: { src: 'demo-ecrit-img/o-min-point.png', x: 61.06, y: 286.55, w: 13.25, h: 13.25 }
    },
    traits: [
      { nom: "le vire-vent", couleur: '#ee7139', symboles: ['virevent', 'point'], cavalier: 'virevent', duree: 3.2,
        chemin: T1, ronds: [true, true] }
    ]
  });
})();
