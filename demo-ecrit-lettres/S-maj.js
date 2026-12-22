// Démo « J'écris » : S majuscule, forme et ordre pris dans la vidéo lettres/S/S majuscule.mp4.
// Un tracé sans lever : la caverne (haut du S) puis le casque (bas du S).
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des majuscules).
(function () {
  var T1 = [[575, 416], [538, 408], [501, 403], [464, 402], [426, 406], [389, 414], [355, 428], [324, 450], [299, 477], [282, 511], [274, 548], [271, 585], [275, 622], [286, 659], [303, 692], [327, 721], [355, 746], [387, 766], [421, 782], [456, 794], [492, 805], [528, 816], [564, 827], [599, 841], [634, 856]];
  var T2 = [[634, 856], [667, 874], [699, 894], [728, 917], [754, 945], [775, 976], [788, 1011], [796, 1048], [798, 1086], [794, 1123], [785, 1159], [768, 1193], [746, 1223], [719, 1250], [688, 1271], [653, 1285], [616, 1293], [579, 1297], [541, 1297], [504, 1295], [467, 1290], [430, 1280], [395, 1267], [362, 1249], [333, 1226], [306, 1199]];
  DEMO_LETTRE('S', {
    nom: 'S majuscule',
    video: true, epaisseur: 49,
    origine: [418.677, 265.028], echelle: 0.086814,
    cadre: [434.02, 273.11, 76.0, 124.0],
    symboles: {
      chapeau: { src: 'demo-ecrit-img/S-maj-chapeau.png', x: 475.87, y: 290.33, w: 28.14, h: 23.12 },
      ourson: { src: 'demo-ecrit-img/S-maj-ourson.png', x: 450.15, y: 310.65, w: 32.71, h: 26.12 },
      casque: { src: 'demo-ecrit-img/S-maj-casque.png', x: 448.33, y: 337.89, w: 30.26, h: 36.61, dessous: true }
    },
    traits: [
      { nom: "la caverne", couleur: '#6e828c', symboles: ['chapeau', 'ourson'], cavalier: 'chapeau', duree: 1.9,
        chemin: T1, apres: T2[1], ronds: [true, false] },
      { nom: "le casque du cosmonaute", couleur: '#6b37c0', symboles: ['casque'], cavalier: 'crayon', duree: 2.0,
        chemin: T2, avant: T1[T1.length - 2], ronds: [false, true], sansLever: true }
    ]
  });
})();
