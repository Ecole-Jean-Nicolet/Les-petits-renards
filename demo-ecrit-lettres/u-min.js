// Démo « J'écris » : u minuscule, forme et ordre pris dans la vidéo lettres/U/u minuscule.mp4.
// Le dauphin descend, fait le creux et remonte en haut ; sans lever, la goutte redescend la tige de droite.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des minuscules).
// 1er janv. 2027 (Julie) : le dauphin (floush) est lisse, sans cassure avant de remonter.
(function () {
  var T1 = [[338, 675], [338, 747], [338, 820], [338, 892], [338, 964], [338, 1037], [338.0, 1109.0], [344.1, 1156.9], [362.1, 1201.5], [390.7, 1239.8], [428.0, 1269.2], [471.4, 1287.7], [518.0, 1294.0], [564.6, 1287.7], [608.0, 1269.2], [645.3, 1239.8], [673.9, 1201.5], [691.9, 1156.9], [698.0, 1109.0], [698, 1036], [698, 963], [698, 890], [698, 817], [698, 744], [698, 671]];
  var T2 = [[699, 671], [699, 733], [699, 795], [699, 857], [699, 919], [699, 981], [699, 1043], [699, 1105], [699, 1167], [699, 1229], [699, 1291]];
  DEMO_LETTRE('u', {
    nom: 'u minuscule',
    video: true, epaisseur: 49,
    origine: [661.116, 242.878], echelle: 0.083718,
    cadre: [665.38, 248.43, 76.0, 124.0],
    symboles: {
      dauphin: { src: 'demo-ecrit-img/u-min-dauphin.png', x: 672.74, y: 267.48, w: 22.53, h: 27.39, poignee: [0.74, 1.16] },
      nuage: { src: 'demo-ecrit-img/u-min-nuage.png', x: 705.55, y: 279.61, w: 28.46, h: 15.64, goutte: [0.495, 0.877, 0.246] }
    },
    traits: [
      { nom: "le dauphin", couleur: '#10c8d4', symboles: ['dauphin'], cavalier: 'dauphin', duree: 2.8,
        chemin: T1, ronds: [true, true] },
      { nom: "la goutte de pluie", couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: T2, ronds: [true, true], sansLever: true }
    ]
  });
})();
