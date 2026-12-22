// Démo « J'écris » : s minuscule, forme et ordre pris dans la vidéo lettres/S/s minuscule.mp4.
// Un tracé sans lever : la caverne (haut du s) puis le casque (bas du s).
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des minuscules).
(function () {
  var T1 = [[551, 681], [514, 673], [476, 672], [438, 677], [402, 691], [373, 715], [354, 748], [348, 786], [350, 824], [362, 860], [384, 891], [413, 916], [447, 934], [483, 946], [520, 958], [556, 970], [591, 984]];
  var T2 = [[591, 984], [625, 1003], [656, 1025], [681, 1053], [699, 1087], [707, 1125], [706, 1163], [697, 1200], [679, 1233], [652, 1261], [619, 1280], [583, 1290], [544, 1293], [506, 1291], [469, 1284], [433, 1272], [400, 1252], [372, 1226]];
  DEMO_LETTRE('s', {
    nom: 's minuscule',
    video: true, epaisseur: 49,
    origine: [433.011, 246.846], echelle: 0.075323,
    cadre: [439.19, 255.75, 76.0, 124.0],
    symboles: {
      chapeau: { src: 'demo-ecrit-img/s-min-chapeau.png', x: 479.52, y: 289.38, w: 17.51, h: 14.47 },
      ourson: { src: 'demo-ecrit-img/s-min-ourson.png', x: 463.61, y: 301.81, w: 20.06, h: 16.02, dessous: true },
      casque: { src: 'demo-ecrit-img/s-min-casque.png', x: 461.37, y: 319.32, w: 18.38, h: 22.29, dessous: true }
    },
    traits: [
      { nom: "la caverne", couleur: '#6e828c', symboles: ['chapeau', 'ourson'], cavalier: 'chapeau', duree: 1.5,
        chemin: T1, apres: T2[1], ronds: [true, false] },
      { nom: "le casque du cosmonaute", couleur: '#6b37c0', symboles: ['casque'], cavalier: 'crayon', duree: 1.5,
        chemin: T2, avant: T1[T1.length - 2], ronds: [false, true], sansLever: true }
    ]
  });
})();
