// Démo « J'écris » : y minuscule, forme et ordre pris dans la vidéo lettres/Y/y minuscule.mp4.
// Le dauphin fait le u jusqu'en haut ; sans lever, le ver redescend la tige et fait le crochet.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des minuscules).
(function () {
  var T1 = [[332, 674], [330, 712], [328, 749], [326, 787], [323, 825], [322, 862], [321, 900], [323, 938], [324, 976], [328, 1013], [332, 1051], [338, 1088], [346, 1125], [359, 1160], [378, 1193], [400, 1224], [428, 1249], [461, 1267], [498, 1273], [536, 1269], [571, 1256], [603, 1235], [631, 1210], [655, 1181], [684, 1159], [703, 1131], [704, 1093], [704, 1055], [703, 1017], [700, 980], [698, 942], [696, 904], [693, 867], [691, 829], [690, 791], [690, 753], [689, 716], [686, 678]];
  var T2 = [[686, 678], [689, 716], [690, 754], [690, 793], [692, 831], [693, 869], [696, 907], [698, 945], [701, 984], [703, 1022], [704, 1060], [704, 1098], [702, 1137], [709, 1173], [711, 1211], [712, 1249], [713, 1287], [713, 1326], [714, 1364], [713, 1402], [709, 1440], [701, 1477], [685, 1512], [659, 1539], [625, 1557], [588, 1567], [550, 1572], [512, 1571], [475, 1563], [441, 1546], [412, 1521], [390, 1489], [376, 1454], [366, 1417]];
  DEMO_LETTRE('y', {
    nom: 'y minuscule',
    video: true, epaisseur: 49,
    origine: [275.557, 368.421], echelle: 0.075537,
    cadre: [274.47, 379.42, 76.0, 124.0],
    symboles: {
      dauphin: { src: 'demo-ecrit-img/y-min-dauphin.png', x: 284.57, y: 386.74, w: 21.44, h: 26.2, poignee: [0.75, 1.24] },
      ver: { src: 'demo-ecrit-img/y-min-ver.png', x: 296.37, y: 414.25, w: 43.99, h: 81.85, dessous: true }
    },
    traits: [
      { nom: "le dauphin", couleur: '#10c8d4', symboles: ['dauphin'], cavalier: 'dauphin', duree: 2.7,
        chemin: T1, ronds: [true, true] },
      { nom: "le ver de terre", couleur: '#973515', symboles: ['ver'], cavalier: 'crayon', duree: 2.5,
        chemin: T2, ronds: [true, true], sansLever: true }
    ]
  });
})();
