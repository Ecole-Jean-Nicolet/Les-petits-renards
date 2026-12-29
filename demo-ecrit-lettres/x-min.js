// Démo « J'écris » : x minuscule, forme et ordre pris dans la vidéo lettres/X/x minuscule.mp4.
// Deux glissades, on lève le crayon entre les deux : d'en haut à gauche, puis d'en haut à droite.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des minuscules).
(function () {
  var T1 = [[329, 679], [361, 730], [394, 782], [426, 834], [458, 885], [490, 936], [522, 988], [555, 1040], [587, 1091], [619, 1142], [652, 1194], [684, 1246], [716, 1297]];
  var T2 = [[703, 680], [669, 731], [635, 783], [602, 834], [568, 886], [534, 937], [500, 988], [466, 1040], [432, 1091], [398, 1143], [365, 1194], [331, 1246], [297, 1297]];
  DEMO_LETTRE('x', {
    nom: 'x minuscule',
    video: true, epaisseur: 49,
    origine: [203.991, 375.392], echelle: 0.073324,
    cadre: [203.13, 375.92, 76.00, 124.00],
    symboles: {
      fillette: { src: 'demo-ecrit-img/x-min-fillette.png', x: 226.41, y: 403.74, w: 21.00, h: 34.00, poignee: [0.427, 0.971] },
      fillette2: { src: 'demo-ecrit-img/x-min-fillette2.png', x: 236.51, y: 403.56, w: 20.86, h: 34.00, poignee: [0.553, 0.973] }
    },
    traits: [
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette'], cavalier: 'fillette', duree: 1.7,
        chemin: T1, ronds: [true, true] },
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette2'], cavalier: 'fillette2', duree: 1.7,
        chemin: T2, ronds: [true, true] }
    ]
  });
})();
