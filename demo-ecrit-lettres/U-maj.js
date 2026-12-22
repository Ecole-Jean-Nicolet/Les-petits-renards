// Démo « J'écris » : U majuscule, forme et ordre pris dans la vidéo lettres/U/U majuscule.mp4.
// Un seul trait : le dauphin descend, fait le creux et remonte.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des majuscules).
(function () {
  var T1 = [[313, 408], [313, 446], [313, 484], [313, 522], [313, 561], [313, 599], [313, 637], [313, 675], [313, 713], [313, 751], [313, 790], [313, 828], [313, 866], [313, 904], [313, 942], [313, 980], [313, 1018], [313, 1057], [315, 1095], [321, 1132], [333, 1168], [351, 1202], [376, 1231], [405, 1256], [438, 1275], [473, 1288], [511, 1293], [549, 1293], [587, 1288], [623, 1274], [655, 1255], [684, 1230], [708, 1201], [727, 1167], [739, 1131], [744, 1094], [746, 1056], [746, 1017], [746, 979], [746, 941], [746, 903], [746, 865], [746, 827], [746, 789], [746, 750], [746, 712], [746, 674], [746, 636], [746, 598], [746, 560], [746, 521], [746, 483], [746, 445], [746, 407]];
  DEMO_LETTRE('U', {
    nom: 'U majuscule',
    video: true, epaisseur: 49,
    origine: [708.501, 271.843], echelle: 0.074146,
    cadre: [701.21, 257.24, 76.0, 124.0],
    symboles: {
      dauphin: { src: 'demo-ecrit-img/U-maj-dauphin.png', x: 712.83, y: 268.76, w: 23.95, h: 28.84, poignee: [0.79, 1.16] }
    },
    traits: [
      { nom: "le dauphin", couleur: '#10c8d4', symboles: ['dauphin'], cavalier: 'dauphin', duree: 3.6,
        chemin: T1, ronds: [true, true] }
    ]
  });
})();
