// Démo « J'écris » : Y majuscule, forme et ordre pris dans la vidéo lettres/Y/Y majuscule.mp4.
// La glissade jusqu'au milieu ; sans lever, l'échelle jusqu'en haut ; on lève le crayon ; la goutte part du milieu jusqu'en bas.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des majuscules).
(function () {
  var T1 = [[224, 401], [259, 446], [295, 491], [330, 536], [365, 581], [401, 626], [436, 671], [471, 716], [507, 761], [542, 806]];
  var T2 = [[542, 806], [577, 755], [613, 705], [648, 654], [684, 604], [719, 553], [754, 502], [790, 452], [825, 401]];
  var T3 = [[542, 806], [542, 867], [542, 928], [542, 989], [542, 1050], [543, 1112], [543, 1173], [543, 1234], [543, 1295]];
  DEMO_LETTRE('Y', {
    nom: 'Y majuscule',
    video: true, epaisseur: 49,
    origine: [335.556, 406.908], echelle: 0.074431,
    cadre: [336.60, 398.74, 76.00, 124.00],
    symboles: {
      fillette: { src: 'demo-ecrit-img/Y-maj-fillette.png', x: 354.20, y: 416.37, w: 24.14, h: 40.14, poignee: [0.529, 0.976] },
      echelle: { src: 'demo-ecrit-img/Y-maj-echelle.png', x: 370.63, y: 426.71, w: 27.16, h: 37.36, dessous: true },
      nuage: { src: 'demo-ecrit-img/Y-maj-nuage.png', x: 361.95, y: 452.67, w: 28.18, h: 15.6, goutte: [0.495, 0.879, 0.242] }
    },
    traits: [
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette'], cavalier: 'fillette', duree: 1.3,
        chemin: T1, ronds: [true, true] },
      { nom: "l'échelle", couleur: '#94327f', symboles: ['echelle'], cavalier: 'crayon', duree: 1.3,
        chemin: T2, ronds: [true, true], sansLever: true },
      { nom: "la goutte de pluie", couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: T3, ronds: [true, true] }
    ]
  });
})();
