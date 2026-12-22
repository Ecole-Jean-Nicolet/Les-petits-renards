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
    cadre: [204.8, 373.17, 76.0, 124.0],
    symboles: {
      fillette: { src: 'demo-ecrit-img/x-min-fillette.png', x: 223.67, y: 398.32, w: 20.14, h: 32.93, poignee: [0.22, 0.82] },
      fillette2: { src: 'demo-ecrit-img/x-min-fillette2.png', x: 242.29, y: 398.01, w: 19.63, h: 33.14, poignee: [0.67, 0.82] }
    },
    traits: [
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette'], cavalier: 'fillette', duree: 1.7,
        chemin: T1, ronds: [true, true] },
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette2'], cavalier: 'fillette2', duree: 1.7,
        chemin: T2, ronds: [true, true] }
    ]
  });
})();
