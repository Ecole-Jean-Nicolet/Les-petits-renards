// Démo « J'écris » : p minuscule, forme et ordre pris dans la vidéo lettres/P/p minuscule.mp4.
// La goutte trace toute la tige ; sans lever, la fusée la remonte ; sans lever, le casque fait le rond jusqu'à la tige.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des minuscules).
// 1er janv. 2027 (Julie) : le casque (chlac) ne part plus tout au bout de la tige ; la fusée monte jusque-là.
(function () {
  var T1 = [[329, 675], [329, 735], [329, 794], [329, 854], [329, 914], [329, 974], [329, 1033], [329, 1093], [329, 1153], [329, 1213], [329, 1272], [329, 1332], [329, 1392], [329, 1452], [329, 1511], [329, 1571]];
  var T2 = [[329, 1571], [329, 1511], [329, 1452], [329, 1392], [329, 1332], [329, 1272], [329, 1213], [329, 1153], [329, 1093], [329, 1033], [329, 974], [329, 914], [329, 854], [329, 830], [329, 766]];
  var T3 = [[329, 766], [341, 731], [367, 703], [403, 684], [442, 675], [481, 674], [519, 680], [555, 690], [589, 705], [622, 724], [650, 749], [674, 778], [695, 810], [713, 843], [729, 877], [742, 912], [752, 948], [759, 985], [763, 1023], [763, 1061], [759, 1098], [749, 1134], [733, 1169], [711, 1199], [685, 1226], [656, 1250], [623, 1269], [588, 1283], [552, 1292], [514, 1295], [477, 1296], [439, 1295], [401, 1294], [364, 1292], [329, 1290]];
  DEMO_LETTRE('p', {
    nom: 'p minuscule',
    video: true, epaisseur: 49,
    origine: [129.322, 236.011], echelle: 0.078852,
    cadre: [125.69, 265.68, 80.47, 131.30],
    symboles: {
      nuage: { src: 'demo-ecrit-img/p-min-nuage.png', x: 140.44, y: 267.68, w: 30.03, h: 16.87, goutte: [0.499, 0.883, 0.235] },
      fusee: { src: 'demo-ecrit-img/p-min-fusee.png', x: 150.20, y: 362.12, w: 9.81, h: 32.86 },
      casque: { src: 'demo-ecrit-img/p-min-casque.png', x: 155.07, y: 289.34, w: 35.5, h: 45.07, dessous: true }
    },
    traits: [
      { nom: "la goutte de pluie", couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: T1, ronds: [true, true] },
      { nom: "la fusée", couleur: '#e0b800', symboles: ['fusee'], cavalier: 'fusee', duree: 1.9,
        chemin: T2, ronds: [true, true], sansLever: true },
      { nom: "le casque du cosmonaute", couleur: '#6b37c0', symboles: ['casque'], cavalier: 'crayon', duree: 2.5,
        chemin: T3, ronds: [true, true], sansLever: true }
    ]
  });
})();
