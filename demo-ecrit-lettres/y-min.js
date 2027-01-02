// Démo « J'écris » : y minuscule, forme et ordre pris dans la vidéo lettres/Y/y minuscule.mp4.
// Le dauphin fait le u jusqu'en haut ; sans lever, le ver redescend la tige et fait le crochet.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des minuscules).
// 1er janv. 2027 (Julie) : dauphin lisse, comme le u ; ver dessiné à l'extérieur (code/outils/demo-ecrit/ver_dehors.js).
(function () {
  var T1 = [[328, 674], [328, 741], [328, 809], [328, 876], [328, 943], [328, 1011], [328.0, 1078.0], [334.3, 1128.5], [352.9, 1175.5], [382.5, 1215.9], [421.0, 1246.9], [465.9, 1266.4], [514.0, 1273.0], [562.1, 1266.4], [607.0, 1246.9], [645.5, 1215.9], [675.1, 1175.5], [693.7, 1128.5], [700.0, 1078.0], [700, 1011], [700, 945], [700, 878], [700, 811], [700, 745], [700, 678]];
  var T2 = [[700, 678], [700, 770], [700, 865], [700, 960], [700, 1055], [700, 1150], [701, 1211], [703, 1260], [704, 1310], [705, 1360], [703, 1402], [699, 1440], [691, 1477], [677, 1512], [654, 1539], [622, 1558], [588, 1568], [550, 1572], [512, 1571], [475, 1563], [441, 1546], [412, 1521], [390, 1489], [376, 1454], [366, 1417]];
  DEMO_LETTRE('y', {
    nom: 'y minuscule',
    video: true, epaisseur: 49,
    origine: [275.557, 368.421], echelle: 0.075537,
    cadre: [274.47, 379.42, 76.0, 124.0],
    symboles: {
      dauphin: { src: 'demo-ecrit-img/y-min-dauphin.png', x: 284.57, y: 386.74, w: 21.44, h: 26.2, poignee: [0.75, 1.24] },
      ver: { src: 'demo-ecrit-img/y-min-ver.png', x: 295.80, y: 417.22, w: 39.81, h: 76.82, dessous: true, tete: 80, debut: 0 }
    },
    traits: [
      { nom: "le dauphin", couleur: '#10c8d4', symboles: ['dauphin'], cavalier: 'dauphin', duree: 2.7,
        chemin: T1, ronds: [true, true] },
      { nom: "le ver de terre", couleur: '#973515', symboles: ['ver'], cavalier: 'crayon', duree: 2.5,
        chemin: T2, ronds: [true, true], sansLever: true }
    ]
  });
})();
