// Démo « J'écris » : L majuscule, forme et ordre pris dans la vidéo lettres/L/L majuscule.mp4.
// La goutte trace la tige ; on lève le crayon, la voiture fait la barre du bas.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des majuscules).
(function () {
  var T1 = [[319, 403], [319, 462], [320, 521], [320, 580], [320, 639], [320, 698], [321, 757], [321, 816], [321, 876], [321, 935], [322, 994], [322, 1053], [322, 1112], [322, 1171], [323, 1230], [323, 1289]];
  var T2 = [[323, 1289], [382, 1290], [441, 1290], [500, 1291], [558, 1291], [617, 1292], [676, 1292], [735, 1293]];
  DEMO_LETTRE('L', {
    nom: 'L majuscule',
    video: true, epaisseur: 49,
    origine: [482.498, 136.858], echelle: 0.074304,
    cadre: [461.25, 124.93, 80.02, 130.55],
    symboles: {
      nuage: { src: 'demo-ecrit-img/L-maj-nuage.png', x: 491.97, y: 144.78, w: 28.64, h: 17.11, goutte: [0.497, 0.881, 0.237] },
      voiture: { src: 'demo-ecrit-img/L-maj-voiture.png', x: 463.25, y: 221.78, w: 42.43, h: 13.85, poignee: [1.02, 0.78] }
    },
    traits: [
      { nom: "la goutte de pluie", couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: T1, ronds: [true, true] },
      { nom: "la voiture", couleur: '#ea3323', symboles: ['voiture'], cavalier: 'voiture', duree: 1.2,
        chemin: T2, ronds: [true, true] }   // crayon levé (Julie, 1er janv.)
    ]
  });
})();
