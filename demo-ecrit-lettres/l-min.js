// Démo « J'écris » : l minuscule, forme et ordre pris dans la vidéo lettres/L/l minuscule.mp4.
// Un seul trait : la goutte trace la tige de haut en bas.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des minuscules).
(function () {
  var T1 = [[525, 401], [525, 460], [525, 520], [525, 579], [525, 638], [525, 698], [525, 757], [525, 816], [525, 876], [525, 935], [525, 994], [525, 1054], [525, 1113], [525, 1172], [525, 1232], [525, 1291]];
  DEMO_LETTRE('l', {
    nom: 'l minuscule',
    video: true, epaisseur: 49,
    origine: [431.254, 134.198], echelle: 0.072571,
    cadre: [431.44, 122.54, 76.0, 124.0],
    symboles: {
      nuage: { src: 'demo-ecrit-img/l-min-nuage.png', x: 454.33, y: 138.95, w: 30.23, h: 18.7, goutte: [0.497, 0.877, 0.233], dessous: true }
    },
    traits: [
      { nom: "la goutte de pluie", couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: T1, ronds: [true, true] }
    ]
  });
})();
