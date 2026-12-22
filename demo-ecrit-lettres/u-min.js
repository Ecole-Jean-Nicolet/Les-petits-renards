// Démo « J'écris » : u minuscule, forme et ordre pris dans la vidéo lettres/U/u minuscule.mp4.
// Le dauphin descend, fait le creux et remonte en haut ; sans lever, la goutte redescend la tige de droite.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des minuscules).
(function () {
  var T1 = [[339, 675], [338, 713], [338, 752], [338, 790], [338, 829], [338, 867], [338, 906], [338, 944], [338, 983], [338, 1021], [338, 1060], [339, 1098], [341, 1137], [349, 1174], [365, 1209], [388, 1239], [417, 1264], [451, 1282], [488, 1292], [527, 1295], [565, 1289], [601, 1276], [633, 1254], [663, 1231], [692, 1209], [697, 1171], [698, 1133], [698, 1094], [698, 1056], [698, 1017], [698, 979], [698, 940], [698, 902], [698, 863], [698, 825], [698, 786], [698, 748], [698, 709], [699, 671]];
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
