// Démo « J'écris » : Q majuscule, forme et ordre pris dans la vidéo lettres/Q/Q majuscule.mp4.
// Le vire-vent trace le rond (comme le O) ; on lève le crayon ; la glissade fait la queue.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des majuscules).
(function () {
  var T1 = [[530, 408], [492, 411], [455, 419], [420, 431], [388, 451], [358, 475], [333, 503], [311, 533], [292, 566], [277, 600], [264, 636], [253, 672], [245, 709], [240, 746], [236, 784], [234, 821], [234, 859], [236, 897], [240, 934], [247, 971], [256, 1008], [267, 1044], [281, 1079], [296, 1114], [314, 1147], [334, 1179], [356, 1210], [380, 1238], [408, 1263], [441, 1281], [478, 1291], [515, 1294], [553, 1290], [590, 1281], [624, 1266], [656, 1246], [685, 1222], [716, 1214], [741, 1243], [763, 1273], [773, 1286], [751, 1256], [728, 1226], [708, 1196], [734, 1170], [755, 1139], [773, 1105], [787, 1070], [798, 1034], [806, 997], [812, 960], [815, 922], [817, 885], [816, 847], [814, 809], [809, 772], [803, 735], [796, 698], [786, 661], [775, 625], [762, 589], [747, 555], [729, 522], [709, 490], [686, 460], [658, 435], [623, 420], [587, 411], [549, 408]];
  var T2 = [[575, 1027], [610, 1072], [644, 1117], [678, 1162], [713, 1208], [748, 1253], [782, 1298]];
  DEMO_LETTRE('Q', {
    nom: 'Q majuscule',
    video: true, epaisseur: 49,
    origine: [237.839, 257.601], echelle: 0.088873,
    cadre: [249.87, 271.41, 76.00, 124.00],
    symboles: {
      virevent: { src: 'demo-ecrit-img/Q-maj-virevent.png', x: 267.26, y: 308.64, w: 39.84, h: 43.23, pivot: [0.5, 0.5], dessous: true },
      point: { src: 'demo-ecrit-img/Q-maj-point.png', x: 301.29, y: 299.24, w: 13.25, h: 13.38 },
      fillette: { src: 'demo-ecrit-img/Q-maj-fillette.png', x: 290.35, y: 323.40, w: 28.93, h: 48.07, poignee: [0.517, 0.976] }
    },
    traits: [
      { nom: "le vire-vent", couleur: '#ee7139', symboles: ['virevent', 'point'], cavalier: 'virevent', duree: 3.6,
        chemin: T1, ronds: [true, true] },
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette'], cavalier: 'fillette', duree: 1.2,
        chemin: T2, ronds: [true, true] }
    ]
  });
})();
