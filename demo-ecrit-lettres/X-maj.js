// Démo « J'écris » : X majuscule, forme et ordre pris dans la vidéo lettres/X/X majuscule.mp4.
// Deux glissades, on lève le crayon entre les deux : d'en haut à gauche, puis d'en haut à droite.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des majuscules).
(function () {
  var T1 = [[280, 395], [310, 448], [339, 501], [369, 554], [398, 607], [428, 660], [457, 713], [487, 766], [516, 819], [546, 872], [575, 925], [605, 978], [634, 1031], [664, 1084], [693, 1137], [723, 1190], [752, 1243], [782, 1296]];
  var T2 = [[762, 393], [734, 446], [707, 499], [679, 553], [652, 606], [624, 659], [596, 712], [569, 765], [541, 818], [514, 872], [486, 925], [459, 978], [431, 1031], [403, 1084], [376, 1137], [348, 1191], [321, 1244], [293, 1297]];
  DEMO_LETTRE('X', {
    nom: 'X majuscule',
    video: true, epaisseur: 49,
    origine: [252.201, 404.620], echelle: 0.073447,
    cadre: [253.02, 393.04, 76.00, 124.00],
    symboles: {
      fillette: { src: 'demo-ecrit-img/X-maj-fillette.png', x: 270.60, y: 408.39, w: 24.93, h: 39.86, poignee: [0.385, 0.967] },
      fillette2: { src: 'demo-ecrit-img/X-maj-fillette2.png', x: 284.98, y: 408.61, w: 25.07, h: 39.86, poignee: [0.644, 0.965] }
    },
    traits: [
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette'], cavalier: 'fillette', duree: 2.2,
        chemin: T1, ronds: [true, true] },
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette2'], cavalier: 'fillette2', duree: 2.1,
        chemin: T2, ronds: [true, true] }
    ]
  });
})();
